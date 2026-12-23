// Firestore-regeltest (Robin punkt 2, 2026-12-23).
// Kör: node verktyg/firestore-regeltest.mjs
// Vad det bevisar: varje samling som koden använder har en explicit regel,
// catch-all är borta, och nyckelspärrarna finns kvar i regeltexten.
// Vad det INTE bevisar: att Firebase tolkar reglerna som tänkt — det kräver
// emulator (Java + firebase-tools, finns inte i den här miljön) eller
// Rules Playground i Firebase Console. Fallen att klistra in där står i
// FIRESTORE-SAKERHET.md. Robin publicerar reglerna i Console.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rules = readFileSync(join(root, 'firestore.rules'), 'utf8');
const rtdb = JSON.parse(readFileSync(join(root, 'database.rules.json'), 'utf8'));

let pass = 0, fail = 0;
const chk = (name, ok, detail = '') => {
  console.log((ok ? 'OK  ' : 'FAIL') + ' ' + name + (detail ? ' — ' + detail : ''));
  ok ? pass++ : fail++;
};

// 1. Samlingar i koden
const cols = new Set();
const files = [...readdirSync(join(root, 'js')).map(f => 'js/' + f),
               'firebase-bridge.js'];
for (const f of files) {
  if (!f.endsWith('.js')) continue;
  const src = readFileSync(join(root, f), 'utf8');
  for (const m of src.matchAll(/db\.(?:doc|collection)\('([a-z]+)(?:\/|')/g))
    cols.add(m[1]);
  if (src.includes("'locks/'")) cols.add('locks');
}
console.log('Samlingar i koden:', [...cols].sort().join(', '));

// 2. Explicit match per samling, ingen catch-all
const matched = new Set([...rules.matchAll(/match \/([a-z]+)\//g)].map(m => m[1]));
for (const c of [...cols].sort())
  chk(`regel finns för ${c}`, matched.has(c));
chk('ingen catch-all {col}', !/match \/\{col\}/.test(rules));
chk('ingen wildcard-write', !/match \/\{[^}]+\}\/\{[^}]+\} \{\s*allow [^}]*write: if signedIn\(\)\s*;/.test(rules));

// 3. Nyckelspärrar (textnärvaro — fångar oavsiktlig borttagning)
const guards = [
  ['data bara ägaren', /match \/data\/users\/\{u\}\/\{doc\} \{\s*allow read, write: if signedIn\(\) && uid\(\) == u;/],
  ['meta bara admin skriver', /match \/meta\/\{doc\} \{ allow read: if true; allow write: if admin\(\); \}/],
  ['maps bara admin skriver', /match \/maps\/\{doc\} \{ allow read: if true; allow write: if admin\(\); \}/],
  ['raidlock aldrig ändra/radera', /match \/raidlock\/\{id\} \{[^}]*allow update, delete: if false;/s],
  ['gminv bara admin skriver', /match \/gminv\/\{id\} \{[^}]*allow write: if admin\(\);/s],
  ['gmlogg aldrig ändra/radera', /match \/gmlogg\/\{id\} \{[^}]*allow update, delete: if false;/s],
  ['locks aldrig radera + hållarbindning', /match \/locks\/\{id\} \{[^}]*matches\(uid\(\)[^}]*allow delete: if false;/s],
  ['top u-bindning', /match \/top\/\{id\} \{[^}]*allow create: if newOwnField\('u'\);/s],
  ['ah bara sold 0→1 av köparen', /match \/ah\/\{id\} \{[^}]*resource\.data\.sold == 0[^}]*request\.resource\.data\.b == uid\(\)/s],
  ['ah radera bara säljaren', /match \/ah\/\{id\} \{[^}]*allow delete: if admin\(\) \|\| ownField\('s'\);/s],
  ['ahbo bara f 0→1', /match \/ahbo\/\{id\} \{[^}]*resource\.data\.f == 0[^}]*request\.resource\.data\.f == 1/s],
  ['sorder open→klar', /match \/sorder\/\{id\} \{[^}]*resource\.data\.st == 'open'[^}]*request\.resource\.data\.st == 'klar'/s],
  ['guilds ägarfält låst + radera bara ägaren', /match \/guilds\/\{id\} \{[^}]*request\.resource\.data\.o == resource\.data\.o[^}]*allow delete: if admin\(\) \|\| ownField\('o'\);/s],
  ['namn bara ägaren ändrar', /match \/namn\/\{id\} \{[^}]*allow update, delete: if admin\(\) \|\| ownField\('o'\);/s],
  ['refs skapas en gång', /match \/refs\/\{id\} \{[^}]*allow update, delete: if admin\(\);/s],
  ['errs aldrig ändra', /match \/errs\/\{doc\} \{[^}]*allow update: if false;/s],
];
for (const [name, re] of guards) chk(name, re.test(rules));

// 4. Delade räknare får inte raderas av vanliga spelare
for (const c of ['event', 'fort', 'hof', 'wev', 'raidlb', 'gwar', 'ahh'])
  chk(`${c} radera bara admin`,
      new RegExp(`match /${c}/\\{id\\} \\{[^}]*allow delete: if admin\\(\\);`, 's').test(rules));

// 5. RTDB: rot nekas, peer/ev ägarbindning + storleksvalidering
chk('RTDB rot nekar', rtdb.rules['.read'] === false && rtdb.rules['.write'] === false);
const peer = rtdb.rules.rooms.$room.peers.$peer;
const ev = rtdb.rules.rooms.$room.ev.$topic.$id;
chk('RTDB peer by=auth.uid', peer['.write'].includes("newData.child('by').val() === auth.uid"));
chk('RTDB peer storlekstak', peer['.validate'].includes('length < 30000'));
chk('RTDB ev by=auth.uid + skapa-en-gång', ev['.write'].includes('!data.exists()'));
chk('RTDB ev storlekstak', ev['.validate'].includes('length < 30000'));

console.log(`\n${pass} OK, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
