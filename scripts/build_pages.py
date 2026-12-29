#!/usr/bin/env python3
"""Static, crawlable pages for the atlas: one per theme, person, city and slice, plus llms.txt,
robots.txt and sitemap.xml. The atlas itself renders in JavaScript; these pages are what search
engines and AI crawlers read, and each one links back into the atlas with a deep link.

    python3 scripts/build_pages.py [--base https://your.domain]

Without --base, sitemap.xml and canonical links are written relative (set the base once the
domain is fixed)."""
import json, os, sys, re, html, datetime
ROOT=os.path.join(os.path.dirname(__file__),'..','public'); D=os.path.join(ROOT,'data')
BASE=''
for i,a in enumerate(sys.argv):
    if a=='--base' and i+1<len(sys.argv): BASE=sys.argv[i+1].rstrip('/')
def J(f): return json.load(open(os.path.join(D,f),encoding='utf-8'))
INDEX=J('index.json'); EVENTS=J('events.json'); PEOPLE=J('people.json'); CITIES=J('cities.json')
THEMES=[J('themes/'+t['id']+'.json') for t in J('themes/index.json')]
def fy(y): return f'{-y} BCE' if y<0 else f'{y} CE'
def fyz(y): return f'前 {-y}' if y<0 else f'公元 {y}'
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
E=html.escape
OUT=[]
CSS="body{margin:0;background:#f4efe4;color:#2a2420;font:18px/1.55 'EB Garamond','Noto Serif TC',Georgia,serif}main{max-width:48em;margin:0 auto;padding:28px 16px 60px}a{color:#9b3b2a}h1{font-size:2.1em;line-height:1.05;margin:.3em 0}h2{font-size:1.3em;margin:1.4em 0 .4em}.k{font:12.5px ui-monospace,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;color:#9b3b2a}.zh{font-family:'Noto Serif TC',serif}.open{display:inline-block;font:13px ui-monospace,Menlo,monospace;border:1px solid #9b3b2a;padding:7px 12px;border-radius:3px;text-decoration:none;margin:14px 0}.sm{font:12.5px ui-monospace,Menlo,monospace;color:#6b625a}ul{padding-left:1.2em}li{margin:.25em 0}nav{font:13px ui-monospace,Menlo,monospace;color:#6b625a}nav a{color:#6b625a;text-decoration:none}@media(prefers-color-scheme:dark){body{background:#1a1713;color:#ece4d6}a{color:#d9755f}.open{border-color:#d9755f}}"
def page(path,title,desc,body,ld=None,zh_title=None,img=None):
    url=(BASE+'/'+path) if BASE else '/'+path
    canon=f'<link rel="canonical" href="{E(url)}">' if BASE else ''
    ogi=img or ((BASE or '')+'/og.jpg')
    canon+=f'<meta property="og:type" content="article"><meta property="og:site_name" content="Oikoumene"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">'+(f'<meta property="og:url" content="{E(url)}">' if BASE else '')+f'<meta property="og:image" content="{E(ogi)}"><meta name="twitter:card" content="summary_large_image">'
    ldj=f'<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>' if ld else ''
    h=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><title>{E(title)} · Oikoumene</title><meta name="description" content="{E(desc)}">{canon}{ldj}<style>{CSS}</style></head><body><main><nav><a href="/">Oikoumene</a> · <a href="/p/">index</a> · <a href="/dharma/">The Dharma Roads</a> · <a href="https://github.com/wangyuexiang/oikoumene">GitHub</a></nav>{body}<p class="sm">Oikoumene · an open historical atlas of the Old World, 500 BCE–1945, by Yuexiang. Borders: historical-basemaps (CC BY 4.0), schematic. Text: CC BY 4.0. <a href="https://github.com/wangyuexiang/oikoumene">Source</a>.</p></main></body></html>'''
    fp=os.path.join(ROOT,path); os.makedirs(os.path.dirname(fp),exist_ok=True)
    open(fp,'w',encoding='utf-8').write(h); OUT.append(path)
def tt(o,l='en'): return o.get(l) or o.get('en') or ''
# themes
for th in THEMES:
    n=len(th['stops'])
    body=f'<div class="k">Theme · {E(tt(th["subtitle"]))}</div><h1>{E(tt(th["title"]))}</h1><h1 class="zh" style="font-size:1.4em;font-weight:400">{E(tt(th["title"],"zh"))}</h1><p>{E(tt(th["summary"]))}</p><p class="zh">{E(tt(th["summary"],"zh"))}</p><a class="open" href="/?theme={th["id"]}">Walk it in the atlas → {n} stops</a> <a class="open" href="/?theme={th["id"]}&dir=rev">Walk it backwards ←</a>'
    if th.get('summaryRev'): body+=f'<p class="sm">Backwards: {E(tt(th["summaryRev"]))}</p>'
    body+='<h2>Stops</h2><ol>'
    for i,st in enumerate(th['stops']):
        im=st.get('img'); fig=f'<figure style="margin:.5em 0"><img src="{E(im["src"])}" alt="{E(tt(im["cap"]))}" loading="lazy" referrerpolicy="no-referrer" style="max-width:100%;max-height:320px"><figcaption class="sm">{E(tt(im["cap"]))} · <a href="{E(im["page"])}">{E(im["credit"])} · {E(im["lic"])}</a></figcaption></figure>' if im else ''
        body+=f'<li id="stop-{i+1}"><b>{E(fy(st["y"]))} · {E(tt(st["name"]))}</b> <span class="zh">{E(tt(st["name"],"zh"))}</span>{fig}<br>{E(tt(st["text"]))}<br><span class="zh">{E(tt(st["text"],"zh"))}</span> <a class="sm" href="/?theme={th["id"]}&stop={i}">open ↗</a> <a class="sm" href="/?theme={th["id"]}&stop={n-1-i}&dir=rev">backwards ↗</a></li>'
    body+=f'</ol><p class="sm">Sources: {E(th.get("source",""))}</p>'
    ld={"@context":"https://schema.org","@type":"Article","headline":tt(th['title']),"description":tt(th['subtitle']),"inLanguage":["en","zh"],"author":{"@type":"Person","name":"Yuexiang"},"isPartOf":{"@type":"WebSite","name":"Oikoumene"}}
    oimg=th.get('ogImg') or next((st['img']['src'] for st in th['stops'] if st.get('img')),None)
    page(f'p/themes/{th["id"]}.html',tt(th['title']),tt(th['subtitle']),body,ld,img=oimg)
# people
for pp in PEOPLE:
    s=slug(pp['en']); desc=pp['desc'].get('en','')
    places=''.join(f'<li>{E(fy(q["y"]))} · {E(q["en"])} <span class="zh">{E(q["zh"])}</span></li>' for q in pp.get('places',[]))
    body=f'<div class="k">Person · {E(fy(pp["span"][0]))} – {E(fy(pp["span"][1]))}</div><h1>{E(pp["en"])} <span class="zh" style="font-weight:400">{E(pp["zh"])}</span></h1><p><i>{E(tt(pp["title"]))}</i></p><p>{E(desc)}</p><p class="zh">{E(pp["desc"].get("zh",""))}</p><a class="open" href="/?person={E(pp["en"].replace(" ","_"))}&play=1">Play this life on the map →</a>'+(f'<h2>Life trace</h2><ul>{places}</ul>' if places else '')+f'<p class="sm"><a href="https://en.wikipedia.org/wiki/{E(pp["w"].replace(" ","_"))}">Wikipedia</a></p>'
    ld={"@context":"https://schema.org","@type":"Person","name":pp['en'],"alternateName":pp['zh'],"description":tt(pp['title']),"sameAs":f'https://en.wikipedia.org/wiki/{pp["w"].replace(" ","_")}'}
    page(f'p/people/{s}.html',pp['en'],tt(pp['title']),body,ld)
# cities
for c in CITIES:
    s=slug(c['en']); names=''.join(f'<li>{E(fy(n["from"]))} – {E(fy(min(n["to"],1945)))}: <b>{E(n["en"])}</b> {E(n.get("loc",""))} <span class="zh">{E(n["zh"])}</span></li>' for n in c['names'])
    caps=', '.join(f'{fy(a)}–{fy(min(b,1945))}' for a,b in c.get('cap',[]))
    d=c.get('desc',{}); tag=c.get('tag',{})
    body=f'<div class="k">City · {c["coord"][1]:.2f}°N {c["coord"][0]:.2f}°E</div><h1>{E(c["en"])}</h1>'+(f'<p><i>{E(tt(tag))}</i></p>' if tag else '')+(f'<p>{E(tt(d))}</p><p class="zh">{E(tt(d,"zh"))}</p>' if d else '')+f'<h2>Names through time</h2><ul>{names}</ul>'+(f'<p class="sm">Capital: {E(caps)}</p>' if caps else '')+f'<a class="open" href="/?year={c["names"][0]["from"] if c["names"][0]["from"]>-500 else -500}">See it on the map →</a><p class="sm"><a href="https://en.wikipedia.org/wiki/{E(c["w"].replace(" ","_"))}">Wikipedia</a></p>'
    ld={"@context":"https://schema.org","@type":"City","name":c['en'],"alternateName":[n['en'] for n in c['names']],"geo":{"@type":"GeoCoordinates","latitude":c['coord'][1],"longitude":c['coord'][0]}}
    page(f'p/cities/{s}.html',c['en'],f'{c["en"]}: names, capital periods and history on the Oikoumene atlas.',body,ld)
# years
for i,sl in enumerate(INDEX):
    y=sl['year']; nxt=INDEX[i+1]['year'] if i+1<len(INDEX) else 1946
    g=json.load(open(os.path.join(D,sl['file']),encoding='utf-8'))
    pols=sorted({f['properties']['en'] for f in g['features'] if f['properties'].get('en')})
    evs=[e for e in EVENTS if y<=e['y']<nxt]
    body=f'<div class="k">Slice {i+1} of {len(INDEX)} · {E(fy(y))} → {E(fy(nxt-1))}</div><h1>The world in {E(fy(y))}</h1><h1 class="zh" style="font-size:1.4em;font-weight:400">{E(fyz(y))} 的世界</h1>'+(f'<p><b>Note.</b> {E(sl["note"]["en"])}</p><p class="zh">{E(sl["note"]["zh"])}</p>' if sl.get('note') else '')+f'<a class="open" href="/?year={y}">Open this slice in the atlas →</a><h2>{len(pols)} polities</h2><p>{E(", ".join(pols))}</p><h2>Events {E(fy(y))}–{E(fy(nxt-1))}</h2><ul>'+''.join(f'<li>{E(fy(e["y"]))} · {E(e["en"])} <span class="zh">{E(e["zh"])}</span></li>' for e in evs)+'</ul>'
    page(f'p/years/{y}.html',f'The world in {fy(y)}',f'Borders, polities and events of {fy(y)} on the Oikoumene atlas.',body)
# changelog (What's new), bilingual; ?lang=zh or a Chinese browser shows Chinese first
NEWS=J('changelog.json')
def news_html(l):
    return ''.join(f'<section><div class="k">v{E(n["v"])} · {E(n["date"])}</div><h2 style="margin-top:.2em">{E(n["title"][l])}</h2><ul>'+''.join(f'<li>{E(i)}</li>' for i in n["items"][l])+'</ul></section>' for n in NEWS)
body=('<div class="sm"><a href="#" onclick="sw(\'en\');return false">English</a> · <a href="#" onclick="sw(\'zh-hans\');return false">简体中文</a> · <a href="#" onclick="sw(\'zh\');return false">繁體中文</a></div>'
 +'<div data-l="en"><h1>What&#39;s new</h1><p>Main updates to the atlas, newest first. The detailed developer log is <a href="https://github.com/wangyuexiang/oikoumene/blob/main/CHANGELOG.md">CHANGELOG.md</a>.</p>'+news_html('en')+'</div>'
 +'<div data-l="zh" class="zh" hidden><h1>更新日誌</h1><p>地圖的主要更新，最新的在前。更詳細的開發記錄見 <a href="https://github.com/wangyuexiang/oikoumene/blob/main/CHANGELOG.md">CHANGELOG.md</a>。</p>'+news_html('zh')+'</div>'
 +'<p><a class="open" href="/">Open the atlas ↗</a></p>'
 +'<script src="/hans.js"></script><script>var H=0;function sw(l){if(H&&l!=="zh-hans"){location.search="?lang="+l;return}var z=l!=="en";document.querySelectorAll("[data-l]").forEach(function(d){d.hidden=d.dataset.l!==(z?"zh":"en")});document.documentElement.lang=l==="zh-hans"?"zh-Hans":z?"zh-Hant":"en";if(l==="zh-hans"){H=1;OIK_HANS.on()}}var q=(new URLSearchParams(location.search).get("lang")||"").toLowerCase(),n=(navigator.language||"").toLowerCase();if(/^zh-(hans|cn|sg)$|^zhs$/.test(q))sw("zh-hans");else if(q==="zh")sw("zh");else if(!q&&/^zh/.test(n))sw(/^zh-(cn|sg|hans)/.test(n)?"zh-hans":"zh")</script>')
page('changelog/index.html',"What's new",f'Main updates to the Oikoumene atlas, newest first. Latest: v{NEWS[0]["v"]} ({NEWS[0]["date"]}).',body)
# index
body='<h1>Oikoumene · index</h1><p>Every page of the atlas as plain text: themes, people, cities and slices. Each links back into the interactive map.</p>'
body+='<h2>Themes</h2><ul>'+''.join(f'<li><a href="/p/themes/{t["id"]}.html">{E(tt(t["title"]))}</a> <span class="zh">{E(tt(t["title"],"zh"))}</span></li>' for t in THEMES)+'</ul>'
body+='<h2>Slices</h2><p>'+' · '.join(f'<a href="/p/years/{s["year"]}.html">{E(fy(s["year"]))}</a>' for s in INDEX)+'</p>'
body+='<h2>People</h2><p>'+' · '.join(f'<a href="/p/people/{slug(p["en"])}.html">{E(p["en"])}</a>' for p in sorted(PEOPLE,key=lambda p:p["span"][0]))+'</p>'
body+='<h2>Cities</h2><p>'+' · '.join(f'<a href="/p/cities/{slug(c["en"])}.html">{E(c["en"])}</a>' for c in sorted(CITIES,key=lambda c:c["en"]))+'</p>'
page('p/index.html','Index','Plain-text index of the Oikoumene atlas: themes, people, cities, slices.',body)
# llms.txt
L = [
    '# Oikoumene · The Old World through time',
    '',
    f'> A historical atlas of Eurasia and North Africa, 500 BCE–1945. '
    f'{len(INDEX)} border snapshots, {len(CITIES)} cities with historical names, '
    f'{len(PEOPLE)} people, {len(EVENTS)} dated events and {len(THEMES)} guided themes. '
    'The atlas offers seven interface languages. Most narrative content is in English and Chinese.',
    '',
    '## Public reading and citation',
    '',
    f'- [Atlas index]({BASE}/p/) — start here for bilingual HTML pages on places, people, time periods and themes. No login or JavaScript required for these pages.',
    f'- [Atlas]({BASE}/) — interactive map and timeline.',
    f'- [Daily City]({BASE}/daily-city/) — optional daily geography puzzle in English and Chinese. The puzzle changes at midnight UTC.',
    f'- [Change log]({BASE}/changelog/) — major releases and data revisions.',
    '- Cite the page title, URL, relevant place, year or stop and access date. For a changing dataset, identify the version or source commit if available.',
    '- Treat atlas descriptions as editorial summaries. Check the cited works for exact wording, chronology and disputed claims. A theme bibliography covers the whole theme.',
    '- A mapped stop can stand for a region. A findspot alone cannot establish where an object was made. Distinguish a date given by a source from the date it was written.',
    '',
    '## Map links',
    '',
    '- `/?year=YYYY` selects the latest available border snapshot at or before the requested year within the atlas range. Negative years denote BCE. For example, `/?year=751` uses the 700 CE snapshot.',
    '- `/?year=751&lang=zh-hans` opens Simplified Chinese. Use `zh` for Traditional Chinese. Other interface codes are en, fr, de, es, it and ja.',
    '- `/?theme=ID&stop=N` opens a zero-based stop. Add `&dir=rev` to count from the end.',
    f'- [Paper, stop 2]({BASE}/p/themes/paper.html#stop-2) corresponds to `/?theme=paper&stop=1`. Static HTML anchors start at 1.',
    '- `/?card=city:Samarkand&year=751` and `/?card=person:Socrates` open a card by English name. Use `/?card=event:Wikipedia_title~YEAR` for a dated event.',
    '- `/?person=Name_With_Underscores&play=1` animates a life trace.',
    '- `/?civ=ID` filters the view. IDs include rome, islam, france, germany, britain, russia, persia, greece, carthage, steppe, iberia, italy, china, japan, korea and india.',
    '',
    '## Themes',
    '',
]
for t in THEMES:
    L.append(f'- [{tt(t["title"])}]({BASE}/p/themes/{t["id"]}.html) — {tt(t["subtitle"])} · `/?theme={t["id"]}`')
L += [
    '',
    '## Public data and reuse',
    '',
    f'- [Border snapshot index]({BASE}/data/index.json), [cities]({BASE}/data/cities.json), [people]({BASE}/data/people.json), [events]({BASE}/data/events.json) and [themes]({BASE}/data/themes/index.json).',
    '- The [project licence](https://github.com/wangyuexiang/oikoumene/blob/main/LICENSE) covers original code and curated data under MIT. Preserve the copyright and permission notices.',
    '- Border geometry derives from [Historical Basemaps](https://github.com/aourednik/historical-basemaps) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit the source and indicate clipping and simplification. The boundaries are schematic. Twentieth-century snapshots depict de facto control.',
    '- The physical map uses public-domain Natural Earth and basemap-data materials. External images, libraries, fonts and linked texts retain their own terms. Check item credits before reuse.',
    '- Some early religious dates follow traditional chronologies. Consult the individual card for qualifications. This atlas ends in 1945.',
    '',
    '## Access and privacy',
    '',
    '- Browsing and playing are free to guests. Guest bookmarks and daily guesses stay on the device unless the guest chooses to import them.',
    '- Optional accounts use a Cloudflare Worker and D1 to sync bookmarks and daily guesses. Passkeys are supported. Login options depend on the current configuration.',
    f'- [Privacy and data controls]({BASE}/privacy/) — storage, security processing, exports and deletion. The public atlas dataset excludes account and session records.',
    '- Use the public pages and data listed above for research. Account, authentication and progress endpoints are private.',
]
open(os.path.join(ROOT,'llms.txt'),'w',encoding='utf-8').write('\n'.join(L)+'\n')
open(os.path.join(ROOT,'robots.txt'),'w',encoding='utf-8').write('User-agent: *\nAllow: /\n'+(f'Sitemap: {BASE}/sitemap.xml\n' if BASE else ''))
today=datetime.date.today().isoformat()
urls=['','dharma/']+OUT
open(os.path.join(ROOT,'sitemap.xml'),'w',encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{E((BASE or "")+"/"+u)}</loc><lastmod>{today}</lastmod></url>\n' for u in urls)+'</urlset>\n')
print(len(OUT),'pages; base =',BASE or '(relative)')
