# Sabil · سَبِيل

A path to understanding. Sabil is a free, mobile-first companion for people learning the essentials of Islam.

**Live website:** [salimtech1.github.io/Sabil](https://salimtech1.github.io/Sabil/)

## Preview

[Desktop preview](docs/desktop.png) · [Dark theme](docs/dark-desktop.png) · [Mobile learning path](docs/mobile-journey.png) · [Wudu guide](docs/mobile-guide-wudu.png) · [Arm-washing illustration](docs/wudu-arm-washing.png) · [Salah illustrated sitting guide](docs/salah-final-sitting.png)

<p><img src="docs/mobile-home.png" alt="Sabil mobile homepage" width="250"> <img src="docs/mobile-guide-wudu.png" alt="Illustrated wudu guide" width="250"> <img src="docs/mobile-duas.png" alt="Arabic duas and meanings" width="250"></p>

## Learn at your own pace

- A 30-day learning path: belief, purification, salah, Qur’an, daily life and sustainable learning.
- Four illustrated, step-by-step guides: shahada, wudu, salah and Qur’an reading.
- [Guided salah practice](docs/salah-practice.png): a 17-step introductory two-unit Fajr learning sequence with postures, common phrases, meanings, and references.
- [Listen and repeat](docs/pronunciation.png): optional on-device Arabic speech for non-Qur’anic prayer phrases, human recitation links for Qur’anic duas, and optional microphone playback that stays in memory. No generated Qur’an recitation, grading, API keys or audio uploads.
- [Beginner FAQ](docs/faq.png): nine searchable, sourced questions.
- Seven short duas and remembrances with Arabic, approximate transliteration, English meanings and reference links.
- A searchable glossary, light/dark theme and private local reading progress.
- Installable, offline-friendly static web app; no login, backend, analytics, paid API or ChatGPT subscription required.

The site is hosted independently through GitHub Pages. It contains original educational summaries with direct links to the Qur’an, relevant hadith and beginner guides. Sabil is not a fatwa service or a scholar-reviewed course. It acknowledges differences in worship practices; readers should consult qualified teachers for personal circumstances, precise pronunciation and full instruction.

## Run locally

No package installation or build step is required for the website.

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. The site uses native ES modules and hash-based navigation. For the offline experience, first visit online; external references require a connection.

## Development & testing

- `index.html`, `style.css`, `app.js` — interface
- `data.js` — original lessons, guides, duas, glossary and source registry
- `assets/` — original line art, icons and self-hosted fonts
- `sw.js` and `manifest.webmanifest` — offline cache and installability

```bash
npm run check
```

Optional browser regression test: install Playwright as a development dependency and its Chromium browser, then serve the site and run `SABIL_URL=http://localhost:8000 node tests/browser-check.mjs`. The test checks navigation, progress, guides, glossary, theme and offline behavior; it writes review screenshots to `docs/`. For the v4-to-v5 migration run `node tests/upgrade-check.mjs`; bump the service worker cache version with every asset or lesson update to ensure returning offline learners receive corrections. Set `CHROME_PATH` to use an existing compatible browser. Run `node tests/practice-check.mjs` for the new practice flow, local-speech fallback, mock microphone playback, FAQ and responsive/offline checks.

## Sources and corrections

Every lesson provides direct source links; the site’s **About & sources** page explains its scope, sources, and correction process. Do not infer religious authority or scholarly certification from an automated test. If you identify inaccurate wording, [open an issue](https://github.com/salimtech1/Sabil/issues) with the relevant verse or hadith reference.

Code, original illustrations and educational summaries: MIT. Self-hosted fonts have independent licenses in `assets/fonts/`. Linked external content belongs to its respective owners and is not bundled.
