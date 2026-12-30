/* Milyoner */
{
const ODUL = [2000,5000,7500,10000,20000,30000,50000,100000,200000,300000,500000,1000000,2000000,4000000,10000000];
const BARAJ = [4, 9], SON = ODUL.length - 1, HARF = 'ABCD';
const sureOf = i => i < 2 ? 15000 : i < 7 ? 45000 : 0;            // 0: süresiz
const garanti = i => i > 9 ? ODUL[9] : i > 4 ? ODUL[4] : 0;        // i. soruda yanlış yapınca kalan
const kazanc = i => i ? ODUL[i - 1] : 0;                          // i. soruya gelene kadar kazanılan
const tl = n => num(n) + ' TL';
const havuz = metin => metin.split('\n').map(l => l.trim().split('|')).filter(p => p.length === 8)
  .map(p => ({id: +p[0], lv: +p[1], kon: p[2], s: p[3], sik: p.slice(4)}));   // sik[0] doğru cevap
const HAVUZ = havuz(MSORULAR), CIK = havuz(CIKMIS);
const KONU = {T:['Tarih','#86592d'], C:['Coğrafya','#2673c9'], B:['Bilim','#127a8a'], E:['Edebiyat','#7d4fc4'], D:['Türkçe','#9a4aa8'], G:['Sağlık','#0c8260'], X:['Genel kültür','#3d6f8e'], S:['Spor','#c9441c'], K:['Sanat','#c23a86'], Y:['Yemek','#a8620c'], H:['Hayvanlar','#4c7f2c'], N:['Teknoloji','#3a5fd6'], M:['Matematik','#4d6275'], F:['Sinema','#b3263f']};
/* Konu ağırlıkları: 1 normaldir; büyüdükçe konu daha sık gelir */
const AGIR = {X:1.9, G:1.5, S:2.1, D:.6, E:.25};
const DOGRU = ['Doğru!', 'Aynen öyle!', 'Bildin!', 'Tam isabet!', 'Harika!', 'Kesinlikle!', 'İşte bu!'];

/* mod: karisik (ana havuz) ya da cikmis (yarışmada çıkmış sorular); iki havuz hiç karışmaz */
const yeni = (mod = 'karisik') => ({mod, no:'', surum:0, asama:'giris', i:0, soru:null, sira:[], sol:0, oku:0, kilit:0, oto:0, secAn:0, dost:[], kes:[], oy:null, sec:null, cift:false, kacan:[], jok:{yari:1, tel:1, sey:1, cift:1}, konular:[], tel:null, cekil:false, not:'', son:null, para:0, log:[], durdu:false, rek:false});
let O = yeni(), tek = yerel.get('mil.tek', false);
const M = Kayit('mil.', 'milyoner', () => { if (O.asama === 'giris') ciz(); });

const C = Kayit('cik.', 'cikmis', () => { if (O.asama === 'giris') ciz(); });      // çıkmış soruların görülenleri ayrı tutulur

/* Çıkmış sorular kendi sırasında sorulur. Sırada yeni soru kalmadıysa oyun orada kazançla biter. */
const ORTAK = [4, 5, 6];      // sesli sorular alınmadığı için bu üç sıra birbirini tamamlar: önce kendi sorusu, yoksa ötekilerden çoğu kalan
const sirada = lv => CIK.filter(q => q.lv === lv && !C.gor.has(q.id));
function cikan(i){
  const a = sirada(i + 1); if (a.length || !ORTAK.includes(i + 1)) return a;
  return ORTAK.map(sirada).sort((x, y) => y.length - x.length)[0];
}
/* Verilen sorularla kaçıncı soruya kadar gidilir */
function menzil(l){
  const say = lv => l.filter(q => q.lv === lv).length, ort = ORTAK.reduce((t, lv) => t + say(lv), 0);
  let i = 0; while (i < ODUL.length && (ORTAK.includes(i + 1) ? ort > ORTAK.indexOf(i + 1) : say(i + 1))) i++;
  return i;
}
const TAM = menzil(CIK);
function secCikan(i){
  const a = cikan(i), b = a.filter(q => q.kon !== sonKonu), q = biri(b.length ? b : a);
  sonKonu = q.kon; yerel.set('mil.konu', sonKonu); return q;
}
/* Soru seçimi: önce sorunun kendi seviyesi, orası biterse en yakın seviye. Görülmüş soru hiç gelmez.
   Konu ağırlıklı kurayla seçilir: az önce çıkan konu asla gelmez (oyunlar arasında da), oyunda çok çıkanın payı düşer. */
const kalanlar = () => HAVUZ.filter(q => !M.gor.has(q.id));
let sonKonu = yerel.get('mil.konu', '');
function sec(lv){
  const k = kalanlar(), baska = k.filter(q => q.kon !== sonKonu), h = baska.length ? baska : k;
  let en = 99; for (const q of h) en = Math.min(en, Math.abs(q.lv - lv));
  const a = h.filter(q => Math.abs(q.lv - lv) === en), onceki = O.konular.at(-2);
  const konular = [...new Set(a.map(q => q.kon))];
  const pay = konular.map(c => { const n = O.konular.filter(x => x === c).length; return (AGIR[c] ?? 1) / (1 + 1.6 * n) ** 2 * (c === onceki ? .25 : 1); });
  let z = Math.random() * pay.reduce((x, y) => x + y), i = 0;
  while (i < pay.length - 1 && (z -= pay[i]) > 0) i++;
  sonKonu = konular[i]; yerel.set('mil.konu', sonKonu);
  return biri(a.filter(q => q.kon === sonKonu));
}
const dogruMu = k => O.sira[k] === 0;
const metin = k => O.soru.sik[O.sira[k]];
const acik = () => [0,1,2,3].filter(k => !O.kes.includes(k) && !O.kacan.includes(k));

/* Akış */
let bekle = false;
async function basla(mod){
  if (bekle) return;
  const d = $(mod === 'cikmis' ? 'm-cikmis' : 'm-basla');
  bekle = true; d.classList.add('dn'); tone([262,0,.2],[330,.16,.2],[392,.32,.2],[523,.48,.5]);
  await Promise.all([M.hazir(), C.hazir()]); bitti(yerel.get('mil.oyun', null)?.no); bitti(O.no); yerel.sil('mil.oyun');
  bekle = false; d.classList.remove('dn'); secimde = false; O = yeni(mod); O.no = Date.now().toString(36) + rnd(1e6).toString(36); O.dost = rehber();
  if (mod === 'cikmis' ? cikan(0).length : kalanlar().length >= ODUL.length) sor(0); else ciz();
}
let soruAn = -1000;
const erken = () => performance.now() - soruAn < 350;      // soru yeni geldi: önceki düğmeye çift tıklama şıkka ya da jokere düşmesin
function sor(i){
  const cik = O.mod === 'cikmis', K = cik ? C : M, q = cik ? secCikan(i) : sec(i + 1);
  Object.assign(O, {asama:'sor', i, soru:q, sira:karis([0,1,2,3]), sol:sureOf(i), oku:900 + q.s.length * 25, kes:[], oy:null, sec:null, cift:false, kacan:[], tel:null, cekil:false, not:''});
  O.konular.push(q.kon); K.gor.add(q.id); soruAn = performance.now(); ciz(); canlan(); setTimeout(K.kaydet, 0);      // önce ekran, sonra kayıt
}
function isaretle(k){
  if (O.asama !== 'sor' || O.durdu || O.tel || !acik().includes(k)) return;
  const simdi = performance.now();
  if (O.sec === k && !O.cekil) return simdi - O.secAn > 250 ? onayla() : undefined;       // aynı şıkka ikinci dokunuş son karardır
  O.sec = k; O.secAn = simdi; O.cekil = false;
  if (tek) return onayla();
  tone([440,0,.08]); ciz();
}
function onayla(){
  if (O.asama !== 'sor' || !acik().includes(O.sec)) return;
  O.asama = 'kilit'; O.kilit = O.i < 5 ? 150 : O.i < 10 ? 300 : 600; O.not = ''; tone([147,0,.4,'sine']); ciz();
}
function acikla(){
  const i = O.i;
  if (dogruMu(O.sec)){
    O.para = ODUL[i]; tone([523,0,.14],[659,.11,.14],[784,.22,.14],[1047,.33,.4]);
    if (i === SON) return bitir('zirve', ODUL[i]);
    if (O.mod === 'cikmis' ? !cikan(i + 1).length : !kalanlar().length) return bitir('bitti', ODUL[i]);
    kaydaGec(true); O.asama = 'sonuc'; O.oto = BARAJ.includes(i) ? 1400 : tek ? 500 : 650;
    O.not = `${biri(DOGRU)} ${tl(ODUL[i])}` + (BARAJ.includes(i) ? ' artık garanti.' : '') + (i === 9 ? ' Çift cevap jokerin açıldı.' : '');
    return ciz();
  }
  tone([220,0,.25,'sawtooth'],[165,.22,.5,'sawtooth']);
  if (O.cift && !O.kacan.length){
    O.kacan.push(O.sec); O.sec = null; O.asama = 'sor'; O.not = 'Olmadı. Bir cevap hakkın daha var.'; return ciz();
  }
  bitir('yanlis', garanti(i));
}
function kaydaGec(ok){ O.log.push({s:O.soru.s, d:O.soru.sik[0], c:O.sec === null ? '' : metin(O.sec), ok, no:O.i}); }
function bitir(nasil, para){
  O.son = nasil; O.para = para; bitti(O.no); kaydaGec(nasil === 'zirve' || nasil === 'bitti'); O.asama = 'sonuc'; O.cekil = false; O.tel = null;
  const d = O.soru.sik[0];
  O.not = nasil === 'zirve' ? `Doğru! ${tl(para)} senin!` : nasil === 'bitti' ? `Doğru! Elimizdeki sorular burada bitti, ${tl(para)} senin!` : nasil === 'cekil' ? `${tl(para)} ile çekildin. Doğru cevap: ${d}` : nasil === 'sure' ? `Süre doldu. Doğru cevap: ${d}` : `Yanlış. Doğru cevap: ${d}`;
  O.oto = 0; O.rek = para > (M.rekor ?? 0); if (M.rekor === null || para > M.rekor) M.rekor = para;
  M.kaydet(); ciz(); $('m-ileri')?.focus({preventScroll:true});
}
function ileri(){
  if (O.asama !== 'sonuc') return;
  if (!O.son) return sor(O.i + 1);
  O.asama = 'bitti'; ciz(); scrollTo(0, 0);
}
const cekilebilir = () => O.asama === 'sor' && O.i > 0 && !O.cift;
const akiyor = () => O.asama === 'sor' || O.asama === 'kilit' || (O.asama === 'sonuc' && O.oto > 0);
function dur(on){ if (on && !akiyor() && O.asama !== 'sonuc') return; on ? sakla() : tazele(); O.durdu = on && suruyor(); ciz(); if (on) $('m-devam').focus(); }

/* Jokerler */
const jokerAcik = j => O.asama === 'sor' && O.jok[j] && !O.cift && !O.tel && (j !== 'cift' || O.i > 9) && (j !== 'yari' || acik().length === 4);
function joker(j){
  if (O.durdu || !jokerAcik(j)) return;
  O.cekil = false; tone([660,0,.1],[880,.1,.16]);
  if (j === 'yari'){ O.jok.yari = 0; O.kes = karis([0,1,2,3].filter(k => !dogruMu(k))).slice(0, 2); if (O.kes.includes(O.sec)) O.sec = null; O.not = 'İki yanlış şık silindi.'; }
  if (j === 'sey'){ O.jok.sey = 0; O.oy = oyla(); O.not = Math.max(...O.oy) >= (acik().length > 2 ? 50 : 60) ? 'Seyirci büyük ölçüde emin.' : 'Seyirci kararsız, oylar yakın.'; }
  if (j === 'cift'){ O.jok.cift = 0; O.cift = true; O.not = 'İki cevap hakkın var. Bu soruda çekilemez, başka joker kullanamazsın.'; }
  if (j === 'tel') O.tel = {kim:null, t:30000};
  ciz(); if (j === 'tel') $('m-tel').querySelector('button')?.focus({preventScroll:true});
}
/* Seyirci: yüzde güveni doğru anlatır. En çok oy yarıyı geçtiyse (iki şık kaldıysa %60'ı) o şık kesin doğrudur.
   Seyirci ancak zor soruda, arada bir yanılır; o zaman da oylar birbirine yakın çıkar. */
function oyla(){
  const lv = O.i + 1, a = acik(), d = a.find(dogruMu), y = karis(a.filter(k => k !== d)), iki = a.length === 2, ar = (x, z) => x + rnd(z - x + 1), oy = [0,0,0,0];
  if (Math.random() < (lv <= 5 ? 0 : lv <= 10 ? .05 : .15)){      // yanılan seyirci: yanlış şık kıl payı önde, doğru hemen arkasında
    if (iki){ oy[y[0]] = ar(51, 54); oy[d] = 100 - oy[y[0]]; return oy; }
    oy[y[0]] = ar(36, 41); oy[d] = oy[y[0]] - ar(1, 5);
    const kalan = 100 - oy[y[0]] - oy[d], b = Math.round(kalan * (.4 + Math.random() * .2)); oy[y[1]] = b; oy[y[2]] = kalan - b; return oy;
  }
  oy[d] = lv <= 5 ? ar(74, 93) : lv <= 10 ? (iki ? ar(66, 86) : ar(52, 76)) : (iki ? ar(58, 76) : ar(42, 62));
  let kalan = 100 - oy[d];
  y.forEach((k, n) => { const son = n === y.length - 1, p = son ? kalan : Math.round(kalan * (.35 + Math.random() * .25)); oy[k] = p; kalan -= p; });
  return oy;
}
/* Telefon: “eminim” diyorsa kesin doğrudur. Bilmiyorsa çoğunlukla bilmediğini söyler, ancak ara sıra yanlış bir tahmin yapar. */
function ara(n){
  const d = DOST[n], lv = O.i + 1, alan = d.kon.includes(O.soru.kon), a = acik();
  const bildi = Math.random() < (alan ? (lv <= 5 ? 1 : lv <= 10 ? .96 : .88) : (lv <= 5 ? .95 : lv <= 10 ? .72 : .5));
  const emin = bildi && Math.random() < (alan || lv <= 5 ? .9 : .5), tahmin = bildi || Math.random() < .25;
  const k = !tahmin ? null : bildi ? a.find(dogruMu) : biri(a.filter(k => !dogruMu(k))), soz = biri(!tahmin ? BILMEM : emin ? EMIN : SANIRIM);
  O.jok.tel = 0; O.tel = {kim:n, t:30000, an:30000 - 1000 - rnd(900), soz, k, guven: !tahmin ? 'bilmem' : emin ? 'emin' : 'tahmin', dedi:false};
  tone([440,0,.35,'sine'],[440,.6,.35,'sine']); ciz();
}
function kapat(){
  const t = O.tel; if (!t) return;
  O.tel = null;
  if (t.kim !== null) O.not = t.dedi ? `${DOST[t.kim].ad}: “${t.soz}${t.k === null ? '' : ` ${HARF[t.k]}, ${metin(t.k)}.`}”` : `${DOST[t.kim].ad} cevap veremeden hat kapandı.`;
  ciz();
}

/* Saat */
let tik = 0, sonSakla = 0;
const nabiz = Nabiz('milyoner', 50, dt => {
  if ((sonSakla += dt) > 1000){ sonSakla = 0; sakla(); }
  if (O.tel && O.tel.kim !== null){      // görüşme sürerken soru süresi durur; rehbere bakarken işler
    O.tel.t = Math.max(0, O.tel.t - dt);
    if (!O.tel.dedi && O.tel.t <= O.tel.an){ O.tel.dedi = true; tone([587,0,.12]); return cizTel(); }
    if (!O.tel.t) return kapat();
    const s = $('m-hat'); if (s){ yaz(s, String(Math.ceil(O.tel.t / 1000))); $('m-halka').style.setProperty('--p', (O.tel.t / 300).toFixed(1)); }
  } else if (O.asama === 'sor' && O.oku > 0){ O.oku -= dt;                      // okuma payı: şıklar açık, sayaç henüz işlemez
  } else if (O.asama === 'sor' && sureOf(O.i)){
    O.sol = Math.max(0, O.sol - dt); if (!O.sol){ O.sec = null; tone([220,0,.25,'sawtooth'],[165,.22,.5,'sawtooth']); return bitir('sure', kazanc(O.i)); }
    const s = Math.ceil(O.sol / 1000); if (s !== tik && s <= 5) tone([880,0,.06]); tik = s;
    cizSure();
  } else if (O.asama === 'kilit'){ O.kilit -= dt; if (O.kilit <= 0) acikla(); }
  else if (O.asama === 'sonuc' && O.oto > 0){ O.oto -= dt; if (O.oto <= 0) ileri(); }
});

/* Yarım oyun varken de girişte seçim ekranı çıkar; oyun orada bekler */
let secimde = false, silinsin = 0;      // silinsin: “Baştan başla”ya ilk basış anı, ikincisi onaydır
const suruyor = () => ['sor', 'kilit', 'sonuc'].includes(O.asama);
/* Çizim */
const SIM = {
  yari:'<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 20L20 4M7 9h4M13 16h4"/></svg>',
  tel:'<svg viewBox="0 0 24 24"><path d="M5 4h4l1.5 5-2.5 1.5a12 12 0 0 0 5.5 5.5l1.5-2.5 5 1.5v4c-9 1-16-6-15-15z"/></svg>',
  sey:'<svg viewBox="0 0 24 24"><path d="M4 20v-5h4v5M10 20V9h4v11M16 20V4h4v16M3 20h18"/></svg>',
  cift:'<svg viewBox="0 0 24 24"><path d="M4 8h11v12H4zM9 8V4h11v12h-5M7 14l2 2 4-4"/></svg>',
  kilit:'<svg viewBox="0 0 24 24"><path d="M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3M12 14v3"/></svg>'
};
const ADI = {yari:'Yarı yarıya', tel:'Telefon', sey:'Seyirci', cift:'Çift cevap'};
function ciz(){
  const a = secimde ? 'giris' : O.asama;
  $('m-giris').hidden = a !== 'giris'; $('m-oyun').hidden = a === 'giris' || a === 'bitti'; $('m-son').hidden = a !== 'bitti';
  if (secimde || !O.durdu) silinsin = 0;
  yaz($('m-dur-bilgi'), silinsin ? 'Bu oyun silinecek, gördüğün sorular geri gelmeyecek.' : 'Süre işlemiyor, soru da bu yüzden gizli.'); yaz($('m-bastan'), silinsin ? 'Evet, baştan başla' : 'Baştan başla');
  $('m-dur').hidden = secimde || !O.durdu; $('m-app').inert = !secimde && (O.durdu || !!O.tel); $('m-surdur').hidden = !secimde;
  $('m-app').style.setProperty('--fl', a === 'giris' ? '13%' : a === 'bitti' ? '0%' : '114px');
  if (a === 'giris'){
    if (secimde) yaz($('m-sur-bilgi'), `${O.mod === 'cikmis' ? 'Çıkmış' : 'Karışık'} sorular, ${O.i + 1}. soru`);
    const n = kalanlar().length, var_ = n >= ODUL.length;
    const kalan = CIK.filter(q => !C.gor.has(q.id)), yol = menzil(kalan), kc = kalan.length;
    $('m-basla').disabled = !var_; $('m-sifirla').hidden = var_;
    $('m-cikmis').disabled = !yol; $('m-csifirla').hidden = yol === TAM;
    yaz($('m-kar-bilgi'), var_ ? `${num(n)} yeni soru` : 'Yeni soru kalmadı');
    yaz($('m-cik-bilgi'), yol ? `${num(kc)} yeni soru, ${yol < ODUL.length ? `şimdilik ${yol}. soruya kadar` : '15 sorunun hepsi'}` : 'Yeni soru kalmadı');
    $('m-kalan').textContent = (M.rekor ? `En yüksek kazancın ${tl(M.rekor)}. ` : '') + (var_ && yol === TAM ? '' : 'Gördüğün sorular kendiliğinden geri gelmez.');
  } else if (a === 'bitti') cizSon();
  else { cizUst(); cizSik(); cizAlt(); }
  cizTel();
  if (a === 'giris') Sigdir.yap($('m-giris'), 'g' + secimde, 3); else if (a !== 'bitti') Sigdir.yap($('m-oyun'), O.soru, 4);
  akis(); sakla();
}
const akis = () => nabiz(Ekran.simdi === 'milyoner' && !secimde && !O.durdu && akiyor(), !secimde && !O.durdu && O.asama !== 'giris' && O.asama !== 'bitti');
/* Yarım kalan oyun cihazda durur: sayfa yenilense de duraklatılmış olarak sürer */
/* Oyun birkaç sekmede açık olabilir. Her oyunun numarası (no), her kaydın sırası (surum) vardır: geride kalan sekme
   ilerlemiş kaydın ya da başka oyunun üzerine yazmaz, biten oyun da başka sekmede sürmez. */
const bitenler = () => yerel.dizi('mil.biten');
function bitti(no){ if (no && !bitenler().includes(no)) yerel.set('mil.biten', [no, ...bitenler()].slice(0, 20)); }
const baskaYerdeBitti = () => suruyor() && !O.son && !!O.no && bitenler().includes(O.no);
const ilerlemis = d => d && d.no === O.no && d.surum > O.surum;
function sakla(){
  if (O.asama === 'giris') return;
  const d = yerel.get('mil.oyun', null);
  if (O.asama === 'bitti'){ if (d?.no === O.no) yerel.sil('mil.oyun'); return; }
  if (baskaYerdeBitti() || (d && ((d.no && d.no !== O.no) || ilerlemis(d)))) return;
  if (O.durdu && d?.no === O.no) return;      // duran oyun değişmez; yazarsa öteki sekmede oynananı durdurur
  O.surum++; yerel.set('mil.oyun', O);
}
function tazele(){      // sürdürmeden önce: öteki sekme ne yaptı?
  const d = yerel.get('mil.oyun', null);
  if (baskaYerdeBitti()) O = yeni(); else if (ilerlemis(d)) geriAl(d);
}
function bekleyen(){      // öteki sekmede süren başka oyun: üzerine yenisi başlatılmadan önce “Devam et” ile gösterilir
  const d = yerel.get('mil.oyun', null); return saglam(d) && !d.son && d.no && d.no !== O.no && !bitenler().includes(d.no) ? d : null;
}
addEventListener('storage', e => {
  if (e.key === 'mil.biten' && baskaYerdeBitti()){ O = yeni(); secimde = false; if (Ekran.simdi === 'milyoner') ciz(); }
  else if (e.key === 'mil.oyun' && O.asama === 'giris' && !bekle && Ekran.simdi === 'milyoner' && bekleyen()) Ekran.oyun.milyoner.gir();
  else if (e.key === 'mil.oyun' && akiyor() && !O.durdu && ilerlemis(yerel.get('mil.oyun', null))) dur(true);
});
/* Oyun ekranının parçaları bir kez kurulur, sonra yalnızca değişen yerlere dokunulur */
$('m-serit').innerHTML = ODUL.map((_, k) => `<li>${k + 1}</li>`).join('');
$('m-agac').innerHTML = ODUL.map((o, k) => `<li><span>${k + 1}</span><b>${tl(o)}</b></li>`).reverse().join('');
$('m-siklar').innerHTML = [0,1,2,3].map(k => `<button data-k="${k}"><u></u><b>${HARF[k]}</b><span></span><em></em><i></i></button>`).join('');
$('m-jok').innerHTML = ['yari', 'tel', 'sey', 'cift'].map(j => `<button data-j="${j}">${SIM[j]}<span>${ADI[j]}</span></button>`).join('') + '<button id="m-cek"><svg viewBox="0 0 24 24"><path d="M11 4H5v16h6M15 8l4 4-4 4M19 12H9"/></svg><span>Çekil</span></button>';
const SERIT = [...$('m-serit').children], AGAC = [...$('m-agac').children].reverse(), JOK = [...$('m-jok').querySelectorAll('[data-j]')];
const SIK = [...$('m-siklar').children].map(e => ({e, u:e.children[0], s:e.children[2], oy:e.children[3], im:e.children[4]}));
const SURE = $('m-sure'), CUBUK = SURE.children[0], SAYI = SURE.children[1];
function canlan(){ for (const id of ['m-kart', 'm-siklar']){ const e = $(id); e.classList.remove('gel'); void e.offsetWidth; e.classList.add('gel'); } }
function cizUst(){
  const i = O.i, [konu, renk] = KONU[O.soru.kon], gecti = O.asama === 'sonuc' && O.log.at(-1)?.ok;
  yaz($('m-no'), `${i + 1}. soru`); yaz($('m-odul'), tl(ODUL[i])); yaz($('m-soru'), O.soru.s); yaz($('m-not'), O.not);
  yaz($('m-konu'), konu); $('m-kart').style.setProperty('--konu', renk);
  ODUL.forEach((_, k) => { const c = (k < i || (k === i && gecti) ? 'ok' : k === i ? 'simdi' : '') + (BARAJ.includes(k) ? ' baraj' : ''); sinif(SERIT[k], c); sinif(AGAC[k], c); });
  cizSure();
}
function cizSure(){
  const t = sureOf(O.i);
  yaz(SAYI, t ? String(Math.ceil(O.sol / 1000)) : 'Süresiz'); sinif(SURE, !t ? 'yok' : O.sol <= 5000 ? 'low' : '');
  CUBUK.style.transform = `scaleX(${t ? (O.sol / t).toFixed(3) : 0})`;
  const r = $('m-tel-sure'); if (r) yaz(r, String(Math.ceil(O.sol / 1000)));
}
function cizSik(){
  const a = O.asama, bitti = a === 'sonuc';
  SIK.forEach((x, k) => {
    const gizli = O.kes.includes(k), kac = O.kacan.includes(k);
    const c = gizli ? 'bos' : bitti && dogruMu(k) ? 'dogru' : bitti && k === O.sec || kac ? 'yanlis' : k === O.sec ? (a === 'kilit' ? 'secili bekler' : 'secili') : '';
    sinif(x.e, c); x.e.disabled = gizli || kac || a !== 'sor'; x.e.setAttribute('aria-pressed', k === O.sec);
    yaz(x.s, gizli ? '' : metin(k)); yaz(x.im, c === 'dogru' ? '✓' : c === 'yanlis' ? '✗' : '');
    const oy = O.oy && !gizli ? O.oy[k] : null; yaz(x.oy, oy === null ? '' : `%${oy}`); x.u.style.transform = `scaleX(${(oy ?? 0) / 100})`;
  });
}
function cizAlt(){
  const a = O.asama, e = $('m-karar'), jok = a === 'sor' && O.sec === null && !O.cekil;
  $('m-jok').hidden = !jok; e.hidden = jok;
  if (jok){
    for (const b of JOK){
      const j = b.dataset.j, kilitli = j === 'cift' && O.i < 10 && O.jok.cift, bitik = !O.jok[j], im = kilitli ? 'kilit' : j;
      sinif(b, bitik ? 'jok bitik' : 'jok'); b.disabled = !jokerAcik(j);
      if (b.dataset.im !== im){ b.dataset.im = im; b.firstElementChild.outerHTML = SIM[im]; }
    }
    sinif($('m-cek'), 'jok cek'); $('m-cek').disabled = !cekilebilir(); return;
  }
  e.innerHTML = a === 'sonuc' ? `<button class="btn" id="m-ileri">${O.son ? 'Sonucu gör' : 'Sonraki soru'}</button>`
    : a === 'kilit' ? '<p class="soru2">Bakalım…</p>'
    : O.cekil ? `<p class="soru2">${tl(kazanc(O.i))} ile çekiliyor musun?</p><button class="btn" id="m-cik">Çekiliyorum</button><button class="btn q" id="m-kal">Devam</button>`
    : `<p class="soru2">Son kararın mı?</p><button class="btn" id="m-evet">Son kararım</button><button class="btn q" id="m-degis">Değiştir</button>`;
}
function cizTel(){
  const t = O.tel, e = $('m-tel'); e.hidden = !t || O.durdu || secimde; if (!t) return;
  if (t.kim === null){
    e.innerHTML = `<div class="rehber"><h2>Kimi arayalım?</h2><p class="konu-bilgi">Sorunun konusu <b>${KONU[O.soru.kon][0]}</b>${sureOf(O.i) ? `<span>Süre işliyor: <b id="m-tel-sure">${Math.ceil(O.sol / 1000)}</b></span>` : ''}</p>`
      + O.dost.map(n => [DOST[n], n]).map(([d, n]) => `<button class="dost" data-d="${n}">${yuz(d)}<span class="kim"><b>${d.ad}</b><small>${d.is}</small><span class="alan">${d.bilir.map(x => `<i>${x}</i>`).join('')}</span></span><span class="ara">${SIM.tel}</span></button>`).join('')
      + '<button class="btn q" data-x>Vazgeç</button></div>'; return;
  }
  const d = DOST[t.kim], g = !t.dedi ? 'dusun' : t.guven ?? (t.k === null ? 'bilmem' : 'tahmin');
  e.innerHTML = `<div class="gorusme ${g}"><div class="halka" id="m-halka" style="--p:${(t.t / 300).toFixed(1)}">${yuz(d, g)}</div>`
    + `<div class="kimlik"><h2>${d.ad}</h2><p>${d.is} <span class="hat"><b id="m-hat">${Math.ceil(t.t / 1000)}</b> sn</span></p></div>`
    + `<div class="balon-s" role="status">${t.dedi ? `<span class="guven">${{emin:'Çok emin', tahmin:'Tahmin ediyor', bilmem:'Bilmiyor'}[g]}</span><p class="soz">${esc(t.soz)}</p>${t.k === null ? '' : `<strong><b>${HARF[t.k]}</b><span>${esc(metin(t.k))}</span></strong>`}` : '<p class="soz">Soruyu düşünüyor<i></i><i></i><i></i></p>'}</div>`
    + `<div class="tel-alt">${t.dedi && t.k !== null ? '<button class="btn" data-sec>Bu şıkkı seç</button>' : ''}<button class="kapa" data-x>${SIM.tel}<span>${t.dedi && t.k !== null ? 'Kapat' : 'Telefonu kapat'}</span></button></div></div>`;
}
function cizSon(){
  const h = {zirve:'10 milyonun sahibisin', bitti:'Şimdilik sorular bu kadar', cekil:'Zamanında çekildin', sure:'Süre yetmedi', yanlis:'Oyun bitti'};
  $('m-hukum').textContent = O.rek && O.son !== 'zirve' ? 'Yeni rekorun' : h[O.son];
  $('m-para').textContent = tl(O.para);
  const ok = O.log.filter(l => l.ok).length;
  $('m-ozet').textContent = `${ok} soruyu doğru bildin.` + (O.son === 'yanlis' ? (O.para ? ` ${O.i + 1}. soruda elendin, baraj paran sende kaldı.` : ` ${O.i + 1}. soruda elendin, ilk barajı geçemediğin için para yok.`) : '') + (O.rek || !(M.rekor > 0) ? '' : ` En yüksek kazancın ${tl(M.rekor)}.`);
  cizAcik();
  $('m-liste').innerHTML = O.log.map(l => `<li class="${l.ok ? 'ok' : 'no'}"><span>${l.no + 1}. ${esc(l.s)}</span><b>${esc(l.d)}</b>${!l.ok && l.c ? `<em>Senin cevabın: ${esc(l.c)}</em>` : ''}</li>`).join('');
}

/* Oyunun bittiği sorunun açıklaması. Claude yazar; bir kez yazılan cihazda saklanır, aynı soru için yeniden istenmez. */
const ACIK = 'mil.aciklama';
let acikNo = 0, acikKes = null, acikSoru = null;
const acikAd = () => (O.mod === 'cikmis' ? 'c' : 'k') + O.soru.id;
const acikKayit = () => { const k = yerel.get(ACIK, {}); return typeof k === 'object' && !Array.isArray(k) ? k : {}; };
function acikDur(metin, durum){      // durum: yaz (geliyor), tamam, hata, yok (Claude dışında)
  $('m-acik-metin').textContent = metin; $('m-acik-metin').hidden = durum === 'yok'; $('m-acik').dataset.durum = durum;
  $('m-acik-yine').hidden = durum !== 'hata'; $('m-acik-kim').hidden = durum !== 'tamam'; Sigdir.yap($('m-son'), O, 2);
}
function cizAcik(){
  const var_ = ['yanlis', 'sure', 'cekil'].includes(O.son); $('m-acik').hidden = !var_;
  if (!var_) return;
  if (acikSoru === O) return;      // ekran yeniden çizilirken baştan isteme
  acikSoru = O;
  const verilen = [...O.kacan.map(metin), O.log.at(-1)?.c].filter((x, i, a) => x && a.indexOf(x) === i);
  $('m-acik-bas').textContent = {yanlis:'Elendiğin soru', sure:'Süren bu soruda doldu', cekil:'Çekildiğin soru'}[O.son];
  $('m-acik-soru').textContent = O.soru.s; $('m-acik-d').textContent = O.soru.sik[0];
  $('m-acik-yk').hidden = !verilen.length; $('m-acik-y').textContent = verilen.join(', ');
  iste(verilen);
}
async function iste(verilen){
  const no = ++acikNo, ad = acikAd(), hazir = acikKayit()[ad + (verilen[0] ? '|' + verilen[0] : '')];
  acikKes?.abort(); acikKes = new AbortController();
  $('m-acik-yine').onclick = () => iste(verilen);
  if (typeof hazir === 'string') return acikDur(hazir, 'tamam');
  if (!window.claude?.use) return acikDur('', 'yok');      // açıklamayı yazacak kimse yok, boş söz verme
  acikDur('Açıklama hazırlanıyor…', 'yaz');
  const q = O.soru, bizim = () => no === acikNo;
  try {
    const sor = await window.claude?.use?.('sample'); if (!bizim()) return;
    if (!sor) return acikDur('', 'yok');
    const istem = `Bir bilgi yarışması oyuncusuna, oyununun bittiği soruyu Türkçe açıkla.
Soru: ${q.s}
Şıklar: ${O.sira.map(n => q.sik[n]).join(' / ')}
Oyundaki doğru cevap: ${q.sik[0]}
Oyuncunun cevabı: ${verilen.join(', ') || 'cevap vermedi'}

Önce doğru cevabın neden doğru olduğunu anlat. ${verilen.length ? 'Sonra oyuncunun cevabının neden yanlış olduğunu ya da gerçekte ne olduğunu bir cümleyle söyle. ' : ''}Akılda kalacak bir bilgi varsa ekle.
En çok 4 kısa cümle, sade ve sıcak bir dil, oyuncuya "sen" diye hitap et. Başlık, madde işareti, yıldız ve emoji kullanma.
Emin olmadığın ayrıntıyı yazma. Oyundaki cevabın yanlış olduğunu düşünüyorsan bunu açıkça söyle.`;
    const {text} = await sor(istem, {signal: acikKes.signal, onText: ({text}) => { if (bizim() && text) acikDur(text, 'yaz'); }});
    const t = text.trim(); if (!bizim()) return; if (!t) throw 0;
    acikDur(t, 'tamam');
    const k = Object.entries(acikKayit()).slice(-149); yerel.set(ACIK, {...Object.fromEntries(k), [ad + (verilen[0] ? '|' + verilen[0] : '')]: t});
  } catch (e) {
    if (bizim()) acikDur(e?.code === 'not_granted' ? 'Açıklama için Claude’a izin vermen gerekiyor.' : e?.code === 'rate_limited' ? 'Şu an çok istek var, biraz sonra yeniden dene.' : 'Açıklama alınamadı.', 'hata');
  }
}

/* Olaylar */
$('m-basla').onclick = () => basla('karisik'); $('m-cikmis').onclick = () => basla('cikmis'); $('m-surdur').onclick = () => { secimde = false; tazele(); O.durdu = false; ciz(); };
$('m-ana').onclick = $('m-cikis').onclick = () => { const e = Ekran.oyun.milyoner; e.cik(); e.gir(); scrollTo(0, 0); };
$('m-csifirla').onclick = () => { C.sifirla(); ciz(); };
$('m-yine').onclick = () => { if (bekleyen()) $('m-ana').click(); else if (O.mod === 'cikmis' && !cikan(0).length){ O = yeni(); ciz(); scrollTo(0, 0); } else basla(O.mod); }; $('m-sifirla').onclick = () => { M.sifirla(); ciz(); };
$('m-siklar').onclick = e => { const b = e.target.closest('button'); if (b && !erken()) isaretle(+b.dataset.k); };
const DUGME = {'m-ileri':ileri, 'm-evet':onayla, 'm-degis'(){ O.sec = null; ciz(); }, 'm-cek'(){ if (cekilebilir()){ O.cekil = true; ciz(); } }, 'm-cik'(){ O.sec = null; bitir('cekil', kazanc(O.i)); }, 'm-kal'(){ O.cekil = false; ciz(); }};
$('m-alt').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || O.durdu || erken()) return; b.dataset.j ? joker(b.dataset.j) : DUGME[b.id]?.(); });
$('m-kart').onclick = $('m-not').onclick = () => { if (O.asama === 'sonuc') ileri(); };
addEventListener('mil-tek', () => { tek = yerel.get('mil.tek', false); $('m-tek').checked = tek; }); $('m-tek').checked = tek; $('m-tek').onchange = e => { tek = e.target.checked; yerel.set('mil.tek', tek); };
$('m-tel').onclick = e => { const d = e.target.closest('[data-d]'); if (d) ara(+d.dataset.d); else if (e.target.closest('[data-sec]')){ const k = O.tel?.k ?? null; kapat(); if (k !== null && O.asama === 'sor'){ O.sec = k; O.secAn = performance.now(); ciz(); } } else if (e.target.closest('[data-x]')) kapat(); };
$('m-bastan').onclick = () => { const s = performance.now(); if (!silinsin){ silinsin = s; ciz(); } else if (s - silinsin > 350) basla(O.mod); }; $('m-dur-ac').onclick = () => dur(true); $('m-devam').onclick = () => dur(false);
document.addEventListener('visibilitychange', () => { if (document.hidden && Ekran.simdi === 'milyoner' && akiyor()) dur(true); else akis(); if (document.hidden) sakla(); });
addEventListener('pagehide', sakla);
document.addEventListener('keydown', e => {
  if (secimde || Ekran.simdi !== 'milyoner' || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const y = Ayar.eylem('milyoner', e), dugmede = ['Enter', ' '].includes(e.key) && e.target.closest?.('button,a,input');
  if (y === 'durdur' && O.durdu && dugmede) return;      // duraklat tuşu Enter ya da Boşluk ise odaktaki düğme çalışsın
  if (y === 'durdur') return e.preventDefault(), O.tel && !O.durdu ? kapat() : dur(!O.durdu);
  if (O.durdu || O.tel) return;
  if (y === 'onay'){
    if (dugmede) return;
    e.preventDefault();
    if (O.asama === 'sonuc') ileri(); else if (O.cekil) DUGME['m-cik'](); else if (O.sec !== null) onayla();
  } else if ('abcd'.includes(y)) isaretle('abcd'.indexOf(y));
  else if (['yari', 'tel', 'sey', 'cift'].includes(y)) joker(y);
  else if (y === 'cek') DUGME['m-cek']();
  else if (!y && '1234'.includes(e.key)) isaretle('1234'.indexOf(e.key));
});
const saglam = d => d && ['oku', 'sor', 'kilit', 'sonuc', 'bitti'].includes(d.asama) && Number.isInteger(d.i) && d.i >= 0 && d.i <= SON && KONU[d.soru?.kon] && typeof d.soru.s === 'string'
  && Array.isArray(d.soru.sik) && d.soru.sik.length === 4 && Array.isArray(d.sira) && d.sira.length === 4 && ['log', 'kes', 'kacan', 'konular', 'dost'].every(k => Array.isArray(d[k])) && Number.isFinite(d.sol) && d.jok
  && (d.asama !== 'kilit' || d.sec !== null);
function geriAl(d){
  if (!saglam(d)) return;
  O = {...yeni(), ...d, secAn:0}; if (!O.no) O.no = 'eski' + O.soru.id; if (O.asama === 'oku') O.asama = 'sor'; if (O.dost.length !== 3 || !O.dost.every(n => DOST[n])) O.dost = [0, 1, 2]; if (O.tel && O.tel.kim !== null && !DOST[O.tel.kim]) O.tel = null; if (akiyor()) O.durdu = true;
}
geriAl(yerel.get('mil.oyun', null));
Ekran.ekle('milyoner', {ciz, gir(){ if (!suruyor() && bekleyen()) geriAl(bekleyen()); secimde = suruyor(); ciz(); }, cik(){ if (O.asama === 'bitti') O = yeni(); else if (!secimde && akiyor()) dur(true); }, durum: () => O, yukle: geriAl});
}
