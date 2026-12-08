# Family Trip Budget on Azure

![Family Trip Budget on Azure](./Azure_Family_Trip_Budget_Preview.png)

![ Microsoft Azure ](https://img.shields.io/badge/Microsoft%20Azure-0078D4) ![ Serverless ](https://img.shields.io/badge/Serverless-5C2D91) ![ Cosmos DB ](https://img.shields.io/badge/Cosmos%20DB-0078D4) ![ JavaScript ](https://img.shields.io/badge/JavaScript-B58B00)

## Related Azure projects

- [Sydney and Victoria Azure Infrastructure Lab](https://github.com/johnty980/azure-sydney-victoria-branch-lab)
- [Azure Container Apps Deployment and Rollback Lab](https://github.com/johnty980/azure-container-apps-lab)

## Project Overview


I built and deployed this Azure portfolio app to plan one family holiday budget in AUD. The app supports Microsoft sign-in, dated expenses, category totals and saved budget data in Cosmos DB. I tested decimal calculations and conflicting updates, and recorded the results below.

**Former deployment URL:** [https://happy-beach-08187531e.4.azurestaticapps.net](https://happy-beach-08187531e.4.azurestaticapps.net)

**Lab status:** completed. I removed the Azure resource group after testing. The former deployment URL is retained as part of the project record; the live demo is offline.

## Current status

| Item | Recorded result |
| --- | --- |
| Website and API upload | Production success, SWA CLI 2.1.0 |
| Money calculation | 3000.00 budget; 1780.50 spent; 1219.50 remaining |
| Data storage | Matching trip and expenses inspected in Cosmos Data Explorer |
| Conflict handling | Expected reload-before-saving message captured |
| Local tests | Six passed in the updated Windows project |
| Guest and reload checks | 401 request context and explicit browser read-back await confirmation |
| GitHub | Project source uploaded; documentation and screenshot gallery maintained here |
| CI/CD | Manual SWA CLI deployment; GitHub Actions not configured |
| Cleanup | Azure resource group removed after testing |

## Architecture

![Deployed architecture](docs/diagrams/02-deployed-design.svg)

The frontend uses Azure Static Web Apps Free. A managed Node 22 Functions API reads and writes Cosmos DB for NoSQL. Microsoft sign-in is provided at /.auth/login/aad. The API derives an owner partition from the platform identity, uses integer cents and applies revision checks for updates.

The Cosmos account uses West US 2, Free Tier opted in, one Manual 400 RU/s container, database tripbudget, container budgets and partition /ownerId. The reviewed Static Web App API/staging region is West US 2; its static frontend is global.

## Start with the documentation

- [Full project report](docs/Family_Trip_Budget_Project_Report.pdf)
- [Editable Word report](docs/Family_Trip_Budget_Project_Report.docx)
- [Five flowcharts in one PDF](docs/Family_Trip_Budget_Flowcharts.pdf)
- [12-step build and configuration workflow](docs/azure-portal-walkthrough.md)
- [Configuration register](docs/configuration-register.md)
- [Application function map](docs/function-map.md)
- [Validation results and limitations](docs/validation-and-portfolio.md)
- [Evidence index](docs/evidence-index.md)
- [Windows deployment and troubleshooting](docs/deployment-windows.md)
- [GitHub account and upload handover](docs/github-at-the-end.md)
- [CV and interview notes](docs/cv-and-interview.md)
- [Operations and cleanup](docs/operations-and-cleanup.md)

## Flowcharts

| Diagram | Purpose |
| --- | --- |
| [Initial design](docs/diagrams/01-initial-design.svg) | Intended relationship between browser, identity, website, API and database |
| [Deployed design](docs/diagrams/02-deployed-design.svg) | Recorded resource names, settings and deployment |
| [Resource configuration](docs/diagrams/03-resource-configuration-flow.svg) | Subscription to Production backend configuration |
| [Deploy, test and document](docs/diagrams/04-deploy-test-document-flow.svg) | Source upload, validation, evidence and GitHub handover |
| [Save function](docs/diagrams/05-budget-save-function-flow.svg) | Identity, input validation, owner partition and revision checks |

SVG, PNG and editable Graphviz DOT sources are included for each diagram.

## Local preview and tests

~~~powershell
node --test tests/budget.test.cjs
node tools/preview.cjs
~~~

Open http://127.0.0.1:8080 and choose Open local demo. Local sign-in is simulated and memory storage is temporary; it does not prove Azure persistence. Stop with Ctrl+C.

## Files and boundaries

src contains the frontend and SWA config; api contains the HTTP handler and Cosmos adapter; tests contains the six-test suite; tools contains local preview helpers; infra contains an optional account-only ARM template. The app source and tests are included alongside this documentation.

This is a learning workload using fictional data and a server-side Cosmos account key in backend environment settings. Built-in Microsoft sign-in is not restricted to a family-only allowlist. A production version would need a deliberate user access policy, least-privilege workload identity and suitable networking.

One trip, AUD and at most 100 expenses per account are implemented. Shared family editing, receipts, multiple currencies, multiple trips and GitHub Actions are not completed features.

## Screenshot gallery

All **29 reviewed screenshots** are displayed below. Five captures containing private account or document identifiers were excluded. The gaps in evidence numbering are intentional.

These screenshots record the lab as it was built and tested. Setup forms and intermediate selections are identified in their captions. They do not imply that the Azure resources are still running.

Jump to: [Resource group](#resource-group) · [Cosmos DB setup](#cosmos-db-setup) · [Created account and container](#created-cosmos-db-account-and-container) · [Static Web App setup](#static-web-app-setup) · [Backend settings](#backend-settings) · [Application and validation](#application-and-validation)

### Resource group

#### E01: Resource group overview

The resource group page during setup. The resource list is not populated in this capture.

![E01 - Resource group overview](docs/screenshots/01-resource-group-overview.webp)

### Cosmos DB setup

#### E02: Cosmos DB region options

The creation form shows West US 2 selected. The recorded final Cosmos region was also West US 2.

![E02 - Cosmos DB region options](docs/screenshots/02-cosmos-region-options.webp)

#### E03: Cosmos DB global distribution

Geo-redundancy and multi-region writes were disabled for this single-region lab.

![E03 - Cosmos DB global distribution](docs/screenshots/03-cosmos-global-distribution-setup.webp)

#### E04: Cosmos DB networking

The creation form uses All networks with minimum TLS 1.2. Database requests still require authentication.

![E04 - Cosmos DB networking](docs/screenshots/04-cosmos-networking-setup.webp)

#### E05: Periodic backup configuration

The reviewed policy uses a 240-minute interval, 8-hour retention and geo-redundant backup storage. Backup redundancy is separate from live data replication.

![E05 - Periodic backup configuration](docs/screenshots/05-cosmos-backup-policy-setup.webp)

#### E06: Cosmos DB authentication and encryption

Key-based authentication and service-managed encryption were selected. No key values are shown.

![E06 - Cosmos DB authentication and encryption](docs/screenshots/06-cosmos-security-setup.webp)

#### E07: Cosmos DB review and validation

The creation review shows successful validation and the project resource group.

![E07 - Cosmos DB review and validation](docs/screenshots/07-cosmos-review-subscription-group.webp)

#### E08: Cosmos DB region and capacity review

The review shows NoSQL, West US 2 and provisioned throughput, with live geo-redundancy and multiple writes disabled.

![E08 - Cosmos DB region and capacity review](docs/screenshots/08-cosmos-review-region-capacity.webp)

#### E09: Cosmos DB backup and security review

The review records Periodic backups, geo-redundant backup storage and service-managed encryption.

![E09 - Cosmos DB backup and security review](docs/screenshots/09-cosmos-review-backup-security.webp)

#### E10: Cosmos DB networking and tags review

The review shows TLS 1.2 and the Project and Environment tags.

![E10 - Cosmos DB networking and tags review](docs/screenshots/10-cosmos-review-networking-tags.webp)

#### E11: Free Tier and throughput limit

The Free Tier option and total account throughput limit are selected. The numeric cap is not visible in this image.

![E11 - Free Tier and throughput limit](docs/screenshots/11-cosmos-free-tier-throughput-limit.webp)

### Created Cosmos DB account and container

#### E13: Created Cosmos DB account

The account overview shows Free Tier Opted In, provisioned throughput and Periodic backups.

![E13 - Created Cosmos DB account](docs/screenshots/13-cosmos-free-tier-capacity-backup.webp)

#### E14: Database and container definition

The creation form specifies database tripbudget, container budgets and partition key /ownerId.

![E14 - Database and container definition](docs/screenshots/14-cosmos-container-definition-form.webp)

#### E15: Manual container throughput

The container form selects Manual 400 RU/s. Its generic price estimate is not proof of the actual bill.

![E15 - Manual container throughput](docs/screenshots/15-cosmos-container-manual-throughput-form.webp)

#### E16: Database and container created

Data Explorer lists the tripbudget database and budgets container.

![E16 - Database and container created](docs/screenshots/16-cosmos-database-container-created.webp)

#### E17: Deployed throughput settings

The deployed container Scale tab shows Manual 400 RU/s and the account Free Tier banner.

![E17 - Deployed throughput settings](docs/screenshots/17-cosmos-deployed-manual-400-throughput.webp)

#### E18: Throughput estimate details

The Scale tab shows the generic one-region throughput estimate and its disclaimer. This is not billed-cost evidence.

![E18 - Throughput estimate details](docs/screenshots/18-cosmos-throughput-estimate-details.webp)

#### E19: Deployed partition key and TTL

The deployed container Settings tab confirms /ownerId and Time to Live Off.

![E19 - Deployed partition key and TTL](docs/screenshots/19-cosmos-deployed-partition-key-settings.webp)

### Static Web App setup

#### E20: Static Web App project details

The creation form selects the project subscription and resource group. Static assets are distributed globally.

![E20 - Static Web App project details](docs/screenshots/20-swa-basics-subscription-resource-group.webp)

#### E21: Static Web App name and Free plan

The form uses swa-family-trip-budget and the Free hosting plan.

![E21 - Static Web App name and Free plan](docs/screenshots/21-swa-basics-name-global-free-plan.webp)

#### E22: Static Web App deployment source

The creation form selects Other as the deployment source for the manual CLI upload.

![E22 - Static Web App deployment source](docs/screenshots/22-swa-basics-free-plan-other-source.webp)

#### E23: Deployment authorization policy

The deployment-token policy is selected. This screenshot shows the option only; it contains no token value.

![E23 - Deployment authorization policy](docs/screenshots/23-swa-deployment-authorization-token-policy.webp)

#### E24: Intermediate API region selection

An earlier form shows East Asia for API and staging features. The final desktop review selected West US 2; this is an intermediate setup capture.

![E24 - Intermediate API region selection](docs/screenshots/24-swa-advanced-api-region-east-asia.webp)

#### E25: Enterprise-grade edge setting

Enterprise-grade edge is unchecked. East Asia is still visible in this intermediate form and was superseded by the final region selection.

![E25 - Enterprise-grade edge setting](docs/screenshots/25-swa-advanced-enterprise-edge-unchecked.webp)

### Backend settings

#### E29: Production backend environment settings

Production lists COSMOS_ENDPOINT and COSMOS_KEY with their values hidden. This image establishes the setting names; later saved records provide separate storage evidence.

![E29 - Production backend environment settings](docs/screenshots/29-swa-production-cosmos-setting-names-hidden.webp)

### Application and validation

#### E30: Signed-in dashboard with whole-dollar expenses

The initial dashboard shows AUD 3000.00 planned, 1780.00 spent and 1220.00 remaining, including a hotel expense of 480.00.

![E30 - Signed-in dashboard with whole-dollar expenses](docs/screenshots/30-app-signed-in-dashboard-whole-dollar-totals.webp)

#### E31: Unauthorized response capture

An Azure 401 page was captured. The endpoint and signed-out session context were not recorded, so this image alone is not a verified guest-access test.

![E31 - Unauthorized response capture](docs/screenshots/31-azure-401-unauthorized-context-pending.webp)

#### E32: Saved expense and decimal totals

The dashboard shows Expense saved, a hotel expense of AUD 480.50, total spending of 1780.50 and remaining budget of 1219.50.

![E32 - Saved expense and decimal totals](docs/screenshots/32-app-cents-totals-expense-saved.webp)

#### E34: Conflicting-save protection

The app displays: This budget changed in another tab. Reload before saving again. The image shows the conflict message; it does not show the HTTP network status or subsequent reload recovery.

![E34 - Conflicting-save protection](docs/screenshots/34-app-concurrent-save-conflict-message.webp)

