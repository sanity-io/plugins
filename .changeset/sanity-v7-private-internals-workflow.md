---
'sanity-plugin-workflow': major
---

Support Sanity Studio v7 by importing the helpers that the public `sanity` export no longer provides from `sanity/_dangerously_use_private_internals_that_do_not_follow_semver` and its `/1` sibling entry. `TextWithTone` comes from the `/1` entry. Requires `sanity` `^6.17.0` or `^7`. Studios on earlier versions should stay on the previous major of this plugin.
