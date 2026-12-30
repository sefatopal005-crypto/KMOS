/* Ayarlar: tuşlar, ses, renk ve hız. Bu cihazda saklanır, değişince hemen uygulanır. */
const yerel = {
  get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)) } catch {} },
  sil(k){ try { localStorage.removeItem(k) } catch {} },
  dizi(k){ const d = this.get(k, []); return Array.isArray(d) ? d : []; }      // kayıt bozulmuşsa boş liste
};
/* Her eylem: [ad, varsayılan tuş]. yazi: oyunda harf yazıldığı için bu eylemlere harf atanamaz */
const TUSLAR = {
  genel:    {ad:'Genel', e:{durdur:['Duraklat', 'Escape']}},
  milyoner: {ad:'Milyoner', e:{a:['A şıkkı', 'a'], b:['B şıkkı', 'b'], c:['C şıkkı', 'c'], d:['D şıkkı', 'd'], onay:['Son kararım', 'Enter'], yari:['Yarı yarıya', '5'], tel:['Telefon', '6'], sey:['Seyirci', '7'], cift:['Çift cevap', '8'], cek:['Çekil', '9']}}
};
const ILK = {tema:'oto', goz:false, yazi:'normal', hareket:'tam', ses:true, ana:85, efekt:80, fon:25, paket:'klasik', tus:{}};
const SECENEK = {tema:['oto','canli','aksam','gece','sakin','kontrast'], yazi:['normal','buyuk'], hareket:['tam','az','kapali'], paket:['klasik','yumusak','retro']};
/* Kayıttan yalnızca geçerli ayarlar alınır; bozuk olanın yerine varsayılan kalır */
function ayarOku(){
  const d = yerel.get('ayar', {}), v = {...ILK, ses: yerel.get('on4.ses', true) !== false};
  if (typeof d !== 'object') return v;
  for (const k in ILK){
    const x = d[k]; if (typeof x !== typeof ILK[k] || x === null) continue;
    if (k === 'tus') v.tus = Object.fromEntries(Object.entries(x).filter(([, t]) => typeof t === 'string' && t));
    else if (SECENEK[k] ? SECENEK[k].includes(x) : typeof x !== 'number' || (x >= 0 && x <= 100)) v[k] = x;
  }
  return v;
}
const Ayar = {
  v: ayarOku(),
  dinleyen: [],
  dinle(f){ this.dinleyen.push(f); },
  koy(k, d){ this.v[k] = d; yerel.set('ayar', this.v); this.uygula(); this.dinleyen.forEach(f => f(k)); },
  uygula(){
    const r = document.documentElement.dataset, v = this.v;
    r.tema = v.tema; r.goz = v.goz ? '1' : '0'; r.yazi = v.yazi;
    r.hareket = v.hareket === 'tam' && matchMedia('(prefers-reduced-motion:reduce)').matches ? 'az' : v.hareket;
  },
  tus(o, e){ return this.v.tus[o + '.' + e] ?? TUSLAR[o].e[e][1]; },
  norm: k => k.length === 1 ? k.toLocaleLowerCase('tr') : k,
  /* Basılan tuş bu oyunda hangi eylem? */
  eylem(o, olay){
    const k = this.norm(olay.key);
    if (k === this.tus('genel', 'durdur')) return 'durdur';
    return Object.keys(TUSLAR[o].e).find(e => this.tus(o, e) === k);
  },
  tusAdi: k => ({' ':'Boşluk', Enter:'Enter', Escape:'Esc', Backspace:'Geri sil', Delete:'Delete', ArrowUp:'↑', ArrowDown:'↓', ArrowLeft:'←', ArrowRight:'→'})[k] ?? (k.length === 1 ? k.toLocaleUpperCase('tr') : k),
  /* Tuş atar; aynı oyunda kullanılıyorsa iki eylemin tuşları yer değiştirir. Hata varsa metin döner. */
  ata(o, e, ham){
    const k = this.norm(ham);
    if (['Tab','Shift','Control','Alt','AltGraph','Meta','CapsLock','Dead','Unidentified','ContextMenu'].includes(k) || /^F\d+$/.test(k)) return 'Bu tuşu tarayıcı kullanıyor, başka bir tuş seç.';
    if (TUSLAR[o].yazi?.includes(e) && /^\p{L}$/u.test(k)) return 'Bu oyunda harflerle kelime yazılıyor, harf olmayan bir tuş seç.';
    if (o === 'genel' && /^\p{L}$/u.test(k)) return 'Harfler şıklar için kullanılıyor, başka bir tuş seç.';
    if (o !== 'genel' && k === this.tus('genel', 'durdur')) return 'Bu tuş oyunu duraklatıyor. Önce “Duraklat” tuşunu değiştir ya da başka bir tuş seç.';
    const eski = this.tus(o, e), t = {...this.v.tus}, ayni = [];
    for (const oo of o === 'genel' ? Object.keys(TUSLAR) : [o]) for (const ee in TUSLAR[oo].e) if (oo + ee !== o + e && this.tus(oo, ee) === k) ayni.push([oo, ee]);
    for (const [oo, ee] of ayni){
      if (TUSLAR[oo].yazi?.includes(ee) && /^\p{L}$/u.test(eski)) return `Bu tuş “${TUSLAR[oo].e[ee][0]}” için gerekli, başka bir tuş seç.`;
      t[oo + '.' + ee] = eski;
    }
    t[o + '.' + e] = k; this.koy('tus', t);
    return ayni.length ? `“${TUSLAR[ayni[0][0]].e[ayni[0][1]][0]}” ile yer değiştirdi.` : '';
  }
};
Ayar.uygula();
// Ayar başka sekmede değiştiyse burada da değişsin, yoksa sonraki kayıt onu eskisiyle ezer
addEventListener('storage', e => { if (e.key === 'ayar'){ Ayar.v = ayarOku(); Ayar.uygula(); Ayar.dinleyen.forEach(f => f('ses')); } });
