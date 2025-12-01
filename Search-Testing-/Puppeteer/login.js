const puppeteer = require('puppeteer');

(async () => {
    // 1. Launch the browser
    const browser = await puppeteer.launch({ "headless": false, args: ['--start-maximized'], defaultViewport: null });
    const page = await browser.newPage();
    // Set a default timeout for navigation and actions
    page.setDefaultTimeout(30000); // 30 seconds

    try {
        // --- Actions from the list ---

        // 1. Open https://pilot.athlytesports.com/login (Overwrites initial goto)
        await page.goto('https://dev.athlytesports.com/login', { waitUntil: 'networkidle2' });

        console.log("Selecting 'Forgot Password'...");
        await page.locator('::-p-text(Forgot Password)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Back to Login'...");
        await page.locator('::-p-text(Back to Login)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Sign Up'...");
        await page.click('a.text-cyan-700.font-semibold.cursor-pointer');
        await new Promise(r => setTimeout(r, 1000));
        await page.click('button.text-cyan-600.hover\\:text-cyan-800.font-medium');

        console.log("Selecting 'Help'...");
        await page.locator('::-p-text(Help)').click();
        await new Promise(r => setTimeout(r, 1000));
        await page.goBack({ waitUntil: 'networkidle2' });

        // 2. Type in 'CanisiusUser' in the username field
        // Assuming the username field is an input with type 'text' or has a placeholder/label like 'Username'
        console.log("Typing username...");
        await page.type('input[placeholder*="Enter your username" i]', 'ULMUser', { delay: 50 });
        // OR try a placeholder selector if type="email" doesn't work:
        // await page.type('input[placeholder*="Username" i]', 'CanisiusUser', { delay: 50 });

        // 3. Type in 'Password123' in the password field
        // Assuming the password field is an input with type 'password'
        console.log("Typing password...");
        await page.type('input[placeholder="Enter your password" i]', 'Password123', { delay: 50 });
        
        // 4. Press on Login button
        // Looking for a button that contains the text 'Login'
        console.log("Clicking Login button...");
        await page.click('button[type="submit"]');
        await page.waitForNavigation({ waitUntil: 'networkidle2' });

        console.log("Clicking 'Next(Step 1 of 2)'...");
        await page.waitForSelector('button[data-test-id="button-primary"]', { visible: true, timeout: 10000 });
        await page.click('button[data-test-id="button-primary"]');
        await new Promise(r => setTimeout(r, 1000));

        // Complete final step of the onboarding wizard
        console.log("Clicking 'Finish'...");
        await page.waitForSelector('button[data-test-id="button-primary"]', { visible: true, timeout: 10000 });
        await page.click('button[data-test-id="button-primary"]');
        await new Promise(r => setTimeout(r, 1000));
        await page.goBack({ waitUntil: 'networkidle2' });

        } catch (error) {
        console.error("❌ An error occurred during the automation:", error);
    } finally {
        // 3. Close the browser
        console.log("Waiting for 3 seconds before closing the browser...");
        await new Promise(r => setTimeout(r, 3000));
        await browser.close(); 
    }
})();