/**
 * gsc-tygodnie.js — tygodniowy szereg Google Search Console (trend dlugoterminowy).
 *
 * Uzycie:  node tools/gsc-tygodnie.js "C:\sciezka\do\klucza.json" [tygodni]
 * Domyslnie 26 tygodni wstecz. Tylko odczyt.
 *
 * PO CO: gsc-pelny.js porownuje dwa okresy, a seo-dane.js daje 7/28/90 dni.
 * Zaden nie pokazuje KSZTALTU krzywej: kiedy wzrost stanal, kiedy CTR zaczal spadac.
 * Tu widac tydzien po tygodniu: wyswietlenia, klikniecia, CTR, pozycje,
 * oraz podzial klikniec na marke i reszte (klikniecia z marki nie sa zasluga SEO).
 *
 * Klucz NIGDY nie trafia do repo ani czatu — podajemy tylko SCIEZKE.
 */
const fs = require('fs');
const crypto = require('crypto');

const KEY_PATH = process.argv[2];
const TYG = parseInt(process.argv[3] || '26', 10);
const SITE = 'sc-domain:simplefast.ai';
const MARKA = /simple\s*fast|simplefast|sfai|pieloch|karpeta/i;

if (!KEY_PATH || !fs.existsSync(KEY_PATH)) {
  console.error('Podaj sciezke do klucza JSON konta uslugi jako pierwszy argument.');
  process.exit(1);
}
const key = JSON.parse(fs.readFileSync(KEY_PATH, 'utf8'));
const b64url = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');

async function accessToken() {
  const now = Math.floor(Date.now() / 1000);
  const head = b64url({ alg: 'RS256', typ: 'JWT' });
  const body = b64url({
    iss: key.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  });
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(`${head}.${body}`);
  const jwt = `${head}.${body}.${signer.sign(key.private_key, 'base64url')}`;
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: `grant_type=${encodeURIComponent('urn:ietf:params:oauth:grant-type:jwt-bearer')}&assertion=${jwt}`,
  });
  const d = await res.json();
  if (!d.access_token) { console.error('Blad tokenu:', JSON.stringify(d).slice(0, 200)); process.exit(2); }
  return d.access_token;
}

async function query(token, body) {
  const res = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`,
    { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` }, body: JSON.stringify(body) }
  );
  const d = await res.json();
  if (d.error) { console.error('Blad zapytania:', JSON.stringify(d.error).slice(0, 300)); return { rows: [] }; }
  return d;
}

const iso = (d) => d.toISOString().slice(0, 10);
const pad = (s, n) => String(s).padStart(n);

(async () => {
  const token = await accessToken();
  const koniec = new Date(); koniec.setUTCDate(koniec.getUTCDate() - 3);
  const start = new Date(koniec); start.setUTCDate(start.getUTCDate() - TYG * 7 + 1);

  // 1. dzien po dniu, cala witryna
  const dni = await query(token, { startDate: iso(start), endDate: iso(koniec), dimensions: ['date'], rowLimit: 1000 });
  // 2. dzien + zapytanie (do podzialu marka / reszta i liczby roznych fraz)
  const dq = await query(token, { startDate: iso(start), endDate: iso(koniec), dimensions: ['date', 'query'], rowLimit: 25000 });

  const tyg = new Map();
  const klucz = (data) => {
    const d = new Date(data + 'T00:00:00Z');
    const n = Math.floor((d - start) / (7 * 864e5));
    const p = new Date(start); p.setUTCDate(p.getUTCDate() + n * 7);
    return iso(p);
  };
  for (const r of dni.rows || []) {
    const k = klucz(r.keys[0]);
    const t = tyg.get(k) || { wysw: 0, klik: 0, pozSuma: 0, klikMarka: 0, wyswMarka: 0, frazy: new Set(), top10: new Set() };
    t.wysw += r.impressions; t.klik += r.clicks; t.pozSuma += r.position * r.impressions;
    tyg.set(k, t);
  }
  for (const r of dq.rows || []) {
    const t = tyg.get(klucz(r.keys[0])); if (!t) continue;
    const q = r.keys[1];
    t.frazy.add(q);
    if (r.position <= 10) t.top10.add(q);
    if (MARKA.test(q)) { t.klikMarka += r.clicks; t.wyswMarka += r.impressions; }
  }

  console.log(`=== GSC simplefast.ai, tydzien po tygodniu (${iso(start)} -> ${iso(koniec)}) ===`);
  console.log('tydzien od |  wysw | klik |   CTR |  poz | klik marka | roznych fraz | fraz w TOP10');
  for (const [k, t] of [...tyg.entries()].sort()) {
    console.log(
      `${k} | ${pad(t.wysw, 5)} | ${pad(t.klik, 4)} | ${pad((t.wysw ? (t.klik / t.wysw) * 100 : 0).toFixed(2), 5)}% | ${pad((t.wysw ? t.pozSuma / t.wysw : 0).toFixed(1), 4)} | ${pad(t.klikMarka, 10)} | ${pad(t.frazy.size, 12)} | ${pad(t.top10.size, 12)}`
    );
  }
  console.log('\nUwaga: Google ukrywa czesc zapytan (prywatnosc), wiec „klik marka" i liczba fraz to dolne oszacowanie.');
})();
