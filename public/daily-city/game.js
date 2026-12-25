const $ = (id) => document.getElementById(id);
const lang =
  new URLSearchParams(location.search).get("lang") || (location.protocol === "file:" ? "zh" : navigator.language);
const zh = lang.startsWith("zh");
const t = (cn, en) => (zh ? cn : en);
const day = () => Math.floor(Date.now() / 86400000);
const today = day();
const date = new Date(today * 86400000).toISOString().slice(0, 10);
const [id, year, cn, en] = puzzles[today % puzzles.length];
const cityKey = "oik-daily-city-v1";
const key = window.atlas?.scoped(cityKey) ?? cityKey;
const title = t("每日一城", "Daily City");
document.documentElement.lang = zh ? "zh" : "en";
$("title").textContent = title;
$("date").textContent = date + " · UTC";
$("note").textContent = t(
  "北京时间每天 08:00 换题 · 成绩仅保存在本浏览器",
  "New city at 00:00 UTC · Scores stay in this browser",
);
$("submit").textContent = t("确认落针", "Confirm pin");
$("hint").textContent = t(
  "点地图或按方向键落针，可调整。越近分越高。",
  "Tap or use arrow keys to place a pin. Closer scores higher.",
);
$("map").setAttribute("aria-label", $("hint").textContent);
for (const [i, line] of t(cn, en).split("|").entries()) {
  const p = document.createElement("p");
  p.className = "clue";
  p.dataset.n = "0" + (i + 1);
  p.textContent = line;
  $("clues").append(p);
}
function distance(a, b) {
  return d3.geoDistance(a, b) * 6371;
}
function score(km) {
  return Math.round(1000 * Math.exp(-km / 1500));
}
function historyData() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}
function valid(p) {
  return (
    Array.isArray(p) &&
    p.length === 2 &&
    p.every(Number.isFinite) &&
    p[0] >= -30 &&
    p[0] <= 150 &&
    p[1] >= 0 &&
    p[1] <= 80
  );
}
async function start() {
  const [cities, geo] = await Promise.all(
    ["cities", "physical"].map(async (name) =>
      (await fetch("../data/" + name + ".json")).json(),
    ),
  );
  const city = cities.find((c) => c.en === id);
  const name = city.names.find((n) => n.from <= year && year <= n.to);
  const answer = t(name.zh, name.en);
  const target = city.coord;
  const projection = d3
    .geoEqualEarth()
    .rotate([-62, 0])
    .fitExtent(
      [
        [10, 10],
        [990, 690],
      ],
      {
        type: "MultiPoint",
        coordinates: [
          [-30, 0],
          [150, 0],
          [62, 80],
        ],
      },
    );
  const path = d3.geoPath(projection);
  const terrain = d3.select("#terrain");
  function layer(features, fill, stroke, width) {
    terrain
      .append("path")
      .attr("d", path({ type: "FeatureCollection", features }))
      .attr("fill", fill)
      .attr("stroke", stroke)
      .attr("stroke-width", width);
  }
  layer(geo.land, "#f3e5c6", "#738f87", 1);
  layer(geo.lakes, "#cbdfe0", "#859e99", 0.6);
  layer(geo.rivers, "none", "#88afba", 0.8);
  terrain
    .append("path")
    .attr("d", path(d3.geoGraticule10()))
    .attr("fill", "none")
    .attr("stroke", "#335454")
    .attr("opacity", 0.14);
  let guess,
    done = false,
    transform = d3.zoomIdentity;
  const map = d3.select("#map");
  const zoom = d3
    .zoom()
    .extent([
      [0, 0],
      [1000, 700],
    ])
    .scaleExtent([1, 10])
    .translateExtent([
      [0, 0],
      [1000, 700],
    ])
    .on("zoom", (e) => {
      transform = e.transform;
      d3.select("#scene").attr("transform", transform);
      draw();
    });
  map.call(zoom).on("dblclick.zoom", null);
  for (const [button, factor, label] of [
    ["plus", 2, t("放大", "Zoom in")],
    ["minus", 0.5, t("缩小", "Zoom out")],
    ["reset", 0, t("全图", "Reset")],
  ]) {
    $(button).setAttribute("aria-label", label);
    $(button).onclick = () =>
      factor
        ? map.call(zoom.scaleBy, factor)
        : map.call(zoom.transform, d3.zoomIdentity);
  }
  function draw() {
    const pins = d3.select("#pins");
    pins.selectAll("*").remove();
    if (!guess) return;
    if (done)
      pins
        .append("path")
        .attr("d", path({ type: "LineString", coordinates: [guess, target] }))
        .attr("fill", "none")
        .attr("stroke", "#993722")
        .attr("stroke-dasharray", "5 4")
        .attr("stroke-width", 2 / transform.k);
    function pin(p, color) {
      const [x, y] = projection(p);
      pins
        .append("circle")
        .attr("cx", x)
        .attr("cy", y)
        .attr("r", 10 / transform.k)
        .attr("fill", color)
        .attr("stroke", "white")
        .attr("stroke-width", 3 / transform.k);
    }
    pin(guess, "#153c60");
    if (done) pin(target, "#b2381e");
  }
  function place(p) {
    if (done) return;
    if (!valid(p)) {
      $("status").textContent = t(
        "请在旧大陆范围内落针。",
        "Choose a point within the Old World.",
      );
      return;
    }
    $("status").textContent = "";
    guess = p;
    $("position").textContent = p.map((v) => v.toFixed(2) + "°").join(" / ");
    $("submit").disabled = false;
    draw();
  }
  map.on("click", (event) =>
    place(projection.invert(transform.invert(d3.pointer(event, $("map"))))),
  );
  map.on("keydown", (event) => {
    if (done) return;
    const delta = {
      ArrowUp: [0, 1],
      ArrowDown: [0, -1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    }[event.key];
    if (!delta) return;
    event.preventDefault();
    const center = guess || projection.invert(transform.invert([500, 350]));
    place(center.map((v, i) => v + delta[i] * (event.shiftKey ? 0.1 : 1)));
    if (guess) map.call(zoom.translateTo, ...projection(guess));
  });
  function finish(data) {
    guess = data[today];
    done = true;
    let streak = 1;
    while (valid(data[today - streak])) streak++;
    const km = distance(guess, target),
      points = score(km);
    $("submit").hidden = true;
    $("position").textContent = t(
      "蓝点 · 你的选择　红点 · 答案",
      "Blue · Your pin   Red · Answer",
    );
    $("result").hidden = false;
    $("answer").textContent = answer + " · " + year;
    $("score").textContent = points + " / 1000";
    $("streak").textContent = t(
      "相距 " + Math.round(km) + " 公里 · 连续 " + streak + " 天",
      Math.round(km) + " km away · Streak " + streak,
    );
    $("hint").textContent = "";
    $("after").hidden = false;
    $("after").style.display = "";
    $("explore").href =
      "/?" +
      new URLSearchParams({
        year,
        card: "city:" + id,
        lang: zh ? "zh-hans" : "en",
      });
    $("explore").textContent = t(
      "在历史地图中探索 →",
      "Explore in the atlas →",
    );
    $("share").textContent = t("复制战绩", "Copy result");
    $("share").onclick = async () => {
      const msg = [
        title + " · " + date,
        points +
          "/1000 " +
          "🟩".repeat(Math.round(points / 200)) +
          "⬜".repeat(5 - Math.round(points / 200)),
        location.protocol === "file:" ? "" : location.origin + "/daily-city/",
      ].join("\n");
      try {
        await navigator.clipboard.writeText(msg);
        $("share").textContent = t("已复制", "Copied");
      } catch {
        $("copyText").hidden = false;
        $("copyText").value = msg;
        $("copyText").select();
      }
    };
    map.call(zoom.transform, d3.zoomIdentity);
  }
  function restore() {
    const data = historyData();
    if (!done && valid(data[today])) finish(data);
  }
  $("submit").onclick = () => {
    if (day() !== today) return location.reload();
    restore();
    if (done || !guess) return;
    const data = historyData();
    data[today] = guess;
    try {
      localStorage.setItem(key, JSON.stringify(data));
      window.atlas?.changed(cityKey);
    } catch {
      $("status").textContent = t(
        "本次成绩无法保存",
        "Unable to save this score",
      );
    }
    finish(data);
  };
  restore();
  addEventListener("storage", restore);
  addEventListener("atlas-progress", () => {
    const data = historyData();
    if(valid(data[today])) finish(data);
  });
  setInterval(() => {
    if (day() !== today) location.reload();
  }, 30000);
}
start().catch(() => {
  $("status").textContent = t(
    "地图加载失败，请刷新重试。",
    "Map unavailable. Please reload.",
  );
});
