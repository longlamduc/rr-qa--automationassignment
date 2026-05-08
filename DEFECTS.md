# Defect Report

### BUG-001: Direct Navigation to Route Slugs Fails
* **Environment:** Production (https://tmdb-discover.surge.sh)
* **Description:** When a user refreshes or navigates directly to a URL slug like `/popular` or `/trend`, the application fails to load the state correctly, resulting in a broken UI or blank screen.
* **Steps to Reproduce:**
  1. Open a browser.
  2. Enter `https://tmdb-discover.surge.sh/popular` in the address bar.
  3. Hit Enter.
* **Expected Result:** The application should load the 'Popular' view.
* **Actual Result:** The message "Page not found" is displayed

### BUG-002: Pagination Breaks on High Page Numbers
* **Environment:** Production (https://tmdb-discover.surge.sh)
* **Description:** When a user refreshes or navigates directly to the last page, the message "Something went wrong! Please try again later." is displayed
* **Steps to Reproduce:**
  1. Open a browser.
  2. Enter `https://tmdb-discover.surge.sh/popular` in the address bar.
  3. Hit Enter.
  4. Click on the last page number
* **Expected Result:** The movie list is reloaded to load the corresponding list of movie
* **Actual Result:** The message "Something went wrong! Please try again later." is displayed