#!/usr/bin/env python3
"""Source for public/data/themes/paper.json ("The Journey of a Sheet of Paper").

Every statement is backed by a source in `source`; statements we could not verify were left out.
Images are Wikimedia Commons files whose licence was checked on 2026-12-18; each carries its
credit and licence, and the caption says what the picture is (several are later than the stop).

    python3 scripts/paper_theme.py
"""
import json, os

C = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/'
P = 'https://commons.wikimedia.org/wiki/File:'

def img(path, page, cap_en, cap_zh, credit, lic):
    name = path.split('/')[-1]
    return {"src": f"{C}{path}/960px-{name}", "page": P + page,
            "cap": {"en": cap_en, "zh": cap_zh}, "credit": credit, "lic": lic}

stops = [
 {"y": 105, "c": [112.45, 34.62],
  "name": {"en": "Luoyang · from wrapping to writing", "zh": "洛陽 · 從包裝到書寫"},
  "text": {
   "en": "Paper was first made in China, and it did not start out as a writing material: it was used for wrapping, and only around the turn of the era did people begin to write on it. A fragment from a tomb in Gansu dates to the early second century BCE. The name traditionally attached to paper is Cai Lun, a eunuch official who oversaw the Han palace workshops. In 105 CE he presented to Emperor He a method of making it from tree bark, hemp waste, old rags and fishing nets. Historians now describe his contribution as an improvement, not an invention. By the third century, paper made this way was in wide use across China. Before the coming of Islam it was unknown in western Asia and the Mediterranean, where people wrote on papyrus and parchment.",
   "zh": "紙最早在中國造出，而且起初並不是用來寫字的：它先是包裝材料，大約到公元前後，人們纔開始在上面書寫。甘肅一座墓葬出土的紙片可以追溯到公元前二世紀早期。傳統上與紙聯繫在一起的名字是蔡倫，一位掌管漢宮作坊的宦官。公元105年，他向漢和帝進獻了用樹皮、麻頭、破布和舊漁網造紙的方法。今天的史家把他的貢獻看作改良，而非發明。到三世紀，這樣造出的紙已在中國廣泛使用。而在伊斯蘭興起之前，西亞和地中海世界還不知道紙，那裡的人寫在莎草紙和羊皮紙上。"},
  "next": {"en": "The next trace of paper turns up in a mountain fortress in Central Asia.",
           "zh": "紙的下一處蹤跡，出現在中亞的一座山間堡壘。"},
  "back": {"en": "At the far end of the road: a material first used for wrapping things up, and a fragment of paper in a tomb in northwest China.",
           "zh": "路的盡頭：一種最初用來包東西的材料，和中國西北一座墓裡的一片紙。"},
  "w": "Cai Lun", "wz": "蔡伦",
  "img": img("e/e2/Five_Steps_of_Papermaking_-_Step_3_-_Casting_the_Paper_Pulp_-_As_described_by_Cai_Lun_in_105_CE.jpg",
             "Five_Steps_of_Papermaking_-_Step_3_-_Casting_the_Paper_Pulp_-_As_described_by_Cai_Lun_in_105_CE.jpg",
             "Papermaking: lifting a sheet from the vat. A Ming-dynasty woodcut, some fifteen centuries after Cai Lun.",
             "造紙：從紙槽中抄起一張紙。明代木刻，晚於蔡倫約一千五百年。",
             "Ming-dynasty woodcut", "Public domain")},
 {"y": 712, "c": [66.96, 39.65],
  "name": {"en": "Samarkand · the story that isn't true", "zh": "撒馬爾罕 · 一個不成立的故事"},
  "text": {
   "en": "At a small fortress on Mount Mugh, outside Samarkand, a local ruler of the early eighth century was importing Chinese paper, some of it already written on one side: still scarce enough to be reused. A popular story says papermaking reached the Islamic world in 751, after the Battle of Talas, when Chinese prisoners taught their captors the craft. Historians reject it: paper was in use in the region before the battle, and the technology was simple enough to travel west without a war. What they do accept is that Central Asia, and Samarkand in particular, played an important part in passing it on.",
   "zh": "在撒馬爾罕城外穆格山上的一座小堡壘裡，八世紀初的一位地方統治者在進口中國紙，其中有些一面已經寫過字——紙在這裡仍稀少到要重複使用。流傳很廣的說法是：751年怛羅斯之戰後，被俘的唐朝工匠把造紙術教給了俘虜他們的人，紙由此傳入伊斯蘭世界。史家並不接受這個說法：戰前這一帶已經在用紙，而這門技術也簡單到不需要一場戰爭就能西傳。他們承認的是，中亞、尤其是撒馬爾罕，在技術的傳遞中起了重要作用。"},
  "next": {"en": "From Central Asia, papermaking moved to the new Abbasid capital.",
           "zh": "造紙術從中亞傳到了阿拔斯王朝的新都。"},
  "back": {"en": "The paper used here had come from China.",
           "zh": "這裡用的紙，來自中國。"},
  "w": "Battle of Talas", "wz": "怛罗斯之战"},
 {"y": 794, "c": [44.36, 33.31],
  "name": {"en": "Baghdad · paper takes hold", "zh": "巴格達 · 紙扎下了根"},
  "text": {
   "en": "A paper mill was established in Baghdad around 794. The city was the political, economic and intellectual centre of the Abbasid caliphate, and paper suited it: it was more economical than the alternatives. As papermaking spread across Islamic lands, scholars had paper in different sizes and qualities to work with, and writing in theology, mathematics, the sciences, medicine, astronomy, geography, history and music followed. From the Islamic world, paper and the knowledge of how to make it would reach Christian Europe through Spain and Sicily.",
   "zh": "約794年，巴格達建起了一座造紙坊。這座城市是阿拔斯哈里發國的政治、經濟和學術中心，而紙正合它的需要：比其他書寫材料更經濟。隨著造紙術在伊斯蘭各地傳開，學者們有了不同尺寸、不同質量的紙可用，神學、數學、各門科學、醫學、天文、地理、歷史和音樂的著述也隨之而來。紙和造紙的知識，此後將經由西班牙和西西里從伊斯蘭世界傳入基督教歐洲。"},
  "next": {"en": "Before following paper into Europe, step back east, to a cave at the edge of the Gobi.",
           "zh": "在跟著紙進入歐洲之前，先回頭向東，去戈壁邊緣的一個洞窟。"},
  "back": {"en": "The craft reached Baghdad from Central Asia.",
           "zh": "這門手藝是從中亞傳到巴格達的。"},
  "w": "History of paper", "wz": "造纸术",
  "img": img("a/a9/A_Library_in_Golden_Islamic_Age.jpg", "A_Library_in_Golden_Islamic_Age.jpg",
             "A library, painted by al-Wasiti for a manuscript of al-Hariri's Maqamat (1237), some 440 years after the Baghdad mill.",
             "一座圖書館，瓦西提為哈里里《瑪卡梅》抄本所繪（1237年），晚於巴格達紙坊約四百四十年。",
             "Yahya ibn Mahmud al-Wasiti; Bibliothèque nationale de France", "Public domain")},
 {"y": 868, "c": [94.66, 40.14],
  "name": {"en": "Interlude · Dunhuang, where paper met print", "zh": "插曲 · 敦煌，紙與印刷相遇"},
  "text": {
   "en": "A scroll found in a sealed cave at Dunhuang ends with a note: it was made for free distribution by a man named Wang Jie, on behalf of his two parents, on a day that corresponds to 11 May 868. The text is the Diamond Sutra, a Buddhist scripture first translated from Sanskrit into Chinese around 400. Wang Jie's copy was printed from carved wooden blocks onto paper, with an illustrated frontispiece, and it is the oldest complete printed book that carries a date. The cave was sealed around the eleventh century and opened in 1900; it held tens of thousands of manuscripts. Paper and printing came together here almost six hundred years before Gutenberg. Whether the technique travelled to Europe is disputed, and this story makes no claim about it.",
   "zh": "敦煌一座封閉洞窟中發現的一卷經，末尾有一行題記：王玠為二親敬造普施，日期相當於868年5月11日。經文是《金剛經》，約在400年前後由梵文譯成漢文。王玠這一卷是用刻好的木版印在紙上的，卷首有插圖，是現存最早的、帶有明確紀年的完整印本書。洞窟約在十一世紀封閉，1900年重新打開，裡面有數萬件寫本。紙和印刷在這裡相遇，比古騰堡早了近六百年。這門技術是否傳到了歐洲，至今仍有爭議，本故事不作判斷。"},
  "next": {"en": "Back to the western road, where paper is about to cross into Europe.",
           "zh": "回到向西的路上，紙即將進入歐洲。"},
  "back": {"en": "While Baghdad's mills were running, paper in China had found a new use.",
           "zh": "就在巴格達的紙坊運轉的時候，紙在中國找到了新的用途。"},
  "w": "Diamond Sutra", "wz": "金刚般若波罗蜜经",
  "img": img("a/a2/Diamond_Sutra_of_868_AD_-_The_Diamond_Sutra_%28868%29%2C_frontispiece_and_text_-_BL_Or._8210-P.2.jpg",
             "Diamond_Sutra_of_868_AD_-_The_Diamond_Sutra_(868),_frontispiece_and_text_-_BL_Or._8210-P.2.jpg",
             "The Diamond Sutra of 868: frontispiece and opening text.",
             "868年《金剛經》：卷首插圖與開篇經文。",
             "British Library, Or.8210/P.2", "CC0")},
 {"y": 1150, "c": [-0.52, 38.99],
  "name": {"en": "Xàtiva · Europe's first paper", "zh": "哈蒂瓦 · 歐洲的第一張紙"},
  "text": {
   "en": "Paper was first made in Europe in the Muslim-ruled parts of Spain, in the middle of the twelfth century. Xàtiva, south of Valencia, is where rag paper was first produced for the Western world. After the Christian reconquest the craft survived in Spain, kept going by Jewish intermediaries, and in the thirteenth century it spread to Italy.",
   "zh": "歐洲最早的紙，十二世紀中葉造於穆斯林統治下的西班牙。瓦倫西亞以南的哈蒂瓦，是西方世界最早生產破布紙的地方。基督徒收復這一地區之後，這門手藝靠猶太中間人在西班牙延續了下來；十三世紀，它傳到了意大利。"},
  "next": {"en": "In Italy, a small town in the Marche turned papermaking into an industry.",
           "zh": "在意大利，馬爾凱的一座小城把造紙變成了一門產業。"},
  "back": {"en": "The craft came from the Islamic world.",
           "zh": "這門手藝來自伊斯蘭世界。"},
  "w": "Xàtiva"},
 {"y": 1250, "c": [12.90, 43.34],
  "name": {"en": "Fabriano · paper becomes an industry", "zh": "法布里亞諾 · 紙成了產業"},
  "text": {
   "en": "By the middle of the thirteenth century Fabriano was making paper. Italy had no earlier tradition, and Fabriano was not Europe's first paper centre, but it became the most successful, for three reasons. Water wheels drove sets of wooden stampers that beat rags into pulp. A rigid mould of metal wire replaced the flexible reed screen of the Arab world, and papermakers sewed designs in wire onto it, producing the watermark, which first appears in Italy in the late thirteenth century. And sheets were sized with animal gelatin, which made them stronger and gave ink a smooth surface. Fabriano went on to dominate the Italian and then the European market; by around 1300 Italian paper was also being exported to the south and east.",
   "zh": "到十三世紀中葉，法布里亞諾已在造紙。意大利此前沒有造紙傳統，法布里亞諾也不是歐洲第一個造紙中心，卻成了最成功的一個，原因有三。水車帶動成組的木槌，把破布搗成紙漿；剛性的金屬絲紙模取代了阿拉伯世界柔軟的竹簾，造紙匠又在上面縫上金屬絲圖案，於是有了水印——它在十三世紀末首次出現於意大利；紙張還要浸過動物明膠，變得更結實，表面也更適合著墨。法布里亞諾先後主導了意大利和歐洲的紙張市場；到1300年前後，意大利紙也已出口到南方和東方。"},
  "next": {"en": "Two centuries later, a printer in the Rhineland needed paper in quantity.",
           "zh": "兩個世紀之後，萊茵蘭的一位印刷商需要大量的紙。"},
  "back": {"en": "Papermaking reached Italy from Spain.",
           "zh": "造紙術是從西班牙傳到意大利的。"},
  "w": "Fabriano",
  "img": img("3/3e/Pila_idraulica_a_magli_multipli_-_Museo_scienza_tecnologia_Milano_03154.jpg",
             "Pila_idraulica_a_magli_multipli_-_Museo_scienza_tecnologia_Milano_03154.jpg",
             "A water-powered stamper with six wooden hammers, 17th century: the kind of machine Fabriano introduced, not one of its originals.",
             "十七世紀的水力搗漿機，六柄木槌：正是法布里亞諾引入的那類機器，但並非它的原物。",
             "Museo Nazionale della Scienza e della Tecnologia Leonardo da Vinci, Milano", "CC BY-SA 4.0")},
 {"y": 1455, "c": [8.27, 50.00],
  "name": {"en": "Mainz · the Bible on paper", "zh": "美因茨 · 印在紙上的聖經"},
  "text": {
   "en": "Johannes Gutenberg's Bible was printed in Mainz and first became available around 1455. Scholars estimate that between 160 and 185 copies were printed; about three-quarters were on paper, the rest on vellum, prepared calfskin. Forty-nine copies survive, about twenty of them complete. The Library of Congress holds one of only three perfect vellum copies.",
   "zh": "古騰堡聖經在美因茨印成，約在1455年問世。學者估計共印了160到185部，約四分之三印在紙上，其餘印在犢皮紙上。存世49部，其中約20部完整。美國國會圖書館藏有僅存的三部完美犢皮本之一。"},
  "next": {"en": "Sixty years later, printing on paper would carry one man's arguments across Germany.",
           "zh": "六十年後，印在紙上的文字將把一個人的論辯傳遍德意志。"},
  "back": {"en": "The paper in Gutenberg's workshop belonged to the European tradition that Fabriano's mills had built.",
           "zh": "古騰堡作坊裡的紙，屬於法布里亞諾的紙坊所建立的歐洲傳統。"},
  "w": "Gutenberg Bible", "wz": "古腾堡圣经",
  "img": img("b/b0/Gutenberg_Bible_WDL4102.jpg", "Gutenberg_Bible_WDL4102.jpg",
             "A page of the Gutenberg Bible, Library of Congress copy.",
             "古騰堡聖經的一頁，美國國會圖書館藏本。",
             "Library of Congress, via the World Digital Library", "Public domain")},
 {"y": 1517, "c": [12.65, 51.87],
  "name": {"en": "Wittenberg · an argument goes to press", "zh": "維滕貝格 · 一場論辯付印"},
  "text": {
   "en": "In 1517 Martin Luther wrote 95 theses against the sale of indulgences, in Latin, for academic debate; in a letter of March 1518 he said he had had no wish or plan to publicise them. Printers did it for him. Before the year was out, editions without the printers' names appeared in Nuremberg, Leipzig and Basel, each estimated at about 300 copies. From 1518 Luther published his own sermons as pamphlets, and other writers followed. The historian Andrew Pettegree argues that his breakthrough was a new format, very short works such as the 1518 Sermon on Indulgences and Grace, which made Luther the most published writer since the beginning of printing.",
   "zh": "1517年，馬丁·路德用拉丁文寫下反對出售贖罪券的九十五條論綱，本是為了學術辯論；他在1518年3月的一封信裡說，自己並不想、也沒打算把它們公之於眾。印刷商替他做了。當年未過，紐倫堡、萊比錫和巴塞爾就出現了不署印刷者名字的版本，估計每版約300份。從1518年起，路德把自己的佈道詞印成小冊子出版，其他作者隨之跟進。歷史學家安德魯·佩蒂格里認為，他的突破在於一種新的形式——篇幅極短的作品，比如1518年的《論贖罪券與恩典的佈道》——這使路德成為印刷術誕生以來作品出版最多的作者。"},
  "next": {"en": "From a fragment in a Gansu tomb to a printer's shop in Wittenberg, the material changed very little. What changed was what each place used it for: wrapping, records, scholarship, scripture, argument.",
           "zh": "從甘肅墓中的一片紙到維滕貝格的印刷鋪，這種材料本身變化不大。變的是每個地方用它來做什麼：包裝、記錄、學問、經典、論辯。"},
  "back": {"en": "Luther's printers worked in a trade that Gutenberg had launched in Mainz some sixty years earlier.",
           "zh": "替路德印書的人，從事的是古騰堡約六十年前在美因茨開創的行當。"},
  "w": "Ninety-five Theses", "wz": "九十五条论纲",
  "img": img("7/77/Ninety-Five_Theses_WDL7497.png", "Ninety-Five_Theses_WDL7497.png",
             "The 95 Theses as printed in Nuremberg by Hieronymus Höltzel, 1517: one of the three unauthorised editions.",
             "1517年紐倫堡希羅尼穆斯·赫爾策爾印行的九十五條論綱：三個未經授權的版本之一。",
             "Staatsbibliothek zu Berlin, via the World Digital Library", "Public domain")},
]

theme = {
 "id": "paper", "kind": "route", "tags": ["technology", "ideas", "travel"],
 "span": [-179, 1517], "zoom": 3,
 "ogImg": C + "a/a2/Diamond_Sutra_of_868_AD_-_The_Diamond_Sutra_%28868%29%2C_frontispiece_and_text_-_BL_Or._8210-P.2.jpg/960px-Diamond_Sutra_of_868_AD_-_The_Diamond_Sutra_%28868%29%2C_frontispiece_and_text_-_BL_Or._8210-P.2.jpg",
 "title": {"en": "The Journey of a Sheet of Paper", "zh": "一張紙的旅行"},
 "subtitle": {"en": "2nd century BCE–1517 · from Chinese wrapping material to Luther's pamphlets",
              "zh": "前二世紀–1517 · 從中國的包裝材料到路德的小冊子"},
 "summary": {
  "en": "In 1986, archaeologists in a tomb in Gansu found a fragment of paper from the early second century BCE, about three hundred years before the date usually given for paper's invention. Follow that material west across seventeen centuries, through Samarkand, Baghdad, Spain, Fabriano and Mainz, and it ends up carrying Martin Luther's arguments across Germany. Walk it forwards, or turn it around and follow a sheet back east.",
  "zh": "1986年，考古學者在甘肅一座墓中發現了一片公元前二世紀早期的紙，比通常所說的造紙術發明年代早約三百年。跟著這種材料向西走十七個世紀，經過撒馬爾罕、巴格達、西班牙、法布里亞諾和美因茨，它最終承載著馬丁·路德的論辯傳遍德意志。可以順著走，也可以掉過頭，跟著一張紙往東回溯。"},
 "summaryRev": {
  "en": "In the autumn of 1517, a theology professor in Wittenberg drafted 95 theses in Latin for a university debate. Before the year was out, printers he had never dealt with had issued their own editions in Nuremberg, Leipzig and Basel. They were printing on paper. Follow that sheet back east, through Mainz, Fabriano, Spain, Baghdad and Samarkand, to China.",
  "zh": "1517年秋，維滕貝格的一位神學教授為一場大學辯論，用拉丁文擬了九十五條論綱。當年未過，素不相識的印刷商就在紐倫堡、萊比錫和巴塞爾印出了各自的版本。他們印在紙上。跟著這張紙往東回溯，經過美因茨、法布里亞諾、西班牙、巴格達和撒馬爾罕，一直回到中國。"},
 "source": "Oxford 'Cabinet' (Origins of paper; Early papermaking in Italy; The world's earliest dated printed book); J. Bloom, Paper Before Print (2001) and 'Silk Road or Paper Road?' (The Silk Road, 2005); V. Hansen, 'Paper' (Smithsonian Folklife Festival, 2002); International Dunhuang Programme, British Library; Library of Congress (Fabriano paper; Gutenberg Bible); Harvard Library; EGO, Leibniz Institute of European History; A. Pettegree, Brand Luther (2015); World Digital Library. Images: Wikimedia Commons, credits on each stop.",
 "polities": ["^Han$", "Tang Empire", "Abbasid", "Umayyad", "Almoravid", "Almohad", "Papal", "Holy Roman"],
 "stops": stops,
}

if __name__ == '__main__':
    out = os.path.join(os.path.dirname(__file__), '..', 'public', 'data', 'themes', 'paper.json')
    json.dump(theme, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('wrote', out, len(stops), 'stops')
