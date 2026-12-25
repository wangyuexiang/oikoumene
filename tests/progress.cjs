const { readFileSync: read } = require("node:fs");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const window = { atlasConfig: {} };
vm.runInNewContext(read("public/account/sync.js", "utf8"), {
  window,
  localStorage: { getItem: () => '"alice"' },
  location: { pathname: "/account/" },
  addEventListener() {},
});
const { merge, scoped } = window.atlas;
assert.equal(scoped("oik-marks"), "alice:oik-marks");
assert.equal(scoped("oik-daily-city-v1"), "alice:oik-daily-city-v1");
assert.equal(scoped("oik-lang"), "oik-lang");
const city = (id) => ({ t: "city", id });
const state = (ids, cities = {}) => ({ marks: ids.map(city), cities });
const result = merge(
  state(["Rome", "Kyoto"], { 1: [10, 20] }),
  state(["Rome", "Paris"]),
  state(["Paris", "Edo"], { 1: [3, 4], 2: [5, 6] }),
);
assert.deepEqual(
  JSON.parse(JSON.stringify(result)),
  state(["Edo", "Kyoto"], { 1: [10, 20], 2: [5, 6] }),
);
console.log("merge and account isolation OK");

const store = new Map();
const records = [
  "oik-marks",
  "oik-seen",
  "oik-recent",
  "oik-quiz",
  "oik-daily-city-v1",
];
for (const prefix of ["", "alice:", "bob:"]) {
  store.set(prefix + "oik-marks", JSON.stringify([city(prefix + "Paris")]));
  store.set(prefix + "oik-seen", '{"Paris":1}');
  store.set(prefix + "oik-recent", '[{"t":"city","id":"Paris"}]');
  store.set(prefix + "oik-quiz", '{"days":[{"d":"2026-12-01","s":70}]}');
  store.set(prefix + "oik-daily-city-v1", '{"20000":[10,20]}');
}
store.set("oik-lang", '"zh"');
store.set("alice:baseline", "{}");
store.set("oik-account", '"alice"');
const w = {};
vm.runInNewContext(read("public/account/sync.js", "utf8"), {
  window: Object.assign(w, { atlasConfig: {} }),
  location: { pathname: "/account/" },
  addEventListener() {},
  localStorage: {
    getItem: (k) => store.get(k),
    setItem: (k, v) => store.set(k, v),
    removeItem: (k) => store.delete(k),
  },
});
assert.equal(w.atlas.progress().marks[0].id, "alice:Paris");
assert.equal(w.atlas.progress(w.atlas.plain).marks[0].id, "Paris");
assert.equal(w.atlas.progress().quiz.days[0].s, 70);
w.atlas.clearProgress();
for (const k of records) {
  assert(!store.has("alice:" + k));
  assert(store.has(k));
}
assert(!store.has("alice:baseline"));
w.atlas.clearProgress(w.atlas.plain);
for (const k of records) {
  assert(!store.has(k));
  assert(store.has("bob:" + k));
}
assert(store.has("oik-lang"));
console.log("Guest and account data isolation, selective clearing OK");
