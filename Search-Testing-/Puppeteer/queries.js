const puppeteer = require('puppeteer');
const fs = require('fs').promises;

(async () => {
    // Read both JSON files
    const fullStatsFile = JSON.parse(await fs.readFile('mbb_team.json', 'utf-8'));
    const abbreviatedStatsFile = JSON.parse(await fs.readFile('mbb_team_abbreviations.json', 'utf-8'));
    
    // Extract the arrays from the JSON structure
    // Adjust these property names to match your actual JSON structure
    const fullStatsData = fullStatsFile.mbb_team || fullStatsFile;
    const abbreviatedStatsData = abbreviatedStatsFile.mbb_team_abbreviations || abbreviatedStatsFile;
    
    // Create a mapping object for validation
    const statMapping = {};
    for (let i = 0; i < fullStatsData.length; i++) {
        statMapping[fullStatsData[i]] = abbreviatedStatsData[i];
    }
    
    const periods = ['half', 'game', 'season'];
    const failedQueries = [];
    const validationFailures = [];

    const browser = await puppeteer.launch({ 
        headless: false, 
        args: ['--start-maximized'], 
        defaultViewport: null 
    });
    const page = await browser.newPage();
    page.setDefaultTimeout(30000);

    try {
        // Login and navigation
        await page.goto('https://dev.athlytesports.com/login', { waitUntil: 'networkidle2' });
        
        console.log("Typing username...");
        await page.type('input[placeholder*="Enter your username" i]', 'WestConnUser', { delay: 50 });
        
        console.log("Typing password...");
        await page.type('input[placeholder="Enter your password" i]', 'Password123', { delay: 50 });
        
        console.log("Clicking Login button...");
        const navigationPromise = page.waitForNavigation({ waitUntil: 'networkidle2' });
        await page.click('button[type="submit"]');
        await navigationPromise;

        // Complete onboarding wizard steps
        console.log("Clicking 'Next(Step 1 of 2)'...");
        await page.waitForSelector('button[data-test-id="button-primary"]', { visible: true, timeout: 10000 });
        await page.click('button[data-test-id="button-primary"]');
        await new Promise(r => setTimeout(r, 1000));

        console.log("Clicking 'Finish'...");
        await page.waitForSelector('button[data-test-id="button-primary"]', { visible: true, timeout: 10000 });
        await page.click('button[data-test-id="button-primary"]');
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Basketball(M)'...");
        await page.locator('::-p-text(Basketball (M))').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Team'...");
        await page.locator('::-p-text(Team)').click();
        await new Promise(r => setTimeout(r, 1000));

        // Loop through each stat from File A
        for (const fullStat of fullStatsData) {
            const expectedAbbreviation = statMapping[fullStat];
            
            for (const period of periods) {
                const query = `${fullStat} ${period}`;
                console.log(`Searching for: ${query}`);
                
                // Clear existing text in search bar
                await page.click('input[placeholder="Start by typing [e.g. Teams with field goals made > 25]"]', { clickCount: 3 });
                await page.keyboard.press('Backspace');
                
                // Type new query
                await page.type('input[placeholder="Start by typing [e.g. Teams with field goals made > 25]"]', query, { delay: 50 });
                
                // Click Search
                await page.locator('::-p-text(Search)').click();
                await new Promise(r => setTimeout(r, 4000));
                
                // Check for error messages or zero results
                const hasZeroResults = await page.evaluate(() => {
                    return document.body.innerText.includes('0 Results found');
                }).catch(() => false);

                const hasServerError = await page.evaluate(() => {
                    return document.body.innerText.includes('A server error occurred. Please try again later or contact support.');
                }).catch(() => false);

                if (hasZeroResults) {
                    failedQueries.push({
                        Query: query,
                        FullStat: fullStat,
                        ExpectedAbbreviation: expectedAbbreviation,
                        Period: period,
                        Result: '0 Results found'
                    });
                    console.log(`⚠️ 0 results found for: ${query}`);
                } else if (hasServerError) {
                    failedQueries.push({
                        Query: query,
                        FullStat: fullStat,
                        ExpectedAbbreviation: expectedAbbreviation,
                        Period: period,
                        Result: 'Server error occurred'
                    });
                    console.log(`❌ Server error for: ${query}`);
                } else {
                    // Validate that the result screen shows the expected abbreviation
                    const pageText = await page.evaluate(() => document.body.innerText);
                    
                    if (!pageText.includes(expectedAbbreviation)) {
                        validationFailures.push({
                            Query: query,
                            FullStat: fullStat,
                            ExpectedAbbreviation: expectedAbbreviation,
                            Period: period,
                            Result: 'Abbreviation not found on results page'
                        });
                        console.log(`⚠️ Expected abbreviation "${expectedAbbreviation}" not found for: ${query}`);
                    } else {
                        console.log(`✅ Validated: "${expectedAbbreviation}" found for ${query}`);
                    }
                }
            }
        }

    } catch (error) {
        console.error("❌ An error occurred during the automation:", error);
    } finally {
        // Display results
        if (failedQueries.length > 0) {
            console.log('\n\n============ FAILED QUERIES ============');
            console.table(failedQueries);
        }
        
        if (validationFailures.length > 0) {
            console.log('\n\n============ VALIDATION FAILURES ============');
            console.table(validationFailures);
        }
        
        if (failedQueries.length === 0 && validationFailures.length === 0) {
            console.log('\n✅ All queries executed successfully and validated!');
        }
        
        console.log("\nWaiting for 3 seconds before closing the browser...");
        await new Promise(r => setTimeout(r, 3000));
        await browser.close(); 
    }
})();
