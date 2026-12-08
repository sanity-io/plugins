---
'sanity-plugin-asset-source-unsplash': patch
---

Ship the `react-photo-album` gallery styles in the plugin's own `bundle.css`, imported by the entry through a conditional `./bundle.css` export (`browser`/`style` resolve to the stylesheet, `node`/`default` to a no-op shim), so importing the plugin in plain Node keeps working while only `dist/bundle.css` and `dist/index.js` are marked as having side effects
