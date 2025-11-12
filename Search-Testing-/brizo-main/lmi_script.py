from playwright.sync_api import sync_playwright, Page
import time
import sys
from pathlib import Path
import re

def f1(page: Page):
    page.goto("https://dev.athlytesports.com/login")

def f2(page: Page):
    # Locate the username input field using its ID and fill it with 'CanisiusUser'
    page.fill("#username", 'CanisiusUser')
    time.sleep(1)

def f3(page: Page):
    # Type 'Password123' in the password field using its ID
    page.fill("#password", "Password123")
    time.sleep(1)

def f4(page: Page):
    # Locate the Login button and click it
    # The button has type="submit" and contains the text "Login"
    page.click('button:has-text("Login")')
    time.sleep(1)

def f5(page: Page):
    # Press on "Next(Step 1 of 2)" button
    page.get_by_role("button", name="Next (Step 1 of 2)").click()
    time.sleep(1)

def f6(page: Page):
    # Press on "Finish" button
    
    # The Finish button is inside the react-joyride tooltip and has data-test-id="button-primary"
    finish_button_selector = 'button[data-test-id="button-primary"]'
    
    page.click(finish_button_selector)
    time.sleep(1)

def f7(page: Page):
    # Select "Basketball(M)" in the header
    
    # Locate and click the paragraph element containing the text "Basketball (M)" inside the header.
    page.click('header p:has-text("Basketball (M)")')
    
    time.sleep(1)

def f8(page: Page):
    # Locate the search input field using its placeholder and enter the text
    search_input_selector = 'input[placeholder*="Start by typing"]'
    page.fill(search_input_selector, 'Players with points > 20')
    time.sleep(1)
    
    # Press Enter to submit the search query
    page.keyboard.press('Enter')
    time.sleep(1)

def f9(page: Page):
    time.sleep(5)

def f10(page: Page):
    import time
    expected_text = "Next(Step 1 of 2)"
    
    # Check the entire body content for the expected text.
    # Since the target text is not visible in the provided static HTML, 
    # we assume it might be dynamically loaded or present in the full rendered DOM.
    body_text = page.inner_text("body")
    
    assert expected_text in body_text, f"Expected text '{expected_text}' not found in the page content."
    time.sleep(1)

def f11(page: Page):
    # Press on "Next(Step 1 of 2)"
    page.click("text=\"Next(Step 1 of 2)\"")
    time.sleep(1)

def run_all_tests(upto=999):
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False, slow_mo=500)
        context = browser.new_context()
        page = context.new_page()
        test_functions = {
            1: f1,
            2: f2,
            3: f3,
            4: f4,
            5: f5,
            6: f6,
            7: f7,
            8: f8,
            9: f9,
            10: f10,
            11: f11,
        }

        import re
        for i in range(1, upto + 1):
            if i in test_functions:
                test_functions[i](page)

                # Extract HTML content from the page object
                html = page.content()

                # Clean the HTML by removing <style> and <script> blocks
                html = re.sub(r'<style.*?>.*?</style>', '', html, flags=re.DOTALL | re.IGNORECASE)
                html = re.sub(r'<script.*?>.*?</script>', '', html, flags=re.DOTALL | re.IGNORECASE)
                # Save the cleaned HTML to a file
                with open("current_html.html", "w", encoding="utf-8") as f:
                    f.write(html)

        print("Success")
        browser.close()

if __name__ == '__main__':
    import sys
    from playwright.sync_api import sync_playwright, Page
    upto = int(sys.argv[1]) if len(sys.argv) > 1 else 999
    run_all_tests(upto)
