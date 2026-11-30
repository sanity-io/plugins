---
'@sanity/scheduled-publishing': major
---

author: @robinpyon
author: @snorrees
author: @hdoro
author: @stipsan
author: @geball
author: @pedrobonamin
author: @rexxars
author: @mmgj
author: @nkgentile
author: @thebiggianthead
author: @evenwestvang
author: @jordanl17
author: @laurenashpole
author: @juice49
author: @bjoerge
author: @RitaDias

Move scheduled publishing out of Sanity Studio core and into this plugin

Studio core no longer includes legacy scheduled publishing in Studio v7, so it ships here again as an opt-in plugin, built from the code that was in core.

- **Studio v6 (6.26+) or v7 required**: the plugin imports Studio internals from the paths Studio v7 uses, which Studio v6 also provides from that release on
- **New configuration**: add `scheduledPublishing()` to `plugins`, and pass `inputDateTimeFormat` to it instead of setting the `scheduledPublishing` workspace option. Installing the plugin is the opt-in: the Schedules tool is listed whenever the plugin is installed, and shows the upsell on plans without scheduled publishing
- **`ui5` peer dependency**: install `ui5@npm:@sanity/ui@<version>`, at the version your `sanity` aliases as `ui5`
- **React 19.2+ required**
- **ESM-only**, built with React Compiler
- **No styled-components**: styles ship as `@sanity/scheduled-publishing/bundle.css`, imported automatically
