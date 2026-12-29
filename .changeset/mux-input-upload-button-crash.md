---
'sanity-plugin-mux-input': patch
---

Fix the field crashing with "Cannot read properties of undefined (reading 'name')" in Studio v7 when picking a file with the **Upload** button. It happened in Chrome and Safari, the first time the upload dialog opened after loading the page.
