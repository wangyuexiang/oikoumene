<p align="center"><img src="docs/screenshot.png" width="820" alt="Oikoumene — the Old World in 1200 CE, with Genghis Khan's life trace"></p>

<h1 align="center">Oikoumene</h1>
<p align="center"><em>The inhabited world, 500 BCE → 1945, on one map you can scrub through time.</em></p>
<p align="center">
<a href="https://oikoumene.space"><b>Live</b></a> ·
<a href="#try-these">Try these</a> ·
<a href="#data">Data</a> ·
<a href="docs/THEMES.md">Themes</a> ·
<a href="https://oikoumene.space/changelog/">What's new</a> ·
<a href="CONTRIBUTING.md">Contribute</a>
</p>
<p align="center"><sub>
<a href="docs/README.fr.md">Français</a> · <a href="docs/README.de.md">Deutsch</a> · <a href="docs/README.it.md">Italiano</a> · <a href="docs/README.zh.md">中文</a> · <a href="docs/README.ja.md">日本語</a>
</sub></p>

---

**Oikoumene** (οἰκουμένη, *oy-koo-MEH-nee*) was the Greek word for "the inhabited world": everything the ancients knew of, from the Pillars of Hercules to the land of the Seres. This atlas draws that world — Atlantic to Japan, Equator to Arctic — as a single continuous map with a timeline underneath, so you can watch empires rise, cities change their names, and people move across it.

The public atlas uses static HTML, JSON and [d3-geo](https://github.com/d3/d3-geo). Guests can browse and play without an account. An optional Cloudflare Worker and D1 database sync bookmarks and Daily City guesses for signed-in users. See [Privacy and data controls](https://oikoumene.space/privacy/) and the [public data guide](https://oikoumene.space/llms.txt).

## What is on the map

| Layer | What you get |
|---|---|
| **Borders** | 30 slices between 500 BCE and 1945, the end of the Second World War. The previous slice is ghosted as a dashed line so gains and losses are visible at a glance. |
| **Relief** | Shaded terrain, rivers, lakes, named ranges, deserts and peaks under everything, so an empire sits on the mountains and deserts that shaped it. |
| **Cities** | 128 cities with every name they have carried, in the script of whoever ruled them (Byzantion → Constantinople → Qusṭanṭīniyya → İstanbul), their capital periods, and for the major ones a tagline and a short history. |
| **People** | 74 figures shown where they lived during the current slice. Each has a biography and a *Trace life* button that draws their movements: Alexander to the Indus, Xuanzang to Nalanda, Ibn Battuta to Hangzhou. |
| **Events** | 168 events in six colour-coded categories: politics, science, technology, thought, religion, art. They appear on the map, on the timeline, and in a chronicle column grouped by era. |
| **Life playback** | ▶ on a person's card walks the map through their life, place by place; the strip under the biography jumps to any stop. `?person=Name&play=1` links to it. |
| **My atlas** | ☆ on any card saves it; the panel shows what you have explored (people, cities, events, every theme's stops), saved and recent items, with export/import as JSON. A **daily quiz** (five questions generated from the data, same for everyone that day), eight **badges** and a **share card** image. Stored in your browser only. |
| **Tour** | One button flies through every period and lands on its defining event. |
| **Population & GDP** | Two toggles under the timeline draw world population and world GDP (log scale) across the era bands, so the Black Death dip and the post-1800 hockey stick sit right under the borders. Sources in `data/series.json`. |
| **Languages** | English, French, German, Italian, Spanish, Chinese (Simplified and Traditional), Japanese. Every card links to Wikipedia. |
| **For crawlers and agents** | `/p/` has a plain page for every theme, person, city and slice (JSON-LD, deep links); `/llms.txt` explains the link grammar; `skills/oikoumene/SKILL.md` drops into Claude Code. Regenerate with `python3 scripts/build_pages.py --base https://your.domain`. |

## Try these

| | |
|---|---|
| [`?year=-323`](https://oikoumene.space/?year=-323) | The world the year Alexander died |
| [`?year=1200`](https://oikoumene.space/?year=1200) | Just before the Mongols |
| [`?year=1453&lang=en`](https://oikoumene.space/?year=1453&lang=en) | Constantinople falls |
| [`?theme=alexander`](https://oikoumene.space/?theme=alexander) | Alexander's campaigns, told as the spread of Greek thought |
| [`?theme=mongols&stop=8`](https://oikoumene.space/?theme=mongols&stop=8) | Straight to the sack of Baghdad |
| [`?theme=chan`](https://oikoumene.space/?theme=chan) | Zen from Shaolin to Kyoto, one of five themes in *The Dharma Roads* |
| [`?theme=music&stop=7`](https://oikoumene.space/?theme=music&stop=7) | Beethoven's four-hour concert in a freezing Vienna theatre, 1808 |
| [`/dharma/`](https://oikoumene.space/dharma/) | The illustrated essay: how Buddhism left India, and how it came back out of China |
| [`?person=Ibn_Battuta&play=1`](https://oikoumene.space/?person=Ibn_Battuta&play=1) | A life played back on the map, place by place |
| [`/p/`](https://oikoumene.space/p/) | Every theme, person, city and slice as a plain page — for search engines, AI assistants and slow connections |
| [`?year=1000&civ=islam`](https://oikoumene.space/?year=1000&civ=islam) | The Islamic world alone, at its widest |
| [`?tour=1`](https://oikoumene.space/?tour=1) | Sit back and watch |

Search the box at the top for any city, person, polity or event, in any of its names. Click a person, then *Trace life*. Toggle event categories with the coloured chips.

## Run it yourself

```bash
git clone https://github.com/wangyuexiang/oikoumene.git
cd oikoumene/public && python3 -m http.server 8000
```

Deploy by pointing any static host at `public/`. On Cloudflare Pages or Vercel: no build command, output directory `public`.

## Data

Everything is plain JSON under `public/data/`, written to be edited by hand:

| File | Contents |
|---|---|
| `emea_<year>.json` | Border polygons for one slice, with `en` and `zh` names |
| `cities.json` | Name genealogy, capital periods, tagline, history, Wikipedia titles |
| `people.json` | Lifespan, home, category, biography, journey stops, Wikipedia titles |
| `events.json` | Year, category, place, text, Wikipedia titles |
| `themes/*.json` | One focus story each: span, summary, sources, stops with text |
| `series.json` | Time series drawn on the timeline (population, GDP), with units and sources |
| `physical.json` · `relief.webp` | Natural Earth land, water, ranges, peaks; shaded relief |

`scripts/` rebuilds borders and the physical layer from their upstream sources. [CONTRIBUTING.md](CONTRIBUTING.md) shows how to add a city, a person, an event, or correct a border, with copy-paste examples.

## Themes

A theme is a story you step into: everything not part of it fades, the timeline shows its span, and you walk it stop by stop with a card at each. Twelve are live — **Alexander and the spread of Greek thought**, **the Barbarian Migrations**, **the Mongol Invasions**, **the Rise of Islam**, three **Journeys** (a journey through classical music, the Grand Tour, Ibn Battuta), and the five chapters of **The Dharma Roads** (Aśoka, the Silk Road, Theravāda in Southeast Asia, Zen, Buddhism and Hinduism in India), which also have an [illustrated essay](https://oikoumene.space/dharma/) — and twenty more are proposed, with the reasons for choosing them, in [docs/THEMES.md](docs/THEMES.md) (also in [French](docs/THEMES.fr.md), [German](docs/THEMES.de.md), [Italian](docs/THEMES.it.md), [Chinese](docs/THEMES.zh.md) and [Japanese](docs/THEMES.ja.md)) — wars and their routes, the Grand Tour, the Silk Road, the Black Death, how Greek learning travelled into Arabic and back. **Vote with 👍 on the issues tagged `theme`** and we build them in that order.

## Sister project

Oikoumene is modelled on [江山時序 jiangshan-map](https://github.com/DeanChensj/jiangshan-map) by Dean Chen, which does the same for China with hand-digitised borders and reign-era chronology. The two share an interaction model and a `?year=` link convention. The intention is that place links hop between them, so a journey from Chang'an to Baghdad can be followed end to end.

## Known limits

- Borders come from [historical-basemaps](https://github.com/aourednik/historical-basemaps), a continental-scale dataset with known errors. They are schematic. The plan is to replace them period by period with hand-digitised borders referenced to Euratlas and the Barrington Atlas.
- The atlas stops in 1945 on purpose: present-day borders are not history yet, and an atlas is not the place to argue them. The two 20th-century slices (1920, 1945) record *de facto* control in the middle of civil wars and occupations — warlord-held provinces, occupation zones, Soviet-held Manchuria — exactly as the source dataset draws them, with a caveat on the slice card saying so. They are not statements about sovereignty, then or now.
- Biographies and city histories are short orientations written for this atlas, not scholarship. Corrections are welcome as issues or pull requests.
- Polity names and event text exist in English and Chinese; the other UI languages fall back to English for those fields.

## Built with AI assistants

The direction, the editorial choices and the name are Yuexiang's. Most of the keystrokes are not. Which assistant did what is recorded where it belongs — in the git history, as `Co-authored-by` trailers on each commit — and summarised here:

| Assistant | What it did |
|---|---|
| [Claude](https://claude.ai) (Anthropic) | The data pipeline, the page, the biographies, city histories and theme essays, the READMEs, November 2026. |
| [Cursor](https://cursor.com) agent | Worker deployment config, the phone toolbar and drawer, tour fixes (PR #27). |

If something is wrong, it is still our fault, and an issue is the right place to say so.

## Credits and licence

- Borders: [aourednik/historical-basemaps](https://github.com/aourednik/historical-basemaps), CC BY 4.0
- Relief, rivers, lakes, land: [Natural Earth](https://www.naturalearthdata.com/) and matplotlib `basemap-data`, public domain
- Projection and geometry: [d3-geo](https://github.com/d3/d3-geo), ISC · Equal Earth projection by Šavrič, Patterson and Jenny
- Fonts: Cormorant Garamond, Noto Serif SC, IBM Plex Mono (Google Fonts)
- Interaction model after jiangshan-map (GPL-3.0; no code reused)

Code and curated data in this repository: [MIT](LICENSE).
