# Engineering directive

Inspect the feature’s use case and its evidence before changing routes, workflows, storage, or publication behavior. Implement presentation through typed public projections and server-side service interfaces. Keep authorization and visibility consistent for list, detail, RSS, search, sitemap, media and preview paths.

During review, follow the authorization and revision checks from the user action to data writes and every public read. Verify distinct treatment for editorial and company material, corrections and withdrawals, and stale cached pages. Record check results and any unverified runtime behavior.

Use the [rules](../rules/README.md), [use-case guide](../use-cases/README.md), and [audits](../audit/README.md).
