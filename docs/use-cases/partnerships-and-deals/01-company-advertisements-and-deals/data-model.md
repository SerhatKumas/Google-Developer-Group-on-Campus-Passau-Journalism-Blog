# Data model

| Record | Invariants |
| --- | --- |
| Company | Verified representative and internal contacts, with approved public display name. |
| Listing revision | Immutable sponsor, kind, consideration, public headline, destination, conditions, and UTC start/end. |
| Commercial review | Authorized commercial reviewer, exact revision, approval time, notes and verification evidence. |
| Placement | Revision reference and derived localized label, with visibility determined by approval, withdrawal status and the time window. |

State transitions are draft → submitted → approved → scheduled or visible → expired or withdrawn. Compensated deals use advertising disclosure. Renewals use a new approved revision.
