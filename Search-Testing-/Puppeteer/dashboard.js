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
        await page.goto('https://search.athlytesports.com/login', { waitUntil: 'networkidle2' });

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

        // Select Football from the header navigation
        console.log("Selecting 'Football'...");
        await page.locator('::-p-text(Football)').click();
        await new Promise(r => setTimeout(r, 1000));
        
        // Select Basketball (Women's) from the header navigation
        console.log("Selecting 'Basketball(W)'...");
        await page.locator('::-p-text(Basketball (W))').click();
        await new Promise(r => setTimeout(r, 1000));  

        // Select Basketball (Men's) from the header navigation
        console.log("Selecting 'Basketball(M)'...");
        await page.locator('::-p-text(Basketball (M))').click();
        await new Promise(r => setTimeout(r, 1000));

        // Select Full Schedule from the header navigation
        console.log("Selecting 'Full Schedule'...");
        await page.locator('::-p-text(View Full Schedule)').click();
        await new Promise(r => setTimeout(r, 1000));

        // Select Full Schedule from the header navigation
        console.log("Selecting 'Each Game'...");

        // Get all game cards and filter out ones with "Upcoming" text
        const cards = await page.locator('div[class*="flex items-center flex-1"]') // Adjust selector
        .filter(card => !card.textContent.includes('Upcoming'));

        // Click each filtered card
        await cards.click(); // Clicks all matching elements
        await new Promise(r => setTimeout(r, 1000));
        await page.goBack({ waitUntil: 'networkidle2' });


        // Get all game cards that don't have "Upcoming" text
// First, count how many non-upcoming cards exist
        // Get all game cards that don't have "Upcoming" text
        const allCards = await page.$$('div[class*="flex items-center flex-1"]');

        console.log(`Found ${allCards.length} total cards`);

        // Loop through each card
        for (let i = 0; i < allCards.length; i++) {
        const card = allCards[i];
        
        // Check if the card contains "Upcoming" text
        const cardText = await card.evaluate(el => el.textContent);
        
        if (!cardText.includes('Upcoming')) {
            console.log(`Clicking card ${i + 1}...`);
            
            // Click the card
            await card.click();
            console.log('Card clicked, waiting for navigation...');
            
            // Wait for page to load
            await page.waitForNavigation({ waitUntil: 'networkidle2' });
            
            // Do your scraping/actions here
            await new Promise(r => setTimeout(r, 1000));
            
            // Go back to the schedule page
            console.log('Going back to schedule page...');
            await page.goBack({ waitUntil: 'networkidle2' });
            
            // Wait before clicking next card
            await new Promise(r => setTimeout(r, 1000));
        } else {
            console.log(`Skipping card ${i + 1} - marked as Upcoming`);
        }
        }

        console.log('Finished processing all cards');


    } catch (error) {
        console.error("❌ An error occurred during the automation:", error);
    } finally {
        // 3. Close the browser
        console.log("Waiting for 3 seconds before closing the browser...");
        await new Promise(r => setTimeout(r, 3000));
        await browser.close(); 
    }
})();