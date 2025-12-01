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
        await page.goto('https://pilot.athlytesports.com/login', { waitUntil: 'networkidle2' });

        // 2. Type in 'CanisiusUser' in the username field
        // Assuming the username field is an input with type 'text' or has a placeholder/label like 'Username'
        console.log("Typing username...");
        await page.type('input[placeholder*="Enter your username" i]', 'ArkansasUser_1', { delay: 50 });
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

        console.log("Clicking 'Player Name'...");
        await page.click('a.text-blue-600.hover\\:underline');
        await new Promise(r => setTimeout(r, 1000));

        console.log("Clicking 'Player Statistics'...");
        await page.locator('::-p-text(PLAYER STATISTICS)').click();
        await new Promise(r => setTimeout(r, 1000));

async function Filters() {
            const results = [];

        console.log('Opening dropdown to discover seasons...');
        await page.locator('::-p-text(Select Season)').click();
        await new Promise(r => setTimeout(r, 1000));

        // Extract all available categories
        const seasons = await page.evaluate(() => {
            const items = Array.from(document.querySelectorAll('li'));
            return items
                .map(li => {
                    const label = li.querySelector('label');
                    return label ? label.textContent.trim() : null;
                })
                .filter(text => text && text !== 'Select Season');
        });

        console.log(`Found ${seasons.length} seasons:`, seasons);


        // Now loop through discovered categories
        for (const season of seasons) {
            console.log(`\nProcessing: ${season}`);
            await page.locator(`::-p-text(${season})`).click();
            await new Promise(r => setTimeout(r, 1000));

            await page.mouse.click(100, 100);

            await page.locator(`::-p-text(${season})`).click();
            await page.locator('::-p-text(Select Season)').click();
        }

async function Statistics() {
            const Statresults = [];

        // CATEGORIES FOR CATEGORY

        console.log('Opening dropdown to discover categories...');
        await page.locator('::-p-text(Select Category)').click();
        await new Promise(r => setTimeout(r, 1000));

        // Extract all available categories
        const categories = await page.evaluate(() => {
            const items = Array.from(document.querySelectorAll('li'));
            return items
                .map(li => {
                    const label = li.querySelector('label');
                    return label ? label.textContent.trim() : null;
                })
                .filter(text => text && text !== 'Select Category');
        });

        console.log(`Found ${categories.length} categories:`, categories);


        // Now loop through discovered substat
        for (const category of categories) {
            console.log(`\nProcessing: ${category}`);
            await page.locator(`::-p-text(${category})`).click();
            await new Promise(r => setTimeout(r, 1000));

            await page.mouse.click(100, 100);

                console.log(`Opening Substat dropdown...`);
                await page.locator('::-p-text(Select Substat)').click();
                const stats = await page.evaluate(() => {
                const items = Array.from(document.querySelectorAll('li'));
                return items
                    .map(li => {
                        const label = li.querySelector('label');
                        return label ? label.textContent.trim() : null;
                    })
                    .filter(text => text && text !== 'Select Substat');
                });

                console.log(`Found ${stats.length} stats:`, stats);

                for (const stat of stats) {
                console.log(`\nProcessing: ${stat}`);
                await page.locator(`::-p-text(${stat})`).click();
                await new Promise(r => setTimeout(r, 1000));

                await page.mouse.click(100, 100);

                await page.locator(`::-p-text(${stat})`).click();
                await page.locator('::-p-text(Select Substat)').click();

                }


            await page.locator(`::-p-text(${category})`).click();
            await page.locator('::-p-text(Select Category)').click();

        }


            await page.locator(`::-p-text("${categories[0]}")`).click();
            await page.mouse.click(100, 100);
            await page.locator('::-p-text(Select Substat)').click();
            await page.click('li:first-child');
            await page.mouse.click(100, 100);
            await page.locator(`::-p-text("${categories[0]}")`).click();
            await new Promise(r => setTimeout(r, 2000));

            return Statresults;
        }
            await Statistics();

            
            return results;        
        }
        //Run the test
        await Filters();


        console.log("Clicking 'Player Records'...");
        await page.locator('::-p-text(PLAYER RECORDS)').click();
        await new Promise(r => setTimeout(r, 1000));
        await Filters();

        console.log("Clicking 'Season And Career Highs'...");
        await page.locator('::-p-text(SEASON AND CAREER HIGHS)').click();
        await new Promise(r => setTimeout(r, 1000));
        await Statistics();

        console.log("Clicking 'Player Game Log'...");
        await page.locator('::-p-text(PLAYER GAME LOG)').click();
        await new Promise(r => setTimeout(r, 1000));
        await Filters();

        console.log("Clicking 'Player Streaks'...");
        await page.locator('::-p-text(PLAYER STREAKS)').click();
        await new Promise(r => setTimeout(r, 1000));

    } catch (error) {
        console.error("❌ An error occurred during the automation:", error);
    } finally {
        // 3. Close the browser
        console.log("Waiting for 3 seconds before closing the browser...");
        await new Promise(r => setTimeout(r, 3000));
        await browser.close(); 
    }
})();