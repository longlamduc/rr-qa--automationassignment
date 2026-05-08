# QA Automation Assignment

## Testing Strategy
I chose an End-to-End (E2E) testing strategy using **Playwright** with **TypeScript**. Playwright was chosen due to its robust handling of modern React apps, automatic waiting, built-in HTML reporting, and powerful network interception capabilities. 

## Design Patterns Used
* **Page Object Model (POM):** Used to abstract HTML locators and interactions away from the test logic (`/pages` directory).
* **Arrange-Act-Assert (AAA):** Used within the test blocks to maintain clear readability.

## Running the Tests
1. `npm install` to install dependencies.
2. `npx playwright install` to install browser binaries.
3. `npx playwright test` to execute the suite.
4. `npx playwright show-report` to view the generated HTML report.

## CI/CD Integration Approach
While not implemented to run actively on a server, I have included a GitHub Actions workflow (`.github/workflows/playwright.yml`). 
**Approach:**
1. **Trigger:** Set the pipeline to run on `push` and `pull_request` to the `main` branch.
2. **Environment:** Use an Ubuntu runner, install Node.js, and run `npm ci` followed by `npx playwright install --with-deps`.
3. **Execution:** Run `npx playwright test`.
4. **Artifacts:** Use the `actions/upload-artifact` action to save the `playwright-report/` folder. This ensures that HTML reports, screenshots, and videos of failed tests are available for download directly from the GitHub Actions UI.