# My Patwari — land record explainers

Vertical (1080×1920, 30 fps) explainers built with [Remotion](https://www.remotion.dev/).
Editions: Punjab (Hindi `hi`, Punjabi `pa`), Haryana (`hr`), Uttar Pradesh (`up`).

## Uttar Pradesh edition

- Text: `UP_TEXT` in each `src/episodes/*.tsx` (helper and sources in `src/up.ts`)
- Voiceover scripts: `voice/*.up.json` (Edge TTS, `hi-IN-MadhurNeural`)
- Build: GitHub Actions → `.github/workflows/build.yml` renders all 13 UP items in parallel and
  attaches them to the `up-latest` release (full file, a copy under 3.5 MB, cover, check stills, voice files).

## Local commands

```powershell
npm run studio                               # live preview
python voice/tts.py voice/ep04.up.json       # UP voiceover for one episode
npx remotion render EP04-Jamabandi-UP out/up/ep04-khatauni-up.mp4
```

Content is state-specific. Verify facts before publishing.
