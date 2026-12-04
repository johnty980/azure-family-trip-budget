# Cosmos DB: eastus2euap region error

Earlier error: **LocationNotAvailableForResourceType** for **Microsoft.DocumentDB/databaseAccounts**, with location **eastus2euap**.

That error confirms the submitted location was not supported for the requested resource. It does not establish why the Portal selected it. The supplied error listed **australiaeast** and **australiasoutheast** among supported service regions; actual subscription policy and current capacity still apply.

## First try: normal creation

1. Check the project group's resources and deployments so we know whether a working Cosmos account already exists.
2. Open the normal [Azure Portal](https://portal.azure.com/) in a fresh tab. Search **Azure Cosmos DB → Create → NoSQL**.
3. Confirm the intended directory and subscription.
4. Select **Australia East** for the Cosmos account. Do not select an EUAP region.
5. Review the form again before deployment. Static Web Apps has its own region list; it is not the Cosmos region list.
6. If only EUAP remains available, use the Portal template fallback below. Avoid repeatedly submitting the same invalid form.

## Portal template fallback

The supplied [cosmos-account.json](../infra/cosmos-account.json) creates only the Cosmos account. We still create the database/container in Data Explorer to practise those steps.

Use this only after verifying that this subscription has no other Cosmos free-tier account. The template explicitly requests **enableFreeTier: true**, one region, periodic backup and a 1,000 RU/s account cap. It will fail if free tier cannot be applied; it does not silently fall back to paid capacity. The cap limits throughput, not every possible charge.

1. In Azure Portal search **Deploy a custom template** (Template deployment).
2. Select **Build your own template in the editor**.
3. Select **Load file** and choose `infra/cosmos-account.json`, or paste its complete JSON.
4. Save. Select the subscription and **rg-family-trip-budget**.
5. Supply an unused **accountName**. Leave **cosmosLocation = australiaeast**. Resource group metadata location is a separate field.
6. Review the template and settings. Validate, then create when they match.
7. Wait for success, open the Cosmos account and verify its region and free-tier status.
8. Return to **Card 5** of the walkthrough.

If the result is a policy, permission, free-tier, region-capacity or provider-registration error, save the exact non-secret error. Check **Subscription → Resource providers → Microsoft.DocumentDB** registration if the error specifically requires it. Do not change subscription policy, upgrade the subscription or choose a paid substitute merely to bypass validation.

This template has been checked locally as JSON. It has not been submitted to your Azure subscription.

Sources: [Cosmos account creation](https://learn.microsoft.com/en-us/azure/cosmos-db/how-to-create-account?tabs=azure-portal), [ARM account reference](https://learn.microsoft.com/en-us/azure/templates/microsoft.documentdb/2024-05-15/databaseaccounts), [Portal template deployment](https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deploy-portal).

