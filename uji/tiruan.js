/* Tiruan server untuk menguji web pusat tanpa Google.
   Menjalankan apps-script/Kode.gs di Node dengan tiruan SpreadsheetApp, PropertiesService, dll.
   Pakai:  node uji/tiruan.js [port]   lalu buka http://localhost:PORT/
   Kode pasang guru dicetak di konsol. Data hanya di memori (hilang saat dimatikan). */
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const AKAR = path.resolve(__dirname, '..');
const PORT = +process.argv[2] || 8123;

/* ---- tiruan Google Sheets ---- */
function Lembar(nama) {
  const data = [];
  const cekNilai = v => { if (typeof v === 'string' && /^[=+]/.test(v)) throw new Error('Nilai dibaca Sheets sebagai rumus: ' + v.slice(0, 20)); return v; };
  const sh = {
    nama, data,
    getDataRange: () => ({ getValues: () => data.map(r => r.slice()) }),
    getRange: (r, c, nr = 1, nc = 1) => ({
      setValues(v) { for (let i = 0; i < nr; i++) { data[r - 1 + i] = data[r - 1 + i] || []; for (let j = 0; j < nc; j++) data[r - 1 + i][c - 1 + j] = cekNilai(v[i][j]); } },
      getValues: () => Array.from({ length: nr }, (_, i) => Array.from({ length: nc }, (_, j) => (data[r - 1 + i] || [])[c - 1 + j] ?? ''))
    }),
    appendRow: r => { data.push(r.map(cekNilai)); },
    deleteRow: r => { if (r < 2 || r > data.length) throw new Error('deleteRow di luar data: ' + r); data.splice(r - 1, 1); },
    getLastRow: () => data.length,
    setFrozenRows: () => {},
    setName: n => { delete SHEETS[sh.nama]; sh.nama = n; SHEETS[n] = sh; return sh; }
  };
  return sh;
}
const SHEETS = {};
const ss = { getSheetByName: n => SHEETS[n] || null, insertSheet: n => (SHEETS[n] = Lembar(n)),
  getId: () => 'tiruan-id', getUrl: () => 'https://sheet-tiruan',
  getSheets: () => { if (!Object.keys(SHEETS).length) SHEETS.Lembar1 = Lembar('Lembar1'); return Object.values(SHEETS); } };
let ssDibuat = false;
const PROPS = {}, CACHE = {};
const g = {
  // Meniru proyek Apps Script berdiri sendiri (tanpa Sheet aktif).
  SpreadsheetApp: { getActiveSpreadsheet: () => null, create: () => { ssDibuat = true; return ss; },
    openById: id => { if (id !== 'tiruan-id' || !ssDibuat) throw new Error('openById gagal'); return ss; } },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => PROPS[k] ?? null, setProperty: (k, v) => { PROPS[k] = String(v); }, deleteProperty: k => { delete PROPS[k]; } }) },
  CacheService: { getScriptCache: () => ({
    get: k => { const e = CACHE[k]; if (!e || e.t < Date.now()) return null; return e.v; },
    put: (k, v, s = 600) => { CACHE[k] = { v: String(v), t: Date.now() + s * 1000 }; },
    remove: k => { delete CACHE[k]; } }) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  Utilities: {
    DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' },
    computeDigest: (alg, s) => Array.from(crypto.createHash(alg).update(String(s), 'utf8').digest()).map(b => (b > 127 ? b - 256 : b)),
    base64Encode: b => Buffer.from(b.map(x => (x + 256) % 256)).toString('base64'),
    getUuid: () => crypto.randomUUID()
  },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: s => ({ isi: s, setMimeType() { return this; } }) },
  Logger: { log: (...a) => console.log('[Log]', ...a) },
  console
};
vm.createContext(g);
vm.runInContext(fs.readFileSync(path.join(AKAR, 'apps-script/Kode.gs'), 'utf8') + '\n;globalThis.__api={pasang,doPost,lupaSandiGuru,SHEETS:null};', g);
g.__api.pasang();
vm.runInContext('_buku = null;', g); // permintaan berikutnya membuka Sheet lewat SHEET_ID (openById)
if (Object.keys(SHEETS).join() !== 'Kelas,Siswa,Sesi,Buka,Kemajuan,Box') throw new Error('Lembar salah: ' + Object.keys(SHEETS));
global.TIRUAN = { SHEETS, PROPS, CACHE, api: g.__api };

/* ---- server web ---- */
const JENIS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json', '.gs': 'text/plain' };
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (req.method === 'POST' && url === '/api') {
    let body = ''; req.on('data', c => body += c);
    req.on('end', () => {
      const out = g.__api.doPost({ postData: { contents: body } });
      res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
      res.end(out.isi);
    });
    return;
  }
  if (url === '/config.js') {
    res.writeHead(200, { 'content-type': JENIS['.js'] });
    return res.end("window.KONFIG={API_URL:'/api',NAMA_SEKOLAH:'SMKS Sentosa'};");
  }
  if (url === '/__tiruan') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ PROPS, SHEETS: Object.fromEntries(Object.entries(SHEETS).map(([k, v]) => [k, v.data])) })); }
  let f = path.join(AKAR, url);
  if (!f.startsWith(AKAR)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404); return res.end('Tidak ada'); }
  res.writeHead(200, { 'content-type': JENIS[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
server.listen(PORT, () => console.log('Tiruan server jalan: http://localhost:' + PORT + '/'));
module.exports = server;
