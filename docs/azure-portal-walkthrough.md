# Family Trip Budget: guided Azure lab

Prepared 2 December 2026. Use this with [START-HERE](../START-HERE.md). Complete one card, confirm the expected result, then continue. Keep files and evidence on your PC; GitHub is optional until the end.

## Card 1 — Inspect subscription and existing work

1. Open [Azure Portal](https://portal.azure.com/) → **Subscriptions**. Select your lab subscription.
2. Confirm its current status, remaining credit and expiry. You previously noted 10 December; verify that date tonight.
3. Open **Resource groups** and look for `rg-family-trip-budget`. Inspect its resources and **Deployments**. Reuse matching healthy lab resources.
4. Record actual names and status below. A failed deployment is not proof that an account exists.

| Resource | Actual name | Actual status |
| --- | --- | --- |
| Subscription | | |
| Resource group | | |
| Cosmos account | | |
| Static Web App | | |

**Cost settings:** Static Web Apps **Free**. Cosmos **Provisioned throughput + Apply Free Tier**, one region and one manual **400 RU/s** container. Free tier is limited to one account per subscription and must be enabled at account creation. It does not apply to Cosmos Serverless. Storage/throughput beyond included limits and optional services can incur charges. If another account has consumed the free-tier offer, inspect it and discuss the available options before creating a paid replacement.

Check the subscription's existing spending protection. There is no automatic hard spending cap created by this guide. A budget alert, if added, sends notifications and does not stop resources.

Expected: we know the subscription and what already exists.

Sources: [Cosmos free tier](https://learn.microsoft.com/en-us/azure/cosmos-db/free-tier), [Static Web Apps plans](https://learn.microsoft.com/en-us/azure/static-web-apps/plans).

## Card 2 — Save and preview on your PC

1. Extract the ZIP into a normal folder. Open the folder containing `src`, `api`, `tools` and this README.
2. Install **Node.js 22 LTS**, if needed, from [Node.js](https://nodejs.org/en/download). Reopen PowerShell afterwards.
3. In File Explorer, open the extracted project folder. Enter `powershell` in its address bar to open a terminal there.
4. Run:

~~~powershell
node --version
node --test tests/budget.test.cjs
node tools/preview.cjs
~~~

5. Open **http://127.0.0.1:8080**. Select **Open local demo**.
6. Set a fictional trip and add an expense. This preview deliberately uses temporary memory and fake identity. Stop it with **Ctrl+C** before later terminal work.

Expected: code runs locally. This is separate from the Azure checks.

## Card 3 — Choose the resource group

1. Reuse `rg-family-trip-budget` if it contains this app's lab resources.
2. Otherwise select **Resource groups → Create**, choose the subscription, enter `rg-family-trip-budget`, select **Australia East** for group metadata if available, and create.
3. Keep this project separate from the completed Sydney/Victoria VM lab.

A resource group's location stores its metadata; each resource can have a different supported region.

## Card 4 — Cosmos account and the EUAP blocker

**If a healthy matching account exists:** open **Overview**, verify its actual region, capacity and free-tier status. Reuse it. Do not delete or recreate it just to match a sample name.

**If no working account exists:**

1. From the normal Azure Portal, search **Azure Cosmos DB** → **Create** → **Azure Cosmos DB for NoSQL**.
2. Select your subscription and the project group.
3. Account name: a unique lowercase name such as `cosmos-familytrip-your-suffix`.
4. Region: **Australia East** if your subscription offers it. This maps to `australiaeast`.
5. Capacity: **Provisioned throughput**. Apply free-tier discount: **Apply**.
6. Select a total throughput limit of **1,000 RU/s** if the form offers it.
7. Keep one region, multi-region writes and geo-redundancy off. Use periodic backup defaults. For this lab select public connectivity / **All networks**; the app still needs a valid key to access data.
8. Review, validate and create only after the region and free-tier settings are correct. Wait for success.

**If the dropdown only offers EUAP or the error says eastus2euap:** follow [cosmos-region-fix.md](cosmos-region-fix.md). It includes an optional **Portal custom deployment** template with `australiaeast` explicitly set. Do not repeat the rejected EUAP deployment. A correct region value still depends on subscription policy, quota and service availability.

Expected: healthy account in a supported region, with the intended capacity/discount.

## Card 5 — Database and container

1. Cosmos account → **Data Explorer → New Container**.
2. Create database **tripbudget**.
3. Leave **Share throughput across containers / Provision database throughput** unticked.
4. Container ID **budgets**, partition key **/ownerId** with exact capital I.
5. Select **Manual**, **400 RU/s**; create.
6. If these already exist, inspect the configuration instead of creating duplicates.

Expected: the container exists with `/ownerId`, not `/id`.

## Card 6 — Static Web App Free

1. Search **Static Web Apps → Create**. Select the standalone Static Web Apps product.
2. Choose the same subscription and group.
3. Name: `swa-family-trip-budget` or a unique suffixed name.
4. Plan: **Free**.
5. Managed Functions region: choose the closest **supported option shown**. Static Web Apps may offer a different regional list from Cosmos. It does not need to match the database.
6. Deployment source: **Other**. This allows a local upload without a GitHub repository.
7. Review and create. Record its HTTPS URL.

Expected: a Static Web App exists. A placeholder page before code upload is normal.

Source: [SWA CLI deployment](https://learn.microsoft.com/en-us/azure/static-web-apps/static-web-apps-cli-deploy).

## Card 7 — Database API settings

1. Cosmos account → **Keys**. Copy its **URI** and **primary read-write key** privately.
2. Static Web App → **Settings → Environment variables**, or **Configuration** if that is the label shown.
3. Select **Production** if an environment selector is present.
4. Add and save:

| Setting | Value |
| --- | --- |
| COSMOS_ENDPOINT | Cosmos URI, e.g. https://your-account.documents.azure.com:443/ |
| COSMOS_KEY | Primary read-write key from the intended lab account |

Database and container names are already fixed in the code. Keep the key out of browser code, project files, chat and screenshots.

Expected: both API settings are saved. These are backend settings.

Source: [Application settings](https://learn.microsoft.com/en-us/azure/static-web-apps/application-settings).

## Card 8 — Upload code from your PC

This is the short terminal portion. Resource configuration remains in the Portal.

1. Open PowerShell in the project folder and install the upload tool:

~~~powershell
npm.cmd install -g @azure/static-web-apps-cli
swa.cmd --version
~~~

2. Static Web App → **Overview → Manage deployment token**. Copy the token privately.
3. In PowerShell, paste this block. Enter the token at its masked prompt. The token is passed through a temporary environment variable and removed when the command finishes.

~~~powershell
$tripSecureToken = Read-Host "Paste the Static Web App deployment token" -AsSecureString
$tripTokenPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($tripSecureToken)
try {
    $env:SWA_CLI_DEPLOYMENT_TOKEN = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($tripTokenPointer)
    swa.cmd deploy ./src --api-location ./api --api-language node --api-version 22 --env production --no-use-keychain
    if ($LASTEXITCODE -ne 0) { throw "Upload failed. Read the error before continuing." }
}
finally {
    Remove-Item Env:SWA_CLI_DEPLOYMENT_TOKEN -ErrorAction SilentlyContinue
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($tripTokenPointer)
    Remove-Variable tripSecureToken -ErrorAction SilentlyContinue
}
~~~

4. The first run may download deployment components. Wait for **successful deployment**, then open the HTTPS URL from the resource Overview. Hard refresh if a placeholder remains.
5. Confirm the actual **Family Trip Budget** page appears. Upload success alone is not proof the API or database works.

The `.cmd` forms avoid a common PowerShell script-execution-policy issue. Use a normal local PowerShell window without transcription or screen recording when entering secrets.

Source: [CLI deploy options](https://azure.github.io/static-web-apps-cli/docs/cli/swa-deploy/).

## Card 9 — Real sign-in and persistence

1. On the hosted site select **Sign in with Microsoft**. Use your Microsoft account; GitHub is not required.
2. Built-in Entra sign-in is provided by Static Web Apps. Review any consent shown.
3. Save **Family trip demo**, budget **A$3,000.00**.
4. Add Flights **1,200.00**, Accommodation **480.50**, Food **100.00**.
5. Expect spent **1,780.50**, remaining **1,219.50**.
6. Reload. Then use a second browser with the **same Microsoft account**. Confirm the same records appear.
7. In Cosmos Data Explorer, inspect the synthetic item. It should contain cents and an owner partition. Keep owner identifiers out of public screenshots.

Source: [Microsoft sign-in](https://learn.microsoft.com/en-us/azure/static-web-apps/authentication-authorization).

## Card 10 — Access and conflict checks

Run the remaining checks in [validation-and-portfolio.md](validation-and-portfolio.md): signed-out API denial, overspend, removal and stale-tab conflicts. Use a second Microsoft account you control for the hosted separation check only if available. Record untested items honestly.

## Card 11 — Evidence, metrics and cost review

1. Save redacted screenshots locally: working hosted dashboard, database/container configuration, successful upload summary and the signed-out API result.
2. Cosmos account → **Monitoring / Metrics** or **Insights**. Inspect total requests and request units during your test period; labels may vary. Do not claim availability/load testing from a few manual requests.
3. Cost Management → **Cost analysis**, filtered to the project group. Record the time period; charges can arrive later.
4. Optional, if desired during our session: Static Web App → **Application Insights → Enable → Save**. This adds a separately billed monitoring service. Inspect **Failures**, **Performance**, **Logs** or **Metrics** after generating API requests. It is not required for the core budget app.
5. Update the evidence log with actual hosted results.

Source: [SWA monitoring](https://learn.microsoft.com/en-us/azure/static-web-apps/monitor).

## Card 12 — GitHub, CV and cleanup

1. Finish [GitHub at the end](github-at-the-end.md) if you want a repository. A local code upload is not CI/CD.
2. Use CV wording only for completed and verified work.
3. If retiring the lab, first save the source, screenshots and any wanted fictional sample data.
4. Open the project group and verify it contains only this app's resources, including any optional monitoring resources.
5. Delete only that project group if you choose to clean it up; verify completion. Remove dead demo links afterwards.

The earlier Azure trial expiry was 10 December. Confirm the subscription's current terms; free service allowances do not keep an expired/disabled subscription active.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Only EUAP / invalid location | Use the dedicated region card; keep Cosmos separate from the SWA region selector. |
| Free tier missing | Inspect existing free-tier accounts. Do not silently switch to a paid plan. |
| npm or swa not recognised | Install Node.js, reopen PowerShell, and check node/npm versions and npm's global PATH. |
| PowerShell blocks npm.ps1 | Use npm.cmd and swa.cmd as shown. |
| Site placeholder / API 404 | Production deployment must contain src and api; check both paths and node:22 config. |
| 401/403 | While signed out this is expected. Otherwise sign in on the same hostname again. |
| API 503 / storage unavailable | Check URI/key, public connectivity, database/container names, partition key and account health. |
| Save conflict | A different tab has a newer version. Reload, then reapply the edit. |
| Totals differ | Use the exact synthetic amounts and remove extra demo expenses. |

