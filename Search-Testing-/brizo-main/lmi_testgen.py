import json
import sys
import subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright, Page
import time
import re
import requests # Added for Gemini API calls

# Load configuration and API Key
config = json.loads(open("config.json").read())
# Assuming the config now contains "gemini_api_key" instead of "openai_api_key"
GEMINI_API_KEY = config["gemini_api_key"]

PROMPT_TEMPLATE = '''You are an expert QA automation engineer.
Given the HTML of a webpage and a natural language test case description, generate a single Playwright Python test function using the sync API that performs the described task.

✅ Required Constraints:
For commands like "Open https://...", the function must use page.goto("<url>") and nothing else
Use the sync API from playwright.sync_playwright.
The function name must be f{idx} (e.g., f1, f2, ...).
The function must take a single argument: page: Page.
Only generate one function per request.
Only use page.goto() when the command explicitly asks to open a URL.
Do not include:
  - Browser or context setup (e.g., with sync_playwright(), browser =, page.goto()).
  - if __name__ == "__main__": blocks.
  - No extra functions should be included.
  - Do NOT include run_all_tests function.
Please generate the Python function definitions without including -> None in the function signature.
Use "time.sleep(1)" after each major action (e.g., click, fill).
Do not use expect() or any async methods.
Use query_selector() or query_selector_all() where appropriate.
Use visible label-based selection only if no IDs/classes are found in the HTML.
Do NOT include any prerequisite steps. Only implement the specific task described in the command.
For text verification, use "in" comparisons instead of exact matches (e.g., "expected_text in actual_text") unless the test explicitly requires exact matching.
Ensure no syntax errors, no unclosed strings, proper indentation, and no mixing of sync/async APIs.
Avoid reusing variable names unnecessarily.
Avoid duplicate or redundant actions.
Keep the code clean and modular.
---'''

def call_gemini_for_test_function(html, command, idx, node_type):
    # 1. Define model, URL, and system/user prompts
    model_name = "gemini-2.5-flash-preview-09-2025"
    api_url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={GEMINI_API_KEY}"

    # The main template defines the LLM's role, so it becomes the system instruction.
    system_instruction = PROMPT_TEMPLATE 
    
    # The input context and specific task form the user query.
    user_query = f"📥 Input:\nHTML: {html}\nTest case: {command}\n\nNow, generate the function named f{idx} accordingly. ONLY OUTPUT THE FUNCTION CODE, nothing else."

    if node_type == "test":
        # Prepend the content verification constraint for test nodes
        user_query = "Only perform content verification (e.g., using inner_text assertions). Do NOT click, fill, or interact with the page in any way.\n\n" + user_query

    # 2. Construct Payload
    payload = {
        "contents": [{"parts": [{"text": user_query}]}],
        "systemInstruction": {"parts": [{"text": system_instruction}]},
        "generationConfig": { # FIXED: Renamed 'config' to 'generationConfig' to comply with API
            "temperature": 0.2,
            "maxOutputTokens": 1800,
        }
    }

    # 3. Make the Request with exponential backoff
    headers = {'Content-Type': 'application/json'}
    max_retries = 3
    sleep_time = 1
    response = None

    for attempt in range(max_retries):
        try:
            response = requests.post(api_url, headers=headers, json=payload, timeout=60)
            response.raise_for_status()
            break
        except requests.exceptions.RequestException as e:
            if attempt < max_retries - 1:
                time.sleep(sleep_time)
                sleep_time *= 2
                continue
            else:
                # If final attempt fails, raise the exception
                raise e 

    # 4. Parse Response
    result = response.json()

    if not result.get("candidates"):
        print(f"⚠️ Gemini API returned no candidates: {result}")
        # Return a non-breaking error function
        return f"def f{idx}(page: Page):\n    print('Error: LLM failed to generate code.')\n    assert False"

    content = result["candidates"][0]["content"]["parts"][0]["text"]

    # 5. Construct the tracking object (simulating the OpenAI format for logging)
    usage_metadata = result.get('usageMetadata', {})
    prompt_tokens = usage_metadata.get('promptTokenCount', 0)
    completion_tokens = usage_metadata.get('candidatesTokenCount', 0)
    total_tokens = usage_metadata.get('totalTokenCount', 0)

    log_result = {
        "id": result.get("candidates", [{}])[0].get("name", "gemini-generated-id"),
        "object": "chat.completion",
        "created": int(time.time()),
        "model": model_name,
        "usage": {
            "prompt_tokens": prompt_tokens,
            "completion_tokens": completion_tokens,
            "total_tokens": total_tokens
        },
        "choices": [
            {
                "message": {
                    "role": "assistant",
                    "content": content
                }
            }
        ]
    }

    # Print the response in JSON-like format
    print(log_result)
    print(content)
    # Return just the content for function processing
    return content

def clean_generated_code(code: str,idx:int) -> str:
    # Remove code blocks
    code = re.sub(r"python\s*", "", code)
    code = re.sub(r"```", "", code)
    # Extract only the function definition
    function_match = re.search(r"def f\d+\(page(?:: Page)?\):.*?(?=^def|\Z)", code, re.DOTALL | re.MULTILINE)

    if function_match:
        code = function_match.group(0).strip()
    else:
        # If the regex didn't match, try a more basic approach
        lines = code.splitlines()
        function_lines = []
        inside_function = False
        
        for line in lines:
            if (line.strip().startswith("def f") and "page: Page" in line) or (line.strip().startswith("def f") and "page" in line):
                inside_function = True
                function_lines.append(line)
            elif inside_function:
                if line.strip().startswith("def ") or line.strip().startswith("with sync_playwright"):
                    inside_function = False
                else:
                    function_lines.append(line)
        
        code = "\n".join(function_lines).strip()
    return code

def extract_html_from_url(page, url: str):
    if not url:
        print("⚠️ No URL available to fetch HTML.")
        return ""
    page.goto(url)
    time.sleep(3)
    return page.content()

def get_existing_function_count():
    if not Path(sys.argv[2]).exists():
        return 0
    with open(sys.argv[2]) as f:
        return len(re.findall(r"^def f\d+\(", f.read(), re.M))

def ensure_script_header():
    file_path = sys.argv[2]
    if not Path(file_path).exists():
        with open(file_path, "w") as f:
            f.write("from playwright.sync_api import sync_playwright, Page\nimport time\nimport sys\nfrom pathlib import Path\nimport re\n\n")

def append_function_to_test_script(new_func: str):
    # Check if the file exists and read its content
    file_path = sys.argv[2]
    if Path(file_path).exists():
        with open(file_path, "r") as f:
            content = f.read()
        
        # Remove any existing run_all_tests function and __main__ block
        content = re.sub(r"def run_all_tests.*?if __name__ == ['\"]__main__['\"]:.*?run_all_tests\(.*?\)\n?", "", content, flags=re.DOTALL)

        
        # Write the content back without run_all_tests and __main__ block
        if content.strip():
            with open(file_path, "w") as f:
                f.write(content.strip() + "\n\n")
    
    # Append the new function
    with open(file_path, "a") as f:
        f.write(new_func + "\n\n")

def regenerate_run_all_tests(upto: int):
    # Read the existing test file
    with open(sys.argv[2], "r") as f:
        content = f.read()

    # Extract all defined test functions (e.g., f1, f2, ...)
    function_matches = re.findall(r"def (f\d+)\(page(?:: Page)?\):", content)
    function_matches = sorted(function_matches, key=lambda x: int(x[1:]))


    # Start constructing the new run_all_tests block
    run_all_tests = "def run_all_tests(upto=999):\n"
    run_all_tests += "    with sync_playwright() as p:\n"
    run_all_tests += "        browser = p.chromium.launch(headless=False, slow_mo=500)\n"
    run_all_tests += "        context = browser.new_context()\n"
    run_all_tests += "        page = context.new_page()\n"

    # Build the test_functions dictionary
    run_all_tests += "        test_functions = {\n"
    for func in function_matches:
        num = int(func[1:])
        run_all_tests += f"            {num}: {func},\n"
    run_all_tests += "        }\n\n"

    # Loop through range and execute valid functions
    run_all_tests += "        import re\n"
    run_all_tests += "        for i in range(1, upto + 1):\n"
    run_all_tests += "            if i in test_functions:\n"
    run_all_tests += "                test_functions[i](page)\n\n"
    run_all_tests += "                # Extract HTML content from the page object\n"
    run_all_tests += "                html = page.content()\n\n"
    run_all_tests += "                # Clean the HTML by removing <style> and <script> blocks\n"
    run_all_tests += "                html = re.sub(r'<style.*?>.*?</style>', '', html, flags=re.DOTALL | re.IGNORECASE)\n"
    run_all_tests += "                html = re.sub(r'<script.*?>.*?</script>', '', html, flags=re.DOTALL | re.IGNORECASE)\n"
    run_all_tests += "                # Save the cleaned HTML to a file\n"
    run_all_tests += "                with open(\"current_html.html\", \"w\", encoding=\"utf-8\") as f:\n"
    run_all_tests += "                    f.write(html)\n\n"
    run_all_tests += "        print(\"Success\")\n"

    run_all_tests += "        browser.close()\n\n"

    # Append __main__ block
    run_all_tests += "if __name__ == '__main__':\n"
    run_all_tests += "    import sys\n"
    run_all_tests += "    from playwright.sync_api import sync_playwright, Page\n"
    run_all_tests += "    upto = int(sys.argv[1]) if len(sys.argv) > 1 else 999\n"
    run_all_tests += "    run_all_tests(upto)\n"

    # Remove any old run_all_tests or __main__ block before appending
    content = re.sub(r"if __name__ == ['\"]__main__['\"]:.*?run_all_tests\(upto\)","", content, flags=re.DOTALL)
    try:
        content = re.sub(r"def run_all_tests\(.*?\n(?:    .*\n)*?browser\.close\(\)\n\n", "", content, flags=re.DOTALL)
    except Exception as e:
        print("Regex substitution failed:", e)

    content = content.strip() + "\n\n" + run_all_tests
    # Rewrite the file with new logic
    with open(sys.argv[2], "w") as f:
        f.write(content)

def remove_style_script(html):
    # Remove <style>...</style> blocks (case-insensitive, dot matches newline)
    html = re.sub(r'<style.*?>.*?</style>', '', html, flags=re.DOTALL | re.IGNORECASE)
    
    # Remove <script>...</script> blocks (case-insensitive, dot matches newline)
    html = re.sub(r'<script.*?>.*?</script>', '', html, flags=re.DOTALL | re.IGNORECASE)
    
    return html

def generate_function_from_test_node(node, idx, prior_nodes):
    command = node["command"]
    url = None
    for past_node in reversed(prior_nodes):
        if past_node["type"] == "action" and past_node["command"].startswith("Open "):
            url = past_node["command"].split("Open ")[1]
            break

    html = ""
    if not command.startswith("Open "):
        # First check if we have a saved HTML file from previous function
        if Path("current_html.html").exists():
            try:
                with open("current_html.html", "r", encoding="utf-8") as f:
                    html = f.read()
                    html= remove_style_script(html)
                print("📄 Using HTML from saved file")
            except Exception as e:
                print(f"⚠️ Error reading HTML file: {e}")
                
        # Fall back to browser extraction if no file or empty file
        if not html and url:
            print("🌐 Extracting HTML from browser")
            with sync_playwright() as p:
                browser = p.chromium.launch(headless=False, slow_mo=500)
                context = browser.new_context()
                page = context.new_page()
                html = extract_html_from_url(page, url)
                html= remove_style_script(html)
                with open("current_html.html", "w", encoding="utf-8") as f:
                    f.write(html)
                browser.close()

    # Changed function call to Gemini
    generated_code = call_gemini_for_test_function(html, command, idx, node["type"])
    return clean_generated_code(generated_code,idx)

def main():
    # Delete existing json_tester.py to start fresh
    if Path(sys.argv[2]).exists():
        try:
            Path(sys.argv[2]).unlink()
            print(f"Removed existing {sys.argv[2]} to start fresh")
        except Exception as e:
            print(f"Warning: Could not remove existing {sys.argv[2]}: {e}")
    
    # Also remove any existing HTML file
    if Path("current_html.html").exists():
        try:
            Path("current_html.html").unlink()
            print("Removed existing current_html.html to start fresh")
        except Exception as e:
            print(f"Warning: Could not remove existing current_html.html: {e}")

    with open(sys.argv[1]) as f:
        plan = json.load(f)

    ensure_script_header()
    total_nodes = len(plan["nodes"])
    for i, node in enumerate(plan["nodes"]):
        idx = i + 1
        if idx <= get_existing_function_count():
            continue
        if node["type"] not in ("action", "test"):
            print("⏭️ Skipping non-action/test node.")
            continue

        print(f"⚙️ Generating f{idx} for: {node['command']}")
        new_func = generate_function_from_test_node(node, idx, plan["nodes"][:idx])
        append_function_to_test_script(new_func)
        regenerate_run_all_tests(idx)
        
        try:
            # Run the test with a timeout to avoid hanging
            subprocess.run(["python", sys.argv[2], str(idx)], timeout=300)
        except subprocess.TimeoutExpired:
            print(f"⚠️ Test execution timed out for f{idx}")

if __name__ == "__main__":
    main()