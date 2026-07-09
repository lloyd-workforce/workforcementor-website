# Waitlist Form — Patch Instructions

I don't have access to your actual `WaitlistForm` (or equivalent) component,
so this isn't a drop-in file — it's precise instructions for the Replit
Agent to apply to whatever the real component is.

## What to find

Locate the component that renders the "Join the Workforce Mentor Early
Access List" form — specifically the "I'm interested in:" checkbox group,
which currently has three options:

- VeriMentra — AI-Assisted Deal Room
- ProMentra — AI-Powered Workforce Training
- Becoming an Investor

## What to change

Add a **fourth checkbox**, inserted as the **third item** (between ProMentra
and "Becoming an Investor"), so the final order is:

1. VeriMentra — AI-Assisted Deal Room
2. ProMentra — AI-Powered Workforce Training
3. **AI Integration for My Business** *(new)*
4. Becoming an Investor

## Implementation notes

- **Match the existing pattern exactly.** Whatever data structure the other
  three options use (e.g. a `string[]` of selected interests, an enum, a
  Formik/react-hook-form field array, etc.), the new option should use the
  identical pattern — don't introduce a new state shape for just this one
  option.
- **Value/key naming**: use something like `"ai-integration"` or
  `"smb-integration"` as the internal value — pick whatever naming
  convention the other three options already follow (e.g. if they're
  `"verimentra"`, `"promentra"`, `"investor"`, use `"integration"` to match).
- **Label text** (exact, from `COPY_BLOCKS.md`):
  ```
  AI Integration for My Business
  ```
- **Backend/storage**: find wherever form submissions are currently sent or
  stored (API route, database write, email notification, CRM webhook,
  etc.) and confirm the new interest value passes through cleanly. This is
  the one part of this change that has real functional risk — a UI-only
  checkbox that doesn't get captured on submit will silently lose SMB leads.
  Flag this explicitly to me if you're not sure where form submissions
  currently go.

## Optional polish

The reference mockup (`reference_mockups/preview_waitlist_form_v2.png`)
shows a small "NEW" badge next to this option to make it visually
discoverable since it's the newest addition. This is optional — include it
only if the existing form styling has an easy pattern for small inline
badges; don't introduce a new visual component just for this.
