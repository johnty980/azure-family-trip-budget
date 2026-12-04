# Tonight: Family Trip Budget

**Session: 2 December 2026, Sydney time.** Allow about **90–120 minutes** for the core lab, depending on provisioning and downloads. Optional GitHub setup takes another 20–30 minutes.

We will work one step at a time, with a checkpoint after each card.

## Before tonight

1. Download and extract the ZIP on your PC, for example to `C:\Azure project\family-trip-budget`.
2. Keep the folder containing this file, `src`, `api` and `docs` together.
3. Have your Azure Portal sign-in ready. Node.js 22 LTS is needed for the local preview and upload.
4. Keep screenshots in `docs/screenshots` as we complete the actual Azure checks.

You previously reported completing Steps 1–3 and then seeing a Cosmos DB error involving `eastus2euap`. Those numbers belonged to the earlier guide. Tonight we will inspect what exists and resume from the database checkpoint; we will not assume a failed deployment created a working account.

## Step cards

| Card | Work | Approx. time | Finish checkpoint |
| --- | --- | --- | --- |
| 1 | Inspect subscription and existing project resources | 5 min | Know what already exists and credit expiry. |
| 2 | Save files and run the local demo | 10 min | Demo opens on your PC. |
| 3 | Create/reuse the project's resource group | 5 min | Correct isolated group selected. |
| 4 | Resolve Cosmos region and create/reuse account | 15–25 min | Account deployed in a supported region. |
| 5 | Create database and container | 5 min | tripbudget / budgets / /ownerId / 400 RU/s. |
| 6 | Create Static Web App Free | 5–10 min | App exists with source Other. |
| 7 | Add database settings | 5 min | API settings saved in Azure. |
| 8 | Upload website and API from your PC | 10–15 min | Production upload succeeds. |
| 9 | Test sign-in, totals and persistence | 10 min | Expected amounts survive reload. |
| 10 | Test access denial and conflicting edits | 5–10 min | Protected API and conflict response confirmed. |
| 11 | Capture evidence and review metrics/costs | 5–10 min | Actual results recorded locally. |
| 12 | Optional GitHub, CV and cleanup decision | 10+ min | Portfolio evidence saved; resources accounted for. |

Some work overlaps with provisioning, so these are rough estimates.

## First action when we meet tonight

Open **Azure Portal → Resource groups → rg-family-trip-budget**, if it exists, and show the resource list without keys or credentials. We will check whether the Cosmos account exists before creating another one.

## App scope

One holiday trip in AUD; budget, dated expenses, six categories, remaining/over-budget amount, Microsoft sign-in and persistent storage. GitHub comes at the end. Resource creation is mainly through Azure Portal; uploading the code uses a short PowerShell step.

Azure deployment and hosted verification are planned for our guided session.

