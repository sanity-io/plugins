---
'@sanity/scheduled-publishing': patch
---

Log usage telemetry when a schedule is created, rescheduled, deleted or published now, and when the Schedules tool is opened. The events carry only where the action started (the document action or the tool) and, for deletes, how many schedules were deleted; no document or schedule IDs, content or user data.
