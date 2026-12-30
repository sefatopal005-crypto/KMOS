/* Soru dosyalarının biçimi. Tarayıcı gerekmez. */
const {test} = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const kok = path.join(__dirname, '..');

for (const [dosya, ad] of [['milyoner-sorular.js', 'MSORULAR'], ['cikmis-sorular.js', 'CIKMIS']]) test(dosya, () => {
  const satirlar = new Function(fs.readFileSync(path.join(kok, dosya), 'utf8') + `;return ${ad}`)().trim().split('\n').map(l => l.split('|')), hata = [], no = new Set();
  for (const p of satirlar){
    const [id, sira, konu, , ...sik] = p, ekle = n => hata.push(`${n}: ${p.join('|')}`);
    if (p.length !== 8 || p.some(x => !x.trim())){ ekle('8 dolu alan olmalı'); continue; }
    if (!/^\d+$/.test(id) || no.has(id)) ekle('numara tekil olmalı');
    if (!/^([1-9]|1[0-5])$/.test(sira)) ekle('sıra 1-15 olmalı');
    if (!/^[TCBEDGXSKYHNMF]$/.test(konu)) ekle('konu bilinmiyor');
    if (new Set(sik.map(s => s.trim().toLocaleLowerCase('tr'))).size < 4) ekle('şıklar farklı olmalı');
    no.add(id);
  }
  assert.deepStrictEqual(hata, []);
  for (let s = 1; s <= 15; s++) assert.ok(satirlar.some(p => p[1] === String(s)), `${s}. sırada soru yok`);
});
