# Verification and portfolio evidence

Use fictional records. Hosted checks are **pending** until we run them tonight.

| Check | Action | Expected result | Actual / evidence |
| --- | --- | --- | --- |
| Guest access | In a private window open the Azure URL, then /api/budget before sign-in. | Landing page prompts sign-in; API denies access without returning budget data. | Pending |
| Plan | Sign in with Microsoft; save Family trip demo and budget 3000.00. | Planned 3,000.00; spent 0.00; remaining 3,000.00. | Pending |
| Expenses | Add Flights 1200.00, Accommodation 480.50, Food 100.00 with valid dates. | Spent 1,780.50; remaining 1,219.50; category totals agree. | Pending |
| Persistence | Reload; use a second browser with the same Microsoft account. | Same trip and three records appear. | Pending |
| User separation | If available, use a second Microsoft account you control. | Second account starts blank; first account keeps its data. If unavailable mark this hosted check untested. | Pending |
| Overspend | Add Activities 1300.00, then remove it. | Over budget 80.50; after removal remaining 1,219.50. | Pending |
| Concurrency | Load two tabs, save in A, then save in stale B. | B receives a conflict and asks to reload. | Pending |
| Re-upload | Change the subtitle in src/index.html and repeat Card 8. | New wording at same URL; saved records remain. | Pending |
| Phone layout | Open Azure URL on a phone or narrow desktop window. | Cards stack and inputs remain usable. | Pending |
| Database | Inspect synthetic item in Data Explorer. | Expected cents, partition and revision; redact account identifiers. | Pending |
| Metrics/costs | Review Cosmos metrics and group cost analysis. | Record actual observation/time range; cost data may lag. | Pending |

## Evidence log

| Field | Actual value |
| --- | --- |
| Deployment date/time and timezone | |
| Source version / later Git commit | |
| App URL, while online | |
| Cosmos region and Free Tier verified | |
| Passed checks | |
| Failed or untested checks | |
| Cleanup status / date | |

Save screenshots in docs/screenshots:

1. Hosted dashboard with synthetic totals.
2. Successful upload summary, with no deployment token.
3. Cosmos database/container, partition-key and throughput settings.
4. Signed-out API denial.
5. Optional monitoring chart and later GitHub Actions run.

Local preview screenshots must be labelled local; they do not prove Azure deployment. Keep keys, tokens, account emails, subscription IDs and owner partition identifiers out of public evidence.

## CV wording after hosted checks pass

> Built and deployed a family holiday budget web app using Azure Static Web Apps, managed Azure Functions and Cosmos DB. Implemented Microsoft sign-in, protected API access, persistent AUD expense tracking and ETag checks to prevent conflicting updates.

If hosted tests confirm second-account isolation, add: **validated separate user budget partitions**.

Only after a successful automated deployment, add:

> Configured GitHub Actions CI/CD and verified source changes deployed automatically to Azure.

Before deployment, describe it as **an Azure app lab in progress**.

## Interview talking points

- The API derives its owner partition from the platform-provided identity; the browser cannot select another owner.
- Integer cents avoid ordinary floating-point money errors.
- Conditional ETag writes return a conflict instead of overwriting another tab's newer changes.
- The managed API shares the website origin, simplifying browser requests.
- Cosmos has its own region and billing choices. Its Serverless option is separate from the serverless Functions API.
- The current API uses a server-side Cosmos account key; production improvements include least-privilege workload identity, access restrictions and stronger networking.
- Family sharing, receipt uploads and multiple currencies are future features, not completed claims.
