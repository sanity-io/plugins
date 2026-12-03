---
'@sanity/scheduled-publishing': patch
---

Only request the upsell content when it will be shown: on plans that have scheduled publishing, the plugin no longer calls `/journey/scheduled-publishing` when the studio loads
