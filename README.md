# Manifest

A browser-based vision board maker with editable collages, posters, Vision Bingo, before-and-after layouts, and a monthly goal journal.

[Open Manifest](https://manifest-vision-studio.peakedapex512.chatgpt.site)

## Run locally

Serve this folder with any static HTTP server. For example, run `python -m http.server 8000` and open http://localhost:8000.

## Deploy

The repository root contains the complete static website. Use the Other preset on Vercel, serve the root directory, and leave the build command empty. No API keys or database setup are required.

## Privacy and storage

Boards, imported photos, and journal entries are stored in the current browser using IndexedDB. They do not sync across browsers, devices, or domains. Download a PNG or JPG before clearing site data. Calendar reminders require importing the downloaded calendar file. Fonts load from Google Fonts.
