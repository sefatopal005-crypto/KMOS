/* Oyunu gerçek tarayıcıda oynar. Durum Ekran.oyun.milyoner.durum() ile okunur, belirli bir soruya atlamak için değiştirilir. */
const {test, before, after, describe} = require('node:test'), assert = require('node:assert'), http = require('http'), fs = require('fs'), path = require('path');
const {chromium} = require('playwright');
const kok = path.join(__dirname, '..'), TUR = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css'};
let tarayici, sunucu, adres;

before(async () => {
  sunucu = http.createServer((q, c) => {
    const d = path.join(kok, path.normalize(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
    fs.readFile(d, (h, v) => { c.writeHead(h ? 404 : 200, {'content-type': TUR[path.extname(d)] ?? 'text/plain'}); c.end(h ? '' : v); });
  });
  await new Promise(t => sunucu.listen(0, '127.0.0.1', t));
  adres = `http://127.0.0.1:${sunucu.address().port}/`; tarayici = await chromium.launch();
});
after(async () => { await tarayici?.close(); sunucu?.close(); });

const durum = (p, f, x) => p.evaluate(([f, x]) => { const o = Ekran.oyun.milyoner, r = new Function('O', 'x', f)(o.durum(), x); return r; }, [f, x]);
const ciz = p => p.evaluate(() => Ekran.oyun.milyoner.ciz());
async function sayfa(c){
  const p = await c.newPage(); p.setDefaultTimeout(8000); await p.goto(adres); await p.waitForSelector('#m-basla:not([disabled])'); return p;
}
/* Her deneme kendi boş tarayıcı hesabında çalışır; yakalanmamış hata denemeyi düşürür */
const dene = (ad, f, {en = 390, boy = 844, kayit = {}} = {}) => test(ad, async () => {
  const c = await tarayici.newContext({viewport: {width: en, height: boy}}), hata = [];
  try {
    c.on('weberror', e => hata.push(e.error().message));
    await c.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    await c.addInitScript(k => { if (location.protocol === 'http:' && !sessionStorage.kuruldu){ sessionStorage.kuruldu = 1; for (const a in k) if (localStorage.getItem(a) === null) localStorage.setItem(a, JSON.stringify(k[a])); } }, kayit);
    await f(await sayfa(c), c); assert.deepStrictEqual(hata, []);
  } finally { await c.close(); }
});
async function basla(p, mod = 'basla'){ await p.click('#m-' + mod); await p.waitForSelector('#m-oyun:not([hidden])'); await p.waitForTimeout(400); }
async function atla(p, i){ await durum(p, 'O.i = x; O.sol = 45000; O.oku = 0', i); await ciz(p); }
const sik = (p, dogru) => durum(p, 'return O.sira.findIndex((v, k) => (v === 0) === x && !O.kes.includes(k) && !O.kacan.includes(k))', dogru);
async function cevapla(p, dogru){ await p.click(`[data-k="${await sik(p, dogru)}"]`); await p.click('#m-evet'); }
const sonuc = async p => { await p.waitForFunction(() => Ekran.oyun.milyoner.durum().son); return durum(p, 'return [O.son, O.para]'); };
const tasma = p => p.evaluate(() => [document.documentElement.scrollHeight - innerHeight, document.documentElement.scrollWidth - innerWidth]);

describe('oyun', {concurrency: 4}, () => {
  for (const mod of ['basla', 'cikmis']) dene(`tam oyun 10 milyonla biter: ${mod}`, async p => {
    await basla(p, mod);
    for (let i = 0; i < 15; i++){
      await p.waitForFunction(n => { const o = Ekran.oyun.milyoner.durum(); return o.i === n && o.asama === 'sor'; }, i); await p.waitForTimeout(400); await cevapla(p, true);
    }
    assert.deepStrictEqual(await sonuc(p), ['zirve', 10000000]);
    await p.click('#m-ileri'); assert.match(await p.textContent('#m-para'), /10\.000\.000/);
  });
  for (const [i, para] of [[0, 0], [4, 0], [5, 20000], [9, 20000], [10, 300000], [14, 300000]]) dene(`${i + 1}. soruda yanlış: ${para}`, async p => {
    await basla(p); await atla(p, i); await cevapla(p, false); assert.deepStrictEqual(await sonuc(p), ['yanlis', para]);
  });
  dene('çekilme ve süre bitişi o ana kadarki parayı verir', async (p, c) => {
    await basla(p); assert.ok(await p.isDisabled('#m-cek')); await atla(p, 7); await p.click('#m-cek'); await p.click('#m-cik'); assert.deepStrictEqual(await sonuc(p), ['cekil', 50000]);
    const q = await sayfa(c); if (await q.isVisible('#m-surdur')) await p.click('#m-ileri');
    await basla(q); await atla(q, 6); await durum(q, 'O.sol = 100'); assert.deepStrictEqual(await sonuc(q), ['sure', 30000]);
  });
  dene('jokerler', async p => {
    await basla(p); await atla(p, 3); assert.ok(await p.isDisabled('[data-j=cift]'));
    await p.click('[data-j=yari]'); assert.strictEqual(await durum(p, 'return O.kes.filter(k => O.sira[k]).length'), 2);
    await p.click('[data-j=sey]'); assert.strictEqual(await durum(p, 'return O.oy.reduce((a, b) => a + b)'), 100);
    await p.click('[data-j=tel]'); await p.click('.dost'); await p.click('#m-tel [data-x]'); assert.ok(await p.isHidden('#m-tel'));
    await durum(p, 'O.kes = []; O.oy = null'); await atla(p, 10); await p.click('[data-j=cift]'); await cevapla(p, false);
    await p.waitForFunction(() => Ekran.oyun.milyoner.durum().kacan.length); await cevapla(p, true);
    await p.waitForFunction(() => Ekran.oyun.milyoner.durum().para === 500000);
  });
  dene('yarı yarıya, seçili şıkkı silerse seçim kalkar', async p => {
    await basla(p);
    for (let n = 0; n < 6; n++){
      await durum(p, 'O.kes = []; O.jok.yari = 1; O.sec = null'); await ciz(p);
      await p.keyboard.press('abcd'[await sik(p, false)]); await p.keyboard.press('5');
      assert.ok(await durum(p, 'return O.kes.length === 2 && !O.kes.includes(O.sec)'));
    }
  });
  dene('çift tıklama yeni sorunun jokerini harcamaz', async p => {
    await basla(p); await cevapla(p, true); const d = await (await p.waitForSelector('#m-ileri')).boundingBox();
    await p.mouse.dblclick(d.x + d.width / 2, d.y + d.height / 2); await p.waitForTimeout(100);
    assert.deepStrictEqual(await durum(p, 'return [O.i, O.jok, O.sec, O.tel]'), [1, {yari:1, tel:1, sey:1, cift:1}, null, null]);
    await p.waitForTimeout(400); await p.click('[data-j=sey]'); assert.strictEqual(await durum(p, 'return O.jok.sey'), 0);
  });
  dene('yenileyince oyun kaldığı yerden sürer', async p => {
    await basla(p); await atla(p, 6); const s = await p.textContent('#m-soru'); await p.reload(); await p.click('#m-surdur');
    assert.strictEqual(await p.textContent('#m-soru'), s); assert.strictEqual(await durum(p, 'return O.i'), 6);
  });
  dene('eski sürümün numarasız kaydı açılır ve saklanmaya devam eder', async p => {
    await basla(p); await atla(p, 6);
    const eski = await durum(p, 'const d = {...O, durdu:true}; delete d.no; delete d.surum; return d');
    await p.evaluate(d => { addEventListener('pagehide', () => localStorage.setItem('mil.oyun', JSON.stringify(d))); }, eski);
    await p.reload(); await p.click('#m-surdur'); assert.strictEqual(await durum(p, 'return O.i'), 6);
    assert.ok(await p.evaluate(() => JSON.parse(localStorage.getItem('mil.oyun')).no));
  });
  dene('biten oyun ikinci sekmede sürmez', async (p, c) => {
    await basla(p); await atla(p, 6); const q = await sayfa(c); assert.ok(await q.isVisible('#m-surdur'));
    if (await p.isVisible('#m-dur')) await p.click('#m-devam');
    await cevapla(p, false); await sonuc(p); await q.waitForSelector('#m-surdur', {state: 'hidden'});
    await q.reload(); await q.waitForSelector('#m-basla:not([disabled])');
    assert.ok(!(await q.isVisible('#m-surdur')) || await durum(q, 'return O.son') === 'yanlis');
  });
  dene('eski sekme yeni oyunun kaydını silmez', async (p, c) => {
    await basla(p); await cevapla(p, false); await sonuc(p); await p.click('#m-ileri');
    const q = await sayfa(c); await basla(q); await atla(q, 3); const no = await durum(q, 'return O.no'); await q.close({runBeforeUnload: false}); await ciz(p); await p.reload();
    assert.ok(await p.isVisible('#m-surdur')); assert.strictEqual(await durum(p, 'return O.no'), no);
  });
  for (const dugme of ['#m-yine', '#m-ana']) dene(`öteki sekmede oyun sürerken ${dugme} onu bitirmez`, async (p, c) => {
    await basla(p); await cevapla(p, false); await sonuc(p); await p.click('#m-ileri'); const q = await sayfa(c); await basla(q); await atla(q, 4);
    await p.click(dugme); assert.ok(await p.isVisible('#m-surdur')); assert.strictEqual(await durum(q, 'return O.i'), 4);
    await p.click('#m-surdur'); assert.strictEqual(await durum(p, 'return O.i'), 4);
  });
  dene('girişteki sekme, ötekinde başlayan oyunu gösterir', async (p, c) => {
    const q = await sayfa(c); await basla(q); await p.waitForSelector('#m-surdur:not([hidden])'); await cevapla(q, false); await sonuc(q); await p.waitForSelector('#m-surdur', {state: 'hidden'});
  });
  dene('ilerleyen sekmeyi geride kalan ezmez', async (p, c) => {
    await basla(p); await atla(p, 2); const q = await sayfa(c); await q.click('#m-surdur'); await atla(q, 5);
    await p.waitForSelector('#m-dur:not([hidden])'); await p.click('#m-devam'); assert.strictEqual(await durum(p, 'return O.i'), 5);
  });
  dene('ayarlar sekmeler arasında birbirini ezmez', async (p, c) => {
    const q = await sayfa(c); await p.evaluate(() => Ayar.koy('tema', 'gece')); await q.waitForFunction(() => Ayar.v.tema === 'gece');
    await q.evaluate(() => Ayar.koy('yazi', 'buyuk')); assert.strictEqual(await q.evaluate(() => JSON.parse(localStorage.getItem('ayar')).tema), 'gece');
  });
  for (const tus of ['Enter', ' ', 'p']) dene(`duraklat tuşu: ${tus === ' ' ? 'Boşluk' : tus}`, async p => {
    await basla(p); await p.keyboard.press(tus); await p.waitForTimeout(100); assert.ok(await p.isVisible('#m-dur'));
    await p.keyboard.press(tus); await p.waitForTimeout(100); assert.ok(await p.isHidden('#m-dur'));
  }, {kayit: {ayar: {tus: {'genel.durdur': tus, 'milyoner.onay': 'x'}}}});
  dene('“Baştan başla” onay ister', async p => {
    await basla(p); const no = await durum(p, 'return O.no'); await p.click('#m-dur-ac'); await p.dblclick('#m-bastan');
    assert.strictEqual(await durum(p, 'return O.no'), no); assert.match(await p.textContent('#m-dur-bilgi'), /silinecek/);
    await p.click('#m-devam'); await p.click('#m-dur-ac'); assert.strictEqual(await p.textContent('#m-bastan'), 'Baştan başla');
    await p.click('#m-bastan'); await p.waitForTimeout(400); await p.click('#m-bastan'); await p.waitForFunction(n => Ekran.oyun.milyoner.durum().no !== n, no);
  });
  dene('soru kalmayınca oyun kazançla biter', async p => {
    await basla(p); await p.evaluate(() => localStorage.setItem('mil.sorulan', JSON.stringify(MSORULAR.split('\n').map(l => +l.split('|')[0]).filter(Boolean))));
    const q = await p.context().newPage(); await q.goto(adres); await q.evaluate(() => { const v = localStorage.getItem('mil.sorulan'); localStorage.removeItem('mil.sorulan'); localStorage.setItem('mil.sorulan', v); }); await q.close();
    await p.waitForTimeout(200); if (await p.isVisible('#m-dur')) await p.click('#m-devam'); await cevapla(p, true); assert.deepStrictEqual(await sonuc(p), ['bitti', 2000]);
  });
  dene('Claude dışında açıklama yerine boş söz yok', async p => {
    await basla(p); await cevapla(p, false); await sonuc(p); await p.click('#m-ileri');
    assert.ok(await p.isVisible('#m-acik-d')); assert.ok(await p.isHidden('#m-acik-metin')); assert.ok(await p.isHidden('#m-acik-yine'));
  });
  dene('bozuk kayıtla telefon jokeri çalışır', async p => {
    await basla(p); await atla(p, 6); const d = await durum(p, 'return {...O, dost:[99, 1, 2]}');
    await p.evaluate(d => { addEventListener('pagehide', () => localStorage.setItem('mil.oyun', JSON.stringify(d))); }, d);
    await p.reload(); await p.click('#m-surdur'); await p.click('[data-j=tel]'); assert.strictEqual(await p.locator('.dost').count(), 3);
  });
  for (const [en, boy] of [[320, 568], [375, 667], [390, 844], [393, 852], [844, 390], [768, 1024], [1366, 768], [1920, 1080]]) for (const yazi of ['normal', 'buyuk'])
    dene(`ekrana sığar: ${en}x${boy}, ${yazi} yazı`, async p => {
      await basla(p); assert.deepStrictEqual(await tasma(p), [0, 0]);
      // En uzun soru ve en uzun şıklar, en uzun ödülle birlikte
      await p.evaluate(() => { const o = Ekran.oyun.milyoner.durum(), h = CIKMIS.trim().split('\n').map(l => l.split('|')), uzun = (a, f) => a.reduce((x, y) => f(y) > f(x) ? y : x);
        o.i = 14; o.soru = {...o.soru, s: uzun(h, q => q[3].length)[3], sik: uzun(h, q => q.slice(4).join('').length).slice(4)}; Ekran.oyun.milyoner.ciz(); });
      await p.waitForTimeout(100); assert.deepStrictEqual(await tasma(p), [0, 0]);
      const kutu = await p.evaluate(() => { return [document.getElementById('m-odul').parentNode.getBoundingClientRect().right, document.getElementById('m-sure').getBoundingClientRect().left]; });
      assert.ok(kutu[0] <= kutu[1], `ödül kutusu sayaca giriyor: ${kutu}`);
    }, {en, boy, kayit: {ayar: {yazi}}});
});
