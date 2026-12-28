/* Telefon jokerindeki dostlar. Her yüz parçalardan çizilir: ten, saç, sakal, gözlük, şapka, giysi. ruh: dusun, emin, tahmin, bilmem */
const TEN = {acik:['#F8D2B3','#E9AE88'], bugday:['#EDBB92','#D3946A'], esmer:['#CF9468','#AF7349'], koyu:['#96613F','#744527']};
/* Saç: [arkada kalan, yüzün üstüne gelen] */
const SAC = {
  kisa:['', 'M32 56C28 30 42 18 61 18s31 11 27 38c-3-9-5-14-9-18-11 3-27 2-37-3-5 5-8 11-10 21z'],
  yana:['', 'M32 56C27 28 42 16 62 17c19 0 29 13 26 39-2-9-5-15-10-20-9 0-18-3-25-9-3 9-15 13-21 29z'],
  dik:['', 'M32 54c-3-16 0-24 5-28l1-9 9 5 6-9 8 7 9-6 3 9 10 0-1 10c6 6 7 14 6 21-3-7-6-11-10-14-12 3-26 2-36-1-5 3-8 8-10 15z'],
  kivir:['M26 58a10 10 0 0 1 2-19 12 12 0 0 1 14-19 14 14 0 0 1 24-4 13 13 0 0 1 19 10 12 12 0 0 1 9 18 10 10 0 0 1-3 16z', 'M33 50a7 7 0 0 1 6-12 8 8 0 0 1 13-4 9 9 0 0 1 16-1 8 8 0 0 1 13 5 7 7 0 0 1 6 12c-5-3-8-6-11-8H45c-5 2-8 5-12 8z'],
  uzun:['M27 100c-8-22-6-84 33-84s41 62 33 84c-10 5-56 5-66 0z', 'M32 60c-2-26 10-37 28-37s30 11 28 37c-4-12-9-19-17-24-9 9-26 11-39 24z'],
  kahkul:['M27 84c-6-24-4-68 33-68s39 44 33 68c-10 4-56 4-66 0z', 'M32 57c-3-26 10-35 28-35s31 9 28 35l-4-10H36z'],
  dalga:['M25 98c-9-8 1-14-3-26-3-14 4-22 6-32 5-16 16-24 32-24s27 8 32 24c2 10 9 18 6 32-4 12 6 18-3 26-10 6-60 6-70 0z', 'M32 58c-2-24 8-36 30-36 18 0 28 12 26 36-3-10-8-17-14-21-14 4-34 2-42 21z'],
  topuz:['M48 14a12 12 0 1 1 24 0 12 12 0 0 1-24 0z', 'M32 58c-3-26 11-37 28-37s31 11 28 37c-3-12-9-19-17-23-12 6-28 6-39 23z'],
  kuyruk:['M78 26c22-4 30 20 22 40-3 9-1 16 3 22-16 2-24-12-20-30z', 'M32 57c-3-26 11-37 28-37s31 11 28 37c-3-11-8-18-14-22-14 5-31 5-42 22z'],
  kel:['', 'M31 62c-3-9-2-18 3-23 1 8 1 15 0 23zM89 62c3-9 2-18-3-23-1 8-1 15 0 23z'],
  yok:['', '']
};
const SAPKA = {
  asci:'<path d="M35 37C20 30 27 8 45 13c6-13 26-13 31 0 18-4 24 17 9 24l-1 9H36z" fill="#fff" stroke="#D5DEE8" stroke-width="2"/><path d="M36 40h48" stroke="#D5DEE8" stroke-width="2"/>',
  kasket:'<path d="M31 42c-2-20 12-29 30-29 17 0 28 9 28 25-18-5-40-4-58 4z" fill="#6B5B4B"/><path d="M27 46c12-10 30-12 46-9-10 7-28 12-46 9z" fill="#4E4136"/>',
  kaptan:'<path d="M28 32c0-14 14-21 32-21s32 7 32 21l-6 8H34z" fill="#fff"/><path d="M33 36h54v8H33z" fill="#12305F"/><path d="M34 44h52c-6 8-46 8-52 0z" fill="#0A1C3C"/><path d="M60 26v11M55 33c2 5 8 5 10 0M57 29h6" stroke="#F0B429" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
  baret:'<path d="M30 42c0-19 13-29 30-29s30 10 30 29z" fill="#FFC526"/><path d="M54 13h12v24H54z" fill="#E9A800"/><path d="M25 41h70v6H25z" rx="3" fill="#E9A800"/>',
  bere:'<path d="M28 40c-6-18 16-30 38-26 20 3 30 14 24 23-16-6-42-6-62 3z" fill="#C4314B"/><path d="M64 14l3-7" stroke="#C4314B" stroke-width="4" stroke-linecap="round"/>',
  hasir:'<path d="M38 38c0-17 8-25 22-25s22 8 22 25z" fill="#F0CF86"/><path d="M37 32h46v7H37z" fill="#D9534F"/><ellipse cx="60" cy="41" rx="42" ry="7" fill="#E5BE6C"/>',
  fotr:'<path d="M37 37c0-16 6-24 13-24 5 0 6 3 10 3s5-3 10-3c7 0 13 8 13 24z" fill="#3B3F4C"/><path d="M37 31h46v7H37z" fill="#1F222B"/><path d="M24 40c12 6 60 6 72 0-8-5-64-5-72 0z" fill="#3B3F4C"/>',
  bant:'<path d="M32 42c16-7 40-7 56 0l0 8c-16-7-40-7-56 0z" fill="#fff"/><path d="M52 38h16v7H52z" fill="#E0394B"/>',
  hemsire:'<path d="M40 27l3-14h34l3 14c-12-4-28-4-40 0z" fill="#fff" stroke="#CFDCE8" stroke-width="1.6"/><path d="M60 14v8M56 18h8" stroke="#E0394B" stroke-width="3" stroke-linecap="round"/>',
  kulaklik:'<path d="M29 58C27 28 42 13 60 13s33 15 31 45" fill="none" stroke="#20242E" stroke-width="5"/><rect x="23" y="51" width="11" height="20" rx="5.5" fill="#2F7DF0"/><rect x="86" y="51" width="11" height="20" rx="5.5" fill="#2F7DF0"/><path d="M29 70c2 12 12 16 22 15" fill="none" stroke="#20242E" stroke-width="3" stroke-linecap="round"/>',
  ortu:'<path fill-rule="evenodd" d="M60 11C32 11 21 32 24 62c2 20 3 30-5 44 24 12 58 12 82 0-8-14-7-24-5-44 3-30-8-51-36-51zm0 19c17 0 25 12 25 28 0 20-11 33-25 33S35 78 35 58c0-16 8-28 25-28z" fill="#7E57C2"/><path d="M35 58c0-16 8-28 25-28s25 12 25 28" fill="none" stroke="#5F3FA0" stroke-width="2.5"/>'
};
const SAKAL = {
  dolu:'M34 58c1 6 4 9 9 9 5 0 9-4 17-4s12 4 17 4 8-3 9-9c2 22-10 36-26 36S32 80 34 58z', kirli:'M35 62c4 6 8 6 12 5 8-3 18-3 26 0 4 1 8 1 12-5 0 18-11 30-25 30S35 80 35 62z',
  keci:'M50 84c3-4 17-4 20 0-1 9-5 13-10 13s-9-4-10-13z'
};
const yuz = (d, ruh = 'emin') => {
  const [ten, golge] = TEN[d.ten], sac = d.renk, kas = d.kas ?? sac, [arka, on] = SAC[d.sac], yukari = ruh === 'dusun' ? -2 : 0, kasY = {dusun:-3, emin:0, tahmin:-1, bilmem:-4}[ruh];
  const goz = x => `<ellipse cx="${x}" cy="58" rx="5" ry="5.6" fill="#fff"/><circle cx="${x + (ruh === 'dusun' ? 1.4 : 0)}" cy="${58.6 + yukari}" r="3.3" fill="${d.goz ?? '#3A2A20'}"/><circle cx="${x + 1.2}" cy="${57.2 + yukari}" r="1.1" fill="#fff"/>`;
  const agiz = {
    emin:'<path d="M50 76q10 11 20 0z" fill="#8E2F2F"/><path d="M52 76.4h16l-2 3H54z" fill="#fff"/>', dusun:'<ellipse cx="62" cy="79" rx="3.6" ry="2.8" fill="#8E2F2F"/>',
    tahmin:'<path d="M52 79q5-3 9 0t8-1" fill="none" stroke="#8E2F2F" stroke-width="2.8" stroke-linecap="round"/>', bilmem:'<path d="M52 81q8-6 16 0" fill="none" stroke="#8E2F2F" stroke-width="2.8" stroke-linecap="round"/>'
  }[ruh];
  return `<svg class="yuz" viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="${d.fon}"/><circle cx="60" cy="52" r="50" fill="#fff" opacity=".2"/>${arka ? `<path d="${arka}" fill="${sac}"/>` : ''}`
    + `<path d="M10 124c1-22 20-32 50-32s49 10 50 32z" fill="${d.gom}"/><path d="M49 80h22v14c0 9-22 9-22 0z" fill="${golge}"/>${d.yaka ?? ''}`
    + `<circle cx="33" cy="60" r="6.5" fill="${golge}"/><circle cx="87" cy="60" r="6.5" fill="${golge}"/><path d="M34 50c0-20 11-29 26-29s26 9 26 29c0 26-11 41-26 41S34 76 34 50z" fill="${ten}"/>`
    + `<circle cx="42" cy="70" r="5" fill="#F0705E" opacity=".22"/><circle cx="78" cy="70" r="5" fill="#F0705E" opacity=".22"/>`
    + (d.sakal ? `<path d="${SAKAL[d.sakal]}" fill="${sac}" opacity="${d.sakal === 'kirli' ? .38 : 1}"/>` : '')
    + goz(49) + goz(71) + `<g fill="none" stroke="${kas}" stroke-width="3" stroke-linecap="round" transform="translate(0 ${kasY})"><path d="M43 49q6-4 12-1"/><path d="M65 48q6-3 12 1"/></g>`
    + `<path d="M60 60q-4 8 1 8" fill="none" stroke="${golge}" stroke-width="2.6" stroke-linecap="round"/>${agiz}`
    + (d.biyik ? `<path d="M60 71c-5-3-13-1-15 5 6 1 11 0 15-2 4 2 9 3 15 2-2-6-10-8-15-5z" fill="${sac}"/>` : '')
    + (on ? `<path d="${on}" fill="${sac}"/>` : '') + (d.sapka ? SAPKA[d.sapka] : '')
    + (d.gozluk ? `<g fill="#fff" fill-opacity=".18" stroke="${d.gozluk}" stroke-width="2.6"><rect x="40" y="50" width="18" height="16" rx="7"/><rect x="62" y="50" width="18" height="16" rx="7"/><path d="M58 56h4M40 56l-6-1M80 56l6-1" fill="none"/></g>` : '')
    + '</svg>';
};
const GOMLEK = '<path d="M47 92l13 13 13-13 6 5-13 16h-12L41 97z" fill="#fff"/>', KRAVAT = GOMLEK + '<path d="M56 103h8l3 21H53z" fill="#B3263F"/>', ONLUK = '<path d="M44 93l16 31 16-31 8 3 5 28H31l5-28z" fill="#fff" opacity=".92"/>', STET = ONLUK + '<path d="M44 94c0 18 8 20 12 20M76 94c0 12-4 16-8 18" fill="none" stroke="#33445C" stroke-width="3"/><circle cx="68" cy="113" r="4" fill="#8FA3BD" stroke="#33445C" stroke-width="2"/>';
/* kon: iyi bildiği konuların kodları; bilir: rehberde görünen etiketler */
const DOST = [
  {ad:'Nuri', is:'Tarihçi', bilir:['Tarih','Coğrafya'], kon:'TC', ten:'acik', sac:'yana', renk:'#A9AFB8', biyik:1, gozluk:'#4A3B2E', gom:'#6B4F3A', yaka:KRAVAT, fon:'#C98B4E'},
  {ad:'Defne', is:'Fen öğretmeni', bilir:['Bilim','Genel kültür'], kon:'BX', ten:'acik', sac:'uzun', renk:'#4B2A1A', gozluk:'#222B3A', gom:'#2F8F83', yaka:GOMLEK, fon:'#7FD0C4'},
  {ad:'Okan', is:'Sporcu', bilir:['Spor','Sinema'], kon:'SF', ten:'esmer', sac:'dik', renk:'#1D1D1F', sakal:'kirli', sapka:'bant', gom:'#E0394B', fon:'#FFB057'},
  {ad:'Elif', is:'Kütüphaneci', bilir:['Edebiyat','Türkçe','Sanat'], kon:'EDK', ten:'acik', sac:'topuz', renk:'#A3431F', goz:'#2E6B4F', gom:'#7D4FC4', yaka:GOMLEK, fon:'#CDB4F2'},
  {ad:'Mert', is:'Yazılımcı', bilir:['Teknoloji','Matematik'], kon:'NM', ten:'bugday', sac:'yana', renk:'#2B211C', sapka:'kulaklik', gom:'#33415C', fon:'#8AB8FF'},
  {ad:'Zeynep', is:'Gezgin aşçı', bilir:['Yemek','Coğrafya'], kon:'YC', ten:'bugday', sac:'uzun', renk:'#5B3A22', sapka:'asci', gom:'#F4F6F9', yaka:'<path d="M48 93l12 9 12-9 4 5-16 10-16-10z" fill="#E0394B"/>', fon:'#FF9F80'},
  {ad:'Selin', is:'Hemşire', bilir:['Sağlık','Hayvanlar'], kon:'GH', ten:'acik', sac:'kahkul', renk:'#C98B3A', goz:'#2F6FA8', sapka:'hemsire', gom:'#3FA9A0', fon:'#A8E3DC'},
  {ad:'Kemal', is:'Emekli öğretmen', bilir:['Tarih','Edebiyat'], kon:'TE', ten:'bugday', sac:'kel', renk:'#D9DDE3', biyik:1, gozluk:'#2B2B2B', gom:'#46566E', yaka:KRAVAT, fon:'#B9C7DA'},
  {ad:'Ayla', is:'Ressam', bilir:['Sanat','Sinema'], kon:'KF', ten:'acik', sac:'kahkul', renk:'#241A2E', goz:'#4B3B8F', sapka:'bere', gom:'#F2B632', fon:'#F7A6C1'},
  {ad:'Barış', is:'Kaptan', bilir:['Coğrafya','Spor'], kon:'CS', ten:'esmer', sac:'kisa', renk:'#4A3325', sakal:'dolu', sapka:'kaptan', gom:'#12305F', yaka:GOMLEK, fon:'#5FC3E8'},
  {ad:'Derya', is:'Veteriner', bilir:['Hayvanlar','Bilim'], kon:'HB', ten:'bugday', sac:'kuyruk', renk:'#6B3A1E', goz:'#3C6E3C', gom:'#4C9A5B', yaka:STET, fon:'#B7E08A'},
  {ad:'Hasan', is:'Çiftçi', bilir:['Hayvanlar','Yemek'], kon:'HY', ten:'esmer', sac:'kisa', renk:'#5A4636', biyik:1, sapka:'kasket', gom:'#3E6FA3', yaka:'<path d="M38 94h9v30h-9zM73 94h9v30h-9z" fill="#274A70"/>', fon:'#E8C66A'},
  {ad:'Nermin', is:'Babaanne', bilir:['Yemek','Türkçe'], kon:'YD', ten:'acik', sac:'yok', renk:'#B9BEC6', sapka:'ortu', gozluk:'#8A5A2B', gom:'#8E6BD0', fon:'#F5D7A8'},
  {ad:'Can', is:'Öğrenci', bilir:['Matematik','Bilim'], kon:'MB', ten:'koyu', sac:'kivir', renk:'#1B1412', gom:'#FF7A3D', yaka:'<path d="M46 93c6 10 22 10 28 0l4 4c-8 14-28 14-36 0z" fill="#C94F17"/>', fon:'#FFE07A'},
  {ad:'Pelin', is:'Sunucu', bilir:['Genel kültür','Sinema'], kon:'XF', ten:'acik', sac:'dalga', renk:'#E2A93B', goz:'#2F6FA8', gom:'#D6336C', fon:'#9AD0F5'},
  {ad:'Tuncay', is:'Taksici', bilir:['Genel kültür','Spor'], kon:'XS', ten:'bugday', sac:'kisa', renk:'#7B7F88', sakal:'kirli', gom:'#F2C230', yaka:GOMLEK, fon:'#6F86A8'},
  {ad:'Esra', is:'Avukat', bilir:['Türkçe','Genel kültür'], kon:'DX', ten:'bugday', sac:'kahkul', renk:'#17131A', gom:'#20283A', yaka:GOMLEK, fon:'#D9A7A0'},
  {ad:'Levent', is:'Müzisyen', bilir:['Sanat','Edebiyat'], kon:'KE', ten:'acik', sac:'dalga', renk:'#3A251B', sakal:'keci', sapka:'fotr', gom:'#7A2E3A', fon:'#C9A66B'},
  {ad:'Gökçe', is:'Mühendis', bilir:['Teknoloji','Matematik'], kon:'NM', ten:'acik', sac:'uzun', renk:'#8A3F24', sapka:'baret', gom:'#FF8A2B', yaka:'<path d="M36 96h10v28H36zM74 96h10v28H74z" fill="#F6F06A"/>', fon:'#9FB8CF'},
  {ad:'Ahmet', is:'Doktor', bilir:['Sağlık','Bilim'], kon:'GB', ten:'esmer', sac:'yana', renk:'#17130F', gozluk:'#1E3A5F', gom:'#5B8DBE', yaka:STET, fon:'#BDE3F2'},
  {ad:'Melis', is:'Turist rehberi', bilir:['Tarih','Coğrafya'], kon:'TC', ten:'esmer', sac:'uzun', renk:'#2A1710', sapka:'hasir', gom:'#E9F0F6', yaka:'<path d="M46 93c5 9 23 9 28 0l4 4c-7 13-29 13-36 0z" fill="#1FA39A"/>', fon:'#FFC48A'},
  {ad:'Yusuf', is:'Gazeteci', bilir:['Genel kültür','Tarih'], kon:'XT', ten:'koyu', sac:'kisa', renk:'#15100E', sakal:'dolu', gozluk:'#C9A227', gom:'#4F6B52', yaka:GOMLEK, fon:'#A9C9A4'}
];
const EMIN = ['Bundan eminim.', 'Bunu biliyorum.', 'Hiç düşünme, bu.', 'Gözüm kapalı söylerim.', 'Kesin bu, işaretle gitsin.', 'Bunu iyi bilirim.'];
const SANIRIM = ['Emin değilim ama aklıma bu geliyor.', 'Tahminim bu, garantisi yok.', 'İçimden bu geçiyor.', 'Sanki buydu ama üstüne para koymam.', 'Yanılıyor olabilirim, bence bu.'];
const BILMEM = ['Bunu gerçekten bilmiyorum, seni yanıltmak istemem.', 'Hiç fikrim yok, kusura bakma.', 'Bu benim konum değil, bir şey diyemem.', 'Kararı sana bırakıyorum, bunu bilmiyorum.'];
/* Rehber: geçen oyunda çıkmamış, alanları birbirine benzemeyen üç kişi */
function rehber(){
  const son = yerel.dizi('mil.dost'), hepsi = karis(DOST.map((_, n) => n)), sira = [...hepsi.filter(n => !son.includes(n)), ...hepsi.filter(n => son.includes(n))], sec = [];
  for (const n of sira) if (sec.length < 3 && !sec.some(m => [...DOST[m].kon].some(k => DOST[n].kon.includes(k)))) sec.push(n);
  yerel.set('mil.dost', [...sec, ...son].slice(0, 9)); return sec;
}
