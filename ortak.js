/* Ortak parçalar: kısa yollar, ses, kalıcı kayıt, ekran geçişi */
const $ = id => document.getElementById(id);
const up = s => s.toLocaleUpperCase('tr'), num = n => n.toLocaleString('tr').replace('-', '−');
const esc = s => s.replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const rnd = n => Math.floor(Math.random() * n), biri = a => a[rnd(a.length)];
const karis = a => { for (let i = a.length - 1; i > 0; i--){ const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* Yalnızca gerçekten değişen yazıya ve sınıfa dokunur */
const yaz = (e, t) => { if (e.textContent !== t) e.textContent = t; };
const sinif = (e, c) => { if (e.className !== c) e.className = c; };

/* ---- Ses motoru ----
   Bütün sesler burada üretilir, dosya indirilmez. Yol: nota → süzgeç → efekt/fon düzeyi → ana düzey → sıkıştırıcı.
   Sıkıştırıcı üst üste binen seslerin çatlamasını, yumuşak başlangıç da tık sesini önler. */
const PAKET = {
  klasik:  {tur:null,       ust:.16, kes:5200, uz:1,    guc:1},
  yumusak: {tur:'sine',     ust:.1,  kes:1900, uz:1.5,  guc:1.25},
  retro:   {tur:'square',   ust:0,   kes:3400, uz:.75,  guc:.42}
};
/* Fon ezgileri bu oyun için yazıldı: her satır bir ölçü, [bas, arpej notaları] */
const EZGI = {
  milyoner: {hiz:76,  tur:'sine',     o:[[55,[220,262,330,262]], [55,[220,247,330,247]], [44,[175,220,262,220]], [41,[165,208,247,208]]]}
};
const Ses = {
  ac: null, d: null, calan: null, zaman: 0,
  get acik(){ return Ayar.v.ses; },
  kur(){
    if (this.ac) return this.ac;
    const c = this.ac = new AudioContext({latencyHint:'interactive'}), g = () => { const n = c.createGain(); n.gain.value = 0; return n; };
    const sik = c.createDynamicsCompressor(); sik.threshold.value = -16; sik.ratio.value = 5; sik.attack.value = .004; sik.release.value = .16;
    this.d = {ana:g(), efekt:g(), fon:g()};
    this.d.efekt.connect(this.d.ana); this.d.fon.connect(this.d.ana); // Son durak: tepe hiçbir zaman sınırı aşmaz, yüksek sesler çatlamadan yumuşar
    const on = c.createGain(), uc = c.createWaveShaper(); on.gain.value = .5;
    uc.curve = Float32Array.from({length:2049}, (_, i) => { const x = (i / 1024 - 1) * 2, a = Math.abs(x); return a < .5 ? x : Math.sign(x) * (.5 + .45 * Math.tanh((a - .5) / .45)); });
    this.d.ana.connect(sik).connect(on).connect(uc).connect(c.destination);
    this.duzey(); return c;
  },
  duzey(){
    if (!this.d) return;
    const v = Ayar.v, t = this.ac.currentTime, k = x => (x / 100) ** 2;      // kulak karesel duyar
    this.d.ana.gain.setTargetAtTime(v.ses ? k(v.ana) * 1.3 : 0, t, .02); this.d.efekt.gain.setTargetAtTime(k(v.efekt) * 1.4, t, .02); this.d.fon.gain.setTargetAtTime(k(v.fon) * 1.2, t, .05);
  },
  nota(f, t, sure, tur, guc, yol){
    const c = this.ac, p = PAKET[Ayar.v.paket], g = c.createGain(), s = c.createBiquadFilter(); sure *= p.uz;
    s.type = 'lowpass'; s.frequency.setValueAtTime(p.kes, t); s.frequency.exponentialRampToValueAtTime(p.kes * .45, t + sure);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(guc * p.guc, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + sure);
    s.connect(g).connect(yol);
    [[1, 1], ...(p.ust ? [[2, p.ust]] : [])].forEach(([kat, pay]) => {
      const o = c.createOscillator(), h = c.createGain(); o.type = p.tur ?? tur; o.frequency.value = f * kat; h.gain.value = pay;
      o.connect(h).connect(s); o.start(t); o.stop(t + sure + .02); if (kat === 1) o.onended = () => { s.disconnect(); g.disconnect(); };
    });
  },
  cal(...notalar){
    if (!this.acik || !Ayar.v.ana || !Ayar.v.efekt) return;
    try { const c = this.kur(); if (c.state === 'suspended') c.resume(); notalar.forEach(([f, at, d, tur = 'triangle']) => this.nota(f, c.currentTime + at, d, tur, .2, this.d.efekt)); } catch {}
  },
  /* Fon müziği yalnızca oyun akarken çalar */
  fon(ad){
    if (ad === this.calan) return;
    this.calan = ad; clearTimeout(this.zaman);
    if (this.d){      // önceden sıraya konmuş notalar da sussun: eski yolu kıs, yenisini aç
      const e = this.d.fon, c = this.ac; e.gain.setTargetAtTime(0, c.currentTime, .06); setTimeout(() => e.disconnect(), 500);
      this.d.fon = c.createGain(); this.d.fon.gain.value = 0; this.d.fon.connect(this.d.ana); this.duzey();
    }
    if (!ad) return;
    let i = 0, sonra = 0;
    const olcu = () => {
      if (this.calan !== ad) return;
      const e = EZGI[ad], vurus = 60 / e.hiz;
      if (this.acik && Ayar.v.fon && Ayar.v.ana) try {
        const c = this.kur(); if (c.state === 'suspended') c.resume();
        const t = Math.max(c.currentTime + .05, sonra), [bas, arp] = e.o[i++ % e.o.length];
        this.nota(bas, t, vurus * 1.8, 'sine', .3, this.d.fon); this.nota(bas, t + vurus * 2, vurus * 1.6, 'sine', .22, this.d.fon);
        for (let k = 0; k < 8; k++) this.nota(arp[k % 4] * (k > 5 ? 2 : 1), t + k * vurus / 2, vurus * .8, e.tur, k % 4 ? .07 : .1, this.d.fon);
        sonra = t + vurus * 4;
      } catch {}
      this.zaman = setTimeout(olcu, vurus * 4000 - 40);
    };
    olcu();
  },
  ciz(){
    document.querySelectorAll('[data-ses]').forEach(b => {
      b.innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="${this.acik ? 'M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10' : 'M16 10l4.5 4.5M20.5 10L16 14.5'}"/></svg>`;
      b.setAttribute('aria-pressed', this.acik);
    });
  }
};
const tone = (...n) => Ses.cal(...n);
Ayar.dinle(k => { Ses.duzey(); if (k === 'ses') Ses.ciz(); });

/* ---- Kalıcı kayıt ----
   Her oyun kendi kaydını tutar: gor (görülen sorular), rekor ve tur. Cihazda saklanır; oturum açıksa kişinin
   kendi belgesiyle cihazlar arasında birleşir. tur: oyuncu soruları sıfırlarsa artar, eski kayıt geri dönmez. */
const kisi = (async () => {
  try {
    const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]);
    const id = db && user && await user.id();
    return id ? {db, id} : null;
  } catch { return null; }
})();
const sinir = new Promise(f => setTimeout(f, window.claude?.use ? 2500 : 0));      // hesabı en çok bu kadar bekle, sayfa açılışından sayılır
const temiz = d => ({
  tur: Number.isInteger(d.tur) && d.tur > 0 ? d.tur : 0, rekor: Number.isFinite(d.rekor) ? d.rekor : null, bulunan: Number.isInteger(d.bulunan) && d.bulunan > 0 ? d.bulunan : 0,
  sorulan: Array.isArray(d.sorulan) ? d.sorulan.filter(x => typeof x === 'string' || typeof x === 'number') : []
});
function Kayit(on, belge, degisti){
  const ALAN = ['sorulan', 'rekor', 'tur', 'bulunan'], oku = () => temiz(Object.fromEntries(ALAN.map(a => [a, yerel.get(on + a, null)])));
  const k = {gor: new Set(), rekor: null, tur: 0, bulunan: 0};
  let bulut = null, canli = false, mesgul = false, kirli = false, zaman = 0, hata = 0;
  /* Başka kayıtla birleş: yeni tur eskisini siler, aynı turda görülenler toplanır, rekorun büyüğü kalır */
  function kat(d){
    if (d.tur > k.tur){ k.tur = d.tur; k.gor = new Set(d.sorulan); } else if (d.tur === k.tur) d.sorulan.forEach(w => k.gor.add(w));
    if (d.rekor !== null && (k.rekor === null || d.rekor > k.rekor)) k.rekor = d.rekor;
    if (d.bulunan > k.bulunan) k.bulunan = d.bulunan;
  }
  kat(oku());
  // Yazmadan önce cihazdaki kayıtla birleşir: oyun iki sekmede açıksa biri ötekinin gördüklerini silmez
  const kaydet = () => { kat(oku()); yerel.set(on + 'sorulan', [...k.gor]); yerel.set(on + 'rekor', k.rekor); yerel.set(on + 'tur', k.tur); if (k.bulunan) yerel.set(on + 'bulunan', k.bulunan); };
  addEventListener('storage', e => { if (ALAN.some(a => e.key === on + a)){ kat(oku()); degisti(); } });
  async function gonder(){
    if (!bulut || !canli || mesgul) return;
    mesgul = true;
    while (kirli){
      kirli = false;
      try { await bulut.set({tur: k.tur, sorulan: [...k.gor], rekor: k.rekor, ...(k.bulunan ? {bulunan: k.bulunan} : {})}); hata = 0; }
      catch { kirli = true; clearTimeout(zaman); zaman = setTimeout(gonder, Math.min(60000, 3000 * 2 ** hata++)); break }      // giderek seyrekleşerek yeniden dener
    }
    mesgul = false;
  }
  function birles(ham){
    const d = temiz(ham); kat(d); kaydet(); degisti();
    return d.tur < k.tur || k.gor.size > d.sorulan.length || k.rekor !== d.rekor || k.bulunan > d.bulunan;
  }
  // cihaza hemen yazılır; hesaba ise art arda sorular birleştirilip tek seferde gönderilir
  k.kaydet = () => { kaydet(); kirli = true; clearTimeout(zaman); zaman = setTimeout(gonder, 1500); };
  k.bosalt = () => { if (kirli){ clearTimeout(zaman); gonder(); } };
  k.sifirla = () => { k.gor = new Set(); k.tur++; k.kaydet(); k.bosalt(); };
  for (const o of ['visibilitychange', 'pagehide']) addEventListener(o, () => { if (o === 'pagehide' || document.hidden) k.bosalt(); }, true);
  addEventListener('online', () => k.bosalt());
  const dinle = n => new Promise(tamam => {
    const olmadi = () => { tamam(); if (n < 6) setTimeout(() => dinle(n + 1), Math.min(60000, 4000 * 2 ** n)); };
    try {
      bulut.onSnapshot(s => {
        const ileri = birles((s.exists && s.data()) || {});
        if (s.metadata?.fromCache) return;      // sunucudan yanıt gelmeden üzerine yazma
        canli = true; if (ileri && !mesgul){ kirli = true; gonder(); }
        tamam();
      }, olmadi);
    } catch { olmadi(); }
  });
  const bagli = kisi.then(b => { if (!b) return; try { bulut = b.db.doc(`data/users/${b.id}/${belge}`); } catch { return; } return dinle(0); });
  k.hazir = () => Promise.race([bagli, sinir]);
  return k;
}

/* Saat yalnızca oyun akarken çalışır; duraklatınca ve başka ekranda tamamen durur. muzik: fon müziği sürsün mü */
function Nabiz(oyun, ms, f){
  let id = 0, son = 0;
  return (ac, muzik = ac) => {
    if (Ekran.simdi === oyun) Ses.fon(muzik && !document.hidden ? oyun : null);
    if (ac && !id){ son = performance.now(); id = setInterval(() => { const n = performance.now(), dt = n - son; son = n; f(dt); }, ms); }
    else if (!ac && id){ clearInterval(id); id = 0; }
  };
}

/* ---- Ekranlar ----
   Oyunların dosyaları ilk açılışı yavaşlatmasın diye ihtiyaç olunca, boş zamanda da önceden yüklenir. */
const PARCA = {milyoner:['milyoner-sorular.js', 'cikmis-sorular.js', 'dostlar.js', 'milyoner.js'], ayarlar:['ayarlar.js']};
const betikler = {};
const betik = src => betikler[src] ??= new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok; s.onerror = () => { delete betikler[src]; s.remove(); no(); }; document.head.append(s);
});
const yukle = ad => Promise.all(PARCA[ad].map(betik));      // hepsi aynı anda iner, sırayla çalışır (async = false)
/* Ekrana sığdırma: içerik ekranın altına taşarsa düzen kademe kademe sıkışır, hiçbir yazı aşağıda kalmaz.
   kim: aynı kaldıkça kademe geri açılmaz, ekran zıplamaz. Kademelerin görünüşü stil.css'te, data-sik ile. */
const tasma = () => document.documentElement.scrollHeight - innerHeight;
const Sigdir = {
  kim:new Map(), genis:matchMedia('(min-width:701px) and (min-height:641px)'),
  yap(e, kim, son){
    if (!e || e.hidden || !e.offsetParent || (!this.genis.matches && e.querySelector('.nasil[open]'))) return;      // kurallar açıkken sayfa kayabilir
    if (this.kim.get(e) !== kim){ this.kim.set(e, kim); e.dataset.sik = 0; }
    const sik = () => { while (+e.dataset.sik < son && tasma() > 1) e.dataset.sik = +e.dataset.sik + 1; };
    sik(); const k = e.classList.contains('giris') && e.querySelector('.nasil[open]');
    if (k && tasma() > 1){ k.open = false; e.dataset.sik = 0; sik(); }      // geniş ekranda da sığmıyorsa kurallar kapanır
  },
  ac(){ document.querySelectorAll('details.nasil').forEach(d => { d.open = this.genis.matches; }); },      // geniş ekranda açık, telefonda kapalı
  bastan(){ this.kim.clear(); const o = Ekran.oyun[Ekran.simdi]; o?.ciz?.call(o); }
};
Sigdir.ac(); Sigdir.genis.addEventListener('change', () => Sigdir.ac());
addEventListener('resize', () => Sigdir.bastan()); Ayar.dinle(() => Sigdir.bastan()); document.fonts?.ready.then(() => Sigdir.bastan());

const Ekran = {
  simdi: 'milyoner', onceki: 'milyoner', acildi: false, oyun: {},
  ekle(ad, o){ this.oyun[ad] = o; },
  goster(){
    const ad = location.hash.slice(1), yeni = PARCA[ad] ? ad : 'milyoner';
    if (this.acildi && yeni === this.simdi) return;
    this.acildi = true;
    if (yeni !== this.simdi){ this.oyun[this.simdi]?.cik?.(); Ses.fon(null); this.onceki = this.simdi; }
    this.simdi = yeni; document.body.dataset.ekran = yeni;
    document.querySelectorAll('.ekran').forEach(e => e.hidden = e.id !== yeni);
    delete document.body.dataset.yuk;      // önceki ekranın yükleme ya da hata perdesi burada kalmasın
    document.querySelectorAll('.giris .nasil').forEach(d => { d.open = Sigdir.genis.matches; });
    const gir = () => { const o = this.oyun[yeni]; (o.gir ?? o.ciz)?.call(o); };      // gir: ekrana girişte ayrıca yapılacaklar
    if (this.oyun[yeni]) gir();
    else if (PARCA[yeni]){
      setTimeout(() => { if (this.simdi === yeni && !this.oyun[yeni] && !document.body.dataset.yuk) document.body.dataset.yuk = '1'; }, 2500);      // giriş hemen görünür, perde yalnızca ağ çok yavaşsa iner
      yukle(yeni).then(() => { if (this.simdi === yeni){ delete document.body.dataset.yuk; gir(); } }, () => { if (this.simdi === yeni) document.body.dataset.yuk = 'hata'; });
    }
    scrollTo(0, 0);
  }
};

/* Açılış; sayfa güncellenirse yarım kalan oyunlar duraklatılmış olarak geri gelir */
function baslat(){
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => Object.fromEntries(Object.entries(Ekran.oyun).filter(([, o]) => o.durum).map(([a, o]) => [a, o.durum()])));
  document.querySelectorAll('[data-sahne]').forEach(e => e.innerHTML = SAHNE[e.dataset.sahne]());
  document.querySelectorAll('[data-ses]').forEach(b => b.onclick = () => { Ayar.koy('ses', !Ayar.v.ses); tone([660,0,.12]); });
  Ses.ciz(); addEventListener('hashchange', () => Ekran.goster()); Ekran.goster();
  // Fareyle basılan oyun düğmesi klavye odağını almasın: sonraki Boşluk ya da Enter oyuna gitsin
  document.addEventListener('mousedown', e => { if (e.target.closest?.('#m-oyun button')) e.preventDefault(); });
  // Tarayıcının hashchange haberini beklemeden, dokunulduğu anda geç
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href^="#"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); location.hash = a.hasAttribute('data-don') ? Ekran.onceki : a.getAttribute('href'); Ekran.goster();
  });
  const geri = async d => {
    for (const ad in PARCA) if (d?.[ad]){ await yukle(ad); Ekran.oyun[ad].yukle(d[ad]); if (Ekran.simdi === ad) Ekran.oyun[ad].ciz(); }
  };
  hot?.ready ? hot.ready(geri) : geri(hot?.data ?? {});
  // Boş zamanda oyunları önceden hazırla, ilk dokunuşta beklemesin
  const bos = f => (window.requestIdleCallback ?? (g => setTimeout(g, 400)))(f, {timeout: 3000});
  const sirayla = ([ad, ...kalan]) => ad && yukle(ad).then(() => { bos(() => sirayla(kalan)); }, () => {});
  $('yuk-yine').onclick = () => { Ekran.acildi = false; Ekran.goster(); };
  addEventListener('load', () => bos(() => sirayla(Object.keys(PARCA))));
}
