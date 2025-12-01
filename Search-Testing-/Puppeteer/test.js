const puppeteer = require('puppeteer');

(async () => {


async function ResultScreen() {
    const dashboard = [];
    // 1. Launch the browser
    const browser = await puppeteer.launch({ "headless": false, args: ['--start-maximized'], defaultViewport: null });
    const page = await browser.newPage();
    // Set a default timeout for navigation and actions
    page.setDefaultTimeout(30000); // 30 seconds

    try {
        // --- Actions from the list ---

        // 1. Open search login page https://dev.athlytesports.com/login (Overwrites initial goto)
        await page.goto('https://dev.athlytesports.com/login', { waitUntil: 'networkidle2' });

        // 2. Type in username in the username field
        // Assuming the username field is an input with type 'text' or has a placeholder/label like 'Username'
        console.log("Typing username...");
        await page.type('input[placeholder*="Enter your username" i]', 'WestConnUser', { delay: 50 });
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
        await page.type('input[placeholder="Start by typing [e.g. Players with field goals made > 25]"]', 'most points by opponent players against westconn', { delay: 50 });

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

        
        //-------------------------------FILTERS----------------------------------//

        //---------- OPPONENT CONFERENCES ---------



        //-------- OPPONENTS ---------



        //------- RESULTS --------

        // Open the Result filter dropdown
        // Select "win" result option
        console.log("Selecting 'Result'...");
        await page.locator('::-p-text(Select Result)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'win'...");
        await page.locator('::-p-text(WIN)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Apply Filters'...");
        await page.click('button#tour-apply-filters-button');
        await new Promise(r => setTimeout(r, 3000));

        console.log("Selecting x ...");
        await page.locator('::-p-text(×)').click();
        await new Promise(r => setTimeout(r, 1000));

        // Open the Result filter dropdown
        // Select "loss" result option
        console.log("Selecting 'Result'...");
        await page.locator('::-p-text(Select Result)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'loss'...");
        await page.locator('::-p-text(LOSS)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Apply Filters'...");
        await page.click('button#tour-apply-filters-button');
        await new Promise(r => setTimeout(r, 3000));

        console.log("Selecting x ...");
        await page.locator('::-p-text(×)').click();
        await new Promise(r => setTimeout(r, 1000));

        //--------- GAME TYPE ---------

        // Open the Game Type filter dropdown
        // Select "Regular" season option
        console.log("Selecting 'Game Type'...");
        await page.locator('::-p-text(Select Game Type)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Regular'...");
        await page.locator('::-p-text(Regular)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Apply Filters'...");
        await page.click('button#tour-apply-filters-button');
        await new Promise(r => setTimeout(r, 3000));

        console.log("Selecting x ...");
        await page.locator('::-p-text(×)').click();
        await new Promise(r => setTimeout(r, 1000));

        // Open the Game Type filter dropdown
        // Select "Post Season" season option
        console.log("Selecting 'Game Type'...");
        await page.locator('::-p-text(Select Game Type)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Post Season'...");
        await page.locator('::-p-text(Post Season)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Apply Filters'...");
        await page.click('button#tour-apply-filters-button');
        await new Promise(r => setTimeout(r, 3000));

        console.log("Selecting x ...");
        await page.locator('::-p-text(×)').click();
        await new Promise(r => setTimeout(r, 1000));

        //--------- PERIOD TYPE ---------

        // Open the Period Type filter dropdown
        // Select "Regular" season option
        console.log("Selecting 'Period Type'...");
        await page.locator('::-p-text(Select Period Type)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Regular'...");
        await page.locator('::-p-text(Regular)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Apply Filters'...");
        await page.click('button#tour-apply-filters-button');
        await new Promise(r => setTimeout(r, 3000));

        console.log("Selecting x ...");
        await page.locator('::-p-text(×)').click();
        await new Promise(r => setTimeout(r, 1000));

        // Open the Period Type filter dropdown
        // Select "Overtime" season option
        console.log("Selecting 'Period Type'...");
        await page.locator('::-p-text(Select Period Type)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Overtime'...");
        await page.locator('::-p-text(Overtime)').click();
        await new Promise(r => setTimeout(r, 1000));

        console.log("Selecting 'Apply Filters'...");
        await page.click('button#tour-apply-filters-button');
        await new Promise(r => setTimeout(r, 3000));

        console.log("Selecting x ...");
        await page.locator('::-p-text(×)').click();
        await new Promise(r => setTimeout(r, 1000));

        //----------- NAME -----------



        //------------ POSITIONS -----------

        const Positions = ['C', 'F', 'G', 'G/F'];

        for (const Position of Positions) {
            console.log(`Selecting '${Position}'...`);
            
            // Open Classes dropdown
            await page.locator('::-p-text(Select Positions)').click();
            await new Promise(r => setTimeout(r, 1000));

            // Select the class level
            console.log(`Clicking '${Position}'...`);
        await page.evaluate((pos) => {
        // Find all checkbox inputs
        const checkboxes = document.querySelectorAll('input[type="checkbox"]');
        
        for (const checkbox of checkboxes) {
            // Get the parent element and check if it contains the position text
            const parent = checkbox.closest('li') || checkbox.parentElement;
            if (parent && parent.textContent.trim() === pos) {
                checkbox.click();
                return;
            }
        }
        
        // Alternative: look for label elements
        const labels = document.querySelectorAll('label');
        for (const label of labels) {
            if (label.textContent.trim() === pos) {
                label.click();
                return;
            }
        }
            }, Position);
    
            await new Promise(r => setTimeout(r, 1000));

            // Close the dropdown
            console.log("Closing dropdown...");
            await page.mouse.click(100, 100);
            await new Promise(r => setTimeout(r, 500));

            // Apply filters
            console.log("Selecting 'Apply Filters'...");
            await page.click('button#tour-apply-filters-button');
            await new Promise(r => setTimeout(r, 3000));

            // Close modal
            console.log("Selecting x ...");
            await page.locator('::-p-text(×)').click();
            await new Promise(r => setTimeout(r, 1000));
        }

        //---------- CLASSES -----------

        // Open the Classes filter dropdown 
        // Select "FRESHMAN" season option
        // FRESHMAN CLASS
        // Loop through all class levels

        const classLevels = ['FRESHMAN', 'SOPHOMORE', 'JUNIOR', 'SENIOR'];

        for (const classLevel of classLevels) {
            console.log(`Selecting '${classLevel}'...`);
            
            // Open Classes dropdown
            await page.locator('::-p-text(Select Classes)').click();
            await new Promise(r => setTimeout(r, 1000));

            // Select the class level
            console.log(`Clicking '${classLevel}'...`);
            await page.locator(`::-p-text(${classLevel})`).click();
            await new Promise(r => setTimeout(r, 1000));

            // Close the dropdown
            console.log("Closing dropdown...");
            await page.mouse.click(100, 100);
            await new Promise(r => setTimeout(r, 500));

            // Apply filters
            console.log("Selecting 'Apply Filters'...");
            await page.click('button#tour-apply-filters-button');
            await new Promise(r => setTimeout(r, 3000));

            // Close modal
            console.log("Selecting x ...");
            await page.locator('::-p-text(×)').click();
            await new Promise(r => setTimeout(r, 1000));
        }


        //DATE

        //---------- PAGINATION ---------

        const itemsPerPageOptions = [5, 10, 20, 50, 100];

        async function testItemsPerPage() {
            const results = [];
            
            for (const pageSize of itemsPerPageOptions) {
                console.log(`\n${'='.repeat(60)}`);
                console.log(`Testing Items per page: ${pageSize}`);
                console.log(`${'='.repeat(60)}\n`);
                
                try {
                    // Click the select dropdown to open it
                    console.log("1. Opening 'Items per page' dropdown...");
                    await page.click('select');
                    await new Promise(r => setTimeout(r, 2000));
                    
                    // Select the option by value
                    console.log(`2. Selecting ${pageSize} items per page...`);
                    await page.select('select', pageSize.toString());
                    
                    // Wait for the table to reload
                    console.log("3. Waiting for table to update...");
                    await new Promise(r => setTimeout(r, 2000));
                    
                    // Get the actual row count and verification data
                    const verification = await page.evaluate(() => {
                        // Count table body rows
                        const rows = document.querySelectorAll('tbody tr');
                        const rowCount = rows.length;
                        
                        // Get the selected dropdown value
                        const select = document.querySelector('select');
                        const selectedValue = select ? select.value : null;
                        
                        // Get current page number
                        const activePage = document.querySelector('.pagination button.active, .pagination .active');
                        const currentPage = activePage ? activePage.textContent.trim() : '1';
                        
                        // Try to find pagination info (if exists)
                        const pageInfo = document.querySelector('.pagination-info, .showing-entries');
                        const paginationText = pageInfo ? pageInfo.textContent.trim() : '';
                        
                        return {
                            rowCount,
                            selectedValue,
                            currentPage,
                            paginationText
                        };
                    });
                    
                    console.log(`4. Verification Results:`);
                    console.log(`   - Expected items per page: ${pageSize}`);
                    console.log(`   - Actual rows displayed: ${verification.rowCount}`);
                    console.log(`   - Dropdown selected value: ${verification.selectedValue}`);
                    console.log(`   - Current page: ${verification.currentPage}`);
                    if (verification.paginationText) {
                        console.log(`   - Pagination info: ${verification.paginationText}`);
                    }
                    
                    // Determine test result
                    let testResult = 'UNKNOWN';
                    let testPassed = false;
                    
                    if (verification.rowCount === pageSize) {
                        testResult = '✅ PASS';
                        testPassed = true;
                        console.log(`\n${testResult}: Exactly ${pageSize} rows displayed as expected`);
                    } else if (verification.rowCount < pageSize) {
                        testResult = '⚠️  WARNING';
                        testPassed = true; // This is acceptable (last page or fewer total items)
                        console.log(`\n${testResult}: Found ${verification.rowCount} rows (likely last page or fewer total items available)`);
                    } else {
                        testResult = '❌ FAIL';
                        testPassed = false;
                        console.log(`\n${testResult}: Expected ${pageSize} rows but found ${verification.rowCount}`);
                    }
                    
                    // Store results
                    results.push({
                        pageSize,
                        expectedRows: pageSize,
                        actualRows: verification.rowCount,
                        selectedValue: verification.selectedValue,
                        testResult,
                        testPassed
                    });
                    
                } catch (error) {
                    console.log(`❌ ERROR testing ${pageSize} items per page:`, error.message);
                    results.push({
                        pageSize,
                        expectedRows: pageSize,
                        actualRows: 0,
                        selectedValue: null,
                        testResult: '❌ ERROR',
                        testPassed: false,
                        error: error.message
                    });
                }
                
                // Small delay between tests
                await new Promise(r => setTimeout(r, 1000));
            }
            
            // Print summary
            console.log(`\n${'='.repeat(60)}`);
            console.log(`TEST SUMMARY`);
            console.log(`${'='.repeat(60)}\n`);
            
            console.table(results);
            
            const passedTests = results.filter(r => r.testPassed).length;
            const totalTests = results.length;
            
            console.log(`\nTotal Tests: ${totalTests}`);
            console.log(`Passed: ${passedTests}`);
            console.log(`Failed: ${totalTests - passedTests}`);
            console.log(`Success Rate: ${((passedTests / totalTests) * 100).toFixed(2)}%\n`);
            
            return results;
        }

        // Run the test
        await testItemsPerPage();


        //---------- OPPONENT CONFERENCES ---------


            async function testOpponentConferencesFromResults() {
                console.log('Starting Opponent Conference Filter Test...\n');

                console.log('Starting Opponent Conference Filter Test...\n');
                
                // Step 0: Set items per page to 100
                console.log('Step 0: Setting items per page to 100...\n');
                
                try {
                    // Find and click the items per page dropdown
                    await page.evaluate(() => {
                        const select = document.querySelector('select');
                        if (select) {
                            select.value = '100';
                            select.dispatchEvent(new Event('change', { bubbles: true }));
                        }
                    });
                    
                    console.log('  Waiting for page to reload with 100 items...');
                    await new Promise(r => setTimeout(r, 1000));
                    
                    // Verify it was set
                    const currentPageSize = await page.evaluate(() => {
                        const select = document.querySelector('select');
                        return select ? select.value : null;
                    });
                    
                    console.log(`  ✅ Items per page set to: ${currentPageSize}\n`);
                    
                } catch (error) {
                    console.log(`  ⚠️  Warning: Could not set items per page - ${error.message}\n`);
                }
                
                // Step 1: Scan all pages to collect unique conferences from the results
                console.log('Step 1: Scanning all pages to collect conferences from results...\n');
                
                const conferencesInResults = new Set();
                let currentPage = 1;
                let hasMorePages = true;
                
                while (hasMorePages) {
                    console.log(`Scanning page ${currentPage}...`);
                    
                    // Extract conferences from current page
                    const conferencesOnPage = await page.evaluate(() => {
                        const conferences = [];
                        
                        // Find OPP CONF column index
                        const headers = Array.from(document.querySelectorAll('thead th'));
                        const oppConfIndex = headers.findIndex(h => h.textContent.trim() === 'OPP CONF');
                        
                        if (oppConfIndex === -1) {
                            return { error: 'OPP CONF column not found' };
                        }
                        
                        const rows = document.querySelectorAll('tbody tr');
                        
                        rows.forEach(row => {
                            const cells = row.querySelectorAll('td');
                            if (cells[oppConfIndex]) {
                                const conference = cells[oppConfIndex].textContent.trim();
                                if (conference) {
                                    conferences.push(conference);
                                }
                            }
                        });
                        
                        return { conferences, oppConfIndex };
                    });
                    
                    if (conferencesOnPage.error) {
                        console.log(`❌ Error: ${conferencesOnPage.error}`);
                        break;
                    }
                    
                    conferencesOnPage.conferences.forEach(conf => conferencesInResults.add(conf));
                    console.log(`  Found ${conferencesOnPage.conferences.length} entries, ${conferencesInResults.size} unique conferences so far`);
                    
                    // Check if there's a next page
                    const nextPageInfo = await page.evaluate(() => {
                        const buttons = Array.from(document.querySelectorAll('.pagination button, button'));
                        const nextButton = buttons.find(btn => btn.textContent.trim() === '>');
                        
                        if (nextButton) {
                            return {
                                exists: true,
                                disabled: nextButton.disabled || nextButton.hasAttribute('disabled')
                            };
                        }
                        
                        return { exists: false, disabled: true };
                    });
                    
                    if (nextPageInfo.exists && !nextPageInfo.disabled) {
                        console.log('  Navigating to next page...');
                        await page.evaluate(() => {
                            const buttons = Array.from(document.querySelectorAll('button'));
                            const nextButton = buttons.find(btn => btn.textContent.trim() === '>');
                            if (nextButton) nextButton.click();
                        });
                        await new Promise(r => setTimeout(r, 1500));
                        currentPage++;
                    } else {
                        hasMorePages = false;
                    }
                }
                
                console.log(`\n✅ Scan complete!`);
                console.log(`Total pages scanned: ${currentPage}`);
                console.log(`Unique conferences found in results: ${conferencesInResults.size}`);
                console.log('Conferences:', Array.from(conferencesInResults).sort());
                
                // Step 2: Navigate back to page 1
                if (currentPage > 1) {
                    console.log('\nNavigating back to page 1...');
                    await page.evaluate(() => {
                        const buttons = Array.from(document.querySelectorAll('.pagination button, button'));
                        const firstPageButton = buttons.find(btn => btn.textContent.trim() === '1');
                        if (firstPageButton) {
                            firstPageButton.click();
                        }
                    });
                    await new Promise(r => setTimeout(r, 1500));
                }
                
                // Step 3: Test each conference that was found in the results
                console.log('\n' + '='.repeat(80));
                console.log('Step 2: Testing each conference found in results');
                console.log('='.repeat(80) + '\n');
                
                const testResults = [];
                const conferencesToTest = Array.from(conferencesInResults).sort();
                
                for (let i = 0; i < conferencesToTest.length; i++) {
                    const conference = conferencesToTest[i];
                    console.log(`\n[${i + 1}/${conferencesToTest.length}] Testing: "${conference}"`);
                    console.log('-'.repeat(60));
                    
                    try {
                        // Open the dropdown
                        console.log('1. Opening Opponent Conference dropdown...');
                        await page.evaluate(() => {
                            const allDivs = Array.from(document.querySelectorAll('div'));
                            const oppConfDiv = allDivs.find(div => {
                                const pTag = div.querySelector('p');
                                return pTag && pTag.textContent.trim() === 'Opponent Conference';
                            });
                            
                            if (oppConfDiv) {
                                const button = oppConfDiv.querySelector('button');
                                if (button) button.click();
                            }
                        });
                        
                        await new Promise(r => setTimeout(r, 1000));
                        
                        // Select the conference
                        console.log(`2. Selecting "${conference}"...`);
                        const selectionResult = await page.evaluate((confName) => {
                            const listItems = document.querySelectorAll('li');
                            
                            for (const item of listItems) {
                                const label = item.querySelector('label');
                                const checkbox = item.querySelector('input[type="checkbox"]');
                                
                                if (label && checkbox) {
                                    const labelText = label.textContent.trim();
                                    
                                    if (labelText === confName) {
                                        checkbox.click();
                                        
                                        return new Promise(resolve => {
                                            setTimeout(() => {
                                                resolve({
                                                    found: true,
                                                    checked: checkbox.checked,
                                                    labelText: labelText
                                                });
                                            }, 300);
                                        });
                                    }
                                }
                            }
                            
                            return Promise.resolve({ found: false });
                        }, conference);
                        
                        console.log(`   Selection result:`, selectionResult);
                        
                        if (!selectionResult.found) {
                            console.log(`   ❌ Could not find "${conference}" in filter dropdown`);
                            testResults.push({
                                conference,
                                status: 'ERROR',
                                message: 'Conference not found in filter dropdown'
                            });
                            await page.keyboard.press('Escape');
                            continue;
                        }
                        
                        if (!selectionResult.checked) {
                            console.log(`   ⚠️  Checkbox not checked after click`);
                        } else {
                            console.log(`   ✅ Successfully selected`);
                        }
                        
                        await new Promise(r => setTimeout(r, 1000));
                        
                        // Close dropdown
                        console.log('3. Closing dropdown...');
                        await page.keyboard.press('Escape');
                        await new Promise(r => setTimeout(r, 800));
                        
                        // Apply filters
                        console.log('4. Applying filters...');
                        await page.evaluate(() => {
                            const buttons = Array.from(document.querySelectorAll('button'));
                            const applyButton = buttons.find(btn => 
                                btn.textContent.trim() === 'Apply filters'
                            );
                            if (applyButton) applyButton.click();
                        });
                        
                        await new Promise(r => setTimeout(r, 1500));
                        
                        // Verify results across all pages
                        console.log('5. Verifying results across all pages...');
                        let totalRowsAll = 0;
                        let matchingRowsAll = 0;
                        let nonMatchingRowsAll = 0;
                        const foundConferencesAll = new Set();
                        let verifyPage = 1;
                        let hasMoreVerifyPages = true;
                        
                        while (hasMoreVerifyPages) {
                            const verification = await page.evaluate((expectedConf) => {
                                const headers = Array.from(document.querySelectorAll('thead th'));
                                const oppConfIndex = headers.findIndex(h => h.textContent.trim() === 'OPP CONF');
                                
                                if (oppConfIndex === -1) {
                                    return { error: 'OPP CONF column not found' };
                                }
                                
                                const rows = document.querySelectorAll('tbody tr');
                                
                                if (rows.length === 0) {
                                    return { noResults: true, totalRows: 0 };
                                }
                                
                                let matching = 0;
                                let nonMatching = 0;
                                const foundConfs = new Set();
                                const sampleNonMatching = [];
                                
                                rows.forEach((row, idx) => {
                                    const cells = row.querySelectorAll('td');
                                    if (cells[oppConfIndex]) {
                                        const actualConf = cells[oppConfIndex].textContent.trim();
                                        foundConfs.add(actualConf);
                                        
                                        if (actualConf === expectedConf) {
                                            matching++;
                                        } else {
                                            nonMatching++;
                                            if (sampleNonMatching.length < 3) {
                                                const playerName = cells[1]?.textContent.trim() || 'N/A';
                                                sampleNonMatching.push({
                                                    player: playerName,
                                                    conference: actualConf
                                                });
                                            }
                                        }
                                    }
                                });
                                
                                return {
                                    totalRows: rows.length,
                                    matchingRows: matching,
                                    nonMatchingRows: nonMatching,
                                    foundConferences: Array.from(foundConfs),
                                    sampleNonMatching
                                };
                            }, conference);
                            
                            if (verification.error) {
                                console.log(`   ❌ Error on page ${verifyPage}: ${verification.error}`);
                                break;
                            }
                            
                            totalRowsAll += verification.totalRows;
                            matchingRowsAll += verification.matchingRows;
                            nonMatchingRowsAll += verification.nonMatchingRows;
                            verification.foundConferences.forEach(c => foundConferencesAll.add(c));
                            
                            console.log(`   Page ${verifyPage}: ${verification.matchingRows}/${verification.totalRows} matching`);
                            
                            if (verification.sampleNonMatching?.length > 0) {
                                console.log(`   ⚠️  Non-matching samples on page ${verifyPage}:`, verification.sampleNonMatching);
                            }
                            
                            // Check for next page
                            const nextPageInfo = await page.evaluate(() => {
                                const buttons = Array.from(document.querySelectorAll('button'));
                                const nextButton = buttons.find(btn => btn.textContent.trim() === '>');
                                return {
                                    exists: nextButton !== undefined,
                                    disabled: nextButton ? (nextButton.disabled || nextButton.hasAttribute('disabled')) : true
                                };
                            });
                            
                            if (nextPageInfo.exists && !nextPageInfo.disabled) {
                                await page.evaluate(() => {
                                    const buttons = Array.from(document.querySelectorAll('button'));
                                    const nextButton = buttons.find(btn => btn.textContent.trim() === '>');
                                    if (nextButton) nextButton.click();
                                });
                                await new Promise(r => setTimeout(r, 2000));
                                verifyPage++;
                            } else {
                                hasMoreVerifyPages = false;
                            }
                        }
                        
                        console.log(`   Total across ${verifyPage} page(s): ${matchingRowsAll}/${totalRowsAll} matching`);
                        console.log(`   Found conferences: ${Array.from(foundConferencesAll).join(', ')}`);
                        
                        const testPassed = matchingRowsAll > 0 && nonMatchingRowsAll === 0;
                        
                        if (testPassed) {
                            console.log(`   ✅ PASS: All ${matchingRowsAll} results match "${conference}"`);
                        } else if (matchingRowsAll === 0) {
                            console.log(`   ❌ FAIL: No matching results found (filter didn't work)`);
                        } else {
                            console.log(`   ❌ FAIL: Found ${nonMatchingRowsAll} non-matching results`);
                        }
                        
                        testResults.push({
                            conference,
                            status: testPassed ? 'PASS' : 'FAIL',
                            totalRows: totalRowsAll,
                            matchingRows: matchingRowsAll,
                            nonMatchingRows: nonMatchingRowsAll,
                            pagesChecked: verifyPage,
                            foundConferences: Array.from(foundConferencesAll)
                        });
                        
                        // Close modal
                        console.log("Selecting x ...");
                        await page.locator('::-p-text(×)').click();
                        await new Promise(r => setTimeout(r, 1000));
                        
                        
                    } catch (error) {
                        console.log(`   ❌ ERROR: ${error.message}`);
                        testResults.push({
                            conference,
                            status: 'ERROR',
                            error: error.message
                        });
                    }
                    
                    await new Promise(r => setTimeout(r, 1000));
                }
                
                // Print summary
                console.log('\n' + '='.repeat(80));
                console.log('TEST SUMMARY');
                console.log('='.repeat(80) + '\n');
                
                console.table(testResults.map(r => ({
                    Conference: r.conference,
                    Status: r.status,
                    'Total Rows': r.totalRows || 0,
                    'Matching': r.matchingRows || 0,
                    'Non-Matching': r.nonMatchingRows || 0,
                    'Pages Checked': r.pagesChecked || 0
                })));
                
                const passed = testResults.filter(r => r.status === 'PASS').length;
                const failed = testResults.filter(r => r.status === 'FAIL').length;
                const errors = testResults.filter(r => r.status === 'ERROR').length;
                
                console.log(`\n✅ Passed: ${passed}/${testResults.length}`);
                console.log(`❌ Failed: ${failed}/${testResults.length}`);
                console.log(`🔴 Errors: ${errors}/${testResults.length}`);
                console.log(`Success Rate: ${((passed / testResults.length) * 100).toFixed(2)}%\n`);
                
                // Show failed tests
                const failedTests = testResults.filter(r => r.status === 'FAIL');
                if (failedTests.length > 0) {
                    console.log('\n' + '='.repeat(80));
                    console.log('FAILED TESTS DETAILS');
                    console.log('='.repeat(80));
                    failedTests.forEach(test => {
                        console.log(`\n"${test.conference}":`);
                        console.log(`  Expected only: ${test.conference}`);
                        console.log(`  But also found: ${test.foundConferences.filter(c => c !== test.conference).join(', ')}`);
                    });
                }
                
                return testResults;
            }

            // Run the test
            await testOpponentConferencesFromResults();


        //---------- OPPONENTS ---------


        async function testOpponentsFromResults() {
            console.log('Starting Opponent Teams Filter Test...\n');
            
            // Step 0: Set items per page to 100
            console.log('Step 0: Setting items per page to 100...\n');
            
            try {
                // Find and click the items per page dropdown
                await page.evaluate(() => {
                    const select = document.querySelector('select');
                    if (select) {
                        select.value = '100';
                        select.dispatchEvent(new Event('change', { bubbles: true }));
                    }
                });
                
                console.log('  Waiting for page to reload with 100 items...');
                await new Promise(r => setTimeout(r, 3000));
                
                // Verify it was set
                const currentPageSize = await page.evaluate(() => {
                    const select = document.querySelector('select');
                    return select ? select.value : null;
                });
                
                console.log(`  ✅ Items per page set to: ${currentPageSize}\n`);
                
            } catch (error) {
                console.log(`  ⚠️  Warning: Could not set items per page - ${error.message}\n`);
            }
            
            // Step 1: Scan all pages to collect unique opponents from the results
            console.log('Step 1: Scanning all pages to collect opponents from results...\n');
            
            const opponentsInResults = new Set();
            let currentPage = 1;
            let hasMorePages = true;
            
            while (hasMorePages) {
                console.log(`Scanning page ${currentPage}...`);
                
                // Extract opponents from current page
                const opponentsOnPage = await page.evaluate(() => {
                    const opponents = [];
                    
                    // Find OPP column index
                    const headers = Array.from(document.querySelectorAll('thead th'));
                    const oppIndex = headers.findIndex(h => h.textContent.trim() === 'OPP');
                    
                    if (oppIndex === -1) {
                        return { error: 'OPP column not found' };
                    }
                    
                    const rows = document.querySelectorAll('tbody tr');
                    
                    rows.forEach(row => {
                        const cells = row.querySelectorAll('td');
                        if (cells[oppIndex]) {
                            const opponent = cells[oppIndex].textContent.trim();
                            if (opponent) {
                                opponents.push(opponent);
                            }
                        }
                    });
                    
                    return { opponents, oppIndex, rowCount: rows.length };
                });
                
                if (opponentsOnPage.error) {
                    console.log(`❌ Error: ${opponentsOnPage.error}`);
                    break;
                }
                
                opponentsOnPage.opponents.forEach(opp => opponentsInResults.add(opp));
                console.log(`  Found ${opponentsOnPage.rowCount} rows with ${opponentsOnPage.opponents.length} entries`);
                console.log(`  ${opponentsInResults.size} unique opponents so far`);
                
                // Check if there's a next page
                const nextPageInfo = await page.evaluate(() => {
                    const buttons = Array.from(document.querySelectorAll('.pagination button, button'));
                    const nextButton = buttons.find(btn => btn.textContent.trim() === '>');
                    
                    if (nextButton) {
                        return {
                            exists: true,
                            disabled: nextButton.disabled || nextButton.hasAttribute('disabled')
                        };
                    }
                    
                    return { exists: false, disabled: true };
                });
                
                if (nextPageInfo.exists && !nextPageInfo.disabled) {
                    console.log('  Navigating to next page...');
                    await page.evaluate(() => {
                        const buttons = Array.from(document.querySelectorAll('button'));
                        const nextButton = buttons.find(btn => btn.textContent.trim() === '>');
                        if (nextButton) nextButton.click();
                    });
                    await new Promise(r => setTimeout(r, 2500));
                    currentPage++;
                } else {
                    hasMorePages = false;
                }
            }
            
            console.log(`\n✅ Scan complete!`);
            console.log(`Total pages scanned: ${currentPage}`);
            console.log(`Unique opponents found in results: ${opponentsInResults.size}`);
            console.log('Opponents:', Array.from(opponentsInResults).sort());
            
            // Step 2: Navigate back to page 1
            if (currentPage > 1) {
                console.log('\nNavigating back to page 1...');
                await page.evaluate(() => {
                    const buttons = Array.from(document.querySelectorAll('.pagination button, button'));
                    const firstPageButton = buttons.find(btn => btn.textContent.trim() === '1');
                    if (firstPageButton) {
                        firstPageButton.click();
                    }
                });
                await new Promise(r => setTimeout(r, 1500));
            }
            
            // Step 3: Test each opponent that was found in the results
            console.log('\n' + '='.repeat(80));
            console.log('Step 2: Testing each opponent found in results');
            console.log('='.repeat(80) + '\n');
            
            const testResults = [];
            const opponentsToTest = Array.from(opponentsInResults).sort();
            
            for (let i = 0; i < opponentsToTest.length; i++) {
                const opponent = opponentsToTest[i];
                console.log(`\n[${i + 1}/${opponentsToTest.length}] Testing: "${opponent}"`);
                console.log('-'.repeat(60));
                
                try {
                    // Open the dropdown
                    console.log('1. Opening Opponents dropdown...');
                    await page.evaluate(() => {
                        const allDivs = Array.from(document.querySelectorAll('div'));
                        const oppDiv = allDivs.find(div => {
                            const pTag = div.querySelector('p');
                            return pTag && pTag.textContent.trim() === 'Opponents';
                        });
                        
                        if (oppDiv) {
                            const button = oppDiv.querySelector('button');
                            if (button) button.click();
                        }
                    });
                    
                    await new Promise(r => setTimeout(r, 1000));
                    
                    // Select the opponent
                    console.log(`2. Selecting "${opponent}"...`);
                    const selectionResult = await page.evaluate((oppName) => {
                        const listItems = document.querySelectorAll('li');
                        
                        for (const item of listItems) {
                            const label = item.querySelector('label');
                            const checkbox = item.querySelector('input[type="checkbox"]');
                            
                            if (label && checkbox) {
                                const labelText = label.textContent.trim();
                                
                                if (labelText === oppName) {
                                    checkbox.click();
                                    
                                    return new Promise(resolve => {
                                        setTimeout(() => {
                                            resolve({
                                                found: true,
                                                checked: checkbox.checked,
                                                labelText: labelText
                                            });
                                        }, 300);
                                    });
                                }
                            }
                        }
                        
                        return Promise.resolve({ found: false });
                    }, opponent);
                    
                    console.log(`   Selection result:`, selectionResult);
                    
                    if (!selectionResult.found) {
                        console.log(`   ❌ Could not find "${opponent}" in filter dropdown`);
                        testResults.push({
                            opponent,
                            status: 'ERROR',
                            message: 'Opponent not found in filter dropdown'
                        });
                        await page.keyboard.press('Escape');
                        continue;
                    }
                    
                    if (!selectionResult.checked) {
                        console.log(`   ⚠️  Checkbox not checked after click`);
                    } else {
                        console.log(`   ✅ Successfully selected`);
                    }
                    
                    await new Promise(r => setTimeout(r, 1000));
                    
                    // Close dropdown
                    console.log('3. Closing dropdown...');
                    await page.keyboard.press('Escape');
                    await new Promise(r => setTimeout(r, 800));
                    
                    // Apply filters
                    console.log('4. Applying filters...');
                    await page.evaluate(() => {
                        const buttons = Array.from(document.querySelectorAll('button'));
                        const applyButton = buttons.find(btn => 
                            btn.textContent.trim() === 'Apply filters'
                        );
                        if (applyButton) applyButton.click();
                    });
                    
                    await new Promise(r => setTimeout(r, 1500));
                    
                    // Verify results across all pages
                    console.log('5. Verifying results across all pages...');
                    let totalRowsAll = 0;
                    let matchingRowsAll = 0;
                    let nonMatchingRowsAll = 0;
                    const foundOpponentsAll = new Set();
                    let verifyPage = 1;
                    let hasMoreVerifyPages = true;
                    
                    while (hasMoreVerifyPages) {
                        const verification = await page.evaluate((expectedOpp) => {
                            const headers = Array.from(document.querySelectorAll('thead th'));
                            const oppIndex = headers.findIndex(h => h.textContent.trim() === 'OPP');
                            
                            if (oppIndex === -1) {
                                return { error: 'OPP column not found' };
                            }
                            
                            const rows = document.querySelectorAll('tbody tr');
                            
                            if (rows.length === 0) {
                                return { noResults: true, totalRows: 0 };
                            }
                            
                            let matching = 0;
                            let nonMatching = 0;
                            const foundOpps = new Set();
                            const sampleNonMatching = [];
                            
                            rows.forEach((row, idx) => {
                                const cells = row.querySelectorAll('td');
                                if (cells[oppIndex]) {
                                    const actualOpp = cells[oppIndex].textContent.trim();
                                    foundOpps.add(actualOpp);
                                    
                                    if (actualOpp === expectedOpp) {
                                        matching++;
                                    } else {
                                        nonMatching++;
                                        if (sampleNonMatching.length < 3) {
                                            const playerName = cells[1]?.textContent.trim() || 'N/A';
                                            sampleNonMatching.push({
                                                player: playerName,
                                                opponent: actualOpp
                                            });
                                        }
                                    }
                                }
                            });
                            
                            return {
                                totalRows: rows.length,
                                matchingRows: matching,
                                nonMatchingRows: nonMatching,
                                foundOpponents: Array.from(foundOpps),
                                sampleNonMatching
                            };
                        }, opponent);
                        
                        if (verification.error) {
                            console.log(`   ❌ Error on page ${verifyPage}: ${verification.error}`);
                            break;
                        }
                        
                        totalRowsAll += verification.totalRows;
                        matchingRowsAll += verification.matchingRows;
                        nonMatchingRowsAll += verification.nonMatchingRows;
                        verification.foundOpponents.forEach(o => foundOpponentsAll.add(o));
                        
                        console.log(`   Page ${verifyPage}: ${verification.matchingRows}/${verification.totalRows} matching`);
                        
                        if (verification.sampleNonMatching?.length > 0) {
                            console.log(`   ⚠️  Non-matching samples on page ${verifyPage}:`, verification.sampleNonMatching);
                        }
                        
                        // Check for next page
                        const nextPageInfo = await page.evaluate(() => {
                            const buttons = Array.from(document.querySelectorAll('button'));
                            const nextButton = buttons.find(btn => btn.textContent.trim() === '>');
                            return {
                                exists: nextButton !== undefined,
                                disabled: nextButton ? (nextButton.disabled || nextButton.hasAttribute('disabled')) : true
                            };
                        });
                        
                        if (nextPageInfo.exists && !nextPageInfo.disabled) {
                            await page.evaluate(() => {
                                const buttons = Array.from(document.querySelectorAll('button'));
                                const nextButton = buttons.find(btn => btn.textContent.trim() === '>');
                                if (nextButton) nextButton.click();
                            });
                            await new Promise(r => setTimeout(r, 2000));
                            verifyPage++;
                        } else {
                            hasMoreVerifyPages = false;
                        }
                    }
                    
                    console.log(`   Total across ${verifyPage} page(s): ${matchingRowsAll}/${totalRowsAll} matching`);
                    console.log(`   Found opponents: ${Array.from(foundOpponentsAll).join(', ')}`);
                    
                    const testPassed = matchingRowsAll > 0 && nonMatchingRowsAll === 0;
                    
                    if (testPassed) {
                        console.log(`   ✅ PASS: All ${matchingRowsAll} results match "${opponent}"`);
                    } else if (matchingRowsAll === 0) {
                        console.log(`   ❌ FAIL: No matching results found (filter didn't work)`);
                    } else {
                        console.log(`   ❌ FAIL: Found ${nonMatchingRowsAll} non-matching results`);
                    }
                    
                    testResults.push({
                        opponent,
                        status: testPassed ? 'PASS' : 'FAIL',
                        totalRows: totalRowsAll,
                        matchingRows: matchingRowsAll,
                        nonMatchingRows: nonMatchingRowsAll,
                        pagesChecked: verifyPage,
                        foundOpponents: Array.from(foundOpponentsAll)
                    });
                    
                    // Close modal
                    console.log("Selecting x ...");
                    await page.locator('::-p-text(×)').click();
                    await new Promise(r => setTimeout(r, 1000));
                    
                } catch (error) {
                    console.log(`   ❌ ERROR: ${error.message}`);
                    testResults.push({
                        opponent,
                        status: 'ERROR',
                        error: error.message
                    });
                }
                
                await new Promise(r => setTimeout(r, 1000));
            }
            
            // Print summary
            console.log('\n' + '='.repeat(80));
            console.log('TEST SUMMARY');
            console.log('='.repeat(80) + '\n');
            
            console.table(testResults.map(r => ({
                Opponent: r.opponent,
                Status: r.status,
                'Total Rows': r.totalRows || 0,
                'Matching': r.matchingRows || 0,
                'Non-Matching': r.nonMatchingRows || 0,
                'Pages Checked': r.pagesChecked || 0
            })));
            
            const passed = testResults.filter(r => r.status === 'PASS').length;
            const failed = testResults.filter(r => r.status === 'FAIL').length;
            const errors = testResults.filter(r => r.status === 'ERROR').length;
            
            console.log(`\n✅ Passed: ${passed}/${testResults.length}`);
            console.log(`❌ Failed: ${failed}/${testResults.length}`);
            console.log(`🔴 Errors: ${errors}/${testResults.length}`);
            console.log(`Success Rate: ${((passed / testResults.length) * 100).toFixed(2)}%\n`);
            
            // Show failed tests
            const failedTests = testResults.filter(r => r.status === 'FAIL');
            if (failedTests.length > 0) {
                console.log('\n' + '='.repeat(80));
                console.log('FAILED TESTS DETAILS');
                console.log('='.repeat(80));
                failedTests.forEach(test => {
                    console.log(`\n"${test.opponent}":`);
                    console.log(`  Expected only: ${test.opponent}`);
                    console.log(`  But also found: ${test.foundOpponents.filter(o => o !== test.opponent).join(', ')}`);
                });
            }
            
            return testResults;
        }
        // Run the test
        await testOpponentsFromResults();


        //---------- COLUMN SORTING ---------

        async function testColumnSorting() {
            console.log('Starting Column Sorting Test...\n');
            
            const wait = (ms) => new Promise(r => setTimeout(r, ms));
            
            // Get all sortable columns
            const columns = await page.evaluate(() => {
                const headers = Array.from(document.querySelectorAll('thead th'));
                return headers
                    .map((header, index) => ({
                        name: header.textContent.trim(),
                        index: index
                    }))
                    .filter(col => col.name && col.name !== 'ID');
            });
            
            console.log(`Testing ${columns.length} columns...\n`);
            
            const testResults = [];
            
            for (const column of columns) {
                try {
                    // Test Ascending
                    await page.evaluate((colIndex) => {
                        const header = document.querySelectorAll('thead th')[colIndex];
                        const svg = header.querySelector('svg');
                        if (svg) {
                            svg.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
                        } else {
                            header.click();
                        }
                    }, column.index);
                    
                    await wait(3000);
                    
                    const ascResult = await page.evaluate((colIndex) => {
                        const values = Array.from(document.querySelectorAll('tbody tr'))
                            .map(row => row.querySelectorAll('td')[colIndex]?.textContent.trim())
                            .filter(v => v && v !== '-');
                        
                        const isSorted = values.every((val, idx) => {
                            if (idx === 0) return true;
                            const prev = values[idx - 1];
                            const curr = val;
                            
                            const prevNum = parseFloat(prev.replace(/[^0-9.-]/g, ''));
                            const currNum = parseFloat(curr.replace(/[^0-9.-]/g, ''));
                            
                            if (!isNaN(prevNum) && !isNaN(currNum)) {
                                return prevNum <= currNum;
                            }
                            
                            const prevDate = new Date(prev);
                            const currDate = new Date(curr);
                            
                            if (!isNaN(prevDate.getTime()) && !isNaN(currDate.getTime())) {
                                return prevDate <= currDate;
                            }
                            
                            return prev.toLowerCase() <= curr.toLowerCase();
                        });
                        
                        return { isSorted, first: values[0], last: values[values.length - 1] };
                    }, column.index);
                    
                    // Test Descending - Click the DOWN arrow specifically
                    await page.evaluate((colIndex) => {
                        const header = document.querySelectorAll('thead th')[colIndex];
                        const svgs = header.querySelectorAll('svg');
                        
                        // Find the DOWN arrow (second SVG or the one with downward path)
                        let downArrow = null;
                        svgs.forEach(svg => {
                            const path = svg.querySelector('path');
                            if (path && path.getAttribute('d') === 'M4 6L0 0h8L4 6z') {
                                downArrow = svg;
                            }
                        });
                        
                        if (downArrow) {
                            downArrow.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
                        } else if (svgs.length > 1) {
                            // Fallback: click second SVG (usually the down arrow)
                            svgs[1].dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
                        } else {
                            // Last resort: click header twice
                            header.click();
                        }
                    }, column.index);

                    await wait(3000);

                    const descResult = await page.evaluate((colIndex) => {
                        const values = Array.from(document.querySelectorAll('tbody tr'))
                            .map(row => row.querySelectorAll('td')[colIndex]?.textContent.trim())
                            .filter(v => v && v !== '-');
                        
                        const isSorted = values.every((val, idx) => {
                            if (idx === 0) return true;
                            const prev = values[idx - 1];
                            const curr = val;
                            
                            const prevNum = parseFloat(prev.replace(/[^0-9.-]/g, ''));
                            const currNum = parseFloat(curr.replace(/[^0-9.-]/g, ''));
                            
                            if (!isNaN(prevNum) && !isNaN(currNum)) {
                                return prevNum >= currNum;
                            }
                            
                            const prevDate = new Date(prev);
                            const currDate = new Date(curr);
                            
                            if (!isNaN(prevDate.getTime()) && !isNaN(currDate.getTime())) {
                                return prevDate >= currDate;
                            }
                            
                            return prev.toLowerCase() >= curr.toLowerCase();
                        });
                        
                        return { isSorted, first: values[0], last: values[values.length - 1] };
                    }, column.index);
                    
        /*            // Reset sort (click once more)
                    await page.evaluate((colIndex) => {
                        const header = document.querySelectorAll('thead th')[colIndex];
                        const svg = header.querySelector('svg');
                        if (svg) {
                            svg.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
                        }
                    }, column.index);

        */
                    await wait(1000);         

                    const bothPassed = ascResult.isSorted && descResult.isSorted;
                    
                    testResults.push({
                        column: column.name,
                        status: bothPassed ? 'PASS' : (ascResult.isSorted || descResult.isSorted ? 'PARTIAL' : 'FAIL'),
                        ascending: ascResult.isSorted ? '✅' : '❌',
                        descending: descResult.isSorted ? '✅' : '❌'
                    });
                    
                } catch (error) {
                    testResults.push({
                        column: column.name,
                        status: 'ERROR',
                        ascending: '❌',
                        descending: '❌'
                    });
                }
            }
            
            // Print summary
            console.log('\n' + '='.repeat(60));
            console.log('TEST SUMMARY');
            console.log('='.repeat(60) + '\n');
            
            console.table(testResults);
            
            const passed = testResults.filter(r => r.status === 'PASS').length;
            console.log(`\n✅ Passed: ${passed}/${testResults.length} (${((passed / testResults.length) * 100).toFixed(1)}%)\n`);
            
            return testResults;
        }

        await testColumnSorting();


    } catch (error) {
        console.error("❌ An error occurred during the automation:", error);
    } finally {
        // 3. Close the browser
        console.log("Waiting for 3 seconds before closing the browser...");
        await new Promise(r => setTimeout(r, 3000));
        await browser.close(); 
    }

    return dashboard;

}

await ResultScreen();

}


)();