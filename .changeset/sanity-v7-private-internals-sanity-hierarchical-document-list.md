---
'@sanity/hierarchical-document-list': major
---

Support Sanity Studio v7 by importing the helpers that the public `sanity` export no longer provides from `sanity/_dangerously_use_private_internals_that_do_not_follow_semver` and its `/1` and `/2` sibling entries. `TextWithTone` comes from the `/1` entry. Form, diff and presence components from the `/2` entry load only inside lazily loaded components. Requires `sanity` `^6.17.0` or `^7`. Studios on earlier versions should stay on the previous major of this plugin.
