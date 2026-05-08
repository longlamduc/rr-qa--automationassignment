import { test, expect } from "@playwright/test";
import { DiscoverPage } from "../pages/DiscoverPage";

test.describe("TMDB Discover App Tests", () => {
  let discoverPage: DiscoverPage;

  test.beforeEach(async ({ page }) => {
    discoverPage = new DiscoverPage(page);
    await discoverPage.navigate();
  });

  test("TC01: Should filter titles and validate Browser Network API", async ({
    page,
  }) => {
    // 1. LOGGING
    await test.step("Setup network interception", async () => {
      console.log("Setting up intercept for search API...");
    });

    // 2. BROWSER API ASSERTION
    const searchResponsePromise = page.waitForResponse(
      (response) =>
        response.url().includes("api.themoviedb.org/3/search/movie") &&
        response.status() === 200,
    );

    await test.step("Search for a specific title", async () => {
      await discoverPage.searchFor("Boys");
      console.log('Performed search for "The Boys"');
    });

    const response = await searchResponsePromise;

    await test.step("Assert network response and UI", async () => {
      // Assert the API returned success
      expect(response.ok()).toBeTruthy();

      // Assert the UI updated properly
      await expect(discoverPage.firstMovieTitle).toContainText("Boys");
      console.log("UI and Network assertions passed.");
    });
  });

  test("TC02: Direct navigation to slug causes 404 defect (Negative Test)", async ({
    page,
  }) => {
    console.log("Attempting to access /popular directly...");

    await page.goto("https://tmdb-discover.surge.sh/popular");

    const rootDivCount = await page.locator("#root").count();
    expect.soft(rootDivCount).toBe(0);

    // Assert the known defect: The Surge "page not found" UI is displayed
    const notFoundHeading = page.getByRole("heading", {
      name: "page not found",
    });

    // Soft assert ensures the test flags this, but can continue if you add more steps
    await expect.soft(notFoundHeading).toBeVisible();

    console.log(
      "Defect successfully caught: Direct navigation results in a 404 page.",
    );
  });
});
