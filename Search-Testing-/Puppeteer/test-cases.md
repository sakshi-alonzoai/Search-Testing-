# Test Case Summary

This document outlines the automated end-to-end tests covered in the Puppeteer scripts.

## `login.js`

This script tests the functionality of the login page and the initial user onboarding flow.

-   **Forgot Password Link**: Verifies that clicking "Forgot Password" navigates to the password reset page.
-   **Back to Login**: Verifies that the "Back to Login" link on the password reset page returns the user to the login page.
-   **Sign Up Link**: Verifies that the "Sign Up" link navigates to the registration page.
-   **Back to Login from Sign Up**: Verifies that the link on the registration page returns the user to the login page.
-   **Help Link**: Checks that the "Help" link is functional.
-   **Successful Login**: Tests a valid user login with a correct username and password.
-   **Onboarding Wizard**: Tests the multi-step onboarding process that appears for new users, ensuring the user can click "Next" and "Finish" to complete it.

## `dashboard.js`

This script tests the main dashboard navigation and the full schedule view.

-   **Sport Navigation**: Cycles through the main sport navigation links to ensure they are clickable and load the respective dashboards for:
    -   Football
    -   Basketball (W)
    -   Basketball (M)
-   **Full Schedule**: Navigates to the "View Full Schedule" page.
-   **Game Card Navigation**: Clicks on each game card on the schedule that is not marked as "Upcoming" to ensure it navigates to the correct game details page.

## `gamedashboard.js`

This script tests the functionality within the game-specific dashboard.

-   **Navigate to Game Dashboard**: Performs a search and clicks on a game date from the results to enter a specific game's dashboard.
-   **Tab Navigation**: Verifies that the main tabs within the game dashboard are functional:
    -   **Player Stats**: Clicks the tab and discovers all available statistical categories.
    -   **Team Stats**: Clicks the tab.
    -   **Rosters**: Clicks the tab.

## `playerdashboard.js`

This script focuses on testing the detailed views within the player dashboard.

-   **Navigate to Player Dashboard**: Performs a search and clicks on a player's name to enter their dashboard.
-   **Player Statistics Tab**:
    -   Cycles through and applies every available "Season" filter.
    -   For each "Category" filter, it cycles through and applies every available "Substat" filter.
-   **Player Records Tab**:
    -   Navigates to the tab.
    -   Applies season filters.
-   **Season and Career Highs Tab**:
    -   Navigates to the tab.
    -   Cycles through all "Category" and "Substat" filter combinations.
-   **Player Game Log Tab**:
    -   Navigates to the tab.
    -   Applies season filters.
-   **Player Streaks Tab**:
    -   Navigates to the tab.

## `test.js`

This is a comprehensive script that tests the search results page, including filtering, pagination, and sorting.

-   **Initial Search**: Performs a search for "most points by opponent players against westconn".
-   **Static Filter Tests**: Applies and verifies the functionality of various single-select and multi-select filters:
    -   **Result**: "win", "loss"
    -   **Game Type**: "Regular", "Post Season"
    -   **Period Type**: "Regular", "Overtime"
    -   **Positions**: 'C', 'F', 'G', 'G/F'
    -   **Classes**: 'FRESHMAN', 'SOPHOMORE', 'JUNIOR', 'SENIOR'
-   **Pagination Test**:
    -   Tests the "items per page" functionality by selecting each option (5, 10, 20, 50, 100).
    -   Verifies that the number of rows displayed in the results table matches the selected page size.
-   **Dynamic Opponent Conference Filter Test**:
    -   Scans all pages of the search results to dynamically collect a list of all unique "Opponent Conferences".
    -   Iterates through the collected list, applies each conference as a filter, and verifies that every result row matches the selected conference.
-   **Dynamic Opponent Filter Test**:
    -   Scans all pages to collect a list of all unique "Opponents".
    -   Iterates through this list, applies each opponent as a filter, and verifies that every result row matches the selected opponent.
-   **Column Sorting Test**:
    -   Identifies all sortable columns in the results table.
    -   For each column, it tests both ascending and descending sort orders and verifies that the data is sorted correctly.
