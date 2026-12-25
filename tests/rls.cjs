// Run in a disposable database with @electric-sql/pglite installed.
const { PGlite } = require("@electric-sql/pglite");
const assert = require("node:assert/strict");
const db = new PGlite();
(async () => {
  const a = "00000000-0000-0000-0000-000000000001",
    b = "00000000-0000-0000-0000-000000000002";
  await db.exec(`create role anon; create role authenticated; create schema auth;
create table auth.users(id uuid primary key);
insert into auth.users values ('${a}'),('${b}');
create function auth.uid() returns uuid language sql as $$select current_setting('app.uid')::uuid$$;
grant usage on schema auth to authenticated;`);
  await db.exec(
    require("node:fs").readFileSync(
      "supabase/migrations/001_progress.sql",
      "utf8",
    ),
  );
  await db.exec(
    `set role authenticated;set app.uid='${a}';insert into atlas_progress(owner) values ('${a}')`,
  );
  assert.equal((await db.query("select * from atlas_progress")).rows.length, 1);
  await assert.rejects(
    db.exec(`insert into atlas_progress(owner) values ('${b}')`),
    /row-level security/,
  );
  await db.exec(`set app.uid='${b}'`);
  assert.equal((await db.query("select * from atlas_progress")).rows.length, 0);
  assert.equal(
    (await db.query("update atlas_progress set revision=2 returning *")).rows
      .length,
    0,
  );
  await db.exec("reset role; set role anon");
  await assert.rejects(
    db.exec("select * from atlas_progress"),
    /permission denied/,
  );
  await db.close();
  console.log("RLS OK");
})();
