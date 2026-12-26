## Current cut (branch `final-cut`)

`npm run check`, then `npm run preview` (writes `out/preview.mp4`). Scenes are in `src/scenes.tsx`, timing and on-screen text in `src/film.json`, narration in `src/narration.json`, footage in `public/film/`. The voice is Kokoro `af_heart` (`scripts/voice.py`). The sections below describe the earlier cut and are out of date.

# Dilettare case-study video

Status: initialised. No video, narration or audio has been produced.

## Capture the sites (on your computer, Node 20 or later)

    npm install
    npx playwright install chromium
    npm run capture

The script only reads pages: it blocks form submissions and never opens WhatsApp.
It blurs reviews and hides phone numbers, but check every image before using it.
`public/capture-report.json` lists any step that failed. Failed captures stay as placeholders.

## Work on the video

    npm run check    # types, duration, layout, contrast, assets
    npm run studio   # preview
    npm run render   # refuses while an asset the storyboard uses is missing

Edit `src/storyboard.json`, `src/theme.json`, `src/layout.json`. See `ASSETS.md` for files.

## Later, after approval
Narration script, then a warm, professional AI female voice with a neutral Indian English accent in `public/audio/`.

# dilettare-video-project