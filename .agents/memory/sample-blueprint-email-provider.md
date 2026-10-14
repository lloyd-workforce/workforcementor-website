---
name: Sample blueprint email provider
description: Email provider decision for the AI Tutoring Planner sample offer.
---

Use the existing Gmail connector for the sample blueprint offer. SendGrid was not available in the project integrations, and the user explicitly selected Gmail instead.

**Why:** The email provider was chosen by the user after the requested SendGrid connector could not be found.

**How to apply:** Keep sample delivery and notifications on Gmail unless the user explicitly asks to switch providers. SendGrid-specific domain authentication cannot be verified while Gmail is the selected provider.
