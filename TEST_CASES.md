# Test Strategy & Cases

## Testing Strategy
Perform End-to-End (E2E) testing on the UI elements while verifying Browser Network APIs (XHR/Fetch) to ensure the frontend properly communicates with the backend.

## Test Cases

### TC01: Filter by Movie Title (Positive)
**Description:** Verify that a user can search for a specific movie.
* **Step 1:** Navigate to `https://tmdb-discover.surge.sh/`
* **Step 2:** Intercept the browser search API call.
* **Step 3:** Enter "The Boys" into the SEARCH input field.
* **Step 4:** Verify that the intercepted API call returns a 200 OK status.
* **Step 5:** Verify the UI displays a movie card with the title "The Boys".

### TC02: Direct URL Slug Navigation (Negative / Known Issue)
**Description:** Verify system behavior when directly accessing a category slug.
* **Step 1:** Directly navigate to `https://tmdb-discover.surge.sh/popular`
* **Step 2:** Observe the page rendering.
* **Expected:** Page loads correctly.

### TC03: Pagination Limits (Edge case)
**Description:** Verify behavior when navigating to the final pages of the application.
* **Step 1:** Navigate to the main page.
* **Step 2:** Click on the pagination element for page "11059".
* **Step 3:** Verify the page items are loaded correctly