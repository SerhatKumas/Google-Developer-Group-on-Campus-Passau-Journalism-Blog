# Technical specification

Author submits → editor reviews → authorized publisher releases → public readers see a stable approved snapshot. Authenticate writers and editors, then enforce ownership, assignment, and state on the server. Record actions under the verified actor with a revision compare-and-set. The editorial and commercial queues use separate permissions.

Public reads use an explicit projection that omits drafts, private contact details, source records and editorial notes. Use authenticated, expiring private previews. Uploads start in restricted storage. Public media requires rights and accessibility review for the approved revision.

On publish, correction or withdrawal, reconcile all public routes and feeds and remove stale search or media entries. Choose the framework, identity provider, durable record store, and public cache strategy before implementation.
