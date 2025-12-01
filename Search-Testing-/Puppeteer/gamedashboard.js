const puppeteer = require('puppeteer');

(async () => {
    // 1. Launch the browser
    const browser = await puppeteer.launch({ "headless": false, args: ['--start-maximized'], defaultViewport: null });
    const page = await browser.newPage();
    // Set a default timeout for navigation and actions
    page.setDefaultTimeout(30000); // 30 seconds

    try {
        // --- Actions from the list ---

        // 1. Open https://dev.athlytesports.com/login (Overwrites initial goto)
        await page.goto('https://dev.athlytesports.com/login', { waitUntil: 'networkidle2' });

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
        const navigationPromise = page.waitForNavigation({ waitUntil: 'networkidle2' });
        await page.click('button[type="submit"]');
        await navigationPromise;

        // Complete first step of the onboarding wizard
        console.log("Clicking 'Next(Step 1 of 2)'...");
        await page.waitForSelector('button[data-test-id="button-primary"]', { visible: true, timeout: 10000 });
        await page.click('button[data-test-id="button-primary"]');
        await new Promise(r => setTimeout(r, 1000));

        // Complete final step of the onboarding wizard
        console.log("Clicking 'Finish'...");
        await page.waitForSelector('button[data-test-id="button-primary"]', { visible: true, timeout: 10000 });
        await page.click('button[data-test-id="button-primary"]');
        await new Promise(r => setTimeout(r, 1000));

        // Select Basketball (Men's) from the header navigation
        console.log("Selecting 'Basketball(M)'...");
        await page.locator('::-p-text(Basketball (M))').click();
        await new Promise(r => setTimeout(r, 1000));

        // Type in 'Players with points per game > 20' in the search bar
        console.log("Typing query in search bar...");
        await page.type('input[placeholder="Start by typing [e.g. Players with field goals made > 25]"]', 'Players with points per game > 20', { delay: 50 });

        // Press Search to execute the search
        console.log("Clicking on Search");
        await page.locator('::-p-text(Search)').click();
        await new Promise(r => setTimeout(r, 1000));
        
        // Click on Next(Step 1 of 2) - Step 1
        console.log("Clicking 'Next(Step 1 of 2)'...");
        await page.waitForSelector('button[data-test-id="button-primary"]', { visible: true, timeout: 10000 });
        await page.click('button[data-test-id="button-primary"]');
        await new Promise(r => setTimeout(r, 1000));

        // Click on Finish - Step 2
        console.log("Clicking 'Finish'...");
        await page.waitForSelector('button[data-test-id="button-primary"]', { visible: true, timeout: 10000 });
        await page.click('button[data-test-id="button-primary"]');
        await new Promise(r => setTimeout(r, 1000));

        console.log("Clicking 'Game Date'...");
        await page.click('table tbody tr:nth-child(1) td:nth-child(6)');
        await new Promise(r => setTimeout(r, 1000));

        console.log("Clicking 'Player Stats'...");
        await page.locator('::-p-text(PLAYER STATS)').click();
        await new Promise(r => setTimeout(r, 1000));

        // Extract all available categories
        const categories = await page.evaluate(() => {
        const items = Array.from(document.querySelectorAll('li'));
        return items
            .filter(li => {
                const label = li.querySelector('label');
                // Exclude labels with class "border rounded px-2 py-1"
                return label && !label.classList.contains('border');
            })
            .map(li => {
                const label = li.querySelector('label');
                return label.textContent.trim();
            });
    });

        console.log(`Found ${categories.length} categories:`, categories);

        console.log("Clicking 'Team Stats'...");
        await page.locator('::-p-text(TEAM STATS)').click();
        await new Promise(r => setTimeout(r, 2500));

        console.log("Clicking 'Rosters'...");
        await page.locator('::-p-text(ROSTERS)').click();
        await new Promise(r => setTimeout(r, 2500));

} catch (error) {
        console.error("❌ An error occurred during the automation:", error);
    } finally {
        // 3. Close the browser
        console.log("Waiting for 3 seconds before closing the browser...");
        await new Promise(r => setTimeout(r, 3000));
        await browser.close(); 
    }
})();