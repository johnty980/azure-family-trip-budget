# Evidence index

The user originally supplied 34 screenshots and one CLI transcript. Five captures with private identifiers were removed at the user's request. This project pack includes 29 screened screenshot originals without visible subscription/directory/owner identifiers. The five excluded captures are E12, E26, E27, E28 and E33. Screenshots are copied without pixel changes; their original hashes are retained below.

| ID | What the original shows | Public copy |
| --- | --- | --- |
| E01 | Resource group page is open; resource list is not populated in the capture. | screenshots/01-resource-group-overview.webp |
| E02 | Region dropdown during creation; West US 2 is shown selected. Final deployed region remains unverified. | screenshots/02-cosmos-region-options.webp |
| E03 | Creation form: Geo-Redundancy disabled and Multi-region Writes disabled. | screenshots/03-cosmos-global-distribution-setup.webp |
| E04 | Creation form: All networks selected; minimum TLS 1.2. | screenshots/04-cosmos-networking-setup.webp |
| E05 | Creation form: interval 240 minutes, retention 8 hours, 2 copies; geo-redundant backup storage selected. | screenshots/05-cosmos-backup-policy-setup.webp |
| E06 | Creation form: key-based authentication enabled; service-managed key selected for data encryption. No database key values are visible. | screenshots/06-cosmos-security-setup.webp |
| E07 | Review + create: Validation Success, Azure subscription 1, rg-family-trip-budget; estimated creation time shown as 2 minutes. | screenshots/07-cosmos-review-subscription-group.webp |
| E08 | Review + create: West US 2, cosmos-familytrip-mr2077, NoSQL, provisioned throughput; geo-redundancy and multi-region writes disabled. Free-tier discount is not shown. | screenshots/08-cosmos-review-region-capacity.webp |
| E09 | Review + create: Periodic backup with geo-redundant backup storage, key-based authentication enabled, service-managed encryption; All networks. | screenshots/09-cosmos-review-backup-security.webp |
| E10 | Review + create: All networks, TLS 1.2; Project=family-trip-budget and Environment=lab tags. | screenshots/10-cosmos-review-networking-tags.webp |
| E11 | Creation form: Apply Free Tier Discount set to Apply; limit total account throughput checkbox selected. The numeric limit is not visible. | screenshots/11-cosmos-free-tier-throughput-limit.webp |
| E12 | Capture removed at the user's request because it contained private identifiers. Previously observed non-sensitive configuration or synthetic amounts may be described in the report. | Removed for privacy; omitted |
| E13 | Deployed account Overview: Free Tier Opted In, provisioned throughput, Periodic backup policy. | screenshots/13-cosmos-free-tier-capacity-backup.webp |
| E14 | New Container form: Create new database tripbudget, container budgets, partition field /ownerId. Account free-tier banner visible. | screenshots/14-cosmos-container-definition-form.webp |
| E15 | New Container form: Manual 400 RU/s; generic USD throughput cost estimate displayed; no unique keys added. | screenshots/15-cosmos-container-manual-throughput-form.webp |
| E16 | Data Explorer shows database tripbudget and its budgets container expanded, with Items and Scale & Settings available. This confirms database/container creation; actual deployed partition and throughput settings are not visible in this capture. | screenshots/16-cosmos-database-container-created.webp |
| E17 | budgets Scale tab after creation: Manual throughput selected at 400 RU/s; free-tier banner confirms the account allowance of 1000 RU/s and 25 GB. Partition key is not visible on this tab. | screenshots/17-cosmos-deployed-manual-400-throughput.webp |
| E18 | budgets Scale tab lower section: 1 region, 400 RU/s, displayed rate and estimate disclaimer including potential discounts. This screen is an estimate rather than billed-cost evidence. | screenshots/18-cosmos-throughput-estimate-details.webp |
| E19 | budgets Settings tab after creation: partition key /ownerId, Time to Live Off, Geography selected; large partition key enabled and non-hierarchical partitioning indicated. | screenshots/19-cosmos-deployed-partition-key-settings.webp |
| E20 | Static Web App creation Basics: Azure subscription 1 and rg-family-trip-budget selected. Hosting region section indicates global static-asset distribution and refers regional features to Advanced. | screenshots/20-swa-basics-subscription-resource-group.webp |
| E21 | Static Web App creation Basics: name swa-family-trip-budget, Regions Global, Free hosting plan selected. | screenshots/21-swa-basics-name-global-free-plan.webp |
| E22 | Static Web App creation Basics: Free plan and Other deployment source selected. Next button opens Deployment configuration. | screenshots/22-swa-basics-free-plan-other-source.webp |
| E23 | Static Web App creation Deployment configuration: Deployment token authorization policy selected. This capture shows the policy option only; no token value is present. | screenshots/23-swa-deployment-authorization-token-policy.webp |
| E24 | Static Web App Advanced creation form: Azure Functions API and staging region currently East Asia; explanatory text distinguishes globally distributed static assets from regional APIs and staging environments. | screenshots/24-swa-advanced-api-region-east-asia.webp |
| E25 | Static Web App Advanced creation form: region East Asia shown; Enterprise-grade edge checkbox unchecked and message states that it requires a Standard hosting plan. | screenshots/25-swa-advanced-enterprise-edge-unchecked.webp |
| E26 | Capture removed at the user's request because it contained private identifiers. Previously observed non-sensitive configuration or synthetic amounts may be described in the report. | Removed for privacy; omitted |
| E27 | Capture removed at the user's request because it contained private identifiers. Previously observed non-sensitive configuration or synthetic amounts may be described in the report. | Removed for privacy; omitted |
| E28 | Capture removed at the user's request because it contained private identifiers. Previously observed non-sensitive configuration or synthetic amounts may be described in the report. | Removed for privacy; omitted |
| E29 | Static Web App Environment variables: Production selected; COSMOS_ENDPOINT and COSMOS_KEY listed with values hidden. No secret values or subscription ID are visible. This confirms the setting names are present, while correctness and database connectivity remain untested. | screenshots/29-swa-production-cosmos-setting-names-hidden.webp |
| E30 | User-provided app dashboard following production deployment: signed-in state, Family holiday demo, budget AUD 3000.00, Flights 1200.00, Accommodation 480.00 and Food 100.00. Spent 1780.00 and Remaining 1220.00 correctly match these entries. Hotel is 480.00 rather than the planned cents-test value 480.50. Browser address bar is outside the capture; decimal, reload persistence and security tests remain pending. | screenshots/30-app-signed-in-dashboard-whole-dollar-totals.webp |
| E31 | Azure-branded 401: Unauthorized screen stating that the viewer does not have permission for the page. No budget data, credentials or personal identifiers are visible. The address bar and sign-in state are outside the capture. Confirmation is pending whether this was /api/budget while signed out, which would match the planned guest-denial test, or an error after sign-in. | screenshots/31-azure-401-unauthorized-context-pending.webp |
| E32 | App dashboard displays Expense saved, Family holiday demo, planned AUD 3000.00, spent 1780.50 and remaining 1219.50. Category totals and history show Flights 1200.00, Food 100.00 and Hotel booking under Accommodation 480.50. This matches the planned cents calculation. Browser URL and a reload action are not visible; explicit persistence and remaining security checks are pending. | screenshots/32-app-cents-totals-expense-saved.webp |
| E33 | Capture removed at the user's request because it contained private identifiers. Previously observed non-sensitive configuration or synthetic amounts may be described in the report. | Removed for privacy; omitted |
| E34 | Signed-in app dashboard displays This budget changed in another tab. Reload before saving again. The trip title input has an unsaved edit while the rendered title and totals remain unchanged: planned AUD 3000.00, spent 1780.50, remaining 1219.50. This matches the expected conflicting-save rejection in the requested two-tab test. Browser URL and network status code are outside the capture; reload recovery is not yet shown. | screenshots/34-app-concurrent-save-conflict-message.webp |

## Original screenshot hashes

| ID | SHA-256 |
| --- | --- |
| E01 | eea2ef5d32f9034489d71544500958f850c761538eb9d44525c6337bbf1ca450 |
| E02 | 98c36fe5b18271a4dc83e551e88fb08afb9288dc96eb113e079f291c8d19942b |
| E03 | 85e55c5b4fe73c9f84b5c435b35078cb57984e5c528afb65f8b61f3494ebdb3c |
| E04 | e620713362dfbab9542587d8946905368490ebe741a42c2553f1439e4952820b |
| E05 | 9b9fd86ee6df20e3758a7f927db59d8474203bc203fa0a2c0feae20fa2a025be |
| E06 | 105b53f214995532fbcbdcc37c82f46511cb42b04d6cae6ccb7cf175b649454f |
| E07 | e954eda07e38e6a0e7b039a9984c201993f870d3538a07d1cfe4c762dc4b67b5 |
| E08 | 9be8e7d45056d3e603e27a45f5b7e10a4290c2d9306cf04857157231006c8838 |
| E09 | 5750a22d2d9e18684f06c7a158014da5692986986c0955676b433cbee3ec5676 |
| E10 | 88cb840d2c82854c2506c0d713b8c54cc4927c63f8066426d70f7015ca04ff6b |
| E11 | 5692ff56eb20df909781f422524a49e09f51a74e758e66b90a551346bacb361a |
| E13 | 5a8b7da556e0b04ff4c201952eea32430dc27c30ea917b8678b74a75fd1881c4 |
| E14 | 0455e7d463e0635dc67660d84e19aa60c3f8a862d7fbe0c65bfe7a08d1483aba |
| E15 | 3c130759b674e06df39bb26a4c74439bbaa5658bc97d112085ed66f1e908a597 |
| E16 | 6b0db824fd779cef251689589301ee02704a52c0e323aa07fc8eaa2adb65b211 |
| E17 | d101f013334db7f6de500ea88ab433e6fba00e255c42d884ac254ab02865eeae |
| E18 | f9261fe1e09c28930f571deea001d2548d2fe7b7f835afd66849e61444443749 |
| E19 | 93384711b7a381930fa486e740714cc5dd51482faf78ef8a0b204591d8dc5bce |
| E20 | 550f47c86f29b3f062b6154dd30171415c3e4ed3abed40207cee32d3d6376036 |
| E21 | 16b0e52398f4a6527165fbe7418b2eb4e4c0cacb43d82ad0bb6da10571be437a |
| E22 | e2e6c9c39d560d22d834fad06664bc73378720aecffaaaadbe31c91e38034ebf |
| E23 | 21be3a2603663b71fe8ca11ae2e453f9e8037830d4e31d08137760dc42a9e0eb |
| E24 | 5888ca286d6159c220a1255f1e2fbfddb7030ea1ac17890d38bd1d4533df3701 |
| E25 | aa9ea55595e2f42467b635f49effefbc37040b02df7617463a9282fad7d504a2 |
| E29 | cd61175b896ec9d96867a7d8ed38a75166980df8b2f710b53d017375c959f8fc |
| E30 | 125d8e4453a5ab5b7d7156bf7650faaecafe0eb36d7abd081511fac5dbd74c6f |
| E31 | 8208b40d1ae3582a8fedbea85ad2f1accfd4447f1b0564eeb19dc381052e2b44 |
| E32 | 4b59086b87d93407481866f5c6e0405b591faac5d53ac75c4a784f5419053c7b |
| E34 | a318a17489bb0fee36056871a103c85ab53f3fb61bc9820c9a85e90826680656 |
