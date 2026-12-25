const LINEAGE=[
  [/Roman|Byzantine|Eastern Roman|Western Roman/i,'#8a2f1c'],
  [/Caliphate|Umayyad|Abbasid|Fatimid|Mamluke|Ottoman|Córdoba|Almohad|Almoravid|Seljuk|Buyid|Samanid|Ghaznavid|Hafsid|Merinides|Zayyanid|Watassid|Sokoto|Granada|Emirate/i,'#2f6b4f'],
  [/Carolingian|France|Frank|Angevin|West Francia/i,'#2c4f8a'],
  [/Holy Roman|Austria|Prussia|Germany|East Francia|Habsburg/i,'#c99a2e'],
  [/England|United Kingdom|Wessex|Mercia|Scotland|Anglo/i,'#a23b63'],
  [/Moscow|Russia|Rus|Kiev|Novgorod|Vladimir|Muscovy/i,'#5a3e7a'],
  [/Persia|Parthia|Sasanian|Achaemenid|Safavid|Seleucid|Iran/i,'#b06a2a'],
  [/Alexander|Macedon|Greek|Athens|Antigonus|Kassander|Lysimachus|Ptolemaic|Pergamon|Greece/i,'#2a7a8a'],
  [/Carthag|Phoenic|Numidia/i,'#7a4a2a'],
  [/Mongol|Golden Horde|Ilkhanate|Chagatai|Timurid|White Horde|Khanate|Yuan/i,'#6d7b2e'],
  [/Spain|Castile|Aragón|Portugal|León|Navarre|Asturias|Visigoth/i,'#b23a3a'],
  [/Venice|Genoa|Florence|Papal|Naples|Sicil|Milan|Tuscany|Sardinia|Italy|Lombard/i,'#9a6a1f'],
];
LINEAGE.push([/^(Han|Qin|Tang|Song|Ming|Qing|Jin|Sui|Northern Wei|Toba Wei|Southern Song|China)$/,'#b03a2e'],[/Japan|Shogun|Kamakura|Edo/,'#7a3b5e'],[/Korea|Goryeo|Joseon|Silla|Koguryo|Paekche/,'#3a6e8c'],[/Maurya|Gupta|Delhi|Mughal|Chola|Vijayanagara|India/,'#c0762c']);

const CIVS=[
 {id:'rome',n:{en:'Rome & Byzantium',zh:'羅馬與拜占庭',fr:'Rome et Byzance',de:'Rom und Byzanz',es:'Roma y Bizancio',it:'Roma e Bisanzio',ja:'ローマとビザンツ'}},
 {id:'islam',n:{en:'Islamic world',zh:'伊斯蘭世界',fr:'Monde islamique',de:'Islamische Welt',es:'Mundo islámico',it:'Mondo islamico',ja:'イスラム世界'}},
 {id:'france',n:{en:'Franks & France',zh:'法蘭克與法國',fr:'Francs et France',de:'Franken und Frankreich',es:'Francos y Francia',it:'Franchi e Francia',ja:'フランク王国とフランス'}},
 {id:'germany',n:{en:'Holy Roman Empire & Germany',zh:'神聖羅馬與德意志',fr:'Saint-Empire et Allemagne',de:'Heiliges Römisches Reich und Deutschland',es:'Sacro Imperio y Alemania',it:'Sacro Romano Impero e Germania',ja:'神聖ローマ帝国とドイツ'}},
 {id:'britain',n:{en:'Britain',zh:'不列顛',fr:'Îles Britanniques',de:'Britannien',es:'Gran Bretaña',it:'Britannia',ja:'ブリテン'}},
 {id:'russia',n:{en:'Rus & Russia',zh:'羅斯與俄羅斯',fr:'Rus et Russie',de:'Rus und Russland',es:'Rus y Rusia',it:'Rus e Russia',ja:'ルーシとロシア'}},
 {id:'persia',n:{en:'Persia',zh:'波斯',fr:'Perse',de:'Persien',es:'Persia',it:'Persia',ja:'ペルシア'}},
 {id:'greece',n:{en:'Greek world',zh:'希臘世界',fr:'Monde grec',de:'Griechische Welt',es:'Mundo griego',it:'Mondo greco',ja:'ギリシア世界'}},
 {id:'carthage',n:{en:'Carthage & Phoenicia',zh:'迦太基與腓尼基',fr:'Carthage et Phénicie',de:'Karthago und Phönizien',es:'Cartago y Fenicia',it:'Cartagine e Fenicia',ja:'カルタゴとフェニキア'}},
 {id:'steppe',n:{en:'Mongols & steppe khanates',zh:'蒙古與草原汗國',fr:'Mongols et khanats',de:'Mongolen und Steppenkhanate',es:'Mongoles y kanatos',it:'Mongoli e khanati',ja:'モンゴルと草原の諸ハン国'}},
 {id:'iberia',n:{en:'Iberia',zh:'伊比利亞',fr:'Péninsule Ibérique',de:'Iberien',es:'Iberia',it:'Iberia',ja:'イベリア'}},
 {id:'italy',n:{en:'Italian states',zh:'意大利諸邦',fr:'États italiens',de:'Italienische Staaten',es:'Estados italianos',it:'Stati italiani',ja:'イタリア諸邦'}},
 {id:'china',n:{en:'China',zh:'中國',fr:'Chine',de:'China',es:'China',it:'Cina',ja:'中国'}},
 {id:'japan',n:{en:'Japan',zh:'日本',fr:'Japon',de:'Japan',es:'Japón',it:'Giappone',ja:'日本'}},
 {id:'korea',n:{en:'Korea',zh:'朝鮮半島',fr:'Corée',de:'Korea',es:'Corea',it:'Corea',ja:'朝鮮半島'}},
 {id:'india',n:{en:'India',zh:'印度',fr:'Inde',de:'Indien',es:'India',it:'India',ja:'インド'}}];
const KINDS={pol:{zh:'政治',en:'Politics',fr:'Politique',de:'Politik',es:'Política',it:'Politica',ja:'政治'},sci:{zh:'科學',en:'Science',fr:'Science',de:'Wissenschaft',es:'Ciencia',it:'Scienza',ja:'科学'},tec:{zh:'技術',en:'Technology',fr:'Technique',de:'Technik',es:'Tecnología',it:'Tecnologia',ja:'技術'},tho:{zh:'思想',en:'Thought',fr:'Pensée',de:'Denken',es:'Pensamiento',it:'Pensiero',ja:'思想'},rel:{zh:'宗教',en:'Religion',fr:'Religion',de:'Religion',es:'Religión',it:'Religione',ja:'宗教'},art:{zh:'藝術',en:'Art',fr:'Art',de:'Kunst',es:'Arte',it:'Arte',ja:'芸術'}};
const ERAS=[
  {from:-500,to:-27,c:'#9fb7c9',n:{en:'Classical',zh:'古典時代',fr:'Antiquité classique',de:'Klassische Antike',es:'Época clásica',it:'Età classica',ja:'古典時代'}},
  {from:-27,to:476,c:'#c9a06a',n:{en:'Roman · Han',zh:'羅馬 · 漢',fr:'Rome · Han',de:'Rom · Han',es:'Roma · Han',it:'Roma · Han',ja:'ローマ · 漢'}},
  {from:476,to:750,c:'#b3a0c4',n:{en:'Late Antiquity',zh:'晚期古代',fr:'Antiquité tardive',de:'Spätantike',es:'Antigüedad tardía',it:'Tarda antichità',ja:'古代末期'}},
  {from:750,to:1000,c:'#9ec2a0',n:{en:'Early Middle Ages',zh:'中世紀早期',fr:'Haut Moyen Âge',de:'Frühmittelalter',es:'Alta Edad Media',it:'Alto Medioevo',ja:'中世前期'}},
  {from:1000,to:1300,c:'#c9b36a',n:{en:'High Middle Ages',zh:'中世紀盛期',fr:'Moyen Âge central',de:'Hochmittelalter',es:'Plena Edad Media',it:'Pieno Medioevo',ja:'中世盛期'}},
  {from:1300,to:1500,c:'#c48f7a',n:{en:'Late Middle Ages',zh:'中世紀晚期',fr:'Bas Moyen Âge',de:'Spätmittelalter',es:'Baja Edad Media',it:'Basso Medioevo',ja:'中世後期'}},
  {from:1500,to:1800,c:'#8fb5c9',n:{en:'Early Modern',zh:'近代早期',fr:'Époque moderne',de:'Frühe Neuzeit',es:'Edad Moderna',it:'Età moderna',ja:'近世'}},
  {from:1800,to:1945,c:'#b9b9b9',n:{en:'Modern',zh:'現代',fr:'Époque contemporaine',de:'Moderne',es:'Edad Contemporánea',it:'Età contemporanea',ja:'近代'}}];
const T={
 en:{quiz:"Daily quiz",quizT:"Five questions from the atlas, new every day. Answer, then open the card to see why.",qStart:"Start",qNext:"Next",qDone:"Done",qScore:"Score",qBest:"Best",qStreak:"Day streak",qAgain:"Again tomorrow",qOpen:"Open on the map",badges:"Badges",share:"Share card",shareT:"A picture of what you have explored, to post or keep.",save:"Save image",qQ1:"In {y}, which polity held {c}?",qQ2:"What was {c} called in {y}?",qQ3:"When did this happen: {e}?",qQ4:"Who was alive in {y}?",qQ5:"Which theme does this stop belong to: {s}?",right:"Right",wrong:"Not quite",explored:"explored",locked:"locked",pShow:"Show on map",pFind:"Search a person",about:"About",my:"My atlas",play:"▶ Play life",stopPlay:"■ Stop",mark:"☆ Save",unmark:"★ Saved",progress:"Explored",marks:"Saved",recent:"Recently opened",export:"Export",imp:"Import",clear:"Clear",none:"Nothing saved yet. Open a city, person, event or theme stop and press ☆.",cities:"Cities",by:"by Yuexiang",intro:["Oikoumene is an atlas of the Old World from 500 BCE to 1945: drag the timeline and watch borders move, cities change their names and people travel.", "Click anything on the map for a card with a short history and Wikipedia links. Themes are stories you can walk stop by stop; Focus on dims everything but one civilization.", "Borders come from historical-basemaps (CC BY 4.0) and are schematic; relief and rivers from Natural Earth. Everything else was written for this atlas and is open source on GitHub.", "Guest data stays local. Sign in to sync bookmarks and Daily City pins."],nores:"No match for",civAll:'All civilizations',civ:'Focus on',solo:'double-click a category to show only it',tStop:'Stop',tOf:'of',tExit:'Exit theme',tPrev:'‹ Prev',tNext:'Next ›',tTheme:'Theme',pop:'Population',gdp:'GDP',themes:'Themes',jrSub:'Campaigns 334–323 BCE · route',more:'More themes — vote on GitHub ↗',sub:'The Old World through time',legend:'Polities',slice:'Slice',pol:'polities',unnamed:'unnamed peoples / no polity',cap:'Capital',names:'Names through time',note:'Borders: aourednik/historical-basemaps (CC BY 4.0) · relief, rivers, lakes: Natural Earth · gazetteer, events, journey: prototype data. Borders are schematic; dashed = previous slice.',chron:'Chronicle',tour:'Guided tour',jr:'Route · Alexander',tourT:'Fly through every period and land on its defining event',jrT:"Draw Alexander's campaign route; click a stop to jump to that year",ghostT:'Show the previous slice\'s borders as dashed lines',wiki:'Wikipedia',relief:'Relief',ghost:'Previous borders',search:'Search city / polity / event',hint:'Scroll to zoom · drag to pan · click a city, polity or event · ← → change slice · Space plays',bce:'BCE',ce:'CE',year:'Year',events:'events',local:'local',people:'People',born:'b.',died:'d.',trace:'Trace life',untrace:'Hide trace',read:'Read'},
 zh:{quiz:"每日五題",quizT:"從地圖裡出五道題，每天更新。答完可以打開對應的卡片看原因。",qStart:"開始",qNext:"下一題",qDone:"完成",qScore:"得分",qBest:"最高",qStreak:"連續天數",qAgain:"明天再來",qOpen:"在地圖上看",badges:"徽章",share:"分享卡",shareT:"把你探索過的東西做成一張圖，可以發出去或留著。",save:"保存圖片",qQ1:"{y}，{c} 屬於哪個政權？",qQ2:"{c} 在 {y} 叫什麼？",qQ3:"這件事發生在哪一年：{e}？",qQ4:"{y} 時，下面誰還在世？",qQ5:"這一站屬於哪條主題：{s}？",right:"答對了",wrong:"不對",explored:"已探索",locked:"未解鎖",pShow:"在地圖上顯示",pFind:"搜索人物",about:"關於",my:"我的地圖",play:"▶ 播放生平",stopPlay:"■ 停止",mark:"☆ 收藏",unmark:"★ 已收藏",progress:"已探索",marks:"收藏",recent:"最近打開",export:"導出",imp:"導入",clear:"清空",none:"還沒有收藏。打開一座城市、一個人物、一條事件或一個主題站點，按 ☆。",cities:"城市",by:"Yuexiang 製作",intro:["寰宇時序是一張公元前 500 年到 1945 年的舊大陸地圖：拖動時間軸，看邊界移動、城市改名、人物遠行。", "點擊地圖上的任何東西都會彈出一張卡片，有簡史和維基百科鏈接。主題是可以一站站走的故事；「只看」會把其他文明淡掉。", "邊界來自 historical-basemaps（CC BY 4.0），是示意性的；山川水系來自 Natural Earth。其餘內容為本地圖所寫，在 GitHub 開源。", "遊客記錄留在本機。登入後同步收藏和每日一城的落點。"],nores:"沒有找到",civAll:'全部文明',civ:'只看',solo:'雙擊一個分類只顯示它',tStop:'第',tOf:'/',tExit:'退出主題',tPrev:'‹ 上一站',tNext:'下一站 ›',tTheme:'主題',pop:'人口',gdp:'GDP',themes:'主題',jrSub:'東征 前334–前323 · 路線',more:'更多主題 — 去 GitHub 投票 ↗',sub:'寰宇時序 · 舊大陸歷史地圖',legend:'政權',slice:'切片',pol:'個政權',unnamed:'未命名部族 / 無主地',cap:'都城',names:'歷代名稱',note:'邊界 aourednik/historical-basemaps（CC BY 4.0）· 山川水系 Natural Earth · 地名譜系、事件與行跡為原型數據。邊界為示意，虛線 = 上一切片。',chron:'編年',tour:'巡禮',jr:'行跡 · 亞歷山大',tourT:'自動飛過每個時期，停在它的代表性事件上',jrT:'畫出亞歷山大東征路線，點站點跳到那一年',ghostT:'把上一切片的邊界顯示為虛線',wiki:'維基百科',relief:'山川',ghost:'上期邊界',search:'搜索城市 / 政權 / 事件',hint:'滾輪縮放 · 拖拽平移 · 點擊城市、政權或事件 · ← → 切換切片 · 空格播放',bce:'前',ce:'公元',year:'年',events:'條事件',local:'當地',people:'人物',born:'生',died:'卒',trace:'生平行跡',untrace:'收起行跡',read:'閱讀'},
 fr:{quiz:"Quiz du jour",quizT:"Cinq questions tirées de l’atlas, nouvelles chaque jour.",qStart:"Commencer",qNext:"Suivant",qDone:"Terminé",qScore:"Score",qBest:"Record",qStreak:"Jours d’affilée",qAgain:"À demain",qOpen:"Voir sur la carte",badges:"Badges",share:"Carte à partager",shareT:"Une image de ce que vous avez exploré.",save:"Enregistrer l’image",qQ1:"En {y}, quel État tenait {c} ?",qQ2:"Comment s’appelait {c} en {y} ?",qQ3:"Quand : {e} ?",qQ4:"Qui était vivant en {y} ?",qQ5:"À quel thème appartient cette étape : {s} ?",right:"Exact",wrong:"Non",explored:"exploré",locked:"verrouillé",pShow:"Afficher sur la carte",pFind:"Chercher un personnage",about:"À propos",my:"Mon atlas",play:"▶ Lire la vie",stopPlay:"■ Arrêter",mark:"☆ Garder",unmark:"★ Gardé",progress:"Exploré",marks:"Gardés",recent:"Ouverts récemment",export:"Exporter",imp:"Importer",clear:"Effacer",none:"Rien de gardé. Ouvrez une ville, un personnage, un événement ou une étape et appuyez sur ☆.",cities:"Villes",by:"par Yuexiang",intro:["Oikoumene est un atlas du Vieux Monde de 500 av. J.-C. à 1945 : faites glisser la frise et regardez les frontières bouger, les villes changer de nom et les personnages voyager.", "Cliquez sur n’importe quoi pour une carte avec une courte histoire et des liens Wikipédia. Les thèmes sont des récits à parcourir étape par étape ; « Isoler » atténue tout sauf une civilisation.", "Frontières : historical-basemaps (CC BY 4.0), schématiques ; relief et fleuves : Natural Earth. Le reste a été écrit pour cet atlas et est open source sur GitHub.", "Les données invité restent locales. La connexion synchronise les favoris et les points du jeu."],nores:"Aucun résultat pour",civAll:'Toutes les civilisations',civ:'Isoler',solo:'double-cliquez une catégorie pour n’afficher qu’elle',tStop:'Étape',tOf:'sur',tExit:'Quitter le thème',tPrev:'‹ Préc.',tNext:'Suiv. ›',tTheme:'Thème',pop:'Population',gdp:'PIB',themes:'Thèmes',jrSub:'Campagnes 334–323 av. J.-C. · itinéraire',more:'Autres thèmes — votez sur GitHub ↗',sub:'Le Vieux Monde à travers le temps',legend:'Entités politiques',slice:'Coupe',pol:'entités',unnamed:'peuples sans État',cap:'Capitale',names:'Noms au fil du temps',note:'Frontières : aourednik/historical-basemaps (CC BY 4.0) · relief, fleuves, lacs : Natural Earth · toponymes, événements, itinéraire : données prototype. Frontières schématiques ; pointillé = coupe précédente.',chron:'Chronique',tour:'Visite guidée',jr:'Itinéraire · Alexandre',tourT:'Survole chaque période et se pose sur son événement marquant',jrT:"Trace la campagne d'Alexandre ; cliquer une étape pour aller à cette année",ghostT:'Affiche les frontières de la coupe précédente en pointillé',wiki:'Wikipédia',relief:'Relief',ghost:'Frontières précédentes',search:'Ville / État / événement',hint:'Molette : zoom · glisser : déplacer · cliquer une ville, un État ou un événement · ← → coupe suivante · Espace : lecture',bce:'av. J.-C.',ce:'apr. J.-C.',year:'Année',events:'événements',local:'local',people:'Personnages',born:'né',died:'mort',trace:'Parcours',untrace:'Masquer',read:'Lire'},
 de:{quiz:"Tagesquiz",quizT:"Fünf Fragen aus dem Atlas, jeden Tag neu.",qStart:"Start",qNext:"Weiter",qDone:"Fertig",qScore:"Punkte",qBest:"Rekord",qStreak:"Tage in Folge",qAgain:"Bis morgen",qOpen:"Auf der Karte zeigen",badges:"Abzeichen",share:"Teilen-Karte",shareT:"Ein Bild von dem, was du erkundet hast.",save:"Bild speichern",qQ1:"Wer beherrschte {c} im Jahr {y}?",qQ2:"Wie hieß {c} im Jahr {y}?",qQ3:"Wann: {e}?",qQ4:"Wer lebte im Jahr {y}?",qQ5:"Zu welchem Thema gehört diese Station: {s}?",right:"Richtig",wrong:"Leider nein",explored:"erkundet",locked:"gesperrt",pShow:"Auf der Karte zeigen",pFind:"Person suchen",about:"Über",my:"Mein Atlas",play:"▶ Leben abspielen",stopPlay:"■ Stopp",mark:"☆ Merken",unmark:"★ Gemerkt",progress:"Erkundet",marks:"Gemerkt",recent:"Zuletzt geöffnet",export:"Export",imp:"Import",clear:"Löschen",none:"Noch nichts gemerkt. Öffne eine Stadt, Person, ein Ereignis oder eine Station und drücke ☆.",cities:"Städte",by:"von Yuexiang",intro:["Oikoumene ist ein Atlas der Alten Welt von 500 v. Chr. bis 1945: Zieh die Zeitleiste und sieh, wie Grenzen wandern, Städte ihre Namen wechseln und Menschen reisen.", "Ein Klick auf alles auf der Karte öffnet eine Karte mit kurzer Geschichte und Wikipedia-Links. Themen sind Geschichten, die man Station für Station abgeht; „Nur zeigen“ blendet alles außer einem Kulturkreis aus.", "Grenzen: historical-basemaps (CC BY 4.0), schematisch; Relief und Flüsse: Natural Earth. Alles andere wurde für diesen Atlas geschrieben und ist auf GitHub quelloffen.", "Gastdaten bleiben lokal. Nach Anmeldung werden Favoriten und Spielmarkierungen synchronisiert."],nores:"Kein Treffer für",civAll:'Alle Kulturkreise',civ:'Nur zeigen',solo:'Doppelklick auf eine Kategorie zeigt nur diese',tStop:'Station',tOf:'von',tExit:'Thema verlassen',tPrev:'‹ Zurück',tNext:'Weiter ›',tTheme:'Thema',pop:'Bevölkerung',gdp:'BIP',themes:'Themen',jrSub:'Feldzüge 334–323 v. Chr. · Route',more:'Weitere Themen — auf GitHub abstimmen ↗',sub:'Die Alte Welt im Wandel der Zeit',legend:'Herrschaften',slice:'Schnitt',pol:'Herrschaften',unnamed:'namenlose Völker / kein Staat',cap:'Hauptstadt',names:'Namen im Lauf der Zeit',note:'Grenzen: aourednik/historical-basemaps (CC BY 4.0) · Relief, Flüsse, Seen: Natural Earth · Ortsnamen, Ereignisse, Reise: Prototypdaten. Grenzen schematisch; gestrichelt = vorheriger Schnitt.',chron:'Chronik',tour:'Rundgang',jr:'Route · Alexander',tourT:'Fliegt durch jede Epoche und landet auf ihrem Schlüsselereignis',jrT:'Zeichnet Alexanders Feldzug; Station anklicken springt zum Jahr',ghostT:'Grenzen des vorherigen Schnitts gestrichelt anzeigen',wiki:'Wikipedia',relief:'Relief',ghost:'Vorherige Grenzen',search:'Stadt / Reich / Ereignis',hint:'Scrollen: Zoom · Ziehen: Verschieben · Stadt, Reich oder Ereignis anklicken · ← → Schnitt wechseln · Leertaste: Abspielen',bce:'v. Chr.',ce:'n. Chr.',year:'Jahr',events:'Ereignisse',local:'lokal',people:'Personen',born:'geb.',died:'gest.',trace:'Lebensweg',untrace:'Ausblenden',read:'Lesen'},
 es:{quiz:"Quiz del día",quizT:"Cinco preguntas del atlas, nuevas cada día.",qStart:"Empezar",qNext:"Siguiente",qDone:"Hecho",qScore:"Puntos",qBest:"Récord",qStreak:"Días seguidos",qAgain:"Hasta mañana",qOpen:"Ver en el mapa",badges:"Insignias",share:"Tarjeta para compartir",shareT:"Una imagen de lo que has explorado.",save:"Guardar imagen",qQ1:"En {y}, ¿qué Estado tenía {c}?",qQ2:"¿Cómo se llamaba {c} en {y}?",qQ3:"¿Cuándo: {e}?",qQ4:"¿Quién vivía en {y}?",qQ5:"¿A qué tema pertenece esta parada: {s}?",right:"Correcto",wrong:"No",explored:"explorado",locked:"bloqueado",pShow:"Mostrar en el mapa",pFind:"Buscar personaje",about:"Acerca de",my:"Mi atlas",play:"▶ Reproducir vida",stopPlay:"■ Parar",mark:"☆ Guardar",unmark:"★ Guardado",progress:"Explorado",marks:"Guardados",recent:"Abiertos recientemente",export:"Exportar",imp:"Importar",clear:"Borrar",none:"Nada guardado aún. Abre una ciudad, personaje, evento o parada y pulsa ☆.",cities:"Ciudades",by:"por Yuexiang",intro:["Oikoumene es un atlas del Viejo Mundo de 500 a. C. a 1945: arrastra la línea de tiempo y mira moverse las fronteras, cambiar de nombre las ciudades y viajar a los personajes.", "Haz clic en cualquier cosa del mapa para ver una tarjeta con una breve historia y enlaces a Wikipedia. Los temas son relatos que se recorren parada a parada; «Solo» atenúa todo salvo una civilización.", "Fronteras: historical-basemaps (CC BY 4.0), esquemáticas; relieve y ríos: Natural Earth. Lo demás se escribió para este atlas y es código abierto en GitHub.", "Los datos de invitado son locales. Al iniciar sesión se sincronizan favoritos y puntos del juego."],nores:"Sin resultados para",civAll:'Todas las civilizaciones',civ:'Solo',solo:'doble clic en una categoría para mostrar solo esa',tStop:'Parada',tOf:'de',tExit:'Salir del tema',tPrev:'‹ Ant.',tNext:'Sig. ›',tTheme:'Tema',pop:'Población',gdp:'PIB',themes:'Temas',jrSub:'Campañas 334–323 a. C. · ruta',more:'Más temas — vota en GitHub ↗',sub:'El Viejo Mundo a través del tiempo',legend:'Entidades políticas',slice:'Corte',pol:'entidades',unnamed:'pueblos sin Estado',cap:'Capital',names:'Nombres a lo largo del tiempo',note:'Fronteras: aourednik/historical-basemaps (CC BY 4.0) · relieve, ríos, lagos: Natural Earth · topónimos, eventos, viaje: datos prototipo. Fronteras esquemáticas; discontinua = corte anterior.',chron:'Crónica',tour:'Recorrido guiado',jr:'Ruta · Alejandro',tourT:'Vuela por cada época y aterriza en su evento clave',jrT:'Dibuja la campaña de Alejandro; clic en una parada salta a ese año',ghostT:'Muestra las fronteras del corte anterior en línea discontinua',wiki:'Wikipedia',relief:'Relieve',ghost:'Fronteras anteriores',search:'Ciudad / Estado / evento',hint:'Rueda: zoom · arrastrar: mover · clic en ciudad, Estado o evento · ← → cambiar corte · Espacio: reproducir',bce:'a. C.',ce:'d. C.',year:'Año',events:'eventos',local:'local',people:'Personajes',born:'n.',died:'m.',trace:'Trayectoria',untrace:'Ocultar',read:'Leer'},
 ja:{quiz:"今日の5問",quizT:"地図から出題、毎日更新。答えたあとカードを開いて理由を確認できます。",qStart:"開始",qNext:"次へ",qDone:"完了",qScore:"得点",qBest:"最高",qStreak:"連続日数",qAgain:"また明日",qOpen:"地図で見る",badges:"バッジ",share:"シェアカード",shareT:"探索したものを一枚の画像に。",save:"画像を保存",qQ1:"{y}、{c} はどの政体に属していた？",qQ2:"{y} の {c} の名前は？",qQ3:"この出来事はいつ：{e}？",qQ4:"{y} に生きていたのは？",qQ5:"この地点はどのテーマ：{s}？",right:"正解",wrong:"不正解",explored:"探索済み",locked:"未解除",pShow:"地図に表示",pFind:"人物を検索",about:"概要",my:"マイ地図",play:"▶ 生涯を再生",stopPlay:"■ 停止",mark:"☆ 保存",unmark:"★ 保存済み",progress:"探索済み",marks:"保存",recent:"最近開いた",export:"書き出し",imp:"読み込み",clear:"消去",none:"まだ何も保存されていません。都市・人物・出来事・テーマの地点を開いて ☆ を押してください。",cities:"都市",by:"Yuexiang 制作",intro:["Oikoumene は紀元前 500 年から 1945 年までの旧世界の地図です。タイムラインをドラッグすると、国境が動き、都市が改名し、人物が旅をします。", "地図上のものをクリックすると、短い歴史と Wikipedia へのリンクのあるカードが開きます。テーマは一地点ずつ歩ける物語、「絞り込み」は一つの文明以外を薄くします。", "国境は historical-basemaps（CC BY 4.0）に基づく概略図、地形と河川は Natural Earth。その他はこの地図のために書かれ、GitHub で公開されています。", "ゲストの記録は端末に保存されます。ログインするとお気に入りとゲームの地点が同期されます。"],nores:"見つかりません:",civAll:"すべての文明",civ:"絞り込み",solo:"分類をダブルクリックするとそれだけを表示",tStop:"第",tOf:"/",tExit:"テーマを閉じる",tPrev:"‹ 前へ",tNext:"次へ ›",tTheme:"テーマ",pop:"人口",gdp:"GDP",themes:"テーマ",jrSub:"東征 前334–前323 · 経路",more:"他のテーマ — GitHub で投票 ↗",sub:"旧世界の歴史地図",legend:"政体",slice:"区分",pol:"の政体",unnamed:"政体をもたない諸民族",cap:"首都",names:"歴史上の名称",note:"国境: aourednik/historical-basemaps (CC BY 4.0) · 地形・河川・湖: Natural Earth · 地名・出来事・足跡: 試作データ。国境は概略、破線 = 前の区分。",chron:"年表",tour:"ガイドツアー",jr:"経路 · アレクサンドロス",tourT:"各時代を飛び回り、その時代を決定づけた出来事に着地する",jrT:"アレクサンドロスの遠征路を描く。地点をクリックするとその年へ",ghostT:"前の区分の国境を破線で表示",wiki:"Wikipedia",relief:"地形",ghost:"前の国境",search:"都市 / 政体 / 出来事を検索",hint:"ホイールで拡大 · ドラッグで移動 · 都市・政体・出来事をクリック · ← → で区分を切替 · スペースで再生",bce:"前",ce:"年",year:"年",events:"件の出来事",local:"現地名",people:"人物",born:"生",died:"没",trace:"生涯の足跡",untrace:"足跡を隠す",read:"読む"},
 it:{quiz:"Quiz del giorno",quizT:"Cinque domande dall’atlante, nuove ogni giorno.",qStart:"Inizia",qNext:"Avanti",qDone:"Fatto",qScore:"Punti",qBest:"Record",qStreak:"Giorni di fila",qAgain:"A domani",qOpen:"Vedi sulla mappa",badges:"Distintivi",share:"Scheda da condividere",shareT:"Un’immagine di ciò che hai esplorato.",save:"Salva immagine",qQ1:"Nel {y}, quale Stato teneva {c}?",qQ2:"Come si chiamava {c} nel {y}?",qQ3:"Quando: {e}?",qQ4:"Chi era vivo nel {y}?",qQ5:"A quale tema appartiene questa tappa: {s}?",right:"Giusto",wrong:"No",explored:"esplorato",locked:"bloccato",pShow:"Mostra sulla mappa",pFind:"Cerca un personaggio",about:"Info",my:"Il mio atlante",play:"▶ Riproduci la vita",stopPlay:"■ Ferma",mark:"☆ Salva",unmark:"★ Salvato",progress:"Esplorato",marks:"Salvati",recent:"Aperti di recente",export:"Esporta",imp:"Importa",clear:"Cancella",none:"Niente di salvato. Apri una città, un personaggio, un evento o una tappa e premi ☆.",cities:"Città",by:"di Yuexiang",intro:["Oikoumene è un atlante del Vecchio Mondo dal 500 a.C. al 1945: trascina la linea del tempo e guarda i confini muoversi, le città cambiare nome e i personaggi viaggiare.", "Clicca qualsiasi cosa sulla mappa per una scheda con una breve storia e link a Wikipedia. I temi sono racconti da percorrere tappa per tappa; «Solo» attenua tutto tranne una civiltà.", "Confini: historical-basemaps (CC BY 4.0), schematici; rilievo e fiumi: Natural Earth. Il resto è stato scritto per questo atlante ed è open source su GitHub.", "I dati degli ospiti restano locali. Con il login si sincronizzano preferiti e punti di gioco."],nores:"Nessun risultato per",civAll:'Tutte le civiltà',civ:'Solo',solo:'doppio clic su una categoria per mostrare solo quella',tStop:'Tappa',tOf:'di',tExit:'Esci dal tema',tPrev:'‹ Prec.',tNext:'Succ. ›',tTheme:'Tema',pop:'Popolazione',gdp:'PIL',themes:'Temi',jrSub:'Campagne 334–323 a.C. · itinerario',more:'Altri temi — vota su GitHub ↗',sub:'Il Vecchio Mondo attraverso il tempo',legend:'Entità politiche',slice:'Sezione',pol:'entità',unnamed:'popoli senza Stato',cap:'Capitale',names:'Nomi nel tempo',note:'Confini: aourednik/historical-basemaps (CC BY 4.0) · rilievo, fiumi, laghi: Natural Earth · toponimi, eventi, viaggio: dati prototipo. Confini schematici; tratteggio = sezione precedente.',chron:'Cronaca',tour:'Visita guidata',jr:'Itinerario · Alessandro',tourT:'Sorvola ogni epoca e si ferma sul suo evento chiave',jrT:"Traccia la campagna di Alessandro; clicca una tappa per saltare a quell'anno",ghostT:'Mostra i confini della sezione precedente tratteggiati',wiki:'Wikipedia',relief:'Rilievo',ghost:'Confini precedenti',search:'Città / Stato / evento',hint:'Rotella: zoom · trascina: sposta · clicca una città, uno Stato o un evento · ← → cambia sezione · Spazio: riproduci',bce:'a.C.',ce:'d.C.',year:'Anno',events:'eventi',local:'locale',people:'Personaggi',born:'n.',died:'m.',trace:'Percorso di vita',untrace:'Nascondi',read:'Leggi'}};
const LANGS=['en','zh','fr','de','es','it','ja'];let HANS=false;const langCode=()=>HANS?'zh-hans':lang;const htmlLang=()=>lang==='zh'?(HANS?'zh-Hans':'zh-Hant'):lang;
function setHans(on){HANS=!!on;if(HANS&&window.OIK_HANS)OIK_HANS.on();else if(window.OIK_HANS)OIK_HANS.off()}
const MENU_L={en:'Layers and tools',zh:'圖層與工具',fr:'Calques et outils',de:'Ebenen und Werkzeuge',es:'Capas y herramientas',it:'Livelli e strumenti'};
const TOUR_BTN={
  pause:{en:'Pause',zh:'暫停',fr:'Pause',de:'Pause',es:'Pausa',it:'Pausa'},
  resume:{en:'Resume',zh:'繼續',fr:'Reprendre',de:'Weiter',es:'Seguir',it:'Riprendi'},
  pauseT:{en:'Pause the guided tour',zh:'暫停巡禮',fr:'Mettre la visite en pause',de:'Rundgang pausieren',es:'Pausar el recorrido',it:'Metti in pausa la visita'},
  resumeT:{en:'Resume the guided tour',zh:'繼續巡禮',fr:'Reprendre la visite',de:'Rundgang fortsetzen',es:'Reanudar el recorrido',it:'Riprendi la visita'},
  play:{en:'Play',zh:'播放',fr:'Lecture',de:'Abspielen',es:'Reproducir',it:'Riproduci'},
  playPause:{en:'Pause',zh:'暫停',fr:'Pause',de:'Pause',es:'Pausa',it:'Pausa'}
};
const SEARCH_S={en:'Search',zh:'搜索',fr:'Chercher',de:'Suchen',es:'Buscar',it:'Cerca',ja:'検索'};
const CLOSE_L={en:'Close',zh:'關閉',fr:'Fermer',de:'Schließen',es:'Cerrar',it:'Chiudi'};
/* projection: Equal Earth centred on 62°E, Atlantic → Japan, Equator → Arctic */
const W=1000,H=700,B={west:-30,east:150,south:0,north:80};
const frameGeo={type:'Polygon',coordinates:[[...Array.from({length:91},(_,i)=>[B.west+i*2,B.south]),...Array.from({length:41},(_,i)=>[B.east,B.south+i*2]),...Array.from({length:91},(_,i)=>[B.east-i*2,B.north]),...Array.from({length:41},(_,i)=>[B.west,B.north-i*2])].reverse()]};
const proj=d3.geoEqualEarth().rotate([-62,0]).fitExtent([[4,4],[W-4,H-4]],frameGeo);
const path=d3.geoPath(proj);
const inB=(lng,lat)=>lng>=B.west&&lng<=B.east&&lat>=B.south&&lat<=B.north;
const P=(lng,lat)=>inB(lng,lat)?proj([lng,lat]):null;
const sarea=r=>{let a=0;for(let i=0;i<r.length-1;i++)a+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return a};
const fixPoly=p=>p.forEach((r,i)=>{const a=sarea(r);if((i===0&&a>0)||(i>0&&a<0))r.reverse()});
const rewind=g=>{if(!g)return g;if(g.type==='Polygon')fixPoly(g.coordinates);else if(g.type==='MultiPolygon')g.coordinates.forEach(fixPoly);return g};
const hashColor=s=>{let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return `hsl(${h%360} 30% 55%)`};
const tint=n=>{for(const[re,c]of LINEAGE)if(re.test(n))return c;return hashColor(n)};
const fy=y=>{const t=T[lang];if(lang==='zh')return y<0?`前 ${-y}`:`公元 ${y}`;if(lang==='ja')return y<0?`紀元前 ${-y}`:`西暦 ${y}`;return y<0?`${-y} ${t.bce}`:`${y} ${t.ce}`};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const nm=o=>o[lang]||(lang==='zh'&&o.zh)||o.en||'';
const cityName=(g,n)=>lang==='zh'?n.zh:lang==='en'?n.en:(g.names.length>1?n.en:(g[lang]||n.en));
/* state */
let INDEX=[],EVENTS=[],GAZ=[],PEOPLE=[],SERIES=null,THEMES=[],THEME=null,TREV=false,tIdx=0,tcache={},civ=null,showPop=false,showGdp=false,PHYS=null,people=true,traced=null,cache={},idx=0,lang='en',ghost=true,relief=true,playing=false,hover=null,kinds=new Set(Object.keys(KINDS));
const $=id=>document.getElementById(id),svg=$('map'),cam=$('cam');
let cz=1,cx=0,cy=0;
let VB={x:0,y:0,w:1000,h:700},ZMIN=1;
const FR={x0:0,x1:1000,y0:110,y1:590};
const clampCam=()=>{const mx=VB.x+VB.w/2,my=VB.y+VB.h/2;cx=Math.min(mx-FR.x0*cz,Math.max(mx-FR.x1*cz,cx));cy=Math.min(my-FR.y0*cz,Math.max(my-FR.y1*cz,cy))};
const applyCam=()=>{clampCam();cam.setAttribute('transform',`translate(${cx} ${cy}) scale(${cz})`);svg.style.setProperty('--inv',(1/Math.sqrt(cz)).toFixed(3));svg.style.setProperty('--marker',(1/cz).toFixed(4));svg.dataset.z=cz>=4?'3':cz>=1.8?'2':'1'};
const DV='?v=20261218b';
async function load(i){const e=INDEX[i];if(!cache[e.file]){const d=await(await fetch('data/'+e.file+DV)).json();d.features.forEach(f=>rewind(f.geometry));cache[e.file]=d}return cache[e.file]}
function sliceRange(i){const a=INDEX[i].year,b=i+1<INDEX.length?INDEX[i+1].year:2100;return[a,b]}
const Y0=-500,Y1=1945,yx=y=>(y-Y0)/(Y1-Y0);
/* hillshade: reproject the equirectangular relief into the Equal Earth frame once, on a canvas */
async function buildRelief(){try{
  const img=new Image();img.src='data/relief.webp';await img.decode();
  const sw=img.naturalWidth,sh=img.naturalHeight;const sc=document.createElement('canvas');sc.width=sw;sc.height=sh;const sx=sc.getContext('2d');sx.drawImage(img,0,0);const src=sx.getImageData(0,0,sw,sh).data;
  const K=2,ow=W*K,oh=H*K,G=6;const gw=Math.floor(ow/G)+2,gh=Math.floor(oh/G)+2;const gx=new Float32Array(gw*gh),gy=new Float32Array(gw*gh);
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const ll=proj.invert([i*G/K,j*G/K]);let u=NaN,v=NaN;if(ll&&inB(ll[0],ll[1])){u=(ll[0]-B.west)/(B.east-B.west)*(sw-1);v=(B.north-ll[1])/(B.north-B.south)*(sh-1)}gx[j*gw+i]=u;gy[j*gw+i]=v}
  const oc=document.createElement('canvas');oc.width=ow;oc.height=oh;const ox=oc.getContext('2d');const out=ox.createImageData(ow,oh);const d=out.data;
  for(let y=0;y<oh;y++){const j=Math.floor(y/G),fy=y/G-j;for(let x=0;x<ow;x++){const i=Math.floor(x/G),fx=x/G-i;const a=j*gw+i;const u00=gx[a],u10=gx[a+1],u01=gx[a+gw],u11=gx[a+gw+1];if(isNaN(u00)||isNaN(u10)||isNaN(u01)||isNaN(u11))continue;
    const u=(u00*(1-fx)+u10*fx)*(1-fy)+(u01*(1-fx)+u11*fx)*fy,v=(gy[a]*(1-fx)+gy[a+1]*fx)*(1-fy)+(gy[a+gw]*(1-fx)+gy[a+gw+1]*fx)*fy;const s=(Math.round(v)*sw+Math.round(u))*4;const o=(y*ow+x)*4;d[o]=d[o+1]=d[o+2]=src[s];d[o+3]=255}}
  ox.putImageData(out,0,0);$('relief').setAttribute('href',oc.toDataURL('image/webp',.8));
}catch(e){console.warn('relief skipped',e)}}
function drawStatic(){
  const landD=PHYS.land.map(f=>path(f.geometry)).join('');
  $('g-land').innerHTML=`<path class="land" d="${landD}"/>`;
  $('landclip').innerHTML=`<path d="${landD}"/>`;
  $('g-coast').innerHTML=`<path class="coast" d="${landD}"/><path class="frame" d="${path(frameGeo)}"/>`;
  $('g-water').innerHTML=PHYS.lakes.map(f=>`<path class="lake" d="${path(f.geometry)}"/>`).join('')+PHYS.rivers.map(f=>`<path class="river r${f.properties.r<=2?1:2}" d="${path(f.geometry)}"><title>${esc(nm(f.properties))}</title></path>`).join('')
    +PHYS.rivers.filter(f=>f.properties.r<=2&&f.properties.en).map(f=>{const c=path.centroid(f.geometry);return isFinite(c[0])?`<text class="wlbl" x="${c[0].toFixed(1)}" y="${c[1].toFixed(1)}">${esc(nm(f.properties))}</text>`:''}).join('');
  $('g-grat').innerHTML=`<path class="grat" d="${path(d3.geoGraticule().step([10,10])())}"/>`;
  $('g-peak').innerHTML=PHYS.peaks.map(p=>{const pt=P(p.c[0],p.c[1]);if(!pt)return'';return `<g class="peak" transform="translate(${pt[0].toFixed(1)} ${pt[1].toFixed(1)})"><path d="M-2.4 1.6 L0 -2.6 L2.4 1.6 Z"/><text x="3" y="2">${esc(nm(p))} ${p.elev||''}</text></g>`}).join('');
  drawReliefLabels();
}
function drawReliefLabels(){
  const items=[...PHYS.ranges.map(f=>({f,minor:f.properties.r>2})),...PHYS.deserts.map(f=>({f,minor:f.properties.r>2}))];
  $('g-rlbl').innerHTML=relief?items.map(({f,minor})=>{const c=path.centroid(f.geometry);if(!isFinite(c[0]))return'';if(path.area(f.geometry)<25)return'';return `<text class="rlbl${lang==='zh'?' zh':''}${minor?' minor':''}" x="${c[0].toFixed(1)}" y="${c[1].toFixed(1)}">${esc(nm(f.properties))}</text>`}).join(''):'';
  $('relief').style.display=relief?'':'none';$('g-peak').style.display=relief?'':'none';
}
let lastYear=null;
async function render(){
  const e=INDEX[idx],year=e.year,data=await load(idx),prev=idx>0?await load(idx-1):null,t=T[lang];
  const nPol=data.features.filter(f=>f.properties.en).length;
  $('yr').innerHTML=fy(year)+`<small>${t.slice} ${idx+1}/${INDEX.length} · ${nPol} ${t.pol}</small>`;
  $('yrin').value=year;$('cur').style.left=(yx(year)*100)+'%';$('cur').querySelector('b').textContent=fy(year);
  const feats=data.features.map(f=>{const c=path.centroid(f.geometry);return{f,c,area:path.area(f.geometry),key:f.properties.en||'',label:f.properties.en?(lang==='zh'&&f.properties.zh?f.properties.zh:f.properties.en):t.unnamed}}).sort((a,b)=>b.area-a.area);
  const L=$('g-layers');const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','layer in');
  g.innerHTML=feats.map(o=>`<path class="pol${o.key?'':' un'}" data-n="${esc(o.key)}" d="${path(o.f.geometry)}" ${o.key?`fill="${tint(o.key)}" fill-opacity=".34" stroke="${tint(o.key)}"`:''}><title>${esc(o.label)}</title></path>`).join('');
  if(THEME){const re=new RegExp(THEME.polities.join('|'),'i');g.querySelectorAll('.pol').forEach(pp=>{if(re.test(pp.dataset.n))pp.classList.add('keep')})}
  const old=[...L.children];L.appendChild(g);requestAnimationFrame(()=>requestAnimationFrame(()=>{g.classList.remove('in');old.forEach(o=>o.style.opacity='0');setTimeout(()=>old.forEach(o=>o.remove()),750)}));
  $('g-ghost').innerHTML=ghost&&prev&&lastYear!==null?prev.features.filter(f=>f.properties.en).map(f=>`<path class="ghost" d="${path(f.geometry)}"/>`).join(''):'';
  const seenL=new Set();$('g-lbl').innerHTML=feats.filter(o=>o.key&&o.area>900&&isFinite(o.c[0])&&!seenL.has(o.key)&&seenL.add(o.key)).slice(0,26).map(o=>`<text class="lbl${lang==='zh'?' zh':''}${THEME&&new RegExp(THEME.polities.join('|'),'i').test(o.key)?' keep':''}" data-n="${esc(o.key)}" x="${o.c[0].toFixed(1)}" y="${o.c[1].toFixed(1)}">${esc(o.label)}</text>`).join('');
  // phase card
  const[a,b]=sliceRange(idx);const seen=new Set(),rows=[];for(const o of feats){if(!o.key||seen.has(o.key))continue;seen.add(o.key);rows.push(o)}
  const evs=EVENTS.filter(ev=>ev.y>=a&&ev.y<b&&kinds.has(ev.k));
  const era=eraOf(year);$('phase-sum').textContent=(era?era.n[lang]+' · ':'')+fy(year);
  $('phase-body').innerHTML=`<div class="t">${t.slice} ${idx+1}/${INDEX.length} · ${fy(a)} → ${b>=2100?'…':fy(b)}</div><div class="dots">${INDEX.map((s,i)=>`<i class="${i===idx?'on':''}" data-i="${i}" title="${esc(fy(s.year))}"></i>`).join('')}</div>
    <div class="sum">${eraOf(year)?`<b>${esc(eraOf(year).n[lang])}</b> · `:''}${nPol} ${t.pol} · ${evs.length} ${t.events}</div>${e.note?`<div class="caveat">${esc(e.note[lang]||e.note.en)}</div>`:''}
    <div class="lg">${(civRe()?rows.filter(o=>civRe().test(o.key)):rows).slice(0,8).map(o=>`<span data-n="${esc(o.key)}"><i style="background:${tint(o.key)}"></i>${esc(o.label)}</span>`).join('')}${(civRe()?rows.filter(o=>civRe().test(o.key)):rows).length>8?`<span class="more">+${(civRe()?rows.filter(o=>civRe().test(o.key)):rows).length-8}</span>`:''}</div>
    <div class="tg"><label class="civsel"><span>${t.civ}</span><select id="civ"><option value="">${t.civAll}</option>${CIVS.map((c,i)=>`<option value="${c.id}" ${civ===c.id?'selected':''}>${esc(c.n[lang]||c.n.en)}</option>`).join('')}</select></label></div>
    <div class="tg"><button id="b-relief" aria-pressed="${relief}">${t.relief}</button><button id="b-ghost" aria-pressed="${ghost}" title="${esc(t.ghostT)}">${t.ghost}</button></div>`;
  $('b-relief').onclick=()=>{relief=!relief;drawReliefLabels();render()};$('b-ghost').onclick=()=>{ghost=!ghost;render()};$('civ').onchange=e=>{civ=e.target.value||null;render()};
  // cities
  $('g-city').innerHTML=GAZ.map(gz=>{const n=gz.names.find(n=>year>=n.from&&year<=n.to);if(!n)return'';const cap=gz.cap.some(([a,b])=>year>=a&&year<=b);const pt=P(gz.coord[0],gz.coord[1]);if(!pt)return'';const major=cap||gz.names.length>1;return `<g class="city${cap?' cap':''}${major?'':' minor'}" data-g="${esc(gz.en)}" transform="translate(${pt[0].toFixed(1)} ${pt[1].toFixed(1)})"><circle class="hit" r="7"/>${cap?'<circle class="ring" r="4.2"/>':''}<circle r="${cap?2.2:1.6}"/><text x="${cap?6:4}" y="3">${esc(cityName(gz,n))}</text></g>`}).join('');
  // people alive in this slice
  const stackP={};$('g-per').innerHTML=people?PEOPLE.filter(pp=>pp.span[1]>=a&&pp.span[0]<b).map(pp=>{const pt=P(pp.c[0],pp.c[1]);if(!pt)return'';const[x,y]=pt;const k=Math.round(x/10)+','+Math.round(y/10);const n=stackP[k]=(stackP[k]||0)+1;const ox=(n-1)*7;return `<g class="per${traced===pp.en?' on':''}" data-p="${esc(pp.en)}" style="--c:var(--k-${pp.k})" transform="translate(${(x+ox).toFixed(1)} ${(y-9).toFixed(1)})"><circle class="hit" r="7"/><rect x="-3.2" y="-3.2" width="6.4" height="6.4"/><rect class="in" x="-1.4" y="-1.4" width="2.8" height="2.8"/><text x="5" y="-3">${esc(lang==='zh'?pp.zh:pp.en)}</text></g>`}).join(''):'';
  drawTrace();
  // events
  const stack={};$('g-ev').innerHTML=evs.map(ev=>{const pt=P(ev.c[0],ev.c[1]);if(!pt)return'';const[x,y]=pt;const k=Math.round(x/10)+','+Math.round(y/10);const n=stack[k]=(stack[k]||0)+1;return `<g class="ev" data-e="${EVENTS.indexOf(ev)}" style="--c:var(--k-${ev.k})" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle class="hit" r="8"/><circle class="halo" r="6"/><circle r="2.4"/><text x="5" y="${-4-(n-1)*9}">${esc(evText(ev))}</text></g>`}).join('');
  drawTheme();
  // chronicle highlight
  if(!THEME){document.querySelectorAll('.ce[data-e]').forEach(el=>{const ev=EVENTS[+el.dataset.e];el.classList.toggle('now',ev.y>=a&&ev.y<b)});
  const first=document.querySelector('.ce.now');if(first&&!tour)revealChron(first)}
  $('b-themes').setAttribute('aria-pressed',!!THEME);
  const u=new URL(location);u.searchParams.set('year',year);u.searchParams.set('lang',langCode());if(THEME){u.searchParams.set('theme',THEME.id);u.searchParams.set('stop',tIdx);TREV?u.searchParams.set('dir','rev'):u.searchParams.delete('dir')}else{u.searchParams.delete('theme');u.searchParams.delete('stop');u.searchParams.delete('dir')}civ?u.searchParams.set('civ',civ):u.searchParams.delete('civ');traced?u.searchParams.set('person',traced.replace(/ /g,'_')):u.searchParams.delete('person');u.searchParams.delete('journey');history.replaceState(null,'',u);
  applyHover();lastYear=year;
}
const eraOf=y=>ERAS.find(e=>y>=e.from&&y<e.to)||(y<ERAS[0].from?ERAS[0]:ERAS[ERAS.length-1]);
const evText=ev=>ev[lang]||(lang==='zh'?ev.zh:ev.en);
function drawSeries(){const g=$('series');if(!SERIES){g.innerHTML='';return}let html='',notes=[];
  for(const[key,on,cls]of[['population',showPop,'pop'],['gdp',showGdp,'gdp']]){if(!on)continue;const se=SERIES[key];
    const all=se.series.flatMap(sr=>sr.points.filter(p=>p[0]>=Y0&&p[0]<=Y1).map(p=>Math.log10(p[1])));const lo=Math.min(...all),hi=Math.max(...all);
    se.series.forEach((sr,si)=>{const pts=sr.points.filter(p=>p[0]>=Y0&&p[0]<=Y1);const xy=pts.map(p=>[yx(p[0])*1000,58-(Math.log10(p[1])-lo)/(hi-lo)*50]);const d=xy.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
      if(sr.bold)html+=`<path class="fill${cls==='gdp'?' g':''}" d="${d}L${xy[xy.length-1][0].toFixed(1)} 64L${xy[0][0].toFixed(1)} 64Z"/>`;
      html+=`<path class="${cls}${sr.bold?'':' thin'}" d="${d}"/>`;html+=`<text class="${cls}" x="996" y="${(9+si*9.5+(cls==='gdp'?48:0)).toFixed(1)}" text-anchor="end">${esc(sr.label[lang]||sr.label.en)} ${fmtN(pts[pts.length-1][1])}</text>`});
    notes.push(`${T[lang][cls]}: ${se.unit} · log · ${se.source}`)}
  g.innerHTML=html;$('snote').textContent=notes.length?' · '+notes.join(' · '):''}
const fmtN=v=>v>=1000?(v/1000).toFixed(v>=10000?0:1)+'k':String(v);
/* ---------- themes: focus mode ---------- */
const tt=o=>o?(o[lang]||(lang==='zh'?o.zh:o.en)||o.en):'';
async function loadTheme(id){if(!tcache[id])tcache[id]=await(await fetch(`data/themes/${id}.json${DV}`)).json();return tcache[id]}
const oIdx=i=>TREV&&THEME?THEME.stops.length-1-i:i;
async function enterTheme(id,stop=0,rev=false){const base=await loadTheme(id);TREV=!!rev;THEME=TREV?Object.assign({},base,{stops:base.stops.slice().reverse()}):base;tIdx=stop;document.body.classList.add('focus');$('phase').hidden=true;$('card').hidden=true;$('thmenu').hidden=true;closeMenu();closeSide();
  renderChronicle();await gotoStop(tIdx,true);}
function exitTheme(){THEME=null;TREV=false;document.body.classList.remove('focus');$('phase').hidden=false;$('themecard').hidden=true;$('card').hidden=true;$('g-jr').innerHTML='';$('tl').querySelectorAll('.span,.tstop').forEach(e=>e.remove());renderChronicle();home();render()}
async function gotoStop(i,first=false){if(!THEME)return;tIdx=Math.max(0,Math.min(THEME.stops.length-1,i));const st=THEME.stops[tIdx];
  let j=0;for(let k=0;k<INDEX.length;k++)if(INDEX[k].year<=st.y)j=k;idx=j;await render();
  flyTo(st.c[0],st.c[1],THEME.zoom||3,first?1400:900);themeCard();stopCard(st);
  const[a,b]=sliceRange(idx);$('yr').innerHTML=fy(st.y)+`<small>${T[lang].slice} ${fy(a)} → ${b>=2100?'…':fy(b)}</small>`;$('yrin').value=st.y;$('cur').style.left=(yx(Math.max(Y0,Math.min(Y1,st.y)))*100)+'%';$('cur').querySelector('b').textContent=fy(st.y);
  document.querySelectorAll('.ce.stop').forEach((el,k)=>el.classList.toggle('now',k===tIdx));const el=document.querySelector('.ce.stop.now');if(el)revealChron(el);
  document.querySelectorAll('#tl .tstop').forEach((el,k)=>el.classList.toggle('on',k===tIdx));}
function stopImg(im){if(!im)return'';return`<figure><img src="${esc(im.src)}" alt="${esc(tt(im.cap))}" loading="lazy" referrerpolicy="no-referrer" onclick="lightbox(this.src)" onerror="this.parentNode.remove()"><figcaption>${esc(tt(im.cap))} <a href="${esc(im.page)}" target="_blank" rel="noopener">${esc(im.credit)} · ${esc(im.lic)} ↗</a></figcaption></figure>`}
function stopCard(st){const t=T[lang],br=TREV?st.back:st.next;card(`<h3><b>${esc(tt(st.name))}</b></h3><div class="life">${fy(st.y)} · ${t.tStop} ${tIdx+1} ${t.tOf} ${THEME.stops.length}</div>${stopImg(st.img)}<div class="desc">${esc(tt(st.text))}</div>${br?`<div class="bridge">${TREV?'←':'→'} ${esc(tt(br))}</div>`:''}${wikiBtns(st.w,st.wz)}`,{t:'stop',id:THEME.id+'#'+oIdx(tIdx),y:st.y})}
function themeCard(){const t=T[lang],c=$('themecard');c.hidden=false;c.innerHTML=`<div class="t">${t.tTheme} · ${THEME.tags.map(k=>KINDS[k]?KINDS[k][lang]:k).join(' · ')}</div><h3>${esc(tt(THEME.title))}</h3><div class="sub">${esc(tt(THEME.subtitle))}</div><div class="sum">${esc(tt(TREV&&THEME.summaryRev?THEME.summaryRev:THEME.summary))}</div>
  <div class="nav"><button id="t-prev">${t.tPrev}</button><span>${tIdx+1} ${t.tOf} ${THEME.stops.length}</span><button id="t-next">${t.tNext}</button><button class="x" id="t-exit">${t.tExit}</button></div><div class="nav"><button id="t-dir" aria-pressed="${TREV}">⇄ ${esc((TREV?DIR_L.fwd:DIR_L.rev)[lang]||(TREV?DIR_L.fwd:DIR_L.rev).en)}</button><button id="t-link">${esc(shL('copy'))}</button></div><div class="src">${esc(THEME.source)}</div>`;
  $('t-prev').onclick=()=>gotoStop(tIdx-1);$('t-next').onclick=()=>gotoStop(tIdx+1);$('t-exit').onclick=exitTheme;$('t-dir').onclick=()=>enterTheme(THEME.id,THEME.stops.length-1-tIdx,!TREV);$('t-link').onclick=()=>copyLink($('t-link'));
  // timeline span + stops
  $('tl').querySelectorAll('.span,.tstop').forEach(e=>e.remove());const sp=document.createElement('div');sp.className='span';const cy=y=>yx(Math.max(Y0,Math.min(Y1,y)));sp.style.left=(cy(THEME.span[0])*100)+'%';sp.style.width=((cy(THEME.span[1])-cy(THEME.span[0]))*100)+'%';$('tl').appendChild(sp);
  THEME.stops.forEach((st,k)=>{const d=document.createElement('div');d.className='tstop'+(k===tIdx?' on':'');d.style.left=(cy(st.y)*100)+'%';d.title=fy(st.y)+' '+tt(st.name);$('tl').appendChild(d)})}
function drawTheme(){if(!THEME){$('g-jr').innerHTML='';return}const pts=THEME.stops.map(s=>P(s.c[0],s.c[1])||[W/2,H/2]);let d='';pts.forEach((p,i)=>{if(!i){d+=`M${p[0]} ${p[1]}`;return}const q=pts[i-1],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2-Math.min(14,Math.hypot(p[0]-q[0],p[1]-q[1])*.15);d+=` Q${mx} ${my} ${p[0]} ${p[1]}`});
  const had=$('g-jr').childElementCount>0;$('g-jr').innerHTML=`<path class="${had?'':'draw'}" d="${d}"/>`+THEME.stops.map((st,i)=>`<g data-stop="${i}" class="${i===tIdx?'on':''}" transform="translate(${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)})">${i===tIdx?'<circle class="pulse" r="6"/>':''}<circle r="5"/><text>${i+1}</text></g>`).join('')}
function renderChronicle(){
  $('daily-city').hidden=!!THEME;
  $('daily-city').href='/daily-city/?lang='+(HANS?'zh-hans':lang);
  $('daily-city').textContent=lang==='zh'?'每日一城 ↗':'Daily City ↗';
  const t=T[lang];if(THEME){$('side-t').textContent=tt(THEME.title);$('side-n').textContent=THEME.stops.length;
    $('chron').innerHTML=THEME.stops.map((st,k)=>`<div class="ce stop${k===tIdx?' now':''}" data-s="${k}" style="--c:var(--accent)"><span class="y">${k+1}</span><span>${esc(tt(st.name))}<span class="n">${fy(st.y)}</span></span></div>`).join('');return}
  $('side-t').textContent=t.chron;const evl=EVENTS.filter(ev=>kinds.has(ev.k));let html='',lastEra=null;evl.forEach(ev=>{const er=eraOf(ev.y);if(er!==lastEra){html+=`<div class="ce era">${esc(er.n[lang])}</div>`;lastEra=er}html+=`<div class="ce" data-e="${EVENTS.indexOf(ev)}" style="--c:var(--k-${ev.k})"><span class="y">${esc(fy(ev.y))}</span><span>${esc(evText(ev))}</span></div>`});
  $('chron').innerHTML=html;$('side-n').textContent=evl.length}
const TTAG={war:{en:'War',zh:'戰爭',ja:'戦争',fr:'Guerre',de:'Krieg',es:'Guerra',it:'Guerra'},travel:{en:'Travel',zh:'行旅',ja:'旅',fr:'Voyage',de:'Reise',es:'Viaje',it:'Viaggio'},trade:{en:'Trade',zh:'貿易',ja:'交易',fr:'Commerce',de:'Handel',es:'Comercio',it:'Commercio'},ideas:{en:'Ideas',zh:'思想',ja:'思想',fr:'Idées',de:'Ideen',es:'Ideas',it:'Idee'},religion:{en:'Religion',zh:'宗教',ja:'宗教',fr:'Religion',de:'Religion',es:'Religión',it:'Religione'},art:{en:'Art',zh:'藝術',ja:'芸術',fr:'Art',de:'Kunst',es:'Arte',it:'Arte'},science:{en:'Science',zh:'科學',ja:'科学',fr:'Sciences',de:'Wissenschaft',es:'Ciencia',it:'Scienza'},literature:{en:'Literature',zh:'文學',ja:'文学',fr:'Littérature',de:'Literatur',es:'Literatura',it:'Letteratura'},disease:{en:'Disease',zh:'疫病',ja:'疫病',fr:'Épidémies',de:'Seuchen',es:'Epidemias',it:'Epidemie'},technology:{en:'Technology',zh:'技術',ja:'技術',fr:'Technique',de:'Technik',es:'Técnica',it:'Tecnica'},empire:{en:'Empire',zh:'帝國',ja:'帝国',fr:'Empire',de:'Reich',es:'Imperio',it:'Impero'},migration:{en:'Migration',zh:'遷徙',ja:'移動',fr:'Migrations',de:'Wanderung',es:'Migración',it:'Migrazioni'}};
const ttag=k=>TTAG[k]?(TTAG[k][lang]||TTAG[k].en):k;let thTag=null;
const TSERIES={journeys:{en:'Journeys',zh:'行旅',ja:'旅',fr:'Voyages',de:'Reisen',es:'Viajes',it:'Viaggi'},dharma:{en:'The Dharma Roads',zh:'法脈之路',ja:'仏法の道',fr:'Les routes du Dharma',de:'Die Wege des Dharma',es:'Los caminos del Dharma',it:'Le vie del Dharma'}};
function renderThemeMenu(){let last=null;const cnt={};THEMES.forEach(th=>(th.tags||[]).forEach(g=>cnt[g]=(cnt[g]||0)+1));
 $('thtags').innerHTML=`<button data-g="" aria-pressed="${!thTag}">${esc({en:'All',zh:'全部',ja:'すべて',fr:'Tous',de:'Alle',es:'Todos',it:'Tutti'}[lang]||'All')} ${THEMES.length}</button>`+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).map(g=>`<button data-g="${g}" aria-pressed="${thTag===g}">${esc(ttag(g))} ${cnt[g]}</button>`).join('');
 $('thtags').querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();thTag=b.dataset.g||null;renderThemeMenu()});
 $('thlist').innerHTML=THEMES.filter(th=>!thTag||(th.tags||[]).includes(thTag)).map(th=>(th.series!==last&&(last=th.series)&&TSERIES[th.series]?`<div class="ths">${esc(tt(TSERIES[th.series]))}</div>`:'')+`<div class="th" data-t="${th.id}" role="button" aria-pressed="${THEME&&THEME.id===th.id}"><b>${esc(tt(th.title))}</b><small>${esc(tt(th.subtitle))} · ${th.n} ${{en:'stops',zh:'站',ja:'地点',fr:'étapes',de:'Stationen',es:'paradas',it:'tappe'}[lang]||'stops'}</small><span class="tgs">${(th.tags||[]).map(g=>`<i>${esc(ttag(g))}</i>`).join('')}</span></div>`).join('')}
function renderChrome(){const t=T[lang];
  $('sub').textContent=t.sub;syncSearch();$('b-themes').textContent=t.themes;$('th-more').textContent=t.more;$('b-people').textContent=t.people;$('b-people').setAttribute('aria-pressed',people);$('b-my').textContent=t.my+(MARKS.length?' ★'+MARKS.length:'');$('b-about').title=t.about;$('b-about').setAttribute('aria-label',t.about);$('side-t').textContent=t.chron;$('hint').textContent=t.hint;$('notetxt').innerHTML=esc(t.note+' · '+t.by)+` · <a href="#" id="ver-l">v${APP_VER} · ${esc(newsL())}</a>`;$('ver-l').onclick=e=>{e.preventDefault();openNews()};syncNewsDot();$('notetxt').title=t.note;$('b-pop').textContent=t.pop;$('b-gdp').textContent=t.gdp;drawSeries();$('lang').value=langCode();syncResetLabel();
  $('b-menu').setAttribute('aria-label',MENU_L[lang]||MENU_L.en);$('b-side').setAttribute('aria-label',t.chron);$('side-x').setAttribute('aria-label',CLOSE_L[lang]||CLOSE_L.en);
  $('kinds').innerHTML=Object.entries(KINDS).map(([k,v])=>`<button class="chip" data-k="${k}" style="--c:var(--k-${k})" aria-pressed="${kinds.has(k)}" title="${esc(t.solo)}"><i></i>${v[lang]}</button>`).join('')+(()=>{const all=kinds.size===Object.keys(KINDS).length,L=all?{en:'None',zh:'全不選',ja:'すべて解除',fr:'Aucun',de:'Keine',es:'Ninguno',it:'Nessuno'}:{en:'All',zh:'全選',ja:'すべて選択',fr:'Tous',de:'Alle',es:'Todos',it:'Tutti'};return `<button class="chip chip-all" data-all="1" aria-label="${esc(L[lang]||L.en)}">${esc(L[lang]||L.en)}</button>`})();
  $('eras').innerHTML=ERAS.map(e=>`<div style="--c:${e.c};width:${((e.to-e.from)/(Y1-Y0)*100).toFixed(2)}%" title="${esc(e.n[lang])}"><span>${esc(e.n[lang])}</span></div>`).join('');
  $('slices').innerHTML=INDEX.map(s=>`<i style="left:${(yx(s.year)*100).toFixed(2)}%"></i>`).join('');
  const tickYears=[-500,-200,1,200,400,600,800,1000,1200,1400,1600,1800,1945];
  $('ticks').innerHTML=tickYears.map((y,i)=>`<span class="${[-500,1,1000,1500,1945].includes(y)?'':'minor'}${i===0?' edge-l':''}${i===tickYears.length-1?' edge-r':''}" style="left:${(yx(y)*100).toFixed(2)}%">${y<0?(lang==='zh'||lang==='ja'?'前 '+(-y):-y+' '+t.bce):y}</span>`).join('');
  const evl=EVENTS.filter(ev=>kinds.has(ev.k));
  $('evt').innerHTML=evl.map(ev=>`<i style="left:${(yx(ev.y)*100).toFixed(2)}%;--c:var(--k-${ev.k})"></i>`).join('');
  renderChronicle();renderThemeMenu();if(THEME)themeCard();
  syncPlayback();
}
const civRe=()=>{if(!civ)return null;const i=CIVS.findIndex(c=>c.id===civ);return i>=0?LINEAGE[i][0]:null};
function applyHover(){const re=civRe();document.querySelectorAll('.pol').forEach(p=>{const inCiv=!re||re.test(p.dataset.n);p.classList.toggle('dim',(!!hover&&p.dataset.n!==hover)||!inCiv)});
  document.querySelectorAll('.lbl').forEach(l=>{l.style.opacity=re&&!re.test(l.dataset.n||'')?'.2':''})}
const wiki=(w,wz)=>{const t=T[lang];const en=w?`<a href="https://en.wikipedia.org/wiki/${encodeURIComponent(w.replace(/ /g,'_'))}" target="_blank" rel="noopener">en</a>`:'';const zh=wz?`<a href="https://zh.wikipedia.org/${HANS?'zh-cn':'zh-tw'}/${encodeURIComponent(wz)}" target="_blank" rel="noopener">zh</a>`:'';return (en||zh)?`<div class="ex">${t.wiki}: ${[en,zh].filter(Boolean).join(' · ')}</div>`:''};
let camAnim=null;function flyTo(lng,lat,z,ms=1200){if(camAnim)cancelAnimationFrame(camAnim);const pt=P(lng,lat)||[W/2,H/2];const t0={cz,cx,cy},t1={cz:z,cx:VB.x+VB.w/2-pt[0]*z,cy:VB.y+VB.h/2-pt[1]*z};const start=performance.now();const step=now=>{const t=Math.min(1,(now-start)/ms),e=t<.5?2*t*t:-1+(4-2*t)*t;cz=t0.cz+(t1.cz-t0.cz)*e;cx=t0.cx+(t1.cx-t0.cx)*e;cy=t0.cy+(t1.cy-t0.cy)*e;applyCam();if(t<1)camAnim=requestAnimationFrame(step)};camAnim=requestAnimationFrame(step)}
const home=()=>{if(camAnim)cancelAnimationFrame(camAnim);const t0={cz,cx,cy},start=performance.now();const step=now=>{const t=Math.min(1,(now-start)/900),e=t<.5?2*t*t:-1+(4-2*t)*t;cz=t0.cz+(1-t0.cz)*e;cx=t0.cx*(1-e);cy=t0.cy*(1-e);applyCam();if(t<1)camAnim=requestAnimationFrame(step)};camAnim=requestAnimationFrame(step)};
let tour=null,tourToken=0,timer=null;
function syncPlayback(){const t=T[lang],b=$('b-tour');
  if(!b)return;
  if(!tour){b.textContent=t.tour;b.title=t.tourT;b.setAttribute('aria-pressed','false')}
  else if(tour.paused){b.textContent=TOUR_BTN.resume[lang]||TOUR_BTN.resume.en;b.title=TOUR_BTN.resumeT[lang]||TOUR_BTN.resumeT.en;b.setAttribute('aria-pressed','false')}
  else{b.textContent=TOUR_BTN.pause[lang]||TOUR_BTN.pause.en;b.title=TOUR_BTN.pauseT[lang]||TOUR_BTN.pauseT.en;b.setAttribute('aria-pressed','true')}
  const advancing=!!(tour&&!tour.paused)||playing;
  $('b-play').textContent=advancing?'❚❚':'▶';
  $('b-play').setAttribute('aria-pressed',advancing?'true':'false');
  $('b-play').setAttribute('aria-label',advancing?(TOUR_BTN.playPause[lang]||'Pause'):(TOUR_BTN.play[lang]||'Play'));
}
function stopTimeline(){playing=false;if(timer){clearInterval(timer);timer=null}}
function sleepTour(ms,token){return new Promise(resolve=>{const t0=performance.now();const step=()=>{if(!tour||tour.token!==token||tour.paused)return resolve(false);if(performance.now()-t0>=ms)return resolve(true);setTimeout(step,80)};step()})}
async function tourLoop(token){
  while(tour&&tour.token===token&&!tour.paused&&tour.i<INDEX.length){
    const i=tour.i;idx=i;await render();
    if(!tour||tour.token!==token||tour.paused)return;
    const[a,b]=sliceRange(i);const top=EVENTS.find(ev=>ev.top&&ev.y>=a&&ev.y<b)||EVENTS.find(ev=>ev.y>=a&&ev.y<b);
    if(top){flyTo(top.c[0],top.c[1],4);if(!await sleepTour(900,token))return;if(!tour||tour.token!==token||tour.paused)return;evCard(top)}
    else home();
    if(!await sleepTour(2600,token))return;
    if(!tour||tour.token!==token||tour.paused)return;
    tour.i=i+1;
  }
  if(tour&&tour.token===token&&!tour.paused){tour=null;syncPlayback()}
}
function startTour(from){stopTimeline();if(THEME)exitTheme();const token=++tourToken;tour={i:from,paused:false,token};syncPlayback();tourLoop(token)}
function pauseTour(){if(!tour||tour.paused)return;tour.paused=true;syncPlayback()}
function resumeTour(){if(!tour||!tour.paused)return;stopTimeline();const token=++tourToken;tour.paused=false;tour.token=token;syncPlayback();tourLoop(token)}
function runTour(){if(!tour)startTour(0);else if(tour.paused)resumeTour();else pauseTour()}
function evCard(d){document.querySelectorAll('.ev.on').forEach(e=>e.classList.remove('on'));const el=document.querySelector(`.ev[data-e="${EVENTS.indexOf(d)}"]`);if(el)el.classList.add('on');
  card(`<h3><b>${fy(d.y)}</b></h3><div><span class="k" style="--c:var(--k-${d.k})"></span>${esc(evText(d))}</div><div class="ex">${KINDS[d.k][lang]} · ${esc(eraOf(d.y).n[lang])}</div>${wikiBtns(d.w,d.wz)}`,{t:'event',id:d.w,y:d.y})}
function drawTrace(){const pp=PEOPLE.find(x=>x.en===traced);if(!pp||!pp.places.length){$('g-tr').innerHTML='';lifeTL(null);return}lifeTL(pp,traceStep);
  const all=[pp.c,...pp.places.map(q=>q.c)];const pts=(traceStep>=0?all.slice(0,traceStep+1):all).map(c=>P(c[0],c[1])).filter(Boolean);let d='';pts.forEach((p,i)=>{d+=(i?' L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)});
  $('g-tr').innerHTML=`<g style="--c:var(--k-${pp.k})"><path d="${d}"/>${pp.places.filter((q,i)=>traceStep<0||i<traceStep).map(q=>{const pt=P(q.c[0],q.c[1]);return pt?`<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="2.4"/><text x="${(pt[0]+4).toFixed(1)}" y="${(pt[1]+3).toFixed(1)}">${esc(fy(q.y))} ${esc(lang==='zh'?q.zh:q.en)}</text>`:''}).join('')}</g>`}
function wikiBtns(w,wz){const t=T[lang];const a=[];if(w)a.push(`<a href="https://en.wikipedia.org/wiki/${encodeURIComponent(w.replace(/ /g,'_'))}" target="_blank" rel="noopener">${t.wiki} · EN ↗</a>`);if(wz)a.push(`<a href="https://zh.wikipedia.org/${HANS?'zh-cn':'zh-tw'}/${encodeURIComponent(wz)}" target="_blank" rel="noopener">${t.wiki} · 中文 ↗</a>`);if(w&&lang!=='en'&&lang!=='zh')a.push(`<a href="https://${lang}.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(w)}" target="_blank" rel="noopener">${t.wiki} · ${lang.toUpperCase()} ↗</a>`);return a.length?`<div class="wk">${a.join('')}</div>`:''}
function personCard(pp){const t=T[lang];document.querySelectorAll('.per.on').forEach(e=>e.classList.remove('on'));const el=document.querySelector(`.per[data-p="${CSS.escape(pp.en)}"]`);if(el)el.classList.add('on');
  card(`<h3><b>${esc(lang==='zh'?pp.zh:pp.en)}</b></h3><div class="tagline">${esc(pp.title[lang]||(lang==='zh'?pp.title.zh:pp.title.en))}</div><div class="life"><span class="k" style="--c:var(--k-${pp.k})"></span>${esc(ptagL(ptag(pp)))} · ${t.born} ${fy(pp.span[0])} – ${t.died} ${fy(pp.span[1])}</div><div class="desc">${esc(pp.desc[lang]||(lang==='zh'?pp.desc.zh:pp.desc.en))}</div>${pp.places.length?lifeStrip(pp):''}${wikiBtns(pp.w,pp.wz)}${pp.places.length?`<button class="sm" id="b-trace" aria-pressed="${traced===pp.en}">${traced===pp.en?t.untrace:t.trace}</button> <button class="sm" id="b-life">${lifeT&&traced===pp.en?t.stopPlay:t.play}</button>`:''}`,{t:'person',id:pp.en,y:pp.span[0]});
  const b=$('b-trace');if(b)b.onclick=()=>{stopLife();traced=traced===pp.en?null:pp.en;if(traced){if(INDEX[idx].year<pp.span[0]||INDEX[idx].year>pp.span[1])jumpYear(pp.span[0]+1)}render();personCard(pp)};
  const bl=$('b-life');if(bl)bl.onclick=()=>{if(lifeT&&traced===pp.en){stopLife();render()}else{playLife(pp)}};
  document.querySelectorAll('#card .life-strip b').forEach(e=>e.onclick=()=>{stopLife();traced=pp.en;const q=lifeStops(pp)[+e.dataset.i];jumpYear(q.y);flyTo(q.c[0],q.c[1],Math.max(2.4,cz));document.querySelectorAll('#card .life-strip b').forEach(x=>x.classList.toggle('on',x===e))})}
function cityCard(g){const y=INDEX[idx].year,n=g.names.find(n=>y>=n.from&&y<=n.to)||g.names[0],t=T[lang];
  card(`<h3><b>${esc(cityName(g,n))}</b></h3>${g.tag?`<div class="tagline">${esc(g.tag[lang]||(lang==='zh'?g.tag.zh:g.tag.en))}</div>`:''}<div><span class="tag">${esc(g.en)}</span><span class="tag">${esc(n.loc)}</span></div>${g.desc?`<div class="desc">${esc(g.desc[lang]||(lang==='zh'?g.desc.zh:g.desc.en))}</div>`:''}<div class="names">${g.names.map(n=>`${fy(n.from)} – ${n.to>=3000?'…':fy(n.to)}\n    ${n.zh} · ${n.en} · ${n.loc}`).join('\n')}</div><div class="ex">fr ${esc(g.fr)} · de ${esc(g.de)}${g.es?' · es '+esc(g.es):''}</div><div class="ex">${t.cap}: ${g.cap.map(([a,b])=>fy(a)+'–'+(b>=3000?'…':fy(b))).join(', ')||'—'}</div>${wikiBtns(g.w,g.wz)}`,{t:'city',id:g.en,y:INDEX[idx].year})}
const LS={get(k,d){try{const v=localStorage.getItem(window.atlas?.scoped(k)??k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(window.atlas?.scoped(k)??k,JSON.stringify(v));window.atlas?.changed(k)}catch(e){}}};
let SEEN=LS.get('oik-seen',{}),MARKS=LS.get('oik-marks',[]),RECENT=LS.get('oik-recent',[]);
addEventListener('atlas-progress',()=>{
 MARKS=LS.get('oik-marks',[]);
 if(!GAZ?.length)return;
 renderChrome();if(!$('my').hidden)renderMy()
});
function refKey(r){return r.t+':'+r.id}
function seen(r){if(!r)return;const k=refKey(r);if(!SEEN[k])SEEN[k]=Date.now();LS.set('oik-seen',SEEN);RECENT=[r,...RECENT.filter(x=>refKey(x)!==k)].slice(0,12);LS.set('oik-recent',RECENT);if(!$('my').hidden)renderMy()}
function isMarked(r){return MARKS.some(x=>refKey(x)===refKey(r))}
function toggleMark(r){MARKS=isMarked(r)?MARKS.filter(x=>refKey(x)!==refKey(r)):[r,...MARKS];LS.set('oik-marks',MARKS);renderChrome();if(!$('my').hidden)renderMy()}
function setCardParam(ref){try{const u=new URL(location);if(ref&&ref.t!=='stop')u.searchParams.set('card',ref.t+':'+ref.id+(ref.t==='event'?'~'+ref.y:''));else u.searchParams.delete('card');history.replaceState(null,'',u)}catch(e){}}
async function copyLink(b){const u=location.href;try{await navigator.clipboard.writeText(u);b.textContent=shL('copied')}catch(e){prompt('',u)}}
function card(html,ref){const c=$('card'),t=T[lang];c.dataset.kind=ref?ref.t:'';c.innerHTML=html+(ref?`<button class="sm star" id="cstar" aria-pressed="${isMarked(ref)}">${isMarked(ref)?t.unmark:t.mark}</button><button class="sm lnk" id="clink">${esc(shL('copy'))}</button>`:'')+`<span class="x" id="cx">✕</span>`;c.hidden=false;setCardParam(ref);$('cx').onclick=()=>{c.hidden=true;setCardParam(null)};if(ref)$('clink').onclick=()=>copyLink($('clink'));if(ref){seen(ref);$('cstar').onclick=()=>{toggleMark(ref);$('cstar').textContent=isMarked(ref)?t.unmark:t.mark;$('cstar').setAttribute('aria-pressed',isMarked(ref))}}}
function openRef(r){$('my').hidden=true;if(r.t==='person'){const pp=PEOPLE.find(x=>x.en===r.id);if(!pp)return;if(INDEX[idx].year<pp.span[0]||INDEX[idx].year>pp.span[1])jumpYear(pp.span[0]+1);flyTo(pp.c[0],pp.c[1],Math.max(cz,2.2));personCard(pp)}
 else if(r.t==='city'){const g=GAZ.find(x=>x.en===r.id);if(!g)return;if(r.y!=null)jumpYear(r.y);flyTo(g.coord[0],g.coord[1],Math.max(cz,2.6));cityCard(g)}
 else if(r.t==='event'){const d=EVENTS.find(x=>x.w===r.id&&x.y===r.y)||EVENTS.find(x=>x.w===r.id);if(!d)return;jumpYear(d.y);flyTo(d.c[0],d.c[1],Math.max(cz,2.6));evCard(d)}
 else if(r.t==='stop'){const[id,i]=r.id.split('#');if(THEME&&THEME.id===id)gotoStop(oIdx(+i));else enterTheme(id,+i)}}
function nmCity(g){const y=INDEX[idx].year,n=g.names.find(n=>y>=n.from&&y<=n.to)||g.names[0];return lang==='zh'?n.zh:n.en}
function refLabel(r){if(r.t==='person'){const pp=PEOPLE.find(x=>x.en===r.id);return pp?(lang==='zh'?pp.zh:pp.en):r.id}if(r.t==='city'){const g=GAZ.find(x=>x.en===r.id);return g?nmCity(g):r.id}if(r.t==='event'){const d=EVENTS.find(x=>x.w===r.id&&x.y===r.y);return d?(lang==='zh'?d.zh:d.en):r.id}if(r.t==='stop'){const[id,i]=r.id.split('#');const th=THEMES.find(x=>x.id===id);return (th?tt(th.title):id)+' · '+(+i+1)}return r.id}
// ---- Quiz, badges, share card ----
const BADGES=[
 {id:'geo',g:'🧭',n:{en:'Geographer',zh:'地理家',ja:'地理家'},tiers:[10,40,100],v:()=>cntSeen('city:')},
 {id:'chron',g:'📜',n:{en:'Chronicler',zh:'編年家',ja:'年代記者'},tiers:[10,50,120],v:()=>cntSeen('event:')},
 {id:'phil',g:'🪷',n:{en:'Philosopher',zh:'哲人',ja:'哲人'},tiers:[3,10,20],v:()=>Object.keys(SEEN).filter(k=>k.startsWith('person:')).map(k=>PEOPLE.find(p=>p.en===k.slice(7))).filter(p=>p&&(p.k==='tho'||p.k==='rel')).length},
 {id:'hist',g:'🏛️',n:{en:'Historian',zh:'史家',ja:'歴史家'},tiers:[5,20,40],v:()=>Object.keys(SEEN).filter(k=>k.startsWith('person:')).map(k=>PEOPLE.find(p=>p.en===k.slice(7))).filter(p=>p&&p.k==='pol').length},
 {id:'pilgrim',g:'☸️',n:{en:'Pilgrim',zh:'行者',ja:'巡礼者'},tiers:[12,30,56],v:()=>Object.keys(SEEN).filter(k=>/^stop:(ashoka|silkroad|theravada|chan|dharma-india)#/.test(k)).length},
 {id:'strat',g:'⚔️',n:{en:'Strategist',zh:'兵家',ja:'軍師'},tiers:[10,30,62],v:()=>Object.keys(SEEN).filter(k=>/^stop:(alexander|migrations|mongols|islam)#/.test(k)).length},
 {id:'scholar',g:'🎓',n:{en:'Scholar',zh:'學者',ja:'学者'},tiers:[1,5,20],v:()=>(LS.get('oik-quiz',{}).days||[]).filter(d=>d.s>=80).length},
 {id:'streak',g:'🔥',n:{en:'Streak',zh:'連續',ja:'連続'},tiers:[3,7,30],v:()=>quizStreak()}];
function cntSeen(pre){return Object.keys(SEEN).filter(k=>k.startsWith(pre)).length}
function badgeTier(b){const v=b.v();let t=0;b.tiers.forEach(x=>{if(v>=x)t++});return{v,t}}
function quizStreak(){const d=(LS.get('oik-quiz',{}).days||[]).map(x=>x.d).sort().reverse();if(!d.length)return 0;const day=x=>Math.floor(new Date(x+'T00:00:00Z')/864e5);let n=0,cur=day(todayKey());for(const x of d){if(day(x)===cur){n++;cur--}else if(day(x)<cur)break}return n}
function todayKey(){return new Date().toISOString().slice(0,10)}
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function qpick(r,arr,n){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n)}
const pname=f=>f.properties.en?(lang==='zh'?f.properties.zh||f.properties.en:f.properties.en):'';
async function makeQuiz(){const t=T[lang];const k=todayKey();const r=rng(parseInt(k.replace(/-/g,''),10));const Q=[];
 // Q1 polity at city
 for(let tries=0;tries<20&&Q.length<1;tries++){const i=Math.floor(r()*INDEX.length);const d=await load(i);const y=INDEX[i].year;const cs=GAZ.filter(g=>g.names.some(n=>n.from<=y&&n.to>=y));const g=qpick(r,cs,1)[0];if(!g)continue;const f=d.features.find(f=>f.properties.en&&d3.geoContains(f,g.coord));if(!f)continue;const nm=g.names.find(n=>y>=n.from&&y<=n.to)||g.names[0];const others=qpick(r,[...new Set(d.features.filter(x=>x.properties.en&&x.properties.en!==f.properties.en).map(pname))],3);if(others.length<3)continue;Q.push({q:t.qQ1.replace('{y}',fy(y)).replace('{c}',lang==='zh'?nm.zh:nm.en),a:pname(f),o:qpick(r,[pname(f),...others],4),ref:{t:'city',id:g.en,y}})}
 // Q2 city name in year
 for(let tries=0;tries<20&&Q.length<2;tries++){const g=qpick(r,GAZ.filter(g=>g.names.length>=3),1)[0];const n=qpick(r,g.names.filter(n=>n.to>=-500&&n.from<=1945),1)[0];if(!n)continue;const y=Math.max(-500,Math.min(1945,n.from+Math.floor(r()*Math.max(1,Math.min(n.to,1945)-n.from))));const L=x=>lang==='zh'?x.zh:x.en;const others=[...new Set(g.names.filter(x=>L(x)!==L(n)).map(L))];if(others.length<3){const more=qpick(r,GAZ.filter(x=>x!==g),6).flatMap(x=>x.names.map(L)).filter(x=>x!==L(n)&&!others.includes(x));others.push(...more.slice(0,3-others.length))}Q.push({q:t.qQ2.replace('{c}',g.en).replace('{y}',fy(y)),a:L(n),o:qpick(r,[L(n),...others.slice(0,3)],4),ref:{t:'city',id:g.en,y}})}
 // Q3 event year
 {const e=qpick(r,EVENTS,1)[0];const ys=new Set([e.y]);while(ys.size<4){const d=Math.round((r()-.5)*2*Math.max(30,Math.abs(e.y)*.15));if(d&&e.y+d>=-500&&e.y+d<=1945)ys.add(e.y+d)}Q.push({q:t.qQ3.replace('{e}',lang==='zh'?e.zh:e.en),a:fy(e.y),o:qpick(r,[...ys].map(fy),4),ref:{t:'event',id:e.w,y:e.y}})}
 // Q4 who was alive
 for(let tries=0;tries<30;tries++){const y=-450+Math.floor(r()*2350);const alive=PEOPLE.filter(p=>p.span[0]<=y&&p.span[1]>=y);const dead=PEOPLE.filter(p=>p.span[1]<y-60||p.span[0]>y+60);if(alive.length&&dead.length>=3){const a=qpick(r,alive,1)[0];const L=p=>lang==='zh'?p.zh:p.en;Q.push({q:t.qQ4.replace('{y}',fy(y)),a:L(a),o:qpick(r,[L(a),...qpick(r,dead,3).map(L)],4),ref:{t:'person',id:a.en,y:a.span[0]}});break}}
 // Q5 which theme
 {const th=qpick(r,THEMES,1)[0];const d=await loadTheme(th.id);const st=qpick(r,d.stops,1)[0];const i=d.stops.indexOf(st);const L=x=>tt(x.title);Q.push({q:t.qQ5.replace('{s}',tt(st.name)),a:L(th),o:qpick(r,[L(th),...qpick(r,THEMES.filter(x=>x.id!==th.id),3).map(L)],4),ref:{t:'stop',id:th.id+'#'+i,y:st.y}})}
 return Q}
let QUIZ=null,qi=0,qs=0;
async function startQuiz(){const t=T[lang],st=LS.get('oik-quiz',{days:[]});const done=(st.days||[]).find(d=>d.d===todayKey());
 $('my-b').innerHTML=`<div id="quiz"><div class="sm" style="color:var(--ink-soft)">${esc(t.quizT)}</div><div class="res">…</div></div>`;
 if(done){showQuizEnd(done.s,true);return}
 QUIZ=await makeQuiz();qi=0;qs=0;showQ()}
function showQ(){const t=T[lang],q=QUIZ[qi];$('quiz').innerHTML=`<div class="sm" style="font-family:var(--mono);color:var(--ink-soft)">${qi+1} / ${QUIZ.length}</div><div class="q">${esc(q.q)}</div>${q.o.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}<div class="res"></div>`;
 $('quiz').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const ok=b.dataset.o===q.a;if(ok)qs+=20;$('quiz').querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(x.dataset.o===q.a)x.classList.add('ok');else if(x===b)x.classList.add('no')});
  $('quiz').querySelector('.res').innerHTML=`<b>${ok?t.right:t.wrong}</b> · <a href="#" id="q-open">${t.qOpen} ↗</a> &nbsp; <button class="sm" id="q-next" style="margin:0">${qi+1<QUIZ.length?t.qNext:t.qDone} ›</button>`;
  $('q-open').onclick=e=>{e.preventDefault();openRef(q.ref)};$('q-next').onclick=()=>{qi++;if(qi<QUIZ.length)showQ();else finishQuiz()}})}
function finishQuiz(){const st=LS.get('oik-quiz',{days:[]});st.days=(st.days||[]).filter(d=>d.d!==todayKey());st.days.push({d:todayKey(),s:qs});st.best=Math.max(st.best||0,qs);LS.set('oik-quiz',st);showQuizEnd(qs,false)}
function showQuizEnd(score,already){const t=T[lang],st=LS.get('oik-quiz',{days:[]});$('quiz').innerHTML=`<div class="sm" style="font-family:var(--mono);color:var(--ink-soft)">${esc(todayKey())}${already?' · '+esc(t.qAgain):''}</div><div class="big">${score} <small style="font-size:14px;font-weight:400;color:var(--ink-soft)">/ 100</small></div><div class="res">${t.qBest} ${st.best||score} · ${t.qStreak} ${quizStreak()}</div><div class="btns"><button class="sm" id="q-share">${t.share}</button><button class="sm" id="q-back">‹ ${t.my}</button></div>`;$('q-share').onclick=shareCard;$('q-back').onclick=renderMy}
function badgesHTML(){const t=T[lang];return `<h4>${t.badges}</h4><div class="bd">`+BADGES.map(b=>{const{v,t:tier}=badgeTier(b);const nm=b.n[lang]||b.n.en;const next=b.tiers[Math.min(tier,b.tiers.length-1)];return `<div class="${tier?'on':''}" title="${esc(nm)} · ${v}/${next}"><b>${b.g}</b>${esc(nm)}${tier?' '+'I'.repeat(Math.min(tier,3)).replace('III','III'):''}<small>${v}/${next}</small></div>`}).join('')+'</div>'}
const QR_HOME='1fc4f7f,1054741,174245d,174c65d,175a25d,1043241,1fd557f,000ed00,1541b12,1497dc1,1acd427,0024b12,1bd59cb,009b9c9,16cb427,0935f52,17eebf8,001eb1b,1fccf5b,1046d19,17519fb,174383c,175f311,1049d5a,1fd77a3'.split(',').map(h=>parseInt(h,16).toString(2).padStart(25,'0'));
const SH_STY={paper:{n:{en:'Parchment',zh:'宣紙',ja:'和紙',fr:'Parchemin',de:'Pergament',es:'Pergamino',it:'Pergamena'},bg:'#f4efe4',ink:'#2a2420',soft:'#6b625a',acc:'#9b3b2a',rule:'#d9d0c0',sea:'#dde3db',land:'#ebe2cd',pa:.55},
 night:{n:{en:'Night',zh:'墨夜',ja:'夜',fr:'Nuit',de:'Nacht',es:'Noche',it:'Notte'},bg:'#16181d',ink:'#efe6d4',soft:'#a59c8c',acc:'#d9a441',rule:'#34363c',sea:'#1d232d',land:'#2e2c28',pa:.5},
 seal:{n:{en:'Vermilion',zh:'朱印',ja:'朱印',fr:'Vermillon',de:'Zinnober',es:'Bermellón',it:'Vermiglio'},bg:'#8f2f22',ink:'#fbf3e4',soft:'#f0cdb8',acc:'#f6d28b',rule:'#ad5345',sea:'#7c281d',land:'#a3463a',pa:.42},
 celadon:{n:{en:'Celadon',zh:'青瓷',ja:'青磁',fr:'Céladon',de:'Seladon',es:'Celadón',it:'Celadon'},bg:'#e3ebe4',ink:'#1f3a32',soft:'#4f6b62',acc:'#2f6b5a',rule:'#c5d3c8',sea:'#cfdcd4',land:'#f0f2e8',pa:.5}};
const SH_FMT={story:{n:{en:'Phone',zh:'豎版',ja:'縦長',fr:'Portrait',de:'Hochformat',es:'Vertical',it:'Verticale'},W:1080,H:1350},square:{n:{en:'Square',zh:'方形',ja:'正方形',fr:'Carré',de:'Quadrat',es:'Cuadrado',it:'Quadrato'},W:1080,H:1080},wide:{n:{en:'Wide',zh:'橫版',ja:'横長',fr:'Paysage',de:'Querformat',es:'Horizontal',it:'Orizzontale'},W:1200,H:630}};
const SH_L={style:{en:'Style',zh:'風格',ja:'スタイル',fr:'Style',de:'Stil',es:'Estilo',it:'Stile'},fmt:{en:'Format',zh:'尺寸',ja:'サイズ',fr:'Format',de:'Format',es:'Formato',it:'Formato'},zoom:{en:'Tap to enlarge',zh:'點擊放大',ja:'タップで拡大',fr:'Toucher pour agrandir',de:'Tippen zum Vergrößern',es:'Toca para ampliar',it:'Tocca per ingrandire'},hold:{en:'On a phone, long-press the image to save it.',zh:'手機上可長按圖片保存。',ja:'スマホでは画像を長押しして保存できます。',fr:'Sur téléphone, appui long sur l’image pour l’enregistrer.',de:'Auf dem Handy: Bild lange drücken zum Speichern.',es:'En el móvil, mantén pulsada la imagen para guardarla.',it:'Sul telefono, tieni premuta l’immagine per salvarla.'},copy:{en:'Copy link',zh:'複製連結',ja:'リンクをコピー',fr:'Copier le lien',de:'Link kopieren',es:'Copiar enlace',it:'Copia link'},copied:{en:'Link copied',zh:'已複製',ja:'コピーしました',fr:'Lien copié',de:'Kopiert',es:'Copiado',it:'Copiato'},scan:{en:'Scan to open the atlas',zh:'掃碼打開地圖',ja:'読み取って地図を開く',fr:'Scannez pour ouvrir l’atlas',de:'Scannen, um den Atlas zu öffnen',es:'Escanea para abrir el atlas',it:'Scansiona per aprire l’atlante'}};
const shL=k=>SH_L[k][lang]||SH_L[k].en;const DIR_L={rev:{en:'Walk it backwards',zh:'倒著走',ja:'逆順にたどる',fr:'Parcourir à rebours',de:'Rückwärts gehen',es:'Recorrer al revés',it:'Percorri a ritroso'},fwd:{en:'Walk it forwards',zh:'順著走',ja:'順にたどる',fr:'Parcourir dans l’ordre',de:'Vorwärts gehen',es:'Recorrer en orden',it:'Percorri in ordine'}};const SITE='https://oikoumene.space';
function drawShare(sty,fmt){const t=T[lang],S=SH_STY[sty],{W,H}=SH_FMT[fmt];const cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');if(HANS&&window.OIK_HANS){const ft=x.fillText.bind(x),mt=x.measureText.bind(x);x.fillText=(s1,a1,b1)=>ft(OIK_HANS.t2s(String(s1)),a1,b1);x.measureText=s1=>mt(OIK_HANS.t2s(String(s1)))}
 const F=(sz,w='400')=>`${w} ${sz}px "EB Garamond",${HANS?'"Noto Serif SC",':''}"Noto Serif TC",Georgia,serif`,M=sz=>`${sz}px "IBM Plex Mono",ui-monospace,Menlo,monospace`;
 const P0=64,wide=fmt==='wide';x.fillStyle=S.bg;x.fillRect(0,0,W,H);x.fillStyle=S.acc;x.fillRect(0,0,W,8);
 // header
 x.fillStyle=S.ink;x.font=F(wide?56:64,'600');x.fillText('Oikoumene',P0,wide?110:126);x.fillStyle=S.soft;x.font=F(wide?26:30);x.fillText(t.sub,P0,wide?150:172);
 x.fillStyle=S.acc;x.font=M(wide?16:18);x.fillText((t.my+' · '+todayKey()).toUpperCase(),P0,wide?190:214);
 // map panel
 const mp=wide?{x:660,y:64,w:476,h:360}:fmt==='story'?{x:P0,y:250,w:W-2*P0,h:560}:{x:P0,y:244,w:W-2*P0,h:360};
 x.save();x.beginPath();x.rect(mp.x,mp.y,mp.w,mp.h);x.clip();x.fillStyle=S.sea;x.fillRect(mp.x,mp.y,mp.w,mp.h);
 const sc=Math.max(mp.w/1000,mp.h/480),fx=Math.min(1000,Math.max(0,(wide?520:470)-mp.w/sc/2)),fyy=350-mp.h/sc/2;x.translate(mp.x-fx*sc,mp.y-fyy*sc);x.scale(sc,sc);
 try{x.fillStyle=S.land;PHYS.land.forEach(f=>x.fill(new Path2D(path(f.geometry))));const d=cache[INDEX[idx].file];if(d){x.globalAlpha=S.pa;d.features.forEach(f=>{const nmn=f.properties.en||'';if(!nmn||!f.geometry)return;x.fillStyle=tint(nmn);x.fill(new Path2D(path(f.geometry)))});x.globalAlpha=1;x.strokeStyle=S.soft;x.lineWidth=.6/sc*1.2;d.features.forEach(f=>{if(f.geometry)x.stroke(new Path2D(path(f.geometry)))})}}catch(e){}
 x.restore();x.strokeStyle=S.rule;x.lineWidth=2;x.strokeRect(mp.x,mp.y,mp.w,mp.h);
 const e=INDEX[idx];if(e){const lbl=fy(e.year)+(eraOf(e.year)?' · '+eraOf(e.year).n[lang]:'');x.font=M(wide?15:18);const tw=x.measureText(lbl).width;x.fillStyle=S.bg;x.globalAlpha=.88;x.fillRect(mp.x+12,mp.y+mp.h-(wide?38:46),tw+24,wide?28:34);x.globalAlpha=1;x.fillStyle=S.ink;x.fillText(lbl,mp.x+24,mp.y+mp.h-(wide?19:23))}
 // stats
 const st=LS.get('oik-quiz',{days:[]});const rows=[[t.people,cntSeen('person:'),PEOPLE.length],[t.cities,cntSeen('city:'),GAZ.length],[{en:'Events',zh:'事件',ja:'出来事',fr:'Événements',de:'Ereignisse',es:'Eventos',it:'Eventi'}[lang]||'Events',cntSeen('event:'),EVENTS.length],[t.themes,cntSeen('stop:'),THEMES.reduce((a,b)=>a+(b.n||0),0)]];
 const sy=wide?250:mp.y+mp.h+(fmt==='story'?70:56),gap=wide?52:(fmt==='story'?60:50),lx=wide?P0+170:P0+240,bw=wide?250:W-2*P0-240-130;
 rows.forEach((r,i)=>{const y=sy+i*gap;x.fillStyle=S.ink;x.font=F(wide?24:28);x.fillText(r[0],P0,y);x.fillStyle=S.rule;x.fillRect(lx,y-14,bw,10);x.fillStyle=S.acc;x.fillRect(lx,y-14,Math.min(bw,bw*r[1]/Math.max(1,r[2])),10);x.fillStyle=S.soft;x.font=M(wide?17:20);x.fillText(`${r[1]} / ${r[2]}`,lx+bw+16,y)});
 // QR + badges row
 const qs=wide?132:fmt==='story'?176:150,qx=W-P0-qs,qy=H-P0-qs-(wide?0:10);
 x.fillStyle='#fffdf7';x.fillRect(qx,qy,qs,qs);const n=25,cell=Math.floor((qs-12)/n),off=Math.round((qs-cell*n)/2);x.fillStyle='#1a1714';QR_HOME.forEach((row,ry)=>{for(let cx2=0;cx2<n;cx2++)if(row[cx2]==='1')x.fillRect(qx+off+cx2*cell,qy+off+ry*cell,cell,cell)});
 x.fillStyle=S.soft;x.font=M(wide?13:16);x.textAlign='right';x.fillText(shL('scan'),qx-16,qy+qs-28);x.fillStyle=S.ink;x.font=M(wide?16:20);x.fillText('oikoumene.space',qx-16,qy+qs-4);x.textAlign='left';
 const by=wide?H-P0-52:qy+(fmt==='story'?40:30);const got=BADGES.map(b=>({b,...badgeTier(b)})).filter(z=>z.t>0);x.fillStyle=S.soft;x.font=M(wide?14:16);x.fillText(t.badges.toUpperCase(),P0,by-(wide?34:44));
 const bwid=wide?118:132,maxB=Math.max(1,Math.floor((qx-40-P0)/bwid));got.slice(0,maxB).forEach((z,i)=>{const bx=P0+i*bwid;x.fillStyle=S.ink;x.font=(wide?34:40)+'px serif';x.fillText(z.b.g,bx,by+8);x.font=F(wide?18:20);x.fillText((z.b.n[lang]||z.b.n.en)+' '+'I'.repeat(z.t),bx,by+(wide?36:44))});
 if(!got.length){x.fillStyle=S.soft;x.font=F(22);x.fillText('—',P0,by+8)}
 if(st.best){x.fillStyle=S.soft;x.font=M(wide?15:17);x.fillText(`${t.quiz} · ${t.qBest} ${st.best} · ${t.qStreak} ${quizStreak()}`,P0,wide?218:236)}
 // seal
 if(!wide){x.save();x.translate(W-P0-70,150);x.rotate(-.12);x.strokeStyle=S.acc;x.lineWidth=4;x.beginPath();x.arc(0,0,58,0,Math.PI*2);x.stroke();x.beginPath();x.arc(0,0,49,0,Math.PI*2);x.stroke();x.fillStyle=S.acc;x.textAlign='center';x.font=F(24,'600');x.fillText('寰宇',0,-4);x.fillText('時序',0,24);x.restore()}
 return cv}
function lightbox(src){let lb=$('lightbox');if(!lb){lb=document.createElement('div');lb.id='lightbox';lb.setAttribute('role','dialog');document.body.appendChild(lb);lb.onclick=()=>lb.hidden=true;document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true})}lb.innerHTML=`<img src="${src}" alt=""><button type="button" aria-label="${esc(CLOSE_L[lang]||'Close')}">×</button>`;lb.hidden=false}
function shareCard(){const t=T[lang],pref=LS.get('oik-share',{s:'paper',f:matchMedia('(max-width:759px)').matches?'story':'wide'});const sty=SH_STY[pref.s]?pref.s:'paper',fmt=SH_FMT[pref.f]?pref.f:'wide';
 const cv=drawShare(sty,fmt);const url=cv.toDataURL('image/png');const w=$('my-b');
 const chips=(o,cur,k)=>Object.keys(o).map(id=>`<button class="sm shc" data-${k}="${id}" aria-pressed="${id===cur}"${k==='s'?` style="--sw:${o[id].bg}"`:''}>${k==='s'?'<i></i>':''}${esc(o[id].n[lang]||o[id].n.en)}</button>`).join('');
 w.innerHTML=`<div class="sm" style="color:var(--ink-soft)">${esc(t.shareT)}</div><div class="shrow"><span>${shL('style')}</span>${chips(SH_STY,sty,'s')}</div><div class="shrow"><span>${shL('fmt')}</span>${chips(SH_FMT,fmt,'f')}</div><img id="sh-img" src="${url}" class="shimg" alt="" title="${esc(shL('zoom'))}"><div class="sm shhint">${esc(shL('zoom'))}${matchMedia('(pointer:coarse)').matches?' · '+esc(shL('hold')):''}</div><div class="btns"><a class="sm" id="sh-dl" href="${url}" download="oikoumene-${sty}-${fmt}.png" style="text-decoration:none;display:inline-flex;align-items:center">${t.save}</a><button class="sm" id="sh-copy">${esc(shL('copy'))}</button><button class="sm" id="sh-back">‹ ${t.my}</button></div>`;
 $('sh-back').onclick=renderMy;$('sh-img').onclick=()=>lightbox(url);
 w.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{LS.set('oik-share',{s:b.dataset.s,f:fmt});shareCard()});w.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{LS.set('oik-share',{s:sty,f:b.dataset.f});shareCard()});
 $('sh-copy').onclick=async()=>{try{await navigator.clipboard.writeText(SITE);$('sh-copy').textContent=shL('copied')}catch(e){prompt('',SITE)}};
 if(navigator.share){cv.toBlob(bl=>{const f=new File([bl],`oikoumene-${fmt}.png`,{type:'image/png'});const withFile=navigator.canShare&&navigator.canShare({files:[f]});const b=document.createElement('button');b.className='sm';b.style.fontWeight='600';b.textContent=t.share;b.onclick=()=>navigator.share(withFile?{files:[f],title:'Oikoumene',text:SITE}:{title:'Oikoumene',text:t.sub,url:SITE}).catch(()=>{});w.querySelector('.btns').prepend(b)})}}
function renderMy(){const t=T[lang],m=$('my');$('my-t').textContent=t.my;const cnt=pre=>Object.keys(SEEN).filter(k=>k.startsWith(pre)).length;
 const bar=(label,a,b)=>`<div class="bar">${esc(label)}<i><b style="width:${b?Math.min(100,a/b*100).toFixed(0):0}%"></b></i><span>${a}/${b}</span></div>`;
 let h=`<a data-account hidden></a> <a href="/daily-city/?lang=${HANS?"zh-hans":lang}" style="display:block;padding:12px 0;color:var(--ink);font-weight:bold">${lang==="zh"?"每日一城":"Daily City"} ↗</a><div class="top"><button class="sm" id="my-quiz">${t.quiz}</button><button class="sm" id="my-share">${t.share}</button></div>`+badgesHTML()+`<h4>${t.progress}</h4>`+bar(t.people,cnt('person:'),PEOPLE.length)+bar(t.cities,cnt('city:'),GAZ.length)+bar({en:'Events',zh:'事件',ja:'出来事',fr:'Événements',de:'Ereignisse',es:'Eventos',it:'Eventi'}[lang]||'Events',cnt('event:'),EVENTS.length);
 THEMES.forEach(th=>{const n=Object.keys(SEEN).filter(k=>k.startsWith('stop:'+th.id+'#')).length;h+=bar(tt(th.title),n,th.n||0)});
 h+=`<h4>${t.marks}</h4>`+(MARKS.length?MARKS.map((r,i)=>`<a class="it" data-i="${i}">${esc(refLabel(r))}<small>${r.y!=null?esc(fy(r.y)):''}</small><span class="rm" data-rm="${i}" title="${t.clear}">✕</span></a>`).join(''):`<div style="color:var(--ink-soft)">${esc(t.none)}</div>`);
 if(RECENT.length)h+=`<h4>${t.recent}</h4>`+RECENT.slice(0,8).map(r=>`<a class="it" data-r="${esc(refKey(r))}">${esc(refLabel(r))}<small>${r.y!=null?esc(fy(r.y)):''}</small></a>`).join('');
 h+=`<div class="btns"><button class="sm" id="my-ex">${lang==="zh"?"导出地图记录":t.export}</button><button class="sm" id="my-im">${t.imp}</button><button class="sm" id="my-cl">${lang==="zh"?"清除地图记录":t.clear}</button></div>`;
 $('my-b').innerHTML=h;m.hidden=false;
 m.querySelectorAll('.it[data-i]').forEach(a=>a.onclick=e=>{if(e.target.dataset.rm!=null){toggleMark(MARKS[+e.target.dataset.rm]);return}openRef(MARKS[+a.dataset.i])});
 m.querySelectorAll('.it[data-r]').forEach(a=>a.onclick=()=>openRef(RECENT.find(r=>refKey(r)===a.dataset.r)));
 $('my-ex').onclick=()=>{const blob=new Blob([JSON.stringify({seen:SEEN,marks:MARKS,recent:RECENT},null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='oikoumene-my-atlas.json';a.click()};
 $('my-im').onclick=()=>{const i=document.createElement('input');i.type='file';i.accept='application/json';i.onchange=()=>{const f=i.files[0];if(!f)return;f.text().then(x=>{try{const d=JSON.parse(x);if(window.atlas?.user&&!confirm(lang==='zh'?'将文件中的收藏同步到当前账号？':'Sync imported bookmarks to this account?'))return;SEEN=Object.assign({},SEEN,d.seen||{});MARKS=[...(d.marks||[]),...MARKS.filter(r=>!(d.marks||[]).some(q=>refKey(q)===refKey(r)))];LS.set('oik-seen',SEEN);LS.set('oik-marks',MARKS);renderChrome();renderMy()}catch(e){}})};i.click()};
 $('my-cl').onclick=()=>{if(!confirm(lang==='zh'?(window.atlas?.user?'清除本机浏览历史与账号收藏？收藏删除将同步到其他设备。测验与每日落针保留。':'清除本机游客浏览历史与收藏？测验与每日落针保留。'):(window.atlas?.user?'Clear local visits and synced bookmarks on all devices? Quizzes and pins remain.':'Clear guest visits and bookmarks on this device? Quizzes and pins remain.')))return;SEEN={};MARKS=[];RECENT=[];LS.set('oik-seen',SEEN);LS.set('oik-marks',MARKS);LS.set('oik-recent',RECENT);renderChrome();renderMy()};
 window.atlas?.link();$('my-x').onclick=()=>m.hidden=true;$('my-quiz').onclick=startQuiz;$('my-share').onclick=shareCard}
function aboutCard(){setTimeout(()=>{const a=$('ab-news');if(a)a.onclick=e=>{e.preventDefault();openNews()}},0);const t=T[lang];card(`<h3><b>Oikoumene</b> <span style="font-weight:400;color:var(--ink-soft)">· ${esc(t.sub)}</span></h3><div class="desc">${t.intro.map(x=>`<p style="margin:0 0 8px">${esc(x)}</p>`).join('')}</div><div class="wk"><a href="/privacy/">隐私 · Privacy</a><a href="#" id="ab-news">${esc(newsL())} · v${APP_VER}</a><a href="dharma/${lang==='zh'?'?lang='+langCode():''}">The Dharma Roads ↗</a><a href="https://github.com/wangyuexiang/oikoumene" target="_blank" rel="noopener">GitHub ↗</a><a href="https://github.com/wangyuexiang/oikoumene/blob/main/docs/THEMES.md" target="_blank" rel="noopener">${esc(t.themes)} ↗</a></div><div style="font-family:var(--mono);font-size:11px;color:var(--ink-soft);margin-top:8px">${esc(t.by)} · MIT · CC BY 4.0 data</div>`);$('card').dataset.kind='about';LS.set('oik-intro',1)}
let lifeT=null,traceStep=-1;
function lifeStops(pp){return (pp.nobirth||(pp.places[0]&&pp.places[0].y<=pp.span[0]))?pp.places.slice():[{y:pp.span[0],c:pp.c,en:'',zh:''},...pp.places]}
function showYear(y){const[a,b]=sliceRange(idx);$('yr').innerHTML=fy(y)+`<small>${T[lang].slice} ${fy(a)} → ${b>=2100?'…':fy(b)}</small>`;$('yrin').value=y;$('cur').style.left=(yx(Math.max(Y0,Math.min(Y1,y)))*100)+'%';$('cur').querySelector('b').textContent=fy(y)}
function lifeTL(pp,cur=-1){$('tl').querySelectorAll('.life').forEach(e=>e.remove());if(!pp||THEME)return;const cy=y=>yx(Math.max(Y0,Math.min(Y1,y)));const sp=document.createElement('div');sp.className='span life';sp.style.background=`var(--k-${pp.k})`;sp.style.left=(cy(pp.span[0])*100)+'%';sp.style.width=Math.max(.4,(cy(pp.span[1])-cy(pp.span[0]))*100)+'%';$('tl').appendChild(sp);lifeStops(pp).forEach((q,k)=>{const d=document.createElement('div');d.className='tstop life'+(k===cur?' on':'');d.style.left=(cy(q.y)*100)+'%';d.title=fy(q.y)+(q.en?' · '+(lang==='zh'?q.zh:q.en):'');$('tl').appendChild(d)})}
function stopLife(){if(lifeT){clearTimeout(lifeT);lifeT=null}traceStep=-1;const b=$('b-life');if(b)b.textContent=T[lang].play;drawTrace()}
function playLife(pp){stopLife();traced=pp.en;const st=lifeStops(pp);let i=0;const b=$('b-life');if(b)b.textContent=T[lang].stopPlay;
 const step=async()=>{if(i>=st.length){lifeT=null;traceStep=-1;const b2=$('b-life');if(b2)b2.textContent=T[lang].play;drawTrace();return}const q=st[i],me=i;traceStep=i;let j=0;for(let k=0;k<INDEX.length;k++)if(INDEX[k].year<=q.y)j=k;if(j!==idx){idx=j;await render()}else drawTrace();if(traceStep!==me)return;showYear(q.y);lifeTL(pp,me);flyTo(q.c[0],q.c[1],Math.max(2.4,cz),900);document.querySelectorAll('.life-strip b').forEach((e,k)=>e.classList.toggle('on',k===i));i++;lifeT=setTimeout(step,1700)};step()}
function lifeStrip(pp){const st=lifeStops(pp),a=pp.span[0],b=pp.span[1],w=Math.max(1,b-a);return `<div class="life-strip" style="--c:var(--k-${pp.k})"><i></i>${st.map((q,i)=>`<b style="left:${Math.min(100,(q.y-a)/w*100).toFixed(1)}%" title="${esc(fy(q.y))}${q.en?' · '+esc(lang==='zh'?q.zh:q.en):''}" data-i="${i}"></b>`).join('')}</div>`}
/* search */
let sugItems=[],sugOn=-1;
const NZ=s=>window.OIK_HANS?OIK_HANS.t2s(String(s).toLowerCase()):String(s).toLowerCase();
function search(q){q=NZ(q.trim());if(!q)return[];const out=[];
  GAZ.forEach(g=>{const hit=[g.en,g.fr,g.de,g.es,...g.names.flatMap(n=>[n.zh,n.en,n.loc])].some(s=>s&&NZ(s).includes(q));if(hit)out.push({t:'city',g,label:cityName(g,g.names[g.names.length-1]),sub:g.en})});
  PEOPLE.forEach(pp=>{if([pp.zh,pp.en,pp.title.zh,pp.title.en].some(s=>s&&NZ(s).includes(q)))out.push({t:'person',pp,label:lang==='zh'?pp.zh:pp.en,sub:fy(pp.span[0])+'–'+fy(pp.span[1])})});
  EVENTS.forEach(ev=>{if([ev.zh,ev.en,ev.w].some(s=>s&&NZ(s).includes(q)))out.push({t:'event',ev,label:evText(ev),sub:fy(ev.y)})});
  const seen=new Set();for(const [file,d] of Object.entries(cache))d.features.forEach(f=>{const p=f.properties;if(!p.en||seen.has(p.en))return;if([p.en,p.zh].some(s=>s&&NZ(s).includes(q))){seen.add(p.en);out.push({t:'polity',p,label:lang==='zh'&&p.zh?p.zh:p.en,sub:d.year!==undefined?fy(d.year):''})}});
  return out.slice(0,12)}
function showSug(){const box=$('sug');if(!sugItems.length){const q=$('q').value.trim();if(q){box.innerHTML=`<div class="none">${T[lang].nores} “${esc(q)}”</div>`;box.hidden=false}else box.hidden=true;return}box.innerHTML=sugItems.map((s,i)=>`<div class="${i===sugOn?'on':''}" data-i="${i}">${esc(s.label)}<small>${s.t} · ${esc(s.sub)}</small></div>`).join('');box.hidden=false}
function pick(s){$('sug').hidden=true;$('q').value='';if(s.t==='city'){const n=s.g.names[0];if(INDEX[idx].year<n.from)jumpYear(n.from);flyTo(s.g.coord[0],s.g.coord[1],4);setTimeout(()=>cityCard(s.g),300)}
  else if(s.t==='person'){jumpYear(s.pp.span[0]+1);flyTo(s.pp.c[0],s.pp.c[1],4);setTimeout(()=>personCard(s.pp),300)}
  else if(s.t==='event'){jumpYear(s.ev.y);flyTo(s.ev.c[0],s.ev.c[1],4);setTimeout(()=>evCard(s.ev),300)}
  else{hover=s.p.en;applyHover();const el=document.querySelector(`.pol[data-n="${CSS.escape(s.p.en)}"]`);if(el){const bb=el.getBBox();const z=Math.min(5,Math.max(1.3,0.6*Math.min(W/bb.width,H/bb.height)));const ll=proj.invert([bb.x+bb.width/2,bb.y+bb.height/2]);if(ll)flyTo(ll[0],ll[1],z)}}}
$('q').addEventListener('input',e=>{sugItems=search(e.target.value);sugOn=-1;showSug()});
$('q').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){sugOn=Math.min(sugItems.length-1,sugOn+1);showSug()}else if(e.key==='ArrowUp'){sugOn=Math.max(0,sugOn-1);showSug()}else if(e.key==='Enter'){if(sugItems[sugOn>=0?sugOn:0])pick(sugItems[sugOn>=0?sugOn:0])}else if(e.key==='Escape'){$('sug').hidden=true}});
$('sug').addEventListener('mousedown',e=>{const d=e.target.closest('[data-i]');if(d){e.preventDefault();pick(sugItems[+d.dataset.i])}});
$('q').addEventListener('blur',()=>setTimeout(()=>$('sug').hidden=true,150));
/* events */
let chipT=0,chipK=null;$('kinds').addEventListener('click',e=>{if(e.target.closest('[data-all]')){kinds=new Set(kinds.size===Object.keys(KINDS).length?[]:Object.keys(KINDS));renderChrome();render();return}const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,now=Date.now();
  if(chipK===k&&now-chipT<350){kinds=new Set(kinds.size===1&&kinds.has(k)?Object.keys(KINDS):[k])}else{kinds.has(k)?kinds.delete(k):kinds.add(k)}chipT=now;chipK=k;renderChrome();render()});
$('phase').addEventListener('click',e=>{const d=e.target.closest('.dots i');if(d){idx=+d.dataset.i;render();return}const s=e.target.closest('[data-n]');if(s){hover=hover===s.dataset.n?null:s.dataset.n;applyHover()}});
$('chron').addEventListener('click',e=>{const st=e.target.closest('[data-s]');if(st){gotoStop(+st.dataset.s);if(window.innerWidth<=900)closeSide();return}const d=e.target.closest('[data-e]');if(!d)return;const ev=EVENTS[+d.dataset.e];jumpYear(ev.y);flyTo(ev.c[0],ev.c[1],4);setTimeout(()=>evCard(ev),300);if(window.innerWidth<=900)closeSide()});
function handleTap(target){const e={target};
  const c=e.target.closest('.city');if(c){cityCard(GAZ.find(x=>x.en===c.dataset.g));return}
  const pr=e.target.closest('.per');if(pr){personCard(PEOPLE.find(x=>x.en===pr.dataset.p));return}
  const ev=e.target.closest('.ev');if(ev){evCard(EVENTS[+ev.dataset.e]);return}
  const s=e.target.closest('[data-stop]');if(s){gotoStop(+s.dataset.stop);return}
  const p=e.target.closest('.pol');if(p){hover=p.dataset.n||null;applyHover();card(`<h3><b>${esc(p.querySelector('title').textContent)}</b></h3>${p.dataset.n?`<div><span class="tag">${esc(p.dataset.n)}</span></div>`:''}<div class="ex">${fy(INDEX[idx].year)} · ${esc(eraOf(INDEX[idx].year).n[lang])}</div>`)}}
/* pan / pinch / wheel */
const ptrs=new Map();let pinch=null,drag=null;
let tap=null;
svg.addEventListener('pointerdown',e=>{tap={t:e.target,x:e.clientX,y:e.clientY,n:ptrs.size+1};svg.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);if(ptrs.size===1){drag=[e.clientX,e.clientY,cx,cy];svg.classList.add('drag')}else if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:cz,mx:(a[0]+b[0])/2,my:(a[1]+b[1])/2,cx,cy};drag=null}});
svg.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);const k=VB.w/svg.clientWidth;
  if(pinch&&ptrs.size===2){const[a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);const nz=Math.min(12,Math.max(ZMIN,pinch.z*d/pinch.d));const r=svg.getBoundingClientRect(),mx=VB.x+(pinch.mx-r.left)*k,my=VB.y+(pinch.my-r.top)*k;cx=mx-(mx-pinch.cx)*nz/pinch.z;cy=my-(my-pinch.cy)*nz/pinch.z;cz=nz;applyCam();return}
  if(drag){cx=drag[2]+(e.clientX-drag[0])*k;cy=drag[3]+(e.clientY-drag[1])*k;applyCam()}});
const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!ptrs.size){drag=null;svg.classList.remove('drag');if(tap&&tap.n===1&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<5&&e.type==='pointerup')handleTap(tap.t);tap=null}};
svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
function zoomAt(mx,my,f){const nz=Math.min(12,Math.max(ZMIN,cz*f));cx=mx-(mx-cx)*nz/cz;cy=my-(my-cy)*nz/cz;cz=nz;applyCam()}
svg.addEventListener('wheel',e=>{e.preventDefault();const r=svg.getBoundingClientRect(),k=VB.w/r.width;zoomAt(VB.x+(e.clientX-r.left)*k,VB.y+(e.clientY-r.top)*k,e.deltaY<0?1.15:1/1.15)},{passive:false});
$('z-in').onclick=()=>zoomAt(VB.x+VB.w/2,VB.y+VB.h/2,1.4);$('z-out').onclick=()=>zoomAt(VB.x+VB.w/2,VB.y+VB.h/2,1/1.4);$('z-0').onclick=home;
/* viewBox follows the stage's shape: wide screens fit the map's height, landscape its width,
   portrait (phones, folds, upright tablets) starts closer on Europe → India; pinch out for the whole map */
const fitPortrait=()=>{const st=$('stage'),sw=st.clientWidth,sh=st.clientHeight;if(!sw||!sh)return;const a=sh/sw;let w,h,mx=500;
  if(a<=0.48){h=490;w=h/a}else if(a<=0.75){w=1000;h=w*a}else{w=Math.max(380,Math.min(1000,560/a));h=w*a;if(w<1000)mx=Math.min(1000-w/2,Math.max(w/2,430))}
  VB={x:mx-w/2,y:350-h/2,w,h};ZMIN=Math.min(1,w/1000);svg.setAttribute('preserveAspectRatio','xMidYMid meet');svg.setAttribute('viewBox',`${VB.x.toFixed(1)} ${VB.y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);if(cz<ZMIN)cz=ZMIN;applyCam()};
const headEl=document.querySelector('header');
const syncChrome=()=>document.documentElement.style.setProperty('--chrome-h',headEl.offsetHeight+'px');
new ResizeObserver(syncChrome).observe(headEl);new ResizeObserver(()=>fitPortrait()).observe($('stage'));
function closeMenu(){headEl.classList.remove('open');$('b-menu').setAttribute('aria-expanded','false')}
function closeSide(){$('side').classList.remove('open');$('scrim').hidden=true;$('b-side').setAttribute('aria-expanded','false')}
function revealChron(el){const box=$('chron');if(!el||!box)return;const er=el.getBoundingClientRect(),br=box.getBoundingClientRect();box.scrollTop+=er.top-br.top-Math.max(8,(br.height-er.height)/2)}
function syncSearch(){if(!$('q'))return;$('q').placeholder=window.matchMedia('(max-width:759px)').matches?(SEARCH_S[lang]||'Search'):T[lang].search}
function onResize(){fitPortrait();syncChrome();syncSearch();if(window.innerWidth>900)closeSide()}
window.addEventListener('resize',onResize);onResize();
const APP_VER='0.9.0';const NEWS_L={en:"What's new",zh:'更新日誌',ja:'更新履歴',fr:'Nouveautés',de:'Neuigkeiten',es:'Novedades',it:'Novità'},NEWS_FULL={en:'Full page',zh:'完整頁面',ja:'全ページ',fr:'Page complète',de:'Ganze Seite',es:'Página completa',it:'Pagina intera'};
let NEWS=null;const newsL=()=>NEWS_L[lang]||NEWS_L.en;
async function openNews(){if(!NEWS){try{NEWS=await(await fetch('data/changelog.json'+DV)).json()}catch(e){NEWS=[]}}const m=$('my');$('card').hidden=true;$('my-t').textContent=newsL();
 const zh=lang==='zh';$('my-b').innerHTML=`<div class="sm" style="margin:2px 0 10px"><a href="changelog/${zh?'?lang='+langCode():''}" target="_blank" rel="noopener">${esc(NEWS_FULL[lang]||NEWS_FULL.en)} ↗</a> · <a href="https://github.com/wangyuexiang/oikoumene/blob/main/CHANGELOG.md" target="_blank" rel="noopener">CHANGELOG.md ↗</a></div>`+NEWS.map(n=>`<div class="news"><div class="nh"><b>v${esc(n.v)}</b><span>${esc(n.date)}</span></div><h4>${esc(zh?n.title.zh:n.title.en)}</h4><ul>${(zh?n.items.zh:n.items.en).map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');
 m.hidden=false;$('my-x').onclick=()=>m.hidden=true;LS.set('oik-ver',APP_VER);syncNewsDot()}
function syncNewsDot(){const b=$('b-about');const n=LS.get('oik-ver','')!==APP_VER;if(b)b.classList.toggle('new',n);const mb=$('b-menu');if(mb)mb.classList.toggle('new',n)}
if(!LS.get('oik-ver','')&&!LS.get('oik-intro',0))LS.set('oik-ver',APP_VER);

const RESET_L={en:'Start over: 323 BCE, all categories, nothing open',zh:'回到初始狀態：公元前 323 年、全部分類、關閉所有面板',ja:'最初の状態に戻す',fr:'Recommencer : 323 av. J.-C., toutes catégories',de:'Neu beginnen: 323 v. Chr., alle Kategorien',es:'Empezar de nuevo: 323 a. C., todas las categorías',it:'Ricomincia: 323 a.C., tutte le categorie'};
function resetAll(){stopTimeline();try{stopLife()}catch(e){}if(tour){tour=null;tourToken++;try{syncPlayback()}catch(e){}}if(THEME)exitTheme();
 civ=null;traced=null;kinds=new Set(Object.keys(KINDS));pTag=null;
 ['card','my','pmenu','thmenu','sug','lightbox'].forEach(id=>{const e=$(id);if(e)e.hidden=true});const q=$('q');if(q)q.value='';closeMenu();closeSide();
 if($('g-tr'))$('g-tr').innerHTML='';renderChrome();jumpYear(-323);home()}
$('z-reset').onclick=resetAll;$('brand').onclick=resetAll;$('brand').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();resetAll()}};
function syncResetLabel(){const l=RESET_L[lang]||RESET_L.en;$('z-reset').title=l;$('z-reset').setAttribute('aria-label',l);$('brand').title=l}

const _stHome=()=>$('note');const mqPhone=window.matchMedia('(max-width:759px)');
function placeToggles(){const st=$('stoggles');if(!st)return;const want=mqPhone.matches?$('drawer'):_stHome();if(want&&st.parentElement!==want)want.appendChild(st)}
mqPhone.addEventListener('change',placeToggles);placeToggles();

/* timeline */
function nearestSlice(y){let j=0,best=1e9;INDEX.forEach((s,i)=>{const d=Math.abs(s.year-y);if(d<best){best=d;j=i}});return j}
function jumpYear(y){let j=0;for(let i=0;i<INDEX.length;i++)if(INDEX[i].year<=y)j=i;idx=j;render()}
const tlPick=e=>{const r=$('tl').getBoundingClientRect();const y=Y0+(e.clientX-r.left)/r.width*(Y1-Y0);const j=nearestSlice(y);if(j!==idx){idx=j;render()}};
let tlDrag=false;$('tl').addEventListener('pointerdown',e=>{tlDrag=true;$('tl').setPointerCapture(e.pointerId);tlPick(e)});$('tl').addEventListener('pointermove',e=>{if(tlDrag)tlPick(e)});$('tl').addEventListener('pointerup',()=>tlDrag=false);
$('yrin').addEventListener('change',e=>{const v=parseInt(String(e.target.value).replace(/[^\d-]/g,''),10);if(!isNaN(v))jumpYear(Math.max(Y0,Math.min(Y1,v)))});
$('b-prev').onclick=()=>{idx=Math.max(0,idx-1);render()};$('b-next').onclick=()=>{idx=Math.min(INDEX.length-1,idx+1);render()};
$('thlist').addEventListener('click',e=>{const d=e.target.closest('[data-t]');if(!d)return;if(THEME&&THEME.id===d.dataset.t)exitTheme();else enterTheme(d.dataset.t)});
$('b-themes').onclick=e=>{e.stopPropagation();$('pmenu').hidden=true;$('thmenu').hidden=!$('thmenu').hidden};document.addEventListener('click',e=>{if(!e.target.closest('#themes'))$('thmenu').hidden=true;if(!e.target.closest('#peoples'))$('pmenu').hidden=true;if(!e.target.closest('header'))closeMenu()});
$('lang').onchange=e=>{const v=e.target.value,wasH=HANS;if(wasH&&v!=='zh-hans'){LS.set('oik-lang',v);const u=new URL(location);u.searchParams.set('lang',v);location.replace(u);return}lang=v==='zh-hans'?'zh':v;setHans(v==='zh-hans');syncResetLabel();LS.set('oik-lang',langCode());document.documentElement.lang=htmlLang();renderChrome();drawStatic();render();if(THEME)stopCard(THEME.stops[tIdx]);if(!$('card').hidden&&$('card').dataset.kind==='about')aboutCard();if(!$('pmenu').hidden)renderPeopleMenu($('p-q').value);if(!$('my').hidden)renderMy()};
$('b-tour').onclick=()=>{closeMenu();runTour()};$('b-pop').onclick=()=>{showPop=!showPop;$('b-pop').setAttribute('aria-pressed',showPop);drawSeries()};$('b-gdp').onclick=()=>{showGdp=!showGdp;$('b-gdp').setAttribute('aria-pressed',showGdp);drawSeries()};let pTag=null;
const PROLE={ruler:{en:'Rulers',zh:'帝王',ja:'君主',fr:'Souverains',de:'Herrscher',es:'Soberanos',it:'Sovrani'},leader:{en:'Generals & statesmen',zh:'將相',ja:'将軍・政治家',fr:'Généraux et hommes d’État',de:'Feldherren & Staatsmänner',es:'Generales y estadistas',it:'Generali e statisti'},travel:{en:'Travellers',zh:'旅行家',ja:'旅行家',fr:'Voyageurs',de:'Reisende',es:'Viajeros',it:'Viaggiatori'}};
const PTAGS=['ruler','leader','travel','sci','tec','tho','rel','art'];
const ptag=p=>p.role||p.k;const ptagsOf=p=>[ptag(p),...(p.also||[])];const ptagK=g=>PROLE[g]?'pol':g;const ptagL=g=>PROLE[g]?(PROLE[g][lang]||PROLE[g].en):(KINDS[g]?KINDS[g][lang]||KINDS[g].en:g);
function renderPeopleMenu(q=''){const t=T[lang];const cnt={};PEOPLE.forEach(p=>ptagsOf(p).forEach(g=>cnt[g]=(cnt[g]||0)+1));$('ptags').innerHTML=`<button data-k="" aria-pressed="${!pTag}">${esc(t.civAll?{en:'All',zh:'全部',ja:'すべて',fr:'Tous',de:'Alle',es:'Todos',it:'Tutti'}[lang]||'All':'All')} ${PEOPLE.length}</button>`+PTAGS.filter(k=>cnt[k]).map(k=>`<button data-k="${k}" style="--c:var(--k-${ptagK(k)})" aria-pressed="${pTag===k}">${esc(ptagL(k))} ${cnt[k]}</button>`).join('');$('ptags').querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();pTag=b.dataset.k||null;renderPeopleMenu($('p-q').value)});$('p-show-t').textContent=t.pShow;$('p-q').placeholder=t.pFind;$('p-show').checked=people;const ql=NZ(q.trim());let last=null;
 $('plist').innerHTML=PEOPLE.slice().sort((a,b)=>a.span[0]-b.span[0]).filter(pp=>(!pTag||ptagsOf(pp).includes(pTag))&&(!ql||pp.en.toLowerCase().includes(ql)||NZ(pp.zh).includes(ql)||(tt(pp.title)||'').toLowerCase().includes(ql))).map(pp=>{const e=eraOf(pp.span[0]);const hd=e&&e!==last&&!ql&&!pTag?(last=e,`<div class="ths">${esc(e.n[lang])}</div>`):'';return hd+`<div class="th" data-p="${esc(pp.en)}" role="button"><i style="--c:var(--k-${pp.k})"></i><b>${esc(lang==='zh'?pp.zh:pp.en)}</b><span class="tg" style="--c:var(--k-${pp.k})">${esc(ptagL(ptag(pp)))}</span><small>${esc(fy(pp.span[0]))}–${esc(fy(pp.span[1]))}</small></div>`}).join('');
 $('plist').querySelectorAll('.th').forEach(d=>d.onclick=()=>{$('pmenu').hidden=true;closeMenu();openRef({t:'person',id:d.dataset.p})})}
$('b-people').onclick=e=>{e.stopPropagation();$('thmenu').hidden=true;const h=$('pmenu').hidden;if(h){renderPeopleMenu($('p-q').value);$('pmenu').hidden=false;if(innerWidth>=760)$('p-q').focus()}else $('pmenu').hidden=true};
$('p-show').onchange=e=>{people=e.target.checked;$('b-people').setAttribute('aria-pressed',people);render()};$('p-q').oninput=e=>renderPeopleMenu(e.target.value);$('p-q').onkeydown=e=>{if(e.key==='Escape'){$('pmenu').hidden=true}e.stopPropagation()};
$('b-menu').onclick=e=>{e.stopPropagation();const open=headEl.classList.toggle('open');$('b-menu').setAttribute('aria-expanded',String(open));if(open)$('thmenu').hidden=true};
$('b-side').onclick=()=>{const open=!$('side').classList.contains('open');if(open){closeMenu();$('side').classList.add('open');$('scrim').hidden=window.innerWidth>900}else closeSide();$('b-side').setAttribute('aria-expanded',String(open))};
$('side-x').onclick=closeSide;$('scrim').onclick=closeSide;
$('phase-tog').onclick=()=>{const open=$('phase').classList.toggle('open');$('phase-tog').setAttribute('aria-expanded',String(open))};
$('b-play').onclick=()=>{
  if(tour){tour.paused?resumeTour():pauseTour();return}
  playing=!playing;
  if(playing)timer=setInterval(()=>{idx=idx>=INDEX.length-1?0:idx+1;render()},1600);
  else if(timer){clearInterval(timer);timer=null}
  syncPlayback();
};
document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT')return;if(e.key==='ArrowLeft'){THEME?gotoStop(tIdx-1):$('b-prev').click()}if(e.key==='ArrowRight'){THEME?gotoStop(tIdx+1):$('b-next').click()}if(e.key===' '){e.preventDefault();$('b-play').click()}if(e.key==='Escape'){if(headEl.classList.contains('open')){closeMenu();return}if(window.innerWidth<=900&&$('side').classList.contains('open')){closeSide();return}if(THEME&&$('card').hidden)exitTheme();else $('card').hidden=true}});
/* boot */
(async()=>{
  const[ix,phys,ev,gz,pe,sr,ti]=await Promise.all(['index','physical','events','cities','people','series','themes/index'].map(n=>fetch(`data/${n}.json${DV}`).then(r=>r.json())));THEMES=ti;
  INDEX=ix.sort((a,b)=>a.year-b.year);PHYS=phys;EVENTS=ev;GAZ=gz;PEOPLE=pe;SERIES=sr;['land','lakes','ranges','deserts'].forEach(k=>PHYS[k].forEach(f=>rewind(f.geometry)));
  const q=new URLSearchParams(location.search);const L=q.get('lang');
  const CC={zh:['CN','TW','HK','MO'],ja:['JP'],fr:['FR','BE','LU','MC','SN','CI','CM','MA','DZ','TN','HT','CD','ML','NE','BF','GN','MG','RE','QC'],de:['DE','AT','CH','LI'],es:['ES','MX','AR','CO','CL','PE','VE','EC','GT','CU','BO','DO','HN','PY','SV','NI','CR','PA','UY','PR'],it:['IT','SM','VA']};
  const saved=LS.get('oik-lang',null);
  const HS=['zh-hans','zh-cn','zh-sg','zhs'],isH=v=>v&&HS.includes(String(v).toLowerCase());
  if(isH(L)){lang='zh';HANS=true}else if(LANGS.includes(L))lang=L;
  else if(isH(saved)){lang='zh';HANS=true}else if(LANGS.includes(saved))lang=saved;
  else{let c=null;try{c=await Promise.race([fetch('/cf.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>j&&j.country),new Promise(r=>setTimeout(()=>r(null),700))])}catch(e){}
   let g=null;if(c)for(const k in CC)if(CC[k].includes(c))g=k;if(c==='CN')HANS=true;
   if(!c){const nl=(navigator.language||'en').toLowerCase(),n=nl.slice(0,2);if(LANGS.includes(n))g=n;if(n==='zh'&&/^zh-(cn|sg|hans)/.test(nl))HANS=true}
   lang=g||'en';if(lang!=='zh')HANS=false}
  $('lang').value=langCode();
  document.documentElement.lang=htmlLang();setHans(HANS);
  renderChrome();drawStatic();buildRelief();
  $('b-my').onclick=()=>{if($('my').hidden)renderMy();else $('my').hidden=true};$('b-about').onclick=aboutCard;
  if(CIVS.some(c=>c.id===q.get('civ')))civ=q.get('civ');const th=q.get('theme')||(q.get('journey')==='alexander'?'alexander':null);if(th&&THEMES.some(x=>x.id===th)){await enterTheme(th,+(q.get('stop')||0),q.get('dir')==='rev')}else jumpYear(q.has('year')?+q.get('year'):-323);if(q.get('tour')==='1')setTimeout(runTour,800);
  const per=q.get('person');if(per){const pp=PEOPLE.find(x=>x.en.toLowerCase()===per.toLowerCase().replace(/_/g,' '));if(pp){traced=pp.en;if(!q.has('year'))jumpYear(pp.span[0]+1);render();flyTo(pp.c[0],pp.c[1],2.4,600);personCard(pp);if(q.get('play')==='1')setTimeout(()=>playLife(pp),900)}}
  else if(!LS.get('oik-intro',0)&&!th&&!q.has('year')&&!q.has('card')&&innerWidth>=760)setTimeout(aboutCard,600);
  const cp=q.get('card');if(cp&&!th){const k=cp.indexOf(':'),ct=cp.slice(0,k);let cid=cp.slice(k+1),cy=q.has('year')?+q.get('year'):null;if(ct==='event'){const m=cid.match(/^(.*)~(-?\d+)$/);if(m){cid=m[1];cy=+m[2]}}if(['city','event','person'].includes(ct))setTimeout(()=>openRef({t:ct,id:cid,y:cy}),per?1000:400)}})();
