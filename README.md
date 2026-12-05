# Family Trip Budget

An Azure lab app for one family holiday budget in AUD.

Set a trip name and budget, add or remove expenses, and see total spending, remaining money, overspending and category breakdowns. The same Microsoft account opens the saved trip on another browser.

**Prepared for our guided session on 2 December 2026. Azure deployment and hosted tests are pending.**

## Start here

- [Tonight's plan and current checkpoint](START-HERE.md)
- [Azure Portal walkthrough](docs/azure-portal-walkthrough.md)
- [Fix the Cosmos DB EUAP region error](docs/cosmos-region-fix.md)
- [Verification, screenshots and CV wording](docs/validation-and-portfolio.md)
- [GitHub steps for the end](docs/github-at-the-end.md)

Create and configure resources in Azure Portal. One short local PowerShell upload uses the Static Web Apps CLI. GitHub can wait until the app works. Keep the extracted project on your PC.

## Architecture

~~~mermaid
flowchart TD
  Browser["Family Trip Budget browser"] -->|HTTPS| SWA["Azure Static Web Apps Free"]
  SWA --> UI["HTML, CSS and JavaScript"]
  SWA --> Auth["Microsoft sign-in"]
  UI -->|Same-origin API| API["Managed Azure Functions API"]
  Auth -->|Platform identity| API
  API -->|Owner partition| Cosmos[("Cosmos DB for NoSQL")]
~~~

| Layer | Implementation |
| --- | --- |
| Website | Azure Static Web Apps Free; responsive HTML, CSS and JavaScript. |
| Sign-in | Built-in Microsoft Entra ID provider. No custom app registration is needed for this lab. |
| API | Managed Node.js 22 HTTP function; protected API route and server-side identity validation. |
| Database | Cosmos DB for NoSQL, database `tripbudget`, container `budgets`, partition key `/ownerId`. |
| Integrity | Integer cents; Cosmos ETags prevent a stale tab overwriting newer changes. |
| Deployment | Local upload tonight; optional GitHub repository and CI/CD afterwards. |

No VM, VPN gateway or separate Function App is needed. The current scope is one trip, AUD and at most 100 expenses per account. Shared family editing, currency conversion and receipt uploads are future extensions.

The API uses a Cosmos account key kept in Azure app settings. The public Cosmos endpoint remains key protected. Built-in Microsoft sign-in permits other Microsoft users to create their own separate demo budgets. This is a learning app for fictional data; a production version needs least-privilege workload identity, an explicit access policy and suitable network restrictions.

## Run on your PC

Install Node.js 22 LTS from [nodejs.org](https://nodejs.org/en/download), then run in the extracted project folder:

~~~powershell
node --test tests/budget.test.cjs
node tools/preview.cjs
~~~

Open http://127.0.0.1:8080 and select **Open local demo**. Stop with Ctrl+C. The preview has simulated sign-in and temporary memory storage; it does not validate Azure auth or persistence. No npm install is needed for the preview or API tests.

## Files

| Folder | Contents |
| --- | --- |
| src | Website and Static Web Apps routing/runtime configuration. |
| api | HTTP function and Cosmos REST adapter, with no external npm dependencies. |
| tools | Local preview and memory adapter. |
| tests | Identity, account separation, validation, ETag and Cosmos request checks. |
| infra | Optional Cosmos ARM template for Portal custom deployment. |
| docs | Walkthrough, troubleshooting, validation and portfolio notes. |

## Evidence status

Source prepared and local checks recorded in [preparation-checks.md](docs/preparation-checks.md). Azure resource state, sign-in, persistence and regional availability must be checked tonight. Do not claim the app has been deployed or tested in Azure until the hosted checklist passes.
## Project screenshots

### Saved budget and expense totals
![Saved budget dashboard](docs/screenshots/32-app-cents-totals-expense-saved.webp)

### Conflicting update protection
![Conflicting save message](docs/screenshots/34-app-concurrent-save-conflict-message.webp)
