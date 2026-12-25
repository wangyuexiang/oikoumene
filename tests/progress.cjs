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
