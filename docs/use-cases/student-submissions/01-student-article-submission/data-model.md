# Data model

| Record | Invariants |
| --- | --- |
| Submission | Internal author ID, workflow state, assignment, optional public story reference. |
| Revision | Immutable revision number, locale, headline, body, media references, proposed byline and slug. |
| Review | Assigned editor, independent from the author, decision, exact revision ID, timestamp, private notes. |
| Publication | Public snapshot, stable slug, public byline, language, publish time, and verified public metadata. |
| Correction | Restricted reason and event record, approved public note and affected revision if applicable. |

Draft → submitted → changes requested or approved → published → corrected or withdrawn. Approval of an old revision cannot publish a newer one. Keep contacts, sources and rights evidence in restricted records.
