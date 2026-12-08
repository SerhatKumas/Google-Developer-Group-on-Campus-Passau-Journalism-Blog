# Operation contracts

| Operation | Actor and outcome |
| --- | --- |
| Save or submit a revision | Verified owner, expected revision; returns draft or submission ID. |
| Request changes or approve | Assigned editor, exact revision and expected state. |
| Publish, correct or withdraw | Authorized editorial role; records the public revision change and cache invalidation work. |
| Read an approved story | Public; returns only released fields and accessible public media. |
| Preview unpublished story | Authorized owner or reviewer; scoped to the revision, without public cache. |

Use stable request IDs and validation errors. Return a conflict for a stale state. Deny unrelated actors without exposing internal record existence.
