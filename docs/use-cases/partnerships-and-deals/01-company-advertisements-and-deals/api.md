# Operation contracts

| Operation | Actor and outcome |
| --- | --- |
| Submit or revise a listing | Verified company representative for that record. Validate HTTPS destination, localized terms, and an ordered window. |
| Approve or withdraw | Authorized commercial reviewer, with revision and state check. |
| Read a public listing | Returns approved public fields only when the current instant falls within its approved visibility window. |
| List or search commercial items | Uses the same visibility filter and disclosure fields as direct reads. |

Conflict responses cover stale revisions. Unverified, expired and withdrawn entries produce no public listing payload.
