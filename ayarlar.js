/* Ayarlar ekranı */
{
const TEMA = [['oto','Cihaza göre','#1683E6','#7CD3FF','#0B1F45'], ['canli','Gündüz','#1683E6','#7CD3FF','#12B9C9'], ['aksam','Gün batımı','#F2556B','#FFA15F','#FFDB86'], ['gece','Gece','#071735','#1A4C8C','#FFF1BF'], ['sakin','Sakin','#8DBFD3','#DCEBEA','#5D9FAB'], ['kontrast','Yüksek kontrast','#000','#fff','#ffe600']];
const sec = (k, ad, secenek) => `<fieldset><legend>${ad}</legend><div class="secim" data-ayar="${k}">${secenek.map(([d, t]) => `<button data-d="${d}" aria-pressed="false">${t}</button>`).join('')}</div></fieldset>`;
const anahtar = (id, ad, alt) => `<label class="ayar"><input type="checkbox" id="${id}"><span>${ad}</span><small>${alt}</small></label>`;
const surgu = (k, ad) => `<label class="surgu" for="a-${k}"><span>${ad}</span><output id="o-${k}"></output><input type="range" id="a-${k}" min="0" max="100" step="5"></label>`;
$('a-govde').innerHTML = `
<section><h2>Renk ve görünüm</h2>
  <fieldset><legend>Renk teması</legend><div class="secim tema" data-ayar="tema">${TEMA.map(([d, t, ...r]) => `<button data-d="${d}" aria-pressed="false"><i>${r.map(x => `<u style="background:${x}"></u>`).join('')}</i>${t}</button>`).join('')}</div></fieldset>
  ${anahtar('a-goz', 'Renk körlüğüne uygun', 'Doğru ve yanlış mavi ile turuncu olur, işaret de eklenir')}
  ${sec('yazi', 'Yazı boyu', [['normal','Normal'], ['buyuk','Büyük']])}
</section>
<section><h2>Ses</h2>
  ${anahtar('a-ses', 'Sesler açık', 'Hepsini tek dokunuşla susturur')}
  ${surgu('ana', 'Ana ses')}${surgu('efekt', 'Oyun sesleri')}${surgu('fon', 'Fon müziği')}
  ${sec('paket', 'Ses tarzı', [['klasik','Klasik'], ['yumusak','Yumuşak'], ['retro','Retro']])}
  <button class="btn" id="a-dene">Sesi dene</button>
</section>
<section><h2>Hız ve hareket</h2>
  ${sec('hareket', 'Animasyonlar', [['tam','Tam'], ['az','Az'], ['kapali','Kapalı']])}
  ${anahtar('a-tek', 'Tek dokunuşla cevapla', '“Son kararın mı?” diye sormaz')}
</section>
<section class="genis"><h2>Klavye kısayolları</h2>
  <p>Değiştirmek istediğin tuşa dokun, sonra yeni tuşa bas. Bilgisayarda ya da klavye bağlı tablette işe yarar.</p>
  <p id="a-mesaj" role="status"></p>
  <div id="a-tuslar">${Object.entries(TUSLAR).map(([o, t]) => `<div><h3>${t.ad}</h3>${Object.entries(t.e).map(([e, [ad]]) => `<div class="tus"><span>${ad}</span><button data-t="${o}.${e}"></button></div>`).join('')}</div>`).join('')}</div>
  <div class="yan"><button class="btn" id="a-tusvar">Tuşları varsayılana döndür</button><button class="btn q" id="a-hepsi">Bütün ayarları sıfırla</button></div>
</section>`;
let bekleyen = null;
const mesaj = t => yaz($('a-mesaj'), t);
function ciz(){
  document.querySelectorAll('[data-ayar]').forEach(d => d.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(Ayar.v[d.dataset.ayar]) === b.dataset.d)));
  $('a-goz').checked = Ayar.v.goz; $('a-ses').checked = Ayar.v.ses; $('a-tek').checked = yerel.get('mil.tek', false);
  for (const k of ['ana', 'efekt', 'fon']){ $('a-' + k).value = Ayar.v[k]; $('a-' + k).style.setProperty('--d', Ayar.v[k] + '%'); yaz($('o-' + k), '%' + Ayar.v[k]); }
  document.querySelectorAll('[data-t]').forEach(b => { const [o, e] = b.dataset.t.split('.'), bu = bekleyen === b.dataset.t; yaz(b, bu ? 'Tuşa bas…' : Ayar.tusAdi(Ayar.tus(o, e))); sinif(b, bu ? 'bekle' : ''); });
}
const dene = () => tone([523,0,.14],[659,.12,.14],[784,.24,.14],[1047,.36,.4]);
$('a-govde').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const g = b.closest('[data-ayar]');
  if (g){ Ayar.koy(g.dataset.ayar, b.dataset.d); if (g.dataset.ayar === 'paket') dene(); }
  else if (b.dataset.t){ bekleyen = bekleyen === b.dataset.t ? null : b.dataset.t; mesaj(bekleyen ? 'Yeni tuşa bas. Vazgeçmek için aynı düğmeye yeniden dokun.' : ''); }
  else if (b.id === 'a-dene') dene();
  else if (b.id === 'a-tusvar'){ bekleyen = null; Ayar.koy('tus', {}); mesaj('Bütün tuşlar varsayılana döndü.'); }
  else if (b.id === 'a-hepsi'){ bekleyen = null; for (const k in ILK) Ayar.koy(k, ILK[k]); yerel.set('mil.tek', false); dispatchEvent(new Event('mil-tek')); mesaj('Bütün ayarlar sıfırlandı. Rekorların ve gördüğün sorular duruyor.'); }
  ciz();
});
$('a-goz').onchange = e => { Ayar.koy('goz', e.target.checked); ciz(); };
$('a-ses').onchange = e => { Ayar.koy('ses', e.target.checked); dene(); };
$('a-tek').onchange = e => { yerel.set('mil.tek', e.target.checked); dispatchEvent(new Event('mil-tek')); };
for (const k of ['ana', 'efekt', 'fon']){ $('a-' + k).oninput = e => { Ayar.koy(k, +e.target.value); ciz(); }; $('a-' + k).onchange = () => { if (k !== 'fon') tone([660,0,.12],[880,.1,.18]); else { Ses.fon(null); Ses.fon('milyoner'); clearTimeout(ciz.z); ciz.z = setTimeout(() => { if (Ekran.simdi === 'ayarlar') Ses.fon(null); }, 4000); } }; }
document.addEventListener('keydown', e => {
  if (Ekran.simdi !== 'ayarlar' || !bekleyen) return;
  if (['Shift', 'Control', 'Alt', 'AltGraph', 'Meta'].includes(e.key)) return;
  e.preventDefault(); e.stopPropagation();
  const [o, y] = bekleyen.split('.'), s = Ayar.ata(o, y, e.key), oldu = Ayar.tus(o, y) === Ayar.norm(e.key);
  if (oldu) bekleyen = null; mesaj(s || `“${TUSLAR[o].e[y][0]}” artık ${Ayar.tusAdi(Ayar.norm(e.key))} tuşunda.`); ciz();
}, true);
Ekran.ekle('ayarlar', {ciz, cik(){ bekleyen = null; mesaj(''); }});
}
