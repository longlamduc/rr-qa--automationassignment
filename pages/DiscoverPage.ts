// pages/DiscoverPage.ts
import { Page, Locator } from "@playwright/test";

export class DiscoverPage {
  readonly page: Page;
  readonly searchInput: Locator;
  // readonly firstMovieCard: Locator;
  readonly firstMovieTitle: Locator;
  readonly nextPageButton: Locator;
  readonly movieGrid: Locator;

  constructor(page: Page) {
    this.page = page;
    // Locators based on the provided HTML
    this.searchInput = page.locator('input[name="search"]');
    // this.firstMovieCard = page
    //   .locator("div")
    //   .filter({ has: page.getByAltText("Movie Poster") })
    //   .first();
    // this.firstMovieTitle = this.firstMovieCard.locator('p').first();
    this.movieGrid = page.locator('.grid');
    this.firstMovieTitle = this.movieGrid.locator('div > p.text-blue-500.font-bold').first();
    this.nextPageButton = page.locator("li.next a");
  }

  async navigate() {
    await this.page.goto("https://tmdb-discover.surge.sh/");
  }

  async searchFor(title: string) {
    await this.searchInput.fill(title);
    await this.page.keyboard.press("Enter");
  }
}
