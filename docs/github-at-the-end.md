# GitHub at the end

Finish the working Azure app first. This card saves your source and evidence and optionally adds automated deployments.

## Save a portfolio repository

1. Create a GitHub account when ready.
2. Create repository **azure-family-trip-budget**, private initially if preferred.
3. Upload the **contents** of the extracted project folder: src, api, docs, tools, tests, infra, README and START-HERE.
4. Confirm these folders are at repository root, not inside another family-trip-budget folder.
5. Add `.gitignore` separately if the upload interface hid it.
6. Include only redacted screenshots and actual deployment results. Review source/history before making the repository public.
7. Keep a PC copy as well.

The token and database key never belong in repository files. Store future deployment credentials only in GitHub Actions secrets.

## Optional CI/CD after the manual deployment works

1. Azure Portal → your existing Static Web App → inspect **Deployment Center / deployment source**.
2. If the Portal lets you connect GitHub, choose the repository and main branch. If it does not offer changing the source, use Microsoft's **Add a workflow to an existing app** guidance; keep the working app while we review the generated workflow.
3. The workflow's Azure Static Web Apps deploy action should use:
   - app_location: src
   - api_location: api
   - output_location: empty
   - skip_app_build: true
   - skip_api_build: true
4. Keep the deployment token in the secret referenced by the action. Do not paste it into the YAML.
5. Commit a small visible wording change; confirm a successful Actions run and the changed text at the same live URL.
6. Only then add GitHub Actions CI/CD to your README and CV.

The prep pack deliberately does not include a workflow with an invented deployment-secret name.

Sources: [Existing app workflow](https://learn.microsoft.com/en-us/azure/static-web-apps/build-configuration), [Portal quickstart](https://learn.microsoft.com/en-us/azure/static-web-apps/get-started-portal).

