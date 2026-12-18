# Changelog

## 0.9.0 — 2026-12-18

- **New theme: The Journey of a Sheet of Paper** (`?theme=paper`, 2nd c. BCE–1517, 8 stops: Luoyang, Samarkand, Baghdad, Dunhuang as an interlude, Xàtiva, Fabriano, Mainz, Wittenberg). Every statement is backed by a source named in the theme; unverifiable claims were left out, and the Talas prisoner story is presented as the legend historians reject. Source of truth: `scripts/paper_theme.py`. Closes #14.
- **Stop images**: a stop may carry `img` {src, page, cap, credit, lic}. Shown on the stop card with caption, credit and licence, opens full-screen on tap, and removes itself if it fails to load. Paper uses six Wikimedia Commons files whose licences were checked (CC0, public domain, one CC BY-SA 4.0).
- **Walk a theme backwards**: ⇄ on the theme card; `?theme=ID&dir=rev` (stop N counts from the end). Optional `summaryRev` and per-stop `next` / `back` bridge lines; themes without them simply reverse.
- **Deep links**: Copy link on every card and on the theme card. City, person and event cards are now in the URL as `card=city:Name`, `card=person:Name`, `card=event:Wikipedia_title~YEAR` and reopen on load; closing the card removes it. Saved stop refs keep the forward index, so marks survive a direction change.
- Fixed: city cards passed their ref to `Array.map` instead of `card()`, so cities could not be saved or counted as seen.
- Static pages (`/p/`): Open Graph and Twitter tags on every page (themes use their first stop image), stop anchors (`#stop-N`), a "walk it backwards" link per theme and stop, stop images with credits. `llms.txt` documents `dir=rev` and `card=`.

## 0.8.0 — 2026-12-18

- **Simplified Chinese** as its own option (`?lang=zh-hans`). Data stays in Traditional; `public/hans.js` converts what is on screen with a character map generated from the site's own text (OpenCC t2s, 754 characters) plus whole-word fixes (畢昇 → 毕昇, 乾隆, 反覆 → 反复). Default: CN visitors and zh-CN/zh-SG browsers get Simplified, TW/HK/MO Traditional. Also on `/dharma/` and `/changelog/`, on the share card, and with Noto Serif SC. Search folds both scripts, so 造纸术 finds 造紙術.
- **Life routes**: 50 people with no or very short routes now have dated stops from birth to death; birthplaces made explicit where the trace used the home city (13 were wrong); unknown births (Euclid, Ibn Fadlan) are no longer invented. Gutenberg's Strasbourg was plotted on Basel.
- **Life on the timeline**: playback shows each stop's real year (it stayed on the slice year); a traced person's lifespan and stops are drawn on the timeline.

## 0.7.0 — 2026-12-17

- **Share card, redone**: four styles (Parchment 宣紙, Night 墨夜, Vermilion 朱印, Celadon 青瓷) and three formats (Phone 1080×1350, Square 1080×1080, Wide 1200×630; phones default to Phone). Each card carries a map of the year you are looking at, your progress, badges, and a QR code to oikoumene.space (pre-computed, no extra library). Tap the preview to view it full-screen; Share uses the phone's share sheet with the image (falls back to sharing the link), plus Save and Copy link. Your choice of style and format is remembered.
- **People**: the Buddha, Kumārajīva, Faxian, Zhang Qian, Jianzhen, Yijing, Ennin, Ibn Fadlan, Rabban Bar Sauma, Vasco da Gama, Evliya Çelebi and Herodotus, each with a traced route (74 people). People can carry a second tag: the pilgrim monks and Xuanzang are under both Religion and Travellers (15 travellers).
- The maker is credited as Yuexiang.
- **What's new**: a plain-language history of the main releases in English and Chinese (`public/data/changelog.json`), shown in the atlas (footer version link, About card; a dot on ? when there is a release you haven't seen) and as a page at `/changelog/`.
- **Start over**: a ↺ button above ⌂, and clicking the logo, bring the atlas back to its opening state (323 BCE, all categories, no theme, trace or panel open, full view).

## 0.6.1 — 2026-12-17

- **Mobile and foldables**: the map's drawing area now follows the screen's shape. Portrait phones, folded and unfolded Galaxy Folds and upright tablets start closer in on Europe → India instead of a thin strip between empty sea; pinch out to see the whole map, and panning works at every zoom. Pointer, pinch and wheel maths were corrected for the new viewBox.
- Phone footer is one timeline plus one control row (171 → 111 px); Population / GDP moved into the layers drawer. On 760–1099 px screens (Fold open in landscape, iPad mini landscape) header tools go into the drawer instead of running off-screen. Below 360 px the wordmark hides so search keeps its room. Minor year ticks hide below 1200 px.
- Category chips at the top have an All / None toggle.
- People tags: Politics is split into Rulers (帝王, 20), Generals & statesmen (將相, 3) and Travellers (旅行家, 3).
- Fixed: 59 polities had no Chinese name and showed in English in the Chinese UI (e.g. Zhou states → 周諸侯國, Đại Việt → 大越, Yamato → 大和); names added to the data and to `scripts/names.py`.
- Fixed: data files are fetched with a version query (`DV` in `index.html`), so a new release is not mixed with day-old cached JSON.

## 0.6.0 — 2026-12-17

- **Chinese is now Traditional (繁體中文)** throughout: UI strings, polity, city, people, event and theme texts, the Dharma Roads essay, the Chinese README and THEMES, and the name dictionary in `scripts/names.py` so rebuilt slices stay Traditional (OpenCC s2tw, character-level; Japanese untouched). Fonts switched to Noto Serif TC; zh Wikipedia links open the zh-tw variant.
- Themes menu: tag chips with counts and a tag filter; each theme lists its tags.
- Three **Journeys** themes: a journey through classical music (1607–1913, 12 premieres from Mantua to the Rite of Spring), the Grand Tour (1670–1864, 12 stops from Dover to Thomas Cook), Ibn Battuta (1325–1355, 13 stops from Tangier to Timbuktu). Closes #2 and #6.
- "Chan, Seon, Zen" is now titled "Zen".
- People menu: category tags on each person and filter chips (politics, science, technology, thought, religion, art).
- Logo: a T-O map (the medieval diagram of the inhabited world — Asia above, Europe and Africa below) as favicon, touch icon, web manifest and header mark.
- Default UI language follows the visitor's country (from Cloudflare at the edge via a tiny Worker route, `/cf.json`; nothing stored), then the browser language; a manual choice is remembered.

## 0.5.0 — 2026-12-17

- **Daily quiz**: five questions generated from the atlas data with a date seed (polity at a city in a year, a city's name in a year, an event's year, who was alive, which theme a stop belongs to); score, best, day streak; every answer links to the card that explains it.
- **Badges**: eight, three tiers each, computed from what you have opened (Geographer, Chronicler, Philosopher, Historian, Pilgrim, Strategist, Scholar, Streak).
- **Share card**: a 1200×630 image of your progress and badges, drawn on canvas, saved locally or shared via the system share sheet.
- **My atlas**: save any card with ☆; a panel shows progress (people, cities, events, each theme's stops), saved and recent items; export/import JSON. Browser-local only.
- **Life playback**: ▶ on a person's card animates their life trace place by place, with a clickable life strip; `?person=Name&play=1`.
- **People** is now a searchable menu grouped by era (the marker toggle lives inside it); the About card follows the UI language.
- **About** card on first visit and behind ?; author credit in the footer; `<noscript>` summary.
- **Crawlable pages**: `scripts/build_pages.py` writes `/p/` (230 plain pages for themes, people, cities, slices with JSON-LD), `llms.txt`, `robots.txt`, `sitemap.xml`; `skills/oikoumene/SKILL.md` for AI agents.

## 0.4.0 — 2026-12-11

- **The Dharma Roads**: five new themes on how Buddhism left India and came back out of China — Aśoka and the first spread (12 stops), the Dharma on the Silk Road (12), Theravāda in Southeast Asia (10), Chan/Seon/Zen (12), Buddhism and Hinduism in India (10) — en/zh, with sources on each card. Themes menu now groups a series.
- `/dharma/`: an illustrated essay in English and Chinese with fixed screenshots from the atlas, one chapter per theme and a sixth on the modern reverse flow that runs past the atlas's 1945 edge.
- Theme stops outside the timeline range are clamped on the timeline instead of drawn off it.

## 0.3.0 — 2026-11-15

- 38 new events for East and South Asia (Confucius, Qin and Han, Cai Lun, the Diamond Sutra, gunpowder, Bi Sheng, the compass at sea, Zhu Xi, Zheng He, Hangul, the Opium War, Meiji, Ashoka, Aryabhata, the Tale of Genji…): the chronicle was Europe-heavy, which was an omission, not a position.
- Japanese UI (seventh language), README.ja and THEMES.ja.
- Search box says when nothing matches instead of staying silent.
- Timeline now ends in 1945 instead of 2000: present-day borders are out of scope. The 2000 slice is removed; 1920 and 1945 slices added (30 slices in all), with a caveat on the slice card explaining that 20th-century slices show de facto control, not sovereignty.
- Events after 1945 removed (8); population and GDP series clipped at 1940.
- Occupation zones named by territory (Germany, Japan, Korea); pre-partition India drawn as one.
- Worker deployment config, compact header and phone drawer, tour marker sizing (PR #27, Cursor agent).
- README credits AI assistants per tool, matching the commit trailers.

## 0.2.0 — 2026-11-08

- Civilization lens (*Focus on* in the phase card, `?civ=`) and category solo by double-click

- Theme focus mode: four stories (Alexander and Greek thought, Barbarian Migrations, Mongol Invasions, Rise of Islam), `?theme=&stop=` deep links
- Population and GDP overlays on the timeline (world, Europe, China, Middle East)
- People layer with 62 biographies and life traces; city histories; Wikipedia buttons
- Six UI languages (Italian added); English-first README with FR/DE/IT translations
- Marker click fix; clearer category chips; Themes menu separated from layers

## 0.1.0 — 2026-11-08

First public release.

- Old World extent (30°W–150°E, 0–80°N) on the Equal Earth projection
- 29 border slices, 500 BCE → 2000 CE, from historical-basemaps, with ghosted previous slice
- Shaded relief, rivers, lakes, ranges, deserts, peaks from Natural Earth / basemap-data
- 128 cities with multilingual name genealogies; 29 with taglines and histories
- 62 people with biographies and life traces
- 138 events in six categories; chronicle column; era timeline; tour mode
- Search across cities, people, polities, events
- UI in English, French, German, Italian, Spanish, Chinese
- Deep links: `?year=`, `?lang=`, `?journey=`, `?tour=`
