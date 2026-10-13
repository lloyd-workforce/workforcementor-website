---
name: GridSignal video storage
description: Storage location and handling guidance for the uploaded GridSignal recording.
---

The GridSignal recording is stored in the Replit App Storage default bucket under `portfolio/gridsignal-recording-2026-10-12.mp4`. It is a 236 MB MP4 and is not currently displayed on the portfolio page.

**Why:** The user chose to store the video for later, and bundling a file this large into the website or Git would be inappropriate.

**How to apply:** Retrieve it from the app's default App Storage bucket with the Replit object storage SDK when the user wants to use it. Do not add the MP4 to the website bundle or Git.
