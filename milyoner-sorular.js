// Milyoner soru havuzu. Her satır: numara|seviye(1-15)|konu|soru|doğru|yanlış|yanlış|yanlış
// Konular: T tarih, C coğrafya, B bilim, E edebiyat, D Türkçe, G sağlık, X genel kültür, S spor, K sanat, Y yemek, H hayvanlar, N teknoloji, M matematik, F sinema.
// Yeni sorular sona yeni numarayla eklenir; numaralar değiştirilmez.
const MSORULAR = `
1|1|B|Arıların ürettiği tatlı besin hangisidir?|Bal|Pekmez|Reçel|Lokum
2|1|G|İnsanlar hangi organıyla işitir?|Kulak|Burun|Göz|Dil
3|1|C|Türkiye’nin başkenti neresidir?|Ankara|İstanbul|İzmir|Bursa
4|1|B|Bir haftada kaç gün vardır?|7|5|6|8
5|1|D|“Damlaya damlaya ... olur.” Atasözünde boşluğa hangisi gelir?|göl|dağ|sel|buz
6|1|B|Hangisi yumurtlayan bir hayvandır?|Tavuk|İnek|Kedi|Koyun
7|1|D|Alfabemizin ilk harfi hangisidir?|A|B|E|Z
8|1|B|Trafik ışığında “dur” anlamına gelen renk hangisidir?|Kırmızı|Yeşil|Mavi|Beyaz
9|1|K|Hangisi tokmakla çalınan bir çalgıdır?|Davul|Keman|Flüt|Gitar
10|1|S|Futbolda kaleyi koruyan oyuncuya ne denir?|Kaleci|Santrfor|Hakem|Stoper
11|1|B|Suyun donmuş hâline ne ad verilir?|Buz|Buhar|Çiy|Sis
12|1|D|“Siyah” sözcüğünün zıt anlamlısı hangisidir?|Beyaz|Kara|Gri|Koyu
13|1|B|Yağmurdan korunmak için hangisi kullanılır?|Şemsiye|Yelpaze|Gözlük|Eldiven
14|1|D|“Ayağını ... göre uzat.” Atasözünde boşluğa hangisi gelir?|yorganına|yatağına|yastığına|boyuna
15|1|B|Yavrusuna “kuzu” denilen hayvan hangisidir?|Koyun|İnek|At|Deve
16|1|B|Ekmeğin temel malzemesi hangisidir?|Un|Şeker|Pirinç|Mercimek
17|1|C|Güneş hangi yönden doğar?|Doğu|Batı|Kuzey|Güney
18|1|T|23 Nisan’da hangi bayram kutlanır?|Çocuk Bayramı|Zafer Bayramı|Cumhuriyet Bayramı|Ramazan Bayramı
19|1|K|Nasrettin Hoca hangi hayvana ters binmesiyle bilinir?|Eşek|At|Deve|Öküz
20|1|B|Hangisi bir meyvedir?|Elma|Ispanak|Pırasa|Lahana
21|1|B|Bir yılda kaç mevsim vardır?|4|2|3|6
22|1|D|“Komşu komşunun ... muhtaçtır.” Atasözünde boşluğa hangisi gelir?|külüne|ekmeğine|suyuna|tuzuna
23|1|S|Basketbolda sayı yapmak için top nereye atılır?|Potaya|Kaleye|Duvara|Çukura
24|1|G|Bir elde kaç parmak bulunur?|5|4|6|10
25|1|B|Örümcek avını yakalamak için ne örer?|Ağ|Sepet|Halat|Kazak
26|1|D|“Büyük” sözcüğünün zıt anlamlısı hangisidir?|Küçük|İri|Kocaman|Geniş
27|1|K|Pamuk Prenses masalında kaç cüce vardır?|7|3|5|12
28|1|K|Kırmızı Başlıklı Kız ormanda hangi hayvanla karşılaşır?|Kurt|Ayı|Tilki|Aslan
29|1|B|Havuç en çok hangi renkte bilinir?|Turuncu|Mavi|Siyah|Pembe
30|1|T|Türkiye Cumhuriyeti’nin kurucusu kimdir?|Mustafa Kemal Atatürk|Fatih Sultan Mehmet|Mimar Sinan|Mehmet Akif Ersoy
31|1|G|Diş temizliğinde hangisi kullanılır?|Diş fırçası|Tarak|Törpü|Cetvel
32|1|B|İnek hangisini üretir?|Süt|Yumurta|Bal|İpek
33|1|D|“Sakla samanı, gelir ...” Atasözü nasıl tamamlanır?|zamanı|yazı|sahibi|dumanı
34|1|S|Futbol maçını yöneten kişiye ne denir?|Hakem|Antrenör|Kaptan|Spiker
35|1|K|Ali Baba masalında mağarayı açan söz hangisidir?|Açıl susam açıl|Hokus pokus|Abrakadabra|Bir varmış bir yokmuş
36|1|B|Hangisi bir ulaşım aracıdır?|Tren|Masa|Buzdolabı|Halı
37|1|M|Bir düzinede kaç adet vardır?|12|10|6|20
38|1|C|Dünya’nın uydusu hangisidir?|Ay|Güneş|Mars|Venüs
39|1|B|Kedinin çıkardığı sese ne denir?|Miyavlama|Havlama|Kişneme|Meleme
40|1|B|Yangını söndürmek kimin görevidir?|İtfaiyeci|Postacı|Terzi|Berber
41|1|E|Bir kitabı yazan kişiye ne denir?|Yazar|Okur|Ressam|Kuyumcu
42|1|D|Hangisi bir renk adıdır?|Lacivert|Dikdörtgen|Perşembe|Kilogram
43|1|B|Elektrikler kesilince ışık için hangisi yakılır?|Mum|Ütü|Sabun|Battaniye
44|1|B|Ayakkabıdan önce ayağa ne giyilir?|Çorap|Eldiven|Kravat|Şapka
45|1|C|Nehrin iki yakasını birbirine bağlayan yapı hangisidir?|Köprü|Kule|Kale|Fener
46|1|G|Doktorun yazdığı ilaç nereden alınır?|Eczane|Fırın|Kasap|Manav
47|1|S|Yüzme sporu nerede yapılır?|Havuzda|Ringde|Kortta|Minderde
48|1|D|“Bir elin nesi var, iki elin ... var.” Boşluğa hangisi gelir?|sesi|gücü|işi|yüzü
49|1|B|Kışın gökten düşen beyaz taneler hangisidir?|Kar|Kum|Toz|Un
50|1|K|Noel Baba’nın kızağını hangi hayvanlar çeker?|Ren geyikleri|Atlar|Köpekler|Develer
51|1|T|Cumhuriyet Bayramı hangi ayda kutlanır?|Ekim|Nisan|Mayıs|Ağustos
52|1|B|Bir gün kaç saattir?|24|12|20|30
53|1|B|Hangisi bir kümes hayvanıdır?|Hindi|Keçi|Tavşan|Eşek
54|1|K|Pinokyo yalan söyleyince neresi uzar?|Burnu|Kulağı|Parmağı|Saçı
55|1|D|“Gülme komşuna, gelir ...” Atasözü nasıl tamamlanır?|başına|evine|yanına|karşına
56|1|B|Limonun tadı nasıldır?|Ekşi|Tatlı|Tuzlu|Acı
57|1|B|Buzdolabı ne işe yarar?|Yiyecekleri soğutur|Çamaşır yıkar|Halı süpürür|Odayı ısıtır
58|1|C|Haritalarda denizler genellikle hangi renkle gösterilir?|Mavi|Kırmızı|Sarı|Siyah
59|1|B|Hangisi uçabilen bir hayvandır?|Kartal|Fil|Köpek balığı|Kaplumbağa
60|1|B|Hangisi bir kuru yemiştir?|Fındık|Pirinç|Mercimek|Patates
61|1|B|Görüntümüzü yansıtan eşya hangisidir?|Ayna|Perde|Halı|Kapı
62|1|B|Peynir hangisinden yapılır?|Süt|Un|Yumurta|Zeytin
63|2|B|Dünya hangi gök cisminin çevresinde döner?|Güneş|Ay|Mars|Jüpiter
64|2|C|Eyfel Kulesi hangi şehirdedir?|Paris|Londra|Roma|Berlin
65|2|C|Firavunların piramitleriyle ünlü ülke hangisidir?|Mısır|Norveç|Brezilya|Kanada
66|2|T|İstanbul’u 1453’te fetheden padişah kimdir?|Fatih Sultan Mehmet|Yavuz Sultan Selim|Kanuni Sultan Süleyman|Osman Gazi
67|2|S|Bir futbol takımı sahaya kaç kişiyle çıkar?|11|9|10|12
68|2|B|Suyun kimyasal formülü hangisidir?|H₂O|CO₂|O₂|NaCl
69|2|E|İstiklal Marşı’nın şairi kimdir?|Mehmet Akif Ersoy|Nâzım Hikmet|Orhan Veli Kanık|Yahya Kemal Beyatlı
70|2|C|Baklavasıyla ünlü ilimiz hangisidir?|Gaziantep|Edirne|Rize|Muğla
71|2|C|Çay üretimiyle tanınan ilimiz hangisidir?|Rize|Konya|Şanlıurfa|Ankara
72|2|G|Vücutta kanı pompalayan organ hangisidir?|Kalp|Karaciğer|Böbrek|Mide
73|2|C|Mevlânâ Müzesi hangi ildedir?|Konya|Bursa|Sivas|Kayseri
74|2|C|Penguenlerin yaşadığı, buzlarla kaplı kıta hangisidir?|Antarktika|Avrupa|Asya|Afrika
75|2|K|Keman hangi araçla çalınır?|Yay|Tokmak|Çekiç|Baget
76|2|S|Hangi sporda raket kullanılır?|Tenis|Güreş|Yüzme|Halter
77|2|D|“Ak akçe ... gün içindir.” Atasözünde boşluğa hangisi gelir?|kara|son|iyi|bayram
78|2|D|“Dost ... günde belli olur.” Atasözünde boşluğa hangisi gelir?|kara|güzel|uzun|yeni
79|2|T|30 Ağustos’ta hangi bayram kutlanır?|Zafer Bayramı|Cumhuriyet Bayramı|Çocuk Bayramı|Gençlik ve Spor Bayramı
80|2|T|Atatürk’ün annesinin adı nedir?|Zübeyde|Makbule|Latife|Halide
81|2|B|Tırtıl büyüyünce hangisine dönüşür?|Kelebek|Arı|Örümcek|Çekirge
82|2|C|Hollanda hangi çiçekle ünlüdür?|Lale|Gül|Papatya|Orkide
83|2|C|Kapadokya’da hangi araçla yapılan turlar ünlüdür?|Sıcak hava balonu|Denizaltı|Tramvay|Yelkenli
84|2|K|Külkedisi baloda hangi eşyasını düşürür?|Ayakkabısını|Kolyesini|Eldivenini|Tacını
85|2|K|Mickey Mouse hangi hayvandır?|Fare|Ördek|Köpek|Kedi
86|2|S|Olimpiyat bayrağında kaç halka vardır?|5|4|6|7
87|2|S|Satrançta “L” biçiminde hareket eden taş hangisidir?|At|Fil|Kale|Vezir
88|2|B|Termometre neyi ölçer?|Sıcaklığı|Ağırlığı|Uzunluğu|Basıncı
89|2|B|Gökkuşağında kaç renk sayılır?|7|5|6|9
90|2|C|Japonya’nın başkenti neresidir?|Tokyo|Pekin|Seul|Bangkok
91|2|C|İtalya’nın başkenti neresidir?|Roma|Milano|Venedik|Napoli
92|2|B|Pamuk hangisinin üretiminde kullanılır?|Kumaş|Cam|Çelik|Benzin
93|2|B|Devenin sırtındaki çıkıntıya ne denir?|Hörgüç|Boynuz|Yele|Hortum
94|2|B|Filin uzun burnuna ne ad verilir?|Hortum|Hörgüç|Gaga|Pençe
95|2|D|“Kitap” sözcüğü kaç hecelidir?|2|1|3|4
96|2|D|Biten bir cümlenin sonuna hangisi konur?|Nokta|Virgül|Kesme işareti|Kısa çizgi
97|2|T|Topkapı Sarayı hangi şehirdedir?|İstanbul|Edirne|Bursa|Ankara
98|2|C|Anıtkabir hangi ildedir?|Ankara|İstanbul|Samsun|Sivas
99|2|C|Kız Kulesi hangi ildedir?|İstanbul|İzmir|Antalya|Çanakkale
100|2|B|Fotosentez yapan canlılar hangileridir?|Bitkiler|Balıklar|Kuşlar|Böcekler
101|2|B|Hangisi bir sürüngendir?|Yılan|Kurbağa|Yarasa|Penguen
102|2|B|Boyu en uzun kara hayvanı hangisidir?|Zürafa|Fil|Deve|Gergedan
103|2|B|Kutup ayısının kürkü hangi renk görünür?|Beyaz|Siyah|Kahverengi|Gri
104|2|K|Gölge oyununda Karagöz’ün arkadaşı kimdir?|Hacivat|Nasrettin|Keloğlan|İbiş
105|2|K|Barış Manço hangi sanat dalıyla tanınır?|Müzik|Resim|Heykel|Bale
106|2|S|Boks maçı nerede yapılır?|Ringde|Havuzda|Kortta|Pistte
107|2|S|Galatasaray’ın renkleri hangileridir?|Sarı-kırmızı|Sarı-lacivert|Siyah-beyaz|Bordo-mavi
108|2|S|Kırkpınar’da hangi spor yapılır?|Yağlı güreş|Cirit|Okçuluk|Boks
109|2|B|Evde para biriktirmek için kullanılan kap hangisidir?|Kumbara|Sürahi|Vazo|Tepsi
110|2|M|Bir üçgenin kaç kenarı vardır?|3|4|5|6
111|2|C|Ege Denizi Türkiye’nin hangi yönündedir?|Batısında|Doğusunda|Kuzeyinde|Güneyinde
112|2|C|Karadeniz Türkiye’nin hangi yönündedir?|Kuzeyinde|Güneyinde|Batısında|Doğusunda
113|2|B|Yavrusuna “buzağı” denilen hayvan hangisidir?|İnek|At|Koyun|Deve
114|2|T|Atatürk 19 Mayıs 1919’da hangi şehre çıkmıştır?|Samsun|Trabzon|Sinop|Ordu
115|2|B|Bir saat kaç dakikadır?|60|30|90|100
116|2|S|Formula 1 hangi araçlarla yapılan yarıştır?|Otomobil|Bisiklet|Yelkenli|Motosiklet
117|2|S|Muhammed Ali hangi sporun efsanesidir?|Boks|Basketbol|Tenis|Atletizm
118|2|K|Piyanonun tuşları hangi renklerdedir?|Siyah ve beyaz|Kırmızı ve sarı|Mavi ve beyaz|Yeşil ve siyah
119|2|C|Venedik neyle ünlüdür?|Kanalları ve gondolları|Çölü|Piramitleri|Yanardağı
120|2|D|“Ağaç yaşken ...” Atasözü nasıl tamamlanır?|eğilir|kesilir|dikilir|sulanır
121|2|D|“Hızlı” sözcüğünün zıt anlamlısı hangisidir?|Yavaş|Çabuk|Güçlü|Sert
122|2|B|Hangisi bir deniz canlısıdır?|Ahtapot|Kirpi|Sincap|Baykuş
123|2|B|Geceleri avlanan, iri gözlü kuş hangisidir?|Baykuş|Papağan|Serçe|Güvercin
124|2|T|10 Kasım’da kimi anarız?|Atatürk’ü|Mimar Sinan’ı|Mevlânâ’yı|Yunus Emre’yi
125|3|C|Türkiye’nin yüzölçümü en büyük gölü hangisidir?|Van Gölü|Tuz Gölü|Beyşehir Gölü|İznik Gölü
126|3|C|Pamukkale travertenleri hangi ilimizdedir?|Denizli|Antalya|Muğla|Aydın
127|3|C|Peribacalarıyla anılan ilimiz hangisidir?|Nevşehir|Bolu|Kars|Manisa
128|3|C|Türkiye’nin en yüksek dağı hangisidir?|Ağrı Dağı|Erciyes|Uludağ|Süphan
129|3|C|Kayısısıyla ünlü ilimiz hangisidir?|Malatya|Rize|Bursa|Edirne
130|3|C|Fındık üretimiyle öne çıkan ilimiz hangisidir?|Giresun|Konya|Mardin|Isparta
131|3|C|Gülüyle ünlü ilimiz hangisidir?|Isparta|Zonguldak|Kars|Adana
132|3|C|İstanbul ve Çanakkale boğazları arasında hangi deniz yer alır?|Marmara Denizi|Ege Denizi|Karadeniz|Akdeniz
133|3|C|İspanya’nın başkenti neresidir?|Madrid|Barselona|Sevilla|Valensiya
134|3|C|Yunanistan’ın başkenti neresidir?|Atina|Selanik|Patras|Kandiye
135|3|C|Almanya’nın başkenti neresidir?|Berlin|Münih|Frankfurt|Hamburg
136|3|C|Kolezyum hangi şehirdedir?|Roma|Atina|Paris|Madrid
137|3|C|Özgürlük Heykeli hangi şehirdedir?|New York|Washington|Chicago|Los Angeles
138|3|C|Yüzölçümü en büyük ülke hangisidir?|Rusya|Kanada|Çin|Brezilya
139|3|C|Kanguru denince akla hangi ülke gelir?|Avustralya|Hindistan|Meksika|Kanada
140|3|T|Türkiye Büyük Millet Meclisi hangi yıl açılmıştır?|1920|1919|1922|1923
141|3|T|Cumhuriyet hangi yıl ilan edilmiştir?|1923|1920|1921|1924
142|3|T|Atatürk hangi şehirde doğmuştur?|Selanik|Manastır|İstanbul|Sofya
143|3|T|Osmanlı Devleti’nin kurucusu kimdir?|Osman Bey|Orhan Bey|Ertuğrul Gazi|I. Murat
144|3|T|Süleymaniye Camii’nin mimarı kimdir?|Mimar Sinan|Mimar Kemaleddin|Sedefkâr Mehmet Ağa|Davut Ağa
145|3|T|Atatürk hangi sarayda hayatını kaybetmiştir?|Dolmabahçe|Topkapı|Çırağan|Beylerbeyi
146|3|T|Malazgirt Savaşı hangi yıl yapılmıştır?|1071|1453|1299|1176
147|3|T|1928’de kabul edilen Türk alfabesi hangi harfleri temel alır?|Latin|Arap|Kiril|Yunan
148|3|B|Güneş sistemindeki en büyük gezegen hangisidir?|Jüpiter|Satürn|Dünya|Mars
149|3|B|“Kızıl Gezegen” olarak bilinen gezegen hangisidir?|Mars|Venüs|Merkür|Uranüs
150|3|B|Güneş’e en yakın gezegen hangisidir?|Merkür|Venüs|Dünya|Mars
151|3|B|Halkalarıyla ünlü gezegen hangisidir?|Satürn|Mars|Venüs|Merkür
152|3|B|Su, deniz seviyesinde kaç derecede kaynar?|100|80|90|120
153|3|G|Soluk alırken yaşamak için hangi gaza ihtiyaç duyarız?|Oksijen|Karbondioksit|Helyum|Hidrojen
154|3|G|Yirmilik dişler dâhil yetişkin bir insanın kaç dişi olur?|32|28|30|36
155|3|B|Dünyanın en büyük hayvanı hangisidir?|Mavi balina|Fil|Zürafa|Su aygırı
156|3|G|Portakal ve limonda bol bulunan vitamin hangisidir?|C|D|K|B12
157|3|G|Kemikleri görüntülemek için hangisi çekilir?|Röntgen|EKG|EEG|Endoskopi
158|3|B|Depremin büyüklüğü hangi ölçekle anılır?|Richter|Beaufort|Celsius|Mohs
159|3|B|Bukalemun hangi özelliğiyle bilinir?|Renk değiştirmesiyle|Uçmasıyla|Işık saçmasıyla|Zehir püskürtmesiyle
160|3|B|Elmanın düşmesiyle yer çekimi hikâyesi hangi bilim insanına aittir?|Isaac Newton|Albert Einstein|Galileo Galilei|Thomas Edison
161|3|B|Telefonun mucidi olarak bilinen kişi kimdir?|Alexander Graham Bell|Thomas Edison|Nikola Tesla|James Watt
162|3|M|Bir kilogram kaç gramdır?|1000|100|500|10.000
163|3|M|Bir asır kaç yıldır?|100|10|50|1000
164|3|M|Dik açı kaç derecedir?|90|45|60|180
165|3|E|“Çalıkuşu” romanının yazarı kimdir?|Reşat Nuri Güntekin|Halide Edip Adıvar|Yaşar Kemal|Ömer Seyfettin
166|3|E|“İnce Memed” romanının yazarı kimdir?|Yaşar Kemal|Orhan Kemal|Kemal Tahir|Sabahattin Ali
167|3|E|“Romeo ve Juliet” kimin eseridir?|William Shakespeare|Goethe|Molière|Victor Hugo
168|3|D|“Kelime” sözcüğünün eş anlamlısı hangisidir?|Sözcük|Cümle|Harf|Hece
169|3|D|“Okul” anlamına gelen eski sözcük hangisidir?|Mektep|Muallim|Talebe|Kalem
170|3|D|“Etekleri zil çalmak” deyimi neyi anlatır?|Çok sevinmeyi|Çok korkmayı|Çok yorulmayı|Çok üzülmeyi
171|3|D|“Küplere binmek” deyimi neyi anlatır?|Çok öfkelenmeyi|Çok sevinmeyi|Zengin olmayı|Yolculuğa çıkmayı
172|3|D|Türk alfabesinde kaç harf vardır?|29|26|28|32
173|3|D|Hangi harf Türk alfabesinde yoktur?|W|Ğ|Ö|J
174|3|S|Bir basketbol takımı sahada kaç kişiyle oynar?|5|6|7|11
175|3|S|Bir voleybol takımı sahada kaç kişiyle oynar?|6|5|7|11
176|3|S|Naim Süleymanoğlu hangi sporda efsaneleşmiştir?|Halter|Güreş|Boks|Judo
177|3|S|Yaz Olimpiyatları kaç yılda bir düzenlenir?|4|2|3|5
178|3|S|Fenerbahçe’nin renkleri hangileridir?|Sarı-lacivert|Sarı-kırmızı|Siyah-beyaz|Yeşil-beyaz
179|3|S|Beşiktaş’ın simgesi olan hayvan hangisidir?|Kartal|Aslan|Kanarya|Timsah
180|3|S|Cirit oyunu hangi hayvanın üzerinde oynanır?|At|Deve|Eşek|Fil
181|3|K|“Mona Lisa” tablosunun ressamı kimdir?|Leonardo da Vinci|Pablo Picasso|Vincent van Gogh|Rembrandt
182|3|K|“Harry Potter” serisinin yazarı kimdir?|J. K. Rowling|J. R. R. Tolkien|Agatha Christie|Roald Dahl
183|3|K|“Uzun İnce Bir Yoldayım” türküsü kime aittir?|Âşık Veysel|Neşet Ertaş|Âşık Mahzuni Şerif|Karacaoğlan
184|3|K|“Hababam Sınıfı”nda İnek Şaban’ı kim canlandırmıştır?|Kemal Sunal|Tarık Akan|Halit Akçatepe|Şener Şen
185|3|K|Sema töreni hangi isimle özdeşleşmiştir?|Mevlânâ|Karacaoğlan|Evliya Çelebi|Nasrettin Hoca
186|4|C|Kanada’nın başkenti neresidir?|Ottawa|Toronto|Montreal|Vancouver
187|4|C|Avustralya’nın başkenti neresidir?|Canberra|Sydney|Melbourne|Perth
188|4|C|Brezilya’nın başkenti neresidir?|Brasília|Rio de Janeiro|São Paulo|Salvador
189|4|C|Türkiye topraklarında doğup yine Türkiye’den denize dökülen en uzun nehir hangisidir?|Kızılırmak|Sakarya|Yeşilırmak|Büyük Menderes
190|4|C|Sümela Manastırı hangi ilimizdedir?|Trabzon|Rize|Artvin|Giresun
191|4|C|Efes Antik Kenti hangi ilimizdedir?|İzmir|Aydın|Muğla|Denizli
192|4|C|Göbeklitepe hangi ilimizdedir?|Şanlıurfa|Mardin|Diyarbakır|Gaziantep
193|4|C|Yüzölçümü en büyük ilimiz hangisidir?|Konya|Ankara|Sivas|Erzurum
194|4|C|Kapıkule Sınır Kapısı hangi ilimizdedir?|Edirne|Kırklareli|Tekirdağ|Çanakkale
195|4|C|Uludağ hangi ilimizdedir?|Bursa|Bolu|Kocaeli|Balıkesir
196|4|C|Nil Nehri hangi denize dökülür?|Akdeniz|Kızıldeniz|Karadeniz|Umman Denizi
197|4|C|Everest hangi sıradağların üzerindedir?|Himalayalar|Alpler|And Dağları|Toroslar
198|4|C|İnka kenti Machu Picchu hangi ülkededir?|Peru|Meksika|Şili|Kolombiya
199|4|C|Tac Mahal hangi ülkededir?|Hindistan|Pakistan|İran|Bangladeş
200|4|C|Büyük Okyanus’un diğer adı hangisidir?|Pasifik|Atlantik|Hint|Arktik
201|4|C|Dünyanın en büyük sıcak çölü hangisidir?|Sahra|Gobi|Kalahari|Atacama
202|4|C|Safranbolu evleri hangi ilimizdedir?|Karabük|Kastamonu|Bartın|Zonguldak
203|4|C|İshak Paşa Sarayı hangi ilimizdedir?|Ağrı|Kars|Van|Erzurum
204|4|C|Nemrut Dağı’ndaki dev heykeller hangi ilimizdedir?|Adıyaman|Van|Ağrı|Elazığ
205|4|C|Kangal köpeği hangi ilimizle anılır?|Sivas|Tokat|Yozgat|Kayseri
206|4|T|Çanakkale Deniz Zaferi hangi ayın 18’inde kazanılmıştır?|Mart|Nisan|Ağustos|Mayıs
207|4|T|Lozan Barış Antlaşması hangi yıl imzalanmıştır?|1923|1920|1918|1922
208|4|T|Soyadı Kanunu hangi yıl kabul edilmiştir?|1934|1928|1925|1938
209|4|T|“Kanuni” sanıyla anılan padişah kimdir?|I. Süleyman|II. Murat|I. Ahmet|III. Selim
210|4|T|Turistlerin “Mavi Cami” dediği yapı hangisidir?|Sultanahmet Camii|Süleymaniye Camii|Fatih Camii|Ortaköy Camii
211|4|T|II. Dünya Savaşı hangi yıl başlamıştır?|1939|1914|1941|1945
212|4|T|I. Dünya Savaşı hangi yıl başlamıştır?|1914|1912|1918|1939
213|4|T|Berlin Duvarı hangi yıl yıkılmıştır?|1989|1979|1995|1961
214|4|T|Ay’a ayak basan ilk insan kimdir?|Neil Armstrong|Yuri Gagarin|Buzz Aldrin|John Glenn
215|4|T|Uzaya giden ilk insan kimdir?|Yuri Gagarin|Neil Armstrong|Alan Shepard|Valentina Tereşkova
216|4|T|Fransız Devrimi hangi yıl başlamıştır?|1789|1815|1776|1848
217|4|T|Titanik hangi yıl batmıştır?|1912|1905|1920|1898
218|4|T|Truva’ya girmek için hangi hile kullanılmıştır?|Tahta at|Yer altı tüneli|Sahte bayrak|Balon
219|4|T|İlk Türk kadın savaş pilotu kimdir?|Sabiha Gökçen|Halide Edip Adıvar|Afet İnan|Keriman Halis
220|4|B|Altının kimyasal simgesi hangisidir?|Au|Ag|Fe|Al
221|4|B|Demirin kimyasal simgesi hangisidir?|Fe|De|Pb|Cu
222|4|G|İnsan vücudunun en büyük organı hangisidir?|Deri|Karaciğer|Akciğer|Beyin
223|4|G|Kanı süzerek idrar oluşturan organ hangisidir?|Böbrek|Dalak|Mide|Pankreas
224|4|G|Penisilini kim bulmuştur?|Alexander Fleming|Louis Pasteur|Robert Koch|Marie Curie
225|4|B|Görelilik kuramı kime aittir?|Albert Einstein|Isaac Newton|Niels Bohr|Stephen Hawking
226|4|G|Kuduz aşısını kim geliştirmiştir?|Louis Pasteur|Edward Jenner|Alexander Fleming|Robert Koch
227|4|B|Ses hangi ortamda yayılmaz?|Boşlukta|Suda|Havada|Demirde
228|4|B|Işık yılı neyin birimidir?|Uzaklığın|Zamanın|Hızın|Parlaklığın
229|4|B|Dünya’nın kendi ekseni etrafında dönmesi neyi oluşturur?|Gece ve gündüzü|Mevsimleri|Depremleri|Rüzgârsız havayı
230|4|B|Yarasalar karanlıkta yönlerini neyle bulur?|Ses yankısıyla|Koku iziyle|Yıldızlarla|Işık saçarak
231|4|B|Hangisi kış uykusuna yatmasıyla bilinir?|Ayı|Kurt|Geyik|Tilki
232|4|B|Ahtapotun kaç kolu vardır?|8|6|10|12
233|4|B|Balıklar hangi organla solunum yapar?|Solungaç|Yüzgeç|Pul|Yüzme kesesi
234|4|E|“Kürk Mantolu Madonna”nın yazarı kimdir?|Sabahattin Ali|Ahmet Hamdi Tanpınar|Peyami Safa|Oğuz Atay
235|4|E|“Suç ve Ceza”nın yazarı kimdir?|Dostoyevski|Tolstoy|Çehov|Gogol
236|4|E|“Don Kişot”un yazarı kimdir?|Cervantes|Dante|Shakespeare|Borges
237|4|E|“Küçük Prens”in yazarı kimdir?|Antoine de Saint-Exupéry|Jules Verne|Victor Hugo|Albert Camus
238|4|E|“Sefiller”in yazarı kimdir?|Victor Hugo|Émile Zola|Charles Dickens|Balzac
239|4|D|“Pabucu dama atılmak” deyimi neyi anlatır?|Gözden düşmeyi|Evden kovulmayı|Çok kızmayı|Taşınmayı
240|4|D|“Cömert” sözcüğünün zıt anlamlısı hangisidir?|Cimri|Zengin|Nazik|Cesur
241|4|S|Maraton yaklaşık kaç kilometredir?|42|21|35|50
242|4|S|Türkiye 2002 Dünya Kupası’nı kaçıncı bitirmiştir?|Üçüncü|İkinci|Dördüncü|Beşinci
243|4|S|Güreşte rakibin sırtını yere getirmeye ne denir?|Tuş|Nakavt|Ofsayt|Smaç
244|4|S|Satranç tahtasında kaç kare vardır?|64|36|49|81
245|4|K|“Yıldızlı Gece” tablosu kime aittir?|Vincent van Gogh|Claude Monet|Salvador Dalí|Rembrandt
246|4|K|“Selvi Boylum Al Yazmalım”ın kadın başrolü kimdir?|Türkan Şoray|Fatma Girik|Hülya Koçyiğit|Filiz Akın
247|4|K|“Kaplumbağa Terbiyecisi” kimin tablosudur?|Osman Hamdi Bey|İbrahim Çallı|Şeker Ahmet Paşa|Abidin Dino
248|4|K|Hangisi telli bir çalgıdır?|Ud|Ney|Zurna|Kudüm
249|4|K|Beethoven hangi duyusunu kaybetmiştir?|İşitme|Görme|Koklama|Tat alma
250|5|C|Hangisi Türkiye’nin kara komşusu değildir?|Romanya|Bulgaristan|Gürcistan|Irak
251|5|C|Mısır’ın başkenti neresidir?|Kahire|İskenderiye|Luksor|Gize
252|5|C|Fas’ın başkenti neresidir?|Rabat|Kazablanka|Marakeş|Fes
253|5|C|Güney Kore’nin başkenti neresidir?|Seul|Pyongyang|Busan|Taipei
254|5|C|Vatikan hangi şehrin içindedir?|Roma|Milano|Floransa|Venedik
255|5|C|Norveç’in başkenti neresidir?|Oslo|Stockholm|Helsinki|Kopenhag
256|5|C|Avrupa’nın en uzun nehri hangisidir?|Volga|Tuna|Ren|Seine
257|5|C|Güney Amerika’nın yüzölçümü en büyük ülkesi hangisidir?|Brezilya|Arjantin|Peru|Kolombiya
258|5|C|Türkiye’nin en büyük adası hangisidir?|Gökçeada|Bozcaada|Marmara Adası|Büyükada
259|5|C|Tuz Gölü hangi coğrafi bölgemizdedir?|İç Anadolu|Ege|Akdeniz|Doğu Anadolu
260|5|C|Truva Antik Kenti hangi ilimizdedir?|Çanakkale|Balıkesir|İzmir|Edirne
261|5|C|Aspendos Antik Tiyatrosu hangi ilimizdedir?|Antalya|Mersin|Muğla|Burdur
262|5|C|Balıklıgöl hangi ilimizdedir?|Şanlıurfa|Adıyaman|Mardin|Hatay
263|5|C|Ani Harabeleri hangi ilimizdedir?|Kars|Ardahan|Iğdır|Bitlis
264|5|C|Mimar Sinan’ın “ustalık eserim” dediği Selimiye Camii hangi ildedir?|Edirne|İstanbul|Bursa|Manisa
265|5|T|Sakarya Meydan Muharebesi hangi yıl yapılmıştır?|1921|1919|1920|1922
266|5|T|Sivas Kongresi hangi yıl toplanmıştır?|1919|1920|1921|1918
267|5|T|Türkiye Cumhuriyeti’nin ikinci cumhurbaşkanı kimdir?|İsmet İnönü|Celal Bayar|Cemal Gürsel|Fevzi Çakmak
268|5|T|Halifelik hangi yıl kaldırılmıştır?|1924|1922|1923|1926
269|5|T|Saltanat hangi yıl kaldırılmıştır?|1922|1920|1923|1924
270|5|T|Ankara Savaşı’nda Yıldırım Bayezid’i kim yenmiştir?|Timur|Cengiz Han|Şah İsmail|Uzun Hasan
271|5|T|1492’de Amerika kıtasına ulaşan denizci kimdir?|Kristof Kolomb|Macellan|Vasco da Gama|James Cook
272|5|T|Rönesans hangi ülkede başlamıştır?|İtalya|Fransa|İngiltere|Almanya
273|5|T|Sanayi Devrimi hangi ülkede başlamıştır?|İngiltere|Almanya|Fransa|ABD
274|5|T|ABD’nin ilk başkanı kimdir?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams
275|5|T|Çivi yazısını bulan uygarlık hangisidir?|Sümerler|Hititler|Persler|Fenikeliler
276|5|T|Tarihte ilk madenî parayı basan uygarlık hangisidir?|Lidyalılar|Urartular|Frigler|Asurlular
277|5|T|Kleopatra hangi ülkenin hükümdarıydı?|Mısır|Pers|Kartaca|Babil
278|5|T|Roma yanarken lir çaldığı söylenen imparator kimdir?|Neron|Augustus|Traianus|Hadrianus
279|5|T|Hindistan’ın bağımsızlığı için pasif direnişi savunan lider kimdir?|Mahatma Gandhi|Nelson Mandela|Lech Wałęsa|Simón Bolívar
280|5|B|Güneş ışığı Dünya’ya yaklaşık kaç dakikada ulaşır?|8|1|20|60
281|5|B|Atmosferde en çok bulunan gaz hangisidir?|Azot|Oksijen|Karbondioksit|Argon
282|5|G|İnsülin hangi organdan salgılanır?|Pankreas|Karaciğer|Böbrek|Tiroit
283|5|G|Vücudumuz güneş ışığı yardımıyla hangi vitamini üretir?|D|A|C|K
284|5|G|Yetişkin bir insanda kaç kemik bulunur?|206|186|256|312
285|5|B|Canlıların genetik bilgisini taşıyan molekül hangisidir?|DNA|ATP|Glikoz|Hemoglobin
286|5|G|Kana kırmızı rengini veren madde hangisidir?|Hemoglobin|Melanin|Klorofil|Keratin
287|5|B|Sofra tuzunun kimyasal adı hangisidir?|Sodyum klorür|Potasyum nitrat|Kalsiyum karbonat|Sodyum bikarbonat
288|5|B|Elmas hangi elementten oluşur?|Karbon|Silisyum|Demir|Kükürt
289|5|B|Radyoaktivite çalışmalarıyla iki Nobel alan kadın bilim insanı kimdir?|Marie Curie|Ada Lovelace|Rosalind Franklin|Lise Meitner
290|5|B|Doğal seçilim kuramıyla bilinen bilim insanı kimdir?|Charles Darwin|Gregor Mendel|Louis Pasteur|Carl Linnaeus
291|5|B|Cıva oda sıcaklığında hangi hâldedir?|Sıvı|Katı|Gaz|Plazma
292|5|M|En küçük asal sayı hangisidir?|2|0|1|3
293|5|M|Çemberin çevresinin çapına oranına ne ad verilir?|Pi|Altın oran|Kök iki|Euler sayısı
294|5|B|Dünyanın en hızlı koşan kara hayvanı hangisidir?|Çita|Aslan|Antilop|At
295|5|B|Bir bayt kaç bittir?|8|4|10|16
296|5|E|“Saatleri Ayarlama Enstitüsü”nün yazarı kimdir?|Ahmet Hamdi Tanpınar|Kemal Tahir|Oğuz Atay|Yusuf Atılgan
297|5|E|Nobel Edebiyat Ödülü’nü alan ilk Türk yazar kimdir?|Orhan Pamuk|Yaşar Kemal|Nâzım Hikmet|Aziz Nesin
298|5|E|“Otuz Beş Yaş” şiiri kime aittir?|Cahit Sıtkı Tarancı|Orhan Veli Kanık|Ahmet Haşim|Attilâ İlhan
299|5|E|“Vatan yahut Silistre”nin yazarı kimdir?|Namık Kemal|Şinasi|Ziya Paşa|Abdülhak Hamit Tarhan
300|5|E|“Savaş ve Barış”ın yazarı kimdir?|Tolstoy|Dostoyevski|Turgenyev|Puşkin
301|5|E|“Dönüşüm”de böceğe dönüşen Gregor Samsa’yı kim yazmıştır?|Franz Kafka|Albert Camus|Stefan Zweig|Hermann Hesse
302|5|E|“Hayvan Çiftliği”nin yazarı kimdir?|George Orwell|Aldous Huxley|Jack London|Ernest Hemingway
303|5|D|“Müspet” sözcüğünün zıt anlamlısı hangisidir?|Menfi|Mecburi|Kesin|Muhtemel
304|5|S|Wimbledon hangi sporun turnuvasıdır?|Tenis|Golf|Kriket|Futbol
305|5|S|2000’de UEFA Kupası’nı kazanan Türk takımı hangisidir?|Galatasaray|Fenerbahçe|Beşiktaş|Trabzonspor
306|5|S|İlk modern olimpiyatlar hangi şehirde yapılmıştır?|Atina|Paris|Londra|Roma
307|5|S|Usain Bolt hangi ülkenin sporcusudur?|Jamaika|ABD|Kenya|Küba
308|5|S|Curling hangi zeminde oynanır?|Buz|Çim|Kum|Parke
309|5|K|“Guernica” tablosu kime aittir?|Pablo Picasso|Salvador Dalí|Joan Miró|Henri Matisse
310|5|K|“Neşeye Övgü”nün yer aldığı 9. Senfoni kime aittir?|Beethoven|Mozart|Bach|Chopin
311|5|K|“Kuğu Gölü” balesinin bestecisi kimdir?|Çaykovski|Stravinski|Verdi|Chopin
312|5|K|Suyun yüzeyindeki boyaları kâğıda aktarma sanatı hangisidir?|Ebru|Hat|Tezhip|Minyatür
313|5|K|“Sanat Güneşi” olarak anılan sanatçı kimdir?|Zeki Müren|Müzeyyen Senar|İbrahim Tatlıses|Orhan Gencebay
314|5|F|“Baba” filminde Vito Corleone’yi kim canlandırmıştır?|Marlon Brando|Al Pacino|Jack Nicholson|Dustin Hoffman
315|6|T|Hititlerin başkenti hangisidir?|Hattuşa|Gordion|Sardes|Tuşpa
316|6|T|1526’da Macaristan’a karşı kazanılan meydan savaşı hangisidir?|Mohaç|Varna|Niğbolu|Kosova
317|6|T|Urartuların başkenti Tuşpa bugün hangi ilimizdedir?|Van|Kars|Elazığ|Erzurum
318|6|T|Çaldıran Savaşı kime karşı yapılmıştır?|Safeviler|Memlükler|Akkoyunlular|Timurlular
319|6|T|İlk Osmanlı Türk matbaasını kim kurmuştur?|İbrahim Müteferrika|Kâtip Çelebi|Evliya Çelebi|Piri Reis
320|6|T|Lale Devri hangi padişah döneminde yaşanmıştır?|III. Ahmet|III. Selim|II. Mahmut|I. Abdülhamit
321|6|T|Yeniçeri Ocağı’nı hangi padişah kaldırmıştır?|II. Mahmut|III. Selim|Abdülmecit|II. Abdülhamit
322|6|T|Tanzimat Fermanı hangi yıl ilan edilmiştir?|1839|1856|1876|1808
323|6|T|Çarlık Rusyası’nı yıkan devrim hangi yıl olmuştur?|1917|1905|1914|1922
324|6|T|1215 tarihli Magna Carta hangi ülkede imzalanmıştır?|İngiltere|Fransa|İtalya|İspanya
325|6|T|Amerika kıtası adını hangi denizciden almıştır?|Amerigo Vespucci|Kristof Kolomb|Macellan|Vasco da Gama
326|6|C|Finlandiya’nın başkenti neresidir?|Helsinki|Tallinn|Riga|Oslo
327|6|C|Arjantin’in başkenti neresidir?|Buenos Aires|Santiago|Montevideo|Lima
328|6|C|Dünyanın en derin gölü hangisidir?|Baykal|Hazar|Victoria|Tanganika
329|6|C|Çatalhöyük hangi ilimizdedir?|Konya|Aksaray|Karaman|Niğde
330|6|C|Yüzölçümü en küçük ülke hangisidir?|Vatikan|Monako|San Marino|Malta
331|6|C|Süveyş Kanalı hangi iki denizi birleştirir?|Akdeniz ile Kızıldeniz|Karadeniz ile Akdeniz|Kızıldeniz ile Umman Denizi|Ege ile Akdeniz
332|6|C|Oltu taşı hangi ilimizle anılır?|Erzurum|Eskişehir|Kütahya|Kars
333|6|C|Lületaşı hangi ilimizle anılır?|Eskişehir|Erzurum|Afyonkarahisar|Bilecik
334|6|C|Zeugma Mozaik Müzesi hangi ilimizdedir?|Gaziantep|Hatay|Şanlıurfa|Mersin
335|6|C|Fiyortlarıyla ünlü ülke hangisidir?|Norveç|Portekiz|Macaristan|Mısır
336|6|G|Beynin denge merkezi hangi bölümdür?|Beyincik|Omurilik soğanı|Hipofiz|Talamus
337|6|G|En küçük kemiğimiz olan üzengi kemiği nerededir?|Kulakta|Burunda|Parmakta|Çenede
338|6|B|Periyodik tabloyu düzenleyen kimyager kimdir?|Dmitri Mendeleyev|Antoine Lavoisier|John Dalton|Ernest Rutherford
339|6|B|Kalıtımı bezelyelerle inceleyen bilim insanı kimdir?|Gregor Mendel|Charles Darwin|Carl Linnaeus|Robert Hooke
340|6|B|Güneş sistemindeki en sıcak gezegen hangisidir?|Venüs|Merkür|Mars|Jüpiter
341|6|B|Elektrik direncinin birimi hangisidir?|Ohm|Volt|Amper|Watt
342|6|G|İskorbüt hangi vitaminin eksikliğinde görülür?|C|D|A|K
343|6|B|Ses havada saniyede yaklaşık kaç metre yol alır?|340|34|3.400|34.000
344|6|G|Vücudumuzdaki en uzun kemik hangisidir?|Uyluk|Kaval|Pazı|Köprücük
345|6|B|Hücrenin enerji santrali olarak bilinen organel hangisidir?|Mitokondri|Ribozom|Lizozom|Golgi aygıtı
346|6|M|1, 1, 2, 3, 5, 8 diye giden dizide sıradaki sayı kaçtır?|13|11|12|16
347|6|B|Hamamda “Evreka!” diye bağırdığı anlatılan bilgin kimdir?|Arşimet|Pisagor|Öklid|Thales
348|6|E|“Tutunamayanlar”ın yazarı kimdir?|Oğuz Atay|Yusuf Atılgan|Orhan Pamuk|Bilge Karasu
349|6|E|“Safahat” kimin şiir kitabıdır?|Mehmet Akif Ersoy|Tevfik Fikret|Yahya Kemal Beyatlı|Ahmet Haşim
350|6|E|Garip akımının öncü şairi kimdir?|Orhan Veli Kanık|Cemal Süreya|Edip Cansever|Turgut Uyar
351|6|E|“İlahi Komedya”nın yazarı kimdir?|Dante|Boccaccio|Petrarca|Machiavelli
352|6|E|“Yüzyıllık Yalnızlık”ın yazarı kimdir?|Gabriel García Márquez|Jorge Luis Borges|Julio Cortázar|Pablo Neruda
353|6|E|“Aşk-ı Memnu” romanının yazarı kimdir?|Halit Ziya Uşaklıgil|Mehmet Rauf|Hüseyin Rahmi Gürpınar|Recaizade Mahmut Ekrem
354|6|E|“Olmak ya da olmamak” sözü hangi oyunda geçer?|Hamlet|Macbeth|Othello|Kral Lear
355|6|S|İlk FIFA Dünya Kupası hangi ülkede yapılmıştır?|Uruguay|Brezilya|İtalya|Fransa
356|6|S|Michael Jordan hangi takımla efsaneleşmiştir?|Chicago Bulls|Los Angeles Lakers|Boston Celtics|Miami Heat
357|6|S|Fransa Bisiklet Turu’nda genel klasman lideri hangi renk mayo giyer?|Sarı|Yeşil|Beyaz|Kırmızı
358|6|K|“Çığlık” tablosu kime aittir?|Edvard Munch|Gustav Klimt|Paul Cézanne|Egon Schiele
359|6|K|“Dört Mevsim” konçertoları kime aittir?|Antonio Vivaldi|Johann Sebastian Bach|Joseph Haydn|Georg Friedrich Händel
360|6|F|1982’de Cannes’da Altın Palmiye kazanan Türk filmi hangisidir?|Yol|Sürü|Umut|Susuz Yaz
361|6|K|“Düşünen Adam” heykeli kime aittir?|Auguste Rodin|Michelangelo|Donatello|Constantin Brâncuși
362|7|T|Kavimler Göçü’nü başlatan topluluk hangisidir?|Hunlar|Avarlar|Hazarlar|Göktürkler
363|7|T|Orhun Yazıtları bugün hangi ülkededir?|Moğolistan|Kazakistan|Çin|Kırgızistan
364|7|T|Kadeş Antlaşması Hititler ile kimler arasında yapılmıştır?|Mısırlılar|Asurlular|Frigler|Babilliler
365|7|T|Preveze Deniz Zaferi’ni kazanan komutan kimdir?|Barbaros Hayrettin Paşa|Turgut Reis|Piri Reis|Kılıç Ali Paşa
366|7|T|1513 tarihli ünlü dünya haritasını kim çizmiştir?|Piri Reis|Seydi Ali Reis|Kâtip Çelebi|Matrakçı Nasuh
367|7|T|Tahtta en uzun süre kalan Osmanlı padişahı kimdir?|Kanuni Sultan Süleyman|II. Abdülhamit|Fatih Sultan Mehmet|IV. Mehmet
368|7|T|I. Meşrutiyet hangi yıl ilan edilmiştir?|1876|1908|1839|1856
369|7|T|Amerikan İç Savaşı sırasında ABD başkanı kimdi?|Abraham Lincoln|Andrew Jackson|George Washington|Theodore Roosevelt
370|7|T|Napolyon’un son yenilgisini aldığı savaş hangisidir?|Waterloo|Austerlitz|Trafalgar|Borodino
371|7|T|Hammurabi Kanunları hangi uygarlığa aittir?|Babil|Asur|Hitit|Urartu
372|7|T|Ayasofya’yı bugünkü biçimiyle yaptıran imparator kimdir?|Justinianus|Konstantin|Theodosius|Herakleios
373|7|T|İstanbul’un düşman işgalinden kurtuluş günü hangisidir?|6 Ekim|29 Ekim|9 Eylül|30 Ağustos
374|7|C|Yeni Zelanda’nın başkenti neresidir?|Wellington|Auckland|Christchurch|Dunedin
375|7|C|Kazakistan’ın başkenti neresidir?|Astana|Almatı|Bişkek|Taşkent
376|7|C|Afrika’nın en yüksek dağı hangisidir?|Kilimanjaro|Kenya Dağı|Toubkal|Ras Daşen
377|7|C|Fırat ile Dicle birleşince hangi adı alır?|Şattülarap|Karun|Aras|Asi
378|7|C|Kaz Dağları’nın mitolojideki adı hangisidir?|İda|Olimpos|Latmos|Spil
379|7|C|Asi Nehri hangi ilimizden denize dökülür?|Hatay|Adana|Mersin|Osmaniye
380|7|C|Cebelitarık Boğazı’nın Afrika yakasındaki ülke hangisidir?|Fas|Cezayir|Tunus|Libya
381|7|C|Karada uzanan en uzun sıradağlar hangisidir?|And Dağları|Himalayalar|Kayalık Dağlar|Alpler
382|7|C|Mariana Çukuru hangi okyanustadır?|Büyük Okyanus|Atlas Okyanusu|Hint Okyanusu|Arktik Okyanusu
383|7|C|Tazmanya hangi ülkeye bağlıdır?|Avustralya|Yeni Zelanda|Endonezya|Tanzanya
384|7|B|Işık boşlukta saniyede yaklaşık kaç kilometre yol alır?|300.000|30.000|150.000|1.000.000
385|7|B|Hangisi bir soy gaz değildir?|Azot|Neon|Argon|Helyum
386|7|B|Mutlak sıfır yaklaşık kaç santigrat derecedir?|−273|−100|−180|−459
387|7|G|Alyuvarlar nerede üretilir?|Kemik iliğinde|Dalakta|Kalpte|Akciğerde
388|7|B|İlk bilgisayar programcısı sayılan kadın kimdir?|Ada Lovelace|Grace Hopper|Marie Curie|Hedy Lamarr
389|7|B|Dinamiti kim icat etmiştir?|Alfred Nobel|Robert Oppenheimer|James Watt|Rudolf Diesel
390|7|B|pH değeri 7 olan çözelti nasıldır?|Nötr|Asidik|Bazik|Doymuş
391|7|B|Halley kuyruklu yıldızı yaklaşık kaç yılda bir görünür?|76|26|50|150
392|7|B|Higgs bozonunun gözlemlendiği araştırma merkezi hangisidir?|CERN|NASA|MIT|ESA
393|7|E|“Memleketimden İnsan Manzaraları” kime aittir?|Nâzım Hikmet|Ahmed Arif|Attilâ İlhan|Can Yücel
394|7|E|“Yaban” romanının yazarı kimdir?|Yakup Kadri Karaosmanoğlu|Refik Halit Karay|Halide Edip Adıvar|Reşat Nuri Güntekin
395|7|E|“Faust” kimin eseridir?|Goethe|Schiller|Nietzsche|Thomas Mann
396|7|E|“Yabancı” romanının yazarı kimdir?|Albert Camus|Jean-Paul Sartre|André Gide|Marcel Proust
397|7|E|“Monte Cristo Kontu”nun yazarı kimdir?|Alexandre Dumas|Victor Hugo|Jules Verne|Stendhal
398|7|E|“Karamazov Kardeşler”in yazarı kimdir?|Dostoyevski|Tolstoy|Gorki|Gogol
399|7|S|Olimpiyatlarda en çok altın madalya kazanan sporcu kimdir?|Michael Phelps|Usain Bolt|Carl Lewis|Mark Spitz
400|7|S|Nadia Comăneci hangi sporda tarihe geçmiştir?|Jimnastik|Atletizm|Yüzme|Buz pateni
401|7|S|Teniste sıfır sayı için hangi sözcük kullanılır?|Love|Zero|Nil|Deuce
402|7|K|“Sihirli Flüt” operasının bestecisi kimdir?|Mozart|Verdi|Rossini|Wagner
403|7|K|“Carmen” operasının bestecisi kimdir?|Georges Bizet|Giuseppe Verdi|Giacomo Puccini|Richard Wagner
404|7|K|“İnci Küpeli Kız” tablosu kime aittir?|Johannes Vermeer|Rembrandt|Frans Hals|Jan van Eyck
405|7|F|“Kış Uykusu” filminin yönetmeni kimdir?|Nuri Bilge Ceylan|Zeki Demirkubuz|Reha Erdem|Fatih Akın
406|7|K|“Nilüferler” serisinin ressamı kimdir?|Claude Monet|Paul Cézanne|Edgar Degas|Paul Gauguin
407|7|F|“Psycho” (Sapık) filminin yönetmeni kimdir?|Alfred Hitchcock|Stanley Kubrick|Orson Welles|Billy Wilder
408|8|T|Kırım Savaşı’nı bitiren 1856 tarihli antlaşma hangisidir?|Paris|Berlin|Ayastefanos|Londra
409|8|T|Küçük Kaynarca Antlaşması hangi yıl imzalanmıştır?|1774|1699|1792|1829
410|8|T|Nizam-ı Cedit ordusunu kuran padişah kimdir?|III. Selim|II. Mahmut|I. Mahmut|III. Mustafa
411|8|T|Hannibal Alpleri hangi hayvanlarla aşmasıyla ünlüdür?|Fil|Deve|Aslan|Bizon
412|8|T|İzmir’in işgalinde ilk kurşunu atan gazeteci kimdir?|Hasan Tahsin|Yunus Nadi|Ali Kemal|Ahmet Emin Yalman
413|8|T|Miryokefalon Savaşı’nı kazanan Selçuklu sultanı kimdir?|II. Kılıç Arslan|Alparslan|I. Alaeddin Keykubad|Melikşah
414|8|T|Dokunduğunu altına çevirdiği anlatılan Kral Midas hangi uygarlıktandır?|Frigler|Lidyalılar|Urartular|Hititler
415|8|T|Güney Afrika’daki ırk ayrımı rejimine ne ad verilir?|Apartheid|Segregasyon|Gulag|Commonwealth
416|8|T|İslamiyet’i kabul eden Satuk Buğra Han hangi devletin hükümdarıydı?|Karahanlılar|Gazneliler|Uygurlar|Harzemşahlar
417|8|C|Moğolistan’ın başkenti neresidir?|Ulan Batur|Astana|Bişkek|Duşanbe
418|8|C|Sri Lanka’nın eski adı hangisidir?|Seylan|Siyam|Birmanya|Habeşistan
419|8|C|Etiyopya’nın eski adı hangisidir?|Habeşistan|Rodezya|Nübye|Seylan
420|8|C|Kıyı uzunluğu en fazla olan ilimiz hangisidir?|Muğla|Antalya|İzmir|Mersin
421|8|C|Tuna Nehri hangi denize dökülür?|Karadeniz|Adriyatik|Baltık|Ege
422|8|C|Dünyanın en büyük adası hangisidir?|Grönland|Madagaskar|Borneo|Yeni Gine
423|8|C|Titicaca Gölü hangi iki ülke arasındadır?|Peru ile Bolivya|Şili ile Arjantin|Brezilya ile Peru|Ekvador ile Kolombiya
424|8|C|Hangisinin Hazar Denizi’ne kıyısı yoktur?|Özbekistan|Azerbaycan|İran|Kazakistan
425|8|C|Nemrut Krater Gölü hangi ilimizdedir?|Bitlis|Adıyaman|Van|Muş
426|8|C|Hangisi Baltık ülkelerinden biri değildir?|Belarus|Estonya|Letonya|Litvanya
427|8|C|Türkiye’nin en kuzey ucu İnceburun hangi ilimizdedir?|Sinop|Kastamonu|Samsun|Bartın
428|8|B|Elektronu keşfeden bilim insanı kimdir?|J. J. Thomson|Ernest Rutherford|Niels Bohr|James Chadwick
429|8|G|İnsanın vücut hücrelerinde kaç kromozom bulunur?|46|23|44|48
430|8|B|Güneş enerjisini hangi olayla üretir?|Nükleer füzyon|Nükleer fisyon|Yanma|Radyoaktif bozunma
431|8|G|Karaciğerin ürettiği sindirim sıvısı hangisidir?|Safra|Pepsin|İnsülin|Tükürük
432|8|B|Frekansın birimi hangisidir?|Hertz|Watt|Pascal|Tesla
433|8|G|Gözde renkleri algılayan hücreler hangileridir?|Koni hücreleri|Çubuk hücreleri|Alyuvarlar|Sinir düğümleri
434|8|G|Kan gruplarını kim keşfetmiştir?|Karl Landsteiner|William Harvey|Edward Jenner|Robert Koch
435|8|B|Uzaya gönderilen ilk yapay uydu hangisidir?|Sputnik 1|Apollo 11|Vostok 1|Explorer 1
436|8|B|Kurşunun kimyasal simgesi hangisidir?|Pb|Ku|Pt|Pu
437|8|B|Geiger sayacı neyi ölçer?|Radyasyonu|Nemi|Rüzgârı|Sesi
438|8|B|Evrende en bol bulunan element hangisidir?|Hidrojen|Oksijen|Karbon|Demir
439|8|E|“Kutadgu Bilig”in yazarı kimdir?|Yusuf Has Hacip|Kaşgarlı Mahmut|Edip Ahmet Yükneki|Ali Şir Nevai
440|8|E|“Araba Sevdası” romanının yazarı kimdir?|Recaizade Mahmut Ekrem|Halit Ziya Uşaklıgil|Ahmet Mithat Efendi|Samipaşazade Sezai
441|8|E|“Sessiz Gemi” şiiri kime aittir?|Yahya Kemal Beyatlı|Ahmet Haşim|Necip Fazıl Kısakürek|Faruk Nafiz Çamlıbel
442|8|E|“Anayurt Oteli”nin yazarı kimdir?|Yusuf Atılgan|Oğuz Atay|Bilge Karasu|Adalet Ağaoğlu
443|8|E|“Moby Dick”in yazarı kimdir?|Herman Melville|Mark Twain|Jack London|John Steinbeck
444|8|E|“Madam Bovary”nin yazarı kimdir?|Gustave Flaubert|Émile Zola|Stendhal|Balzac
445|8|S|Davis Kupası hangi sporda verilir?|Tenis|Golf|Yelken|Eskrim
446|8|S|Stanley Kupası hangi sporda verilir?|Buz hokeyi|Beyzbol|Rugby|Kriket
447|8|S|Hangisi eskrimde kullanılan silahlardan biri değildir?|Kama|Epe|Flöre|Kılıç
448|8|S|Dekatlon kaç dalda yapılır?|10|5|7|12
449|8|K|“Gece Devriyesi” tablosu kime aittir?|Rembrandt|Johannes Vermeer|Peter Paul Rubens|Caravaggio
450|8|K|“Bolero”nun bestecisi kimdir?|Maurice Ravel|Claude Debussy|Erik Satie|Hector Berlioz
451|8|F|“Yurttaş Kane” filminin yönetmeni kimdir?|Orson Welles|John Ford|Charlie Chaplin|Frank Capra
452|8|K|Sagrada Família’nın mimarı kimdir?|Antoni Gaudí|Le Corbusier|Santiago Calatrava|Oscar Niemeyer
453|9|T|Malazgirt’te esir alınan Bizans imparatoru kimdir?|Romanos Diogenes|Aleksios Komnenos|Manuel Komnenos|Justinianus
454|9|T|İlk Osmanlı anayasası hangisidir?|Kanun-i Esasi|Sened-i İttifak|Mecelle|Islahat Fermanı
455|9|T|Mecelle’yi hazırlayan kurulun başkanı kimdir?|Ahmet Cevdet Paşa|Mithat Paşa|Ziya Paşa|Ali Suavi
456|9|T|751’deki Talas Savaşı’nda karşılaşan iki güç hangisidir?|Abbasiler ile Çinliler|Emeviler ile Bizans|Göktürkler ile Sasaniler|Karahanlılar ile Gazneliler
457|9|T|Fetret Devri’ne son veren padişah kimdir?|Çelebi Mehmet|II. Murat|Yıldırım Bayezid|Orhan Bey
458|9|T|Kösedağ Savaşı hangi yıl yapılmıştır?|1243|1071|1176|1308
459|9|T|15 Temmuz Şehitler (Boğaziçi) Köprüsü hangi yıl açılmıştır?|1973|1965|1980|1988
460|9|T|İstanbul’un “manevi fatihi” sayılan Fatih’in hocası kimdir?|Akşemsettin|Molla Fenari|Şeyh Edebali|Ebussuud Efendi
461|9|T|Otlukbeli Savaşı’nda Fatih’in rakibi kimdi?|Uzun Hasan|Şah İsmail|Timur|Karamanoğlu Mehmet Bey
462|9|T|İspanya İç Savaşı’ndan sonra ülkeyi yöneten general kimdir?|Francisco Franco|António Salazar|Benito Mussolini|Primo de Rivera
463|9|C|Güney Afrika Cumhuriyeti’nin yasama başkenti neresidir?|Cape Town|Pretoria|Johannesburg|Durban
464|9|C|Estonya’nın başkenti neresidir?|Tallinn|Riga|Vilnius|Minsk
465|9|C|Bhutan’ın başkenti neresidir?|Thimphu|Katmandu|Dakka|Lhasa
466|9|C|Zambezi Nehri üzerindeki ünlü şelale hangisidir?|Victoria|Niagara|Iguazú|Angel
467|9|C|Ağrı Dağı’nın yüksekliği yaklaşık kaç metredir?|5.137|3.917|4.058|6.190
468|9|C|Kamçatka Yarımadası hangi ülkededir?|Rusya|Japonya|Kanada|Çin
469|9|C|Zanzibar hangi ülkeye bağlıdır?|Tanzanya|Kenya|Mozambik|Madagaskar
470|9|C|Aral Gölü hangi iki ülke arasındadır?|Kazakistan ile Özbekistan|İran ile Türkmenistan|Rusya ile Moğolistan|Kırgızistan ile Tacikistan
471|9|B|Avogadro sayısı 6,02 × 10 üzeri kaçtır?|23|20|26|32
472|9|B|Dünya’nın çekirdeğinde en çok hangi element bulunur?|Demir|Alüminyum|Silisyum|Magnezyum
473|9|B|Nötronu keşfeden bilim insanı kimdir?|James Chadwick|J. J. Thomson|Max Planck|Enrico Fermi
474|9|B|İnsan kulağının duyabildiği en yüksek frekans yaklaşık kaç hertzdir?|20.000|2.000|200.000|1.000.000
475|9|B|Suyun yoğunluğu kaç santigrat derecede en yüksektir?|4|0|−4|20
476|9|B|Belirsizlik ilkesi kime aittir?|Werner Heisenberg|Max Planck|Erwin Schrödinger|Paul Dirac
477|9|B|Canlılara iki sözcüklü bilimsel ad verme düzenini kim kurmuştur?|Carl Linnaeus|Charles Darwin|Jean-Baptiste Lamarck|Alfred Wallace
478|9|G|Tiroit bezinin hormon üretmesi için gerekli element hangisidir?|İyot|Demir|Kalsiyum|Çinko
479|9|E|“Puslu Kıtalar Atlası”nın yazarı kimdir?|İhsan Oktay Anar|Orhan Pamuk|Hasan Ali Toptaş|Murathan Mungan
480|9|E|“Ulysses”in yazarı kimdir?|James Joyce|Virginia Woolf|Oscar Wilde|T. S. Eliot
481|9|E|“Godot’yu Beklerken”in yazarı kimdir?|Samuel Beckett|Eugène Ionesco|Bertolt Brecht|Harold Pinter
482|9|E|Şeyh Galip’in ünlü mesnevisi hangisidir?|Hüsn ü Aşk|Leyla ile Mecnun|Mantıku’t-Tayr|Hüsrev ü Şirin
483|9|D|“Müstehzi” sözcüğü ne anlama gelir?|Alaycı|Üzgün|Cömert|Yorgun
484|9|D|“Mütemadiyen” sözcüğü ne anlama gelir?|Sürekli|Bazen|Aniden|Gizlice
485|9|E|“Gazap Üzümleri”nin yazarı kimdir?|John Steinbeck|William Faulkner|Ernest Hemingway|F. Scott Fitzgerald
486|9|S|Modern olimpiyatların kurucusu kimdir?|Pierre de Coubertin|Jules Rimet|Juan Antonio Samaranch|Avery Brundage
487|9|S|Beyzbolda savunma yapan takım sahada kaç kişidir?|9|7|11|13
488|9|S|1936 Berlin Olimpiyatları’nda dört altın madalya kazanan atlet kimdir?|Jesse Owens|Carl Lewis|Paavo Nurmi|Emil Zátopek
489|9|K|“Venüs’ün Doğuşu” tablosu kime aittir?|Sandro Botticelli|Tiziano|Raffaello|Caravaggio
490|9|K|“Avignonlu Kızlar” tablosu kime aittir?|Pablo Picasso|Georges Braque|Henri Matisse|Amedeo Modigliani
491|9|F|“Yedi Samuray” filminin yönetmeni kimdir?|Akira Kurosawa|Yasujirō Ozu|Kenji Mizoguchi|Hayao Miyazaki
492|9|K|“Tosca” operasının bestecisi kimdir?|Giacomo Puccini|Giuseppe Verdi|Gioachino Rossini|Vincenzo Bellini
493|9|K|Hangisi “Türk Beşleri”nden biri değildir?|Fazıl Say|Ahmet Adnan Saygun|Ulvi Cemal Erkin|Cemal Reşit Rey
494|10|T|Sened-i İttifak hangi yıl imzalanmıştır?|1808|1839|1856|1774
495|10|T|Osmanlı’nın ilk resmî Türkçe gazetesi hangisidir?|Takvim-i Vekayi|Tercüman-ı Ahval|Ceride-i Havadis|Tasvir-i Efkâr
496|10|T|Kanuni Sultan Süleyman hangi sefer sırasında ölmüştür?|Zigetvar|Mohaç|Belgrad|Rodos
497|10|T|Türkiye NATO’ya hangi yıl katılmıştır?|1952|1949|1945|1955
498|10|T|Hatay hangi yıl Türkiye’ye katılmıştır?|1939|1936|1923|1945
499|10|T|Montrö Boğazlar Sözleşmesi hangi yıl imzalanmıştır?|1936|1923|1932|1939
500|10|T|Jül Sezar’ın “Zar atıldı” diyerek geçtiği ırmak hangisidir?|Rubicon|Tiber|Po|Ren
501|10|T|Timur’un başkenti neresiydi?|Semerkant|Buhara|Herat|Şiraz
502|10|T|Tac Mahal’i yaptıran Babür hükümdarı kimdir?|Şah Cihan|Ekber Şah|Babür Şah|Evrengzib
503|10|T|Düyun-ı Umumiye hangi padişah döneminde kurulmuştur?|II. Abdülhamit|Abdülaziz|Abdülmecit|V. Mehmet Reşat
504|10|C|Nijerya’nın başkenti neresidir?|Abuja|Lagos|Kano|Akra
505|10|C|Liechtenstein’ın başkenti neresidir?|Vaduz|Bern|Lüksemburg|Andorra la Vella
506|10|C|Türkiye’nin en güney noktası hangi ilimizdedir?|Hatay|Mersin|Antalya|Şanlıurfa
507|10|C|Drake Geçidi nereler arasındadır?|Güney Amerika ile Antarktika|Afrika ile Madagaskar|Asya ile Alaska|İngiltere ile Fransa
508|10|C|Kapıdağ Yarımadası hangi ilimizdedir?|Balıkesir|Çanakkale|Tekirdağ|Yalova
509|10|C|İpek Yolu kentlerinden Buhara bugün hangi ülkededir?|Özbekistan|Türkmenistan|Tacikistan|İran
510|10|C|Atacama Çölü büyük ölçüde hangi ülkededir?|Şili|Meksika|Namibya|Avustralya
511|10|B|Proton ve nötronu oluşturan parçacıklar hangileridir?|Kuarklar|Fotonlar|Nötrinolar|Elektronlar
512|10|B|DNA’nın çift sarmal modelini 1953’te kimler yayımlamıştır?|Watson ve Crick|Curie ve Becquerel|Bohr ve Planck|Banting ve Best
513|10|B|Satürn’ün en büyük uydusu hangisidir?|Titan|Europa|Ganymede|Triton
514|10|B|Güneş sisteminin en yüksek yanardağı Olympus Mons nerededir?|Mars|Venüs|Ay|Merkür
515|10|B|Elektronegatifliği en yüksek element hangisidir?|Flor|Oksijen|Klor|Azot
516|10|G|Dopamin eksikliğiyle ortaya çıkan, titremeyle bilinen hastalık hangisidir?|Parkinson|Migren|Epilepsi|Astım
517|10|B|Kütlenin korunumu yasasını ortaya koyan kimyager kimdir?|Antoine Lavoisier|John Dalton|Amedeo Avogadro|Joseph Priestley
518|10|B|Kalayın kimyasal simgesi hangisidir?|Sn|Ka|Sb|Ca
519|10|B|Depremleri kaydeden alet hangisidir?|Sismograf|Barograf|Anemometre|Higrometre
520|10|E|Hangisi “Beş Hececiler”den biri değildir?|Ahmet Haşim|Faruk Nafiz Çamlıbel|Orhan Seyfi Orhon|Yusuf Ziya Ortaç
521|10|E|Hangisi İkinci Yeni şairlerinden biri değildir?|Necip Fazıl Kısakürek|Cemal Süreya|Edip Cansever|Turgut Uyar
522|10|E|“Decameron”un yazarı kimdir?|Boccaccio|Dante|Petrarca|Machiavelli
523|10|E|“Kırmızı ve Siyah”ın yazarı kimdir?|Stendhal|Flaubert|Balzac|Zola
524|10|E|İlk Türk romanı sayılan “Taaşşuk-ı Talat ve Fitnat”ın yazarı kimdir?|Şemsettin Sami|Namık Kemal|Ahmet Mithat Efendi|Recaizade Mahmut Ekrem
525|10|D|“Muhteris” sözcüğü ne anlama gelir?|Açgözlü|Saygılı|Ünlü|Korkak
526|10|D|“Mahcubiyet” sözcüğü ne anlama gelir?|Utangaçlık|Zenginlik|Kararlılık|Yalnızlık
527|10|S|Olimpiyatlarda altın madalya kazanan ilk Türk kadın sporcu kimdir?|Nurcan Taylan|Süreyya Ayhan|Hülya Şenyurt|Elvan Abeylegesse
528|10|S|Türkiye olimpiyatlarda ilk altın madalyasını hangi sporda kazanmıştır?|Güreş|Halter|Boks|Atletizm
529|10|S|Sumo güreşinde en yüksek rütbe hangisidir?|Yokozuna|Ozeki|Sekiwake|Komusubi
530|10|S|Golfte bir deliği beklenenden bir vuruş az tamamlamaya ne denir?|Birdie|Bogey|Eagle|Par
531|10|K|“Las Meninas” (Nedimeler) tablosu kime aittir?|Diego Velázquez|Francisco Goya|El Greco|Salvador Dalí
532|10|K|“Peer Gynt” süitlerinin bestecisi kimdir?|Edvard Grieg|Jean Sibelius|Antonín Dvořák|Franz Liszt
533|10|F|“Tatlı Hayat” (La Dolce Vita) filminin yönetmeni kimdir?|Federico Fellini|Vittorio De Sica|Sergio Leone|Roberto Rossellini
534|10|K|Louvre’daki cam piramidin mimarı kimdir?|I. M. Pei|Norman Foster|Frank Gehry|Renzo Piano
535|10|K|İlk Türk operası sayılan “Özsoy”un bestecisi kimdir?|Ahmet Adnan Saygun|Cemal Reşit Rey|Ulvi Cemal Erkin|Necil Kâzım Akses
536|11|T|Tahtta en kısa süre kalan Osmanlı padişahı kimdir?|V. Murat|IV. Mustafa|I. Mustafa|III. Osman
537|11|T|Kâtip Çelebi’nin coğrafya eseri hangisidir?|Cihannüma|Kitab-ı Bahriye|Seyahatname|Mir’âtü’l-Memâlik
538|11|T|Göktürk Devleti’nin kurucusu kimdir?|Bumin Kağan|Bilge Kağan|İlteriş Kağan|Mete Han
539|11|T|Büyük İskender’in hocası olan filozof kimdir?|Aristoteles|Platon|Sokrates|Diyojen
540|11|T|Boston Çay Partisi hangi yıl yapılmıştır?|1773|1789|1812|1861
541|11|T|Pasarofça Antlaşması hangi yıl imzalanmıştır?|1718|1699|1739|1774
542|11|C|Burkina Faso’nun başkenti neresidir?|Ouagadougou|Bamako|Niamey|Lomé
543|11|C|Avrupa anakarasının en batı ucu hangi ülkededir?|Portekiz|İspanya|Fransa|Belçika
544|11|C|Dünyanın en güneydeki ülke başkenti hangisidir?|Wellington|Canberra|Buenos Aires|Santiago
545|11|C|Okyanuslara kıyısı olmayan en büyük ülke hangisidir?|Kazakistan|Moğolistan|Çad|Nijer
546|11|B|Kepler’in birinci yasasına göre gezegen yörüngeleri hangi biçimdedir?|Elips|Tam çember|Parabol|Sarmal
547|11|B|Simgesi W olan element hangisidir?|Tungsten|Vanadyum|Zirkonyum|Berilyum
548|11|G|İnsan vücudunda en çok bulunan mineral hangisidir?|Kalsiyum|Demir|Potasyum|Magnezyum
549|11|B|Atom numarası 79 olan element hangisidir?|Altın|Platin|Gümüş|Kurşun
550|11|E|Türk edebiyatının ilk psikolojik romanı sayılan eser hangisidir?|Eylül|Mai ve Siyah|Araba Sevdası|İntibah
551|11|E|“Fahim Bey ve Biz”in yazarı kimdir?|Abdülhak Şinasi Hisar|Refik Halit Karay|Memduh Şevket Esendal|Peyami Safa
552|11|D|Mevlânâ’nın “Mesnevi”si hangi dilde yazılmıştır?|Farsça|Arapça|Türkçe|Urduca
553|11|E|“Şehname”nin yazarı kimdir?|Firdevsi|Hafız|Sadi|Nizami
554|11|K|“Bahar Ayini” balesinin bestecisi kimdir?|İgor Stravinski|Sergey Prokofyev|Dmitri Şostakoviç|Sergey Rahmaninov
555|11|K|Bilbao Guggenheim Müzesi’nin mimarı kimdir?|Frank Gehry|Zaha Hadid|Renzo Piano|Norman Foster
556|11|K|“Arnolfini’nin Evlenmesi” tablosu kime aittir?|Jan van Eyck|Hieronymus Bosch|Albrecht Dürer|Pieter Bruegel
557|11|S|1974’teki ünlü Ali-Foreman boks maçı hangi ülkede yapılmıştır?|Zaire|Nijerya|Gana|Kenya
558|12|T|Sokullu Mehmet Paşa kaç padişaha sadrazamlık yapmıştır?|3|1|2|5
559|12|T|Gılgamış hangi Sümer kentinin kralıydı?|Uruk|Ur|Lagaş|Nippur
560|12|T|1204’te İstanbul’u işgal eden Haçlı seferi kaçıncısıdır?|Dördüncü|Birinci|Üçüncü|Yedinci
561|12|T|“Vaka-i Hayriye” hangi olayın adıdır?|Yeniçeri Ocağı’nın kaldırılması|Matbaanın kurulması|Tanzimat’ın ilanı|İstanbul’un fethi
562|12|T|“Devlet benim” sözü hangi krala mal edilir?|XIV. Louis|XVI. Louis|I. François|VIII. Henry
563|12|T|1648 Vestfalya Barışı hangi savaşı bitirmiştir?|Otuz Yıl Savaşları|Yüz Yıl Savaşları|Yedi Yıl Savaşları|Güller Savaşı
564|12|C|Paraguay’ın başkenti neresidir?|Asunción|Montevideo|La Paz|Quito
565|12|C|Dünyanın en büyük tuz düzlüğü Uyuni hangi ülkededir?|Bolivya|Şili|Arjantin|Peru
566|12|C|Sokotra Adası hangi ülkeye aittir?|Yemen|Umman|Somali|Hindistan
567|12|C|Bab-ül Mendeb Boğazı Kızıldeniz’i nereye bağlar?|Aden Körfezi’ne|Basra Körfezi’ne|Akdeniz’e|Bengal Körfezi’ne
568|12|G|Beyinde yeni anıların oluşmasında rol oynayan yapı hangisidir?|Hipokampus|Hipofiz|Epifiz|Omurilik soğanı
569|12|B|Einstein Nobel Fizik Ödülü’nü özellikle hangi çalışmasıyla almıştır?|Fotoelektrik etki|Görelilik kuramı|Brown hareketi|Kütle-enerji eşitliği
570|12|B|Güneş’in batıdan doğduğu gezegen hangisidir?|Venüs|Mars|Jüpiter|Satürn
571|12|B|Hangisi DNA’da bulunan bazlardan biri değildir?|Urasil|Adenin|Guanin|Timin
572|12|E|“Sergüzeşt” romanının yazarı kimdir?|Samipaşazade Sezai|Nabizade Nâzım|Ahmet Mithat Efendi|Şemsettin Sami
573|12|E|“Buddenbrooklar”ın yazarı kimdir?|Thomas Mann|Heinrich Böll|Günter Grass|Hermann Hesse
574|12|E|1964’te Nobel Edebiyat Ödülü’nü reddeden yazar kimdir?|Jean-Paul Sartre|Albert Camus|Samuel Beckett|André Gide
575|12|E|“Harname”nin şairi kimdir?|Şeyhî|Fuzuli|Nâbî|Bağdatlı Ruhi
576|12|E|“Mevlid” olarak bilinen “Vesîletü’n-Necât”ın yazarı kimdir?|Süleyman Çelebi|Âşık Paşa|Ahmedî|Kaygusuz Abdal
577|12|K|Bauhaus okulunun kurucusu kimdir?|Walter Gropius|Le Corbusier|Paul Klee|Adolf Loos
578|12|F|“Bisiklet Hırsızları” hangi sinema akımının örneğidir?|Yeni Gerçekçilik|Yeni Dalga|Dışavurumculuk|Dogma 95
579|12|S|1972’de Boris Spasski’yi yenerek dünya satranç şampiyonu olan kimdir?|Bobby Fischer|Anatoli Karpov|Garri Kasparov|Mihail Tal
580|13|T|Prut Savaşı’nda Baltacı Mehmet Paşa’nın kuşattığı Rus çarı kimdir?|I. Petro|IV. İvan|I. Aleksandr|I. Nikolay
581|13|T|1258’de Bağdat’ı alıp Abbasi halifeliğine son veren kimdir?|Hülagü|Cengiz Han|Batu Han|Kubilay Han
582|13|T|Roma’nın ilk imparatoru kimdir?|Augustus|Jül Sezar|Neron|Tiberius
583|13|T|Güney Kutbu’na ilk ulaşan kâşif kimdir?|Roald Amundsen|Robert Scott|Ernest Shackleton|Fridtjof Nansen
584|13|T|Çin’de Ming’den sonra gelen hanedan hangisidir?|Qing|Tang|Song|Yuan
585|13|T|Peloponnesos Savaşı’nın iki büyük rakibi hangisidir?|Atina ile Sparta|Roma ile Kartaca|Persler ile Makedonya|Mısır ile Hitit
586|13|C|Güney Amerika’nın en yüksek dağı Aconcagua hangi ülkededir?|Arjantin|Şili|Peru|Bolivya
587|13|C|Okavango Deltası hangi ülkededir?|Botsvana|Namibya|Zambiya|Kenya
588|13|C|Svalbard Takımadaları hangi ülkeye bağlıdır?|Norveç|Danimarka|İzlanda|Rusya
589|13|B|Entropinin artması termodinamiğin kaçıncı yasasıyla ilgilidir?|İkinci|Sıfırıncı|Birinci|Üçüncü
590|13|B|Oda sıcaklığında sıvı hâlde bulunan ametal hangisidir?|Brom|İyot|Kükürt|Klor
591|13|B|Fermat’nın Son Teoremi’ni kim ispatlamıştır?|Andrew Wiles|Grigori Perelman|Paul Erdős|John Nash
592|13|B|Chandrasekhar limiti hangi gök cisimlerinin kütle sınırıdır?|Beyaz cüceler|Kuyruklu yıldızlar|Gezegenler|Asteroitler
593|13|E|“Divan-ı Hikmet” kime aittir?|Ahmet Yesevî|Yunus Emre|Hacı Bektaş Veli|Edip Ahmet Yükneki
594|13|E|“Usta ile Margarita”nın yazarı kimdir?|Mihail Bulgakov|Boris Pasternak|Vladimir Nabokov|İvan Bunin
595|13|E|“Niteliksiz Adam”ın yazarı kimdir?|Robert Musil|Thomas Bernhard|Elias Canetti|Joseph Roth
596|13|E|“Muhadarat” romanının yazarı kimdir?|Fatma Aliye Hanım|Halide Edip Adıvar|Nigâr Hanım|Şükûfe Nihal
597|13|K|“Dünyevi Zevkler Bahçesi” kime aittir?|Hieronymus Bosch|Pieter Bruegel|Albrecht Dürer|Lucas Cranach
598|13|K|Senfonik şiir “Böyle Buyurdu Zerdüşt”ün bestecisi kimdir?|Richard Strauss|Johann Strauss|Gustav Mahler|Richard Wagner
599|13|F|“Stalker” (İz Sürücü) filminin yönetmeni kimdir?|Andrey Tarkovski|Sergey Ayzenştayn|Nikita Mihalkov|Sergey Paradjanov
600|13|S|Bir Dünya Kupası finalinde üç gol atan ilk futbolcu kimdir?|Geoff Hurst|Pelé|Gerd Müller|Just Fontaine
601|14|T|Osmanlı’nın ilk daimî elçiliği 1793’te hangi şehirde açılmıştır?|Londra|Paris|Viyana|Berlin
602|14|T|Kadeş Savaşı’nda Mısır’ın firavunu kimdi?|II. Ramses|Tutankhamun|Keops|Akhenaton
603|14|T|Mısır hiyerogliflerini kim çözmüştür?|Jean-François Champollion|Howard Carter|Heinrich Schliemann|Arthur Evans
604|14|T|Birinci İznik Konsili hangi yıl toplanmıştır?|325|313|381|451
605|14|T|Otuz Yıl Savaşları’nı başlatan “pencereden atma” olayı hangi şehirde yaşanmıştır?|Prag|Viyana|Münih|Augsburg
606|14|T|Truva’nın kazılarını 1870’lerde yapan arkeolog kimdir?|Heinrich Schliemann|Howard Carter|Leonard Woolley|Carl Humann
607|14|T|Cem Sultan hangi şehirde ölmüştür?|Napoli|Rodos|Venedik|Paris
608|14|C|Vanuatu’nun başkenti neresidir?|Port Vila|Suva|Honiara|Apia
609|14|C|Avrupa’nın en yüksek dağı sayılan Elbruz hangi sıradağlardadır?|Kafkaslar|Alpler|Urallar|Karpatlar
610|14|C|Güney Amerika’nın güney ucundaki Horn Burnu hangi ülkeye aittir?|Şili|Arjantin|Peru|Uruguay
611|14|B|Işık şiddetinin SI birimi hangisidir?|Kandela|Lümen|Lüks|Watt
612|14|G|İnsanda kaç çift kafa siniri vardır?|12|8|10|31
613|14|B|Güneş’ten sonra bize en yakın yıldız yaklaşık kaç ışık yılı uzaktadır?|4,2|1,5|8,6|12
614|14|B|Eskiden “zaç yağı” denilen madde hangisidir?|Sülfürik asit|Nitrik asit|Hidroklorik asit|Asetik asit
615|14|B|Hertzsprung-Russell diyagramı neyi sınıflandırır?|Yıldızları|Mineralleri|Bulutları|Virüsleri
616|14|E|“Mantıku’t-Tayr”ın yazarı kimdir?|Feridüddin Attar|Hafız|Molla Câmî|Ömer Hayyam
617|14|E|“Çorak Ülke”nin şairi kimdir?|T. S. Eliot|Ezra Pound|W. B. Yeats|Dylan Thomas
618|14|E|“Kör Baykuş”un yazarı kimdir?|Sadık Hidayet|Füruğ Ferruhzad|Samed Behrengi|Celal Âl-i Ahmed
619|14|K|“Büyük Kanagawa Dalgası”nın sanatçısı kimdir?|Hokusai|Hiroşige|Utamaro|Yayoi Kusama
620|14|K|“Nibelung Yüzüğü” opera dizisinin bestecisi kimdir?|Richard Wagner|Richard Strauss|Carl Maria von Weber|Giuseppe Verdi
621|14|S|İlk Kış Olimpiyatları 1924’te nerede yapılmıştır?|Chamonix|St. Moritz|Lake Placid|Oslo
622|15|T|Orhun Yazıtları’nı 1893’te kim çözmüştür?|Vilhelm Thomsen|Wilhelm Radloff|Nikolay Yadrintsev|Aurel Stein
623|15|T|Rosetta Taşı bugün hangi müzededir?|British Museum|Louvre|Kahire Müzesi|Bergama Müzesi
624|15|T|Ayasofya’nın mimarları kimlerdir?|Anthemios ile İsidoros|İktinos ile Kallikrates|Apollodoros ile Vitruvius|Hippodamos ile Deinokrates
625|15|T|Hitit çivi yazılı metinlerinin dilini çözen bilim insanı kimdir?|Bedřich Hrozný|Henry Rawlinson|Michael Ventris|Jean-François Champollion
626|15|T|Yüz Yıl Savaşları’nın son büyük muharebesi hangisidir?|Castillon|Agincourt|Crécy|Poitiers
627|15|T|“Codex Cumanicus” hangi Türk topluluğunun dilini belgeler?|Kıpçaklar|Uygurlar|Hazarlar|Oğuzlar
628|15|C|Karalara en uzak nokta olan “Nemo Noktası” hangi okyanustadır?|Büyük Okyanus|Atlas Okyanusu|Hint Okyanusu|Arktik Okyanusu
629|15|C|Mikronezya Federal Devletleri’nin başkenti neresidir?|Palikir|Majuro|Funafuti|Yaren
630|15|C|Nauru’dan sonra yüzölçümü en küçük ada ülkesi hangisidir?|Tuvalu|Malta|Maldivler|Barbados
631|15|B|Nobel Kimya ve Nobel Barış ödüllerini tek başına kazanan kişi kimdir?|Linus Pauling|Marie Curie|Frederick Sanger|John Bardeen
632|15|B|Poincaré varsayımını kim ispatlamıştır?|Grigori Perelman|Andrew Wiles|Terence Tao|Stephen Smale
633|15|B|Krebs döngüsünün diğer adı hangisidir?|Sitrik asit döngüsü|Calvin döngüsü|Üre döngüsü|Glikoliz
634|15|B|Süperiletkenliği 1911’de keşfeden bilim insanı kimdir?|Heike Kamerlingh Onnes|Lev Landau|Pyotr Kapitsa|James Dewar
635|15|B|Kozmik mikrodalga ardalan ışımasını 1960’larda kimler keşfetmiştir?|Penzias ile Wilson|Hubble ile Humason|Watson ile Crick|Michelson ile Morley
636|15|E|İlk Nobel Edebiyat Ödülü’nü kim almıştır?|Sully Prudhomme|Rudyard Kipling|Émile Zola|Henrik Ibsen
637|15|E|“Atabetü’l-Hakayık”ın yazarı kimdir?|Edip Ahmet Yükneki|Yusuf Has Hacip|Ahmet Yesevî|Kaşgarlı Mahmut
638|15|E|“Dede Korkut” hikâyelerinin Dresden nüshasında kaç hikâye vardır?|12|6|24|40
639|15|E|“Muhayyelât”ın yazarı kimdir?|Giritli Aziz Efendi|Veysî|Nergisî|Evliya Çelebi
640|15|K|1927 yapımı “Metropolis”in yönetmeni kimdir?|Fritz Lang|F. W. Murnau|Robert Wiene|Georg Wilhelm Pabst
641|15|K|“Gymnopédies” piyano parçalarının bestecisi kimdir?|Erik Satie|Claude Debussy|Gabriel Fauré|Francis Poulenc
642|15|K|“Merdivenden İnen Çıplak” tablosu kime aittir?|Marcel Duchamp|Francis Picabia|Fernand Léger|Juan Gris
643|15|S|Resmî ilk dünya satranç şampiyonu kimdir?|Wilhelm Steinitz|Emanuel Lasker|José Raúl Capablanca|Paul Morphy
644|15|S|1896’da modern olimpiyatların ilk şampiyonu olan atlet kimdir?|James Connolly|Spiridon Louis|Thomas Burke|Robert Garrett
645|1|Y|Omletin temel malzemesi hangisidir?|Yumurta|Pirinç|Mercimek|Balık
646|1|Y|Hangisi bir tatlıdır?|Baklava|Lahmacun|Turşu|Cacık
647|1|Y|Çikolatanın ham maddesi hangisidir?|Kakao|Buğday|Pancar|Mısır
648|1|Y|Cips en çok hangi sebzeden yapılır?|Patates|Kabak|Havuç|Bezelye
649|1|H|Civciv büyüyünce hangi hayvan olur?|Tavuk|Ördek|Serçe|Kartal
650|1|H|Hangi hayvan suda yaşar?|Balık|Kedi|At|Tavşan
651|1|H|“Ormanların kralı” diye anılan hayvan hangisidir?|Aslan|Zürafa|Sincap|Geyik
652|1|N|Pili biten telefona ne yapılır?|Şarj edilir|Yıkanır|Boyanır|Ütülenir
653|1|N|Bilgisayarda yazı yazmak için hangisi kullanılır?|Klavye|Hoparlör|Kulaklık|Priz
654|1|M|7 + 5 kaç eder?|12|11|13|10
655|1|M|10’un yarısı kaçtır?|5|4|6|2
656|1|M|Karenin kaç köşesi vardır?|4|3|5|6
657|1|F|Şirinler hangi renktir?|Mavi|Yeşil|Sarı|Turuncu
658|1|F|Keloğlan’ın en belirgin özelliği nedir?|Saçının olmaması|Uçabilmesi|Görünmez olması|Çok uzun boylu olması
659|1|D|Hangisi doğru yazılmıştır?|herkes|herkez|herkeş|herkezs
660|2|Y|Cacıkta hangisi bulunur?|Salatalık|Patates|Mısır|Bezelye
661|2|Y|Mantısıyla ünlü ilimiz hangisidir?|Kayseri|Rize|Trabzon|Edirne
662|2|Y|Künefesiyle ünlü ilimiz hangisidir?|Hatay|Samsun|Ankara|Bolu
663|2|Y|Pizza hangi ülkenin mutfağına aittir?|İtalya|Japonya|Rusya|Mısır
664|2|H|Yavrusuna “tay” denilen hayvan hangisidir?|At|İnek|Koyun|Deve
665|2|H|Örümceğin kaç bacağı vardır?|8|6|10|4
666|2|H|Denizde yaşayan ama balık olmayan hayvan hangisidir?|Yunus|Hamsi|Palamut|Levrek
667|2|N|E-posta adreslerinde hangi işaret bulunur?|@|#|%|&
668|2|N|iPhone hangi şirketin ürünüdür?|Apple|Samsung|Nokia|Sony
669|2|N|Wi-Fi ne sağlar?|Kablosuz internet|Elektrik|Sıcak su|Televizyon kumandası
670|2|M|6 × 7 kaç eder?|42|36|48|49
671|2|M|100’den 37 çıkarsa kaç kalır?|63|73|67|53
672|2|M|Yarım düzine kaç eder?|6|12|5|10
673|2|F|“Tom ve Jerry”de Jerry hangi hayvandır?|Fare|Kedi|Köpek|Kuş
674|2|F|Süpermen’in göğsünde hangi harf vardır?|S|B|X|M
675|2|D|Hangisi doğru yazılmıştır?|yanlış|yalnış|yanlıış|yalınış
676|3|Y|Suşi hangi ülkenin mutfağına aittir?|Japonya|Hindistan|Meksika|Fransa
677|3|Y|İskender kebap hangi ilimizle anılır?|Bursa|Adana|Erzurum|Şanlıurfa
678|3|Y|Humusun ana malzemesi hangisidir?|Nohut|Bezelye|Kuru fasulye|Bulgur
679|3|Y|Tahin hangisinden yapılır?|Susam|Haşhaş|Ceviz|Nohut
680|3|H|Pandalar en çok ne yer?|Bambu|Balık|Bal|Muz
681|3|H|Kara hayvanlarının en ağırı hangisidir?|Afrika fili|Gergedan|Su aygırı|Zürafa
682|3|H|Yavrusuna “oğlak” denilen hayvan hangisidir?|Keçi|Koyun|Geyik|Eşek
683|3|N|Microsoft’un kurucularından biri kimdir?|Bill Gates|Steve Jobs|Elon Musk|Jeff Bezos
684|3|N|Facebook’un kurucularından biri kimdir?|Mark Zuckerberg|Bill Gates|Larry Page|Tim Cook
685|3|M|12 × 12 kaç eder?|144|124|132|154
686|3|M|Bir üçgenin iç açıları toplamı kaç derecedir?|180|90|270|360
687|3|M|80’in yüzde 25’i kaçtır?|20|25|40|16
688|3|F|“Titanik” filminin erkek başrolü kimdir?|Leonardo DiCaprio|Brad Pitt|Tom Cruise|Johnny Depp
689|3|F|“G.O.R.A.” filminin senaristi ve başrolü kimdir?|Cem Yılmaz|Ata Demirer|Şahan Gökbakar|Yılmaz Erdoğan
690|3|F|“Karlar Ülkesi”nde buz yaratabilen kraliçe kimdir?|Elsa|Anna|Ariel|Belle
691|3|D|Hangisi doğru yazılmıştır?|yalnız|yanlız|yalnıs|yannız
692|3|D|Hangisi doğru yazılmıştır?|kirpik|kiprik|kirprik|kipirik
693|4|Y|Taco hangi ülkenin mutfağına aittir?|Meksika|İspanya|Hindistan|Yunanistan
694|4|Y|Cağ kebabı hangi ilimizle anılır?|Erzurum|Adana|Bursa|Tokat
695|4|Y|Paella hangi ülkenin yemeğidir?|İspanya|Portekiz|İtalya|Arjantin
696|4|Y|Pişmaniye hangi ilimizle anılır?|Kocaeli|Sakarya|Balıkesir|Bolu
697|4|H|Yavrusuna “enik” denilen hayvan hangisidir?|Köpek|Kedi|Tavşan|Ayı
698|4|H|Koala hangi ağacın yapraklarıyla beslenir?|Okaliptüs|Bambu|Çam|Zeytin
699|4|H|Uçamayan kuş hangisidir?|Deve kuşu|Leylek|Flamingo|Pelikan
700|4|N|Android işletim sistemini geliştiren şirket hangisidir?|Google|Apple|Microsoft|IBM
701|4|N|“GB” kısaltması bilgisayarda neyi belirtir?|Gigabayt|Güç birimi|Görüntü boyutu|Genel bağlantı
702|4|M|15’in karesi kaçtır?|225|215|255|205
703|4|M|Küpün kaç yüzü vardır?|6|4|8|12
704|4|M|Roma rakamı “L” kaçı gösterir?|50|100|500|5
705|4|M|169’un karekökü kaçtır?|13|12|14|17
706|4|F|“Aslan Kral”da Simba’nın babası kimdir?|Mufasa|Scar|Timon|Zazu
707|4|F|Örümcek Adam’ın gerçek adı nedir?|Peter Parker|Bruce Wayne|Clark Kent|Tony Stark
708|4|F|“Muhteşem Yüzyıl” dizisi hangi padişahın dönemini anlatır?|Kanuni Sultan Süleyman|Fatih Sultan Mehmet|II. Abdülhamit|Yavuz Sultan Selim
709|4|D|Hangisi doğru yazılmıştır?|sürpriz|süpriz|sürpirz|sürprız
710|4|D|Hangisi doğru yazılmıştır?|dinozor|dinazor|dinozar|dinazör
711|5|Y|Bozanın yapımında geleneksel olarak hangisi kullanılır?|Darı|Üzüm|Nohut|Susam
712|5|Y|Guakamolenin ana malzemesi hangisidir?|Avokado|Kivi|Brokoli|Bezelye
713|5|Y|Çibörek (çiğ börek) hangi ilimizle anılır?|Eskişehir|Trabzon|Gaziantep|Muğla
714|5|H|Geriye doğru uçabilen kuş hangisidir?|Sinek kuşu|Kartal|Güvercin|Karga
715|5|H|Yumurtlayan memeli hangisidir?|Ornitorenk|Koala|Yarasa|Yunus
716|5|N|Bilgisayarda “CPU” hangi parçadır?|İşlemci|Ekran kartı|Sabit disk|Güç kaynağı
717|5|N|Web sayfalarının iskeletini oluşturan dil hangisidir?|HTML|JPEG|PDF|MP3
718|5|M|2 üzeri 10 kaçtır?|1024|512|2048|1000
719|5|M|Roma rakamıyla MCMXXIII hangi yıldır?|1923|1933|1913|1903
720|5|M|5 faktöriyel (5!) kaçtır?|120|25|60|720
721|5|F|“Eşkıya” filminde Baran’ı kim canlandırmıştır?|Şener Şen|Kadir İnanır|Haluk Bilginer|Uğur Yücel
722|5|F|“Matrix” filminde Neo’yu kim canlandırmıştır?|Keanu Reeves|Will Smith|Nicolas Cage|Matt Damon
723|5|F|Batman hangi şehirde yaşar?|Gotham|Metropolis|Springfield|Hogsmeade
724|5|F|Altın Palmiye hangi film festivalinde verilir?|Cannes|Venedik|Berlin|Toronto
725|5|D|Hangisi doğru yazılmıştır?|egzoz|eksoz|egsoz|ekzos
726|5|D|Hangisi doğru yazılmıştır?|kılavuz|klavuz|kılavüz|kılavız
727|6|Y|Gulaş hangi ülkenin yemeğidir?|Macaristan|İsveç|Hollanda|Portekiz
728|6|Y|Peynir fondüsü hangi ülkeyle anılır?|İsviçre|Danimarka|Polonya|İrlanda
729|6|H|Üç kalbi olan hayvan hangisidir?|Ahtapot|Köpek balığı|Yunus|Deniz kaplumbağası
730|6|H|Yavrularını erkeğin karnındaki kesede taşıdığı canlı hangisidir?|Denizatı|Kanguru|Fok|Yengeç
731|6|H|Komodo ejderi aslında hangi hayvan türüdür?|Kertenkele|Timsah|Yılan|Kaplumbağa
732|6|N|World Wide Web’in mucidi kimdir?|Tim Berners-Lee|Bill Gates|Steve Wozniak|Alan Turing
733|6|N|Linux çekirdeğini geliştiren kişi kimdir?|Linus Torvalds|Dennis Ritchie|Larry Page|Ken Thompson
734|6|M|1’den 100’e kadar sayıların toplamı kaçtır?|5050|5000|5500|4950
735|6|M|Küpün kaç ayrıtı vardır?|12|8|6|10
736|6|F|“Yüzüklerin Efendisi” filmlerinin yönetmeni kimdir?|Peter Jackson|James Cameron|Ridley Scott|George Lucas
737|6|F|“Babam ve Oğlum” filminin yönetmeni kimdir?|Çağan Irmak|Ferzan Özpetek|Sinan Çetin|Mustafa Altıoklar
738|6|F|Charlie Chaplin’in ünlü tiplemesi hangisidir?|Şarlo|Laurel|Zorro|Tintin
739|6|D|Hangisi doğru yazılmıştır?|mahcup|mahçup|mahçub|mağcup
740|6|D|Hangisi doğru yazılmıştır?|orijinal|orjinal|orijınal|orjiinal
741|7|Y|Kimçi hangi ülkenin geleneksel yiyeceğidir?|Kore|Vietnam|Endonezya|Moğolistan
742|7|Y|Borş çorbasına rengini veren sebze hangisidir?|Pancar|Domates|Kırmızı biber|Havuç
743|7|H|Lemurların doğal yaşam alanı neresidir?|Madagaskar|Avustralya|Hindistan|Amazon
744|7|H|Hangisi keseli bir hayvan değildir?|Kunduz|Koala|Kanguru|Vombat
745|7|N|II. Dünya Savaşı’nda Enigma şifresinin çözümüyle anılan matematikçi kimdir?|Alan Turing|John von Neumann|Claude Shannon|Kurt Gödel
746|7|M|Bir altıgenin iç açıları toplamı kaç derecedir?|720|540|900|360
747|7|F|“Jaws” filminin yönetmeni kimdir?|Steven Spielberg|Brian De Palma|Clint Eastwood|Ridley Scott
748|7|F|“Pulp Fiction” filminin yönetmeni kimdir?|Quentin Tarantino|David Lynch|Joel Coen|Oliver Stone
749|7|F|1895’te Paris’te ilk ücretli film gösterimini yapan kardeşler kimdir?|Lumière|Wright|Grimm|Montgolfier
750|7|D|Hangisi doğru yazılmıştır?|inisiyatif|insiyatif|inisyatif|insiyatıf
751|7|D|Hangisi doğru yazılmıştır?|entelektüel|entellektüel|entelektüyel|entellektüyel
752|8|Y|Dünyanın en pahalı baharatı sayılan bitki hangisidir?|Safran|Kakule|Karanfil|Zerdeçal
753|8|H|Kelebekler tadı en çok nereleriyle alır?|Ayaklarıyla|Kanatlarıyla|Gözleriyle|Karınlarıyla
754|8|N|QR kod hangi ülkede geliştirilmiştir?|Japonya|ABD|Güney Kore|Almanya
755|8|N|Makinelerin zekâsını sınamak için önerilen ünlü test hangisidir?|Turing testi|Rorschach testi|Pascal testi|Moore testi
756|8|M|Hangisi asal sayı değildir?|91|89|97|83
757|8|F|“Taksi Şoförü” filminin yönetmeni kimdir?|Martin Scorsese|Francis Ford Coppola|Sidney Lumet|Roman Polanski
758|8|F|“Schindler’in Listesi”nin yönetmeni kimdir?|Steven Spielberg|Roman Polanski|Miloš Forman|Ridley Scott
759|8|D|Hangisi doğru yazılmıştır?|müteahhit|mütahhit|müteahit|mütaahit
760|9|Y|Acı biberin acılığı hangi ölçekle ölçülür?|Scoville|Richter|Beaufort|Kelvin
761|9|H|Kanı bakır içerdiği için mavi olan canlı hangisidir?|Ahtapot|Kurbağa|Penguen|Yarasa
762|9|N|ENIAC nedir?|İlk elektronik bilgisayarlardan biri|İlk cep telefonu|İlk internet sitesi|İlk video oyunu
763|9|N|Python programlama dilini kim geliştirmiştir?|Guido van Rossum|James Gosling|Bjarne Stroustrup|Brendan Eich
764|9|M|Doğal logaritmanın tabanı “e” yaklaşık kaçtır?|2,718|3,142|1,618|1,414
765|9|F|“Potemkin Zırhlısı” filminin yönetmeni kimdir?|Sergey Ayzenştayn|Dziga Vertov|Andrey Tarkovski|Fritz Lang
766|10|Y|Bibere acılığını veren madde hangisidir?|Kapsaisin|Kafein|Tanen|Mentol
767|10|H|“Su ayısı” olarak bilinen dayanıklı canlı hangisidir?|Tardigrad|Amip|Planarya|Hidra
768|10|N|İnternetin öncüsü sayılan bilgisayar ağı hangisidir?|ARPANET|ENIAC|UNIVAC|Minitel
769|10|M|Altın oran yaklaşık kaçtır?|1,618|1,414|2,236|3,142
770|10|F|“Yedinci Mühür” filminin yönetmeni kimdir?|Ingmar Bergman|Carl Theodor Dreyer|Lars von Trier|Luis Buñuel
771|11|N|C programlama dilini kim geliştirmiştir?|Dennis Ritchie|Bjarne Stroustrup|Donald Knuth|Niklaus Wirth
772|11|M|6’dan sonra gelen mükemmel sayı kaçtır?|28|12|24|36
773|11|F|“400 Darbe” filminin yönetmeni kimdir?|François Truffaut|Alain Resnais|Louis Malle|Éric Rohmer
774|12|N|Ağlar arasında ilk e-postayı gönderen mühendis kimdir?|Ray Tomlinson|Vint Cerf|Tim Berners-Lee|Marc Andreessen
775|12|M|Dışbükey çokyüzlülerde “köşe − ayrıt + yüz” kaça eşittir?|2|0|1|4
776|12|F|“Serseri Âşıklar” filminin yönetmeni kimdir?|Jean-Luc Godard|François Truffaut|Claude Chabrol|Jean-Pierre Melville
777|13|M|Ramanujan’ın “ilginç” bulduğu taksi numarası kaçtır?|1729|1089|1331|2187
778|13|N|RSA şifrelemesindeki “R” kimin soyadıdır?|Rivest|Ritchie|Rabin|Raskin
779|14|M|Clay Enstitüsü 2000’de kaç “Milenyum Problemi” açıklamıştır?|7|5|10|23
780|14|F|“Tokyo Hikâyesi” filminin yönetmeni kimdir?|Yasujirō Ozu|Akira Kurosawa|Kenji Mizoguchi|Nagisa Ōshima
781|15|M|Dört renk teoremini 1976’da bilgisayarla kimler kanıtlamıştır?|Appel ile Haken|Hardy ile Littlewood|Diffie ile Hellman|Whitehead ile Russell
782|15|N|İlk bilgisayar faresini tasarlayan ekibin başındaki mucit kimdir?|Douglas Engelbart|Alan Kay|Ivan Sutherland|Jack Kilby
783|1|G|Ateşimizi hangi aletle ölçeriz?|Termometre|Terazi|Cetvel|Pusula
784|1|G|Hastaları muayene eden kişi kimdir?|Doktor|Avukat|Mimar|Pilot
785|1|G|Küçük bir kesiğin üzerine ne yapıştırılır?|Yara bandı|Pul|Zımba teli|Koli bandı
786|1|G|Yemekten önce hangisini yapmak sağlıklıdır?|Elleri yıkamak|Koşmak|Uyumak|Diş fırçalamak
787|1|S|Hangi sporda gol atılır?|Futbol|Güreş|Halter|Yüzme
788|1|S|Olimpiyatlarda birinciye hangi madalya verilir?|Altın|Gümüş|Bronz|Bakır
789|1|S|Bisiklet neyle ilerletilir?|Pedalla|Yelkenle|Benzinle|Kürekle
790|1|X|Türk bayrağında hangi şekiller vardır?|Ay ve yıldız|Güneş ve bulut|Aslan ve kılıç|Haç ve daire
791|1|X|Türkiye’nin para birimi hangisidir?|Türk lirası|Avro|Dolar|Yen
792|1|X|Yılın ilk ayı hangisidir?|Ocak|Mart|Haziran|Eylül
793|1|X|Evlenen çiftler parmaklarına ne takar?|Yüzük|Kolye|Saat|Küpe
794|1|X|Yaya geçidinde öncelik kimindir?|Yayaların|Otomobillerin|Kamyonların|Motosikletlerin
795|1|X|Doğum günü pastasında ne üflenir?|Mum|Balon|Düdük|Kaval
796|2|G|Türkiye’de acil çağrı numarası kaçtır?|112|911|999|119
797|2|G|Hangi besin kemikler için kalsiyum kaynağıdır?|Süt|Çay|Şeker|Kola
798|2|G|Soluk alıp vermeyi sağlayan organ hangisidir?|Akciğer|Mide|Böbrek|Karaciğer
799|2|G|Sağlıklı bir insanda kaç böbrek bulunur?|2|1|3|4
800|2|S|Futbol maçı uzatmasız kaç dakika sürer?|90|60|80|100
801|2|S|Futbolda oyundan atılan oyuncuya hangi kart gösterilir?|Kırmızı|Sarı|Yeşil|Mavi
802|2|S|Trabzonspor’un renkleri hangileridir?|Bordo-mavi|Sarı-kırmızı|Yeşil-beyaz|Sarı-lacivert
803|2|S|Teniste top neyin üzerinden geçirilir?|Filenin|Potanın|Kalenin|Çitin
804|2|X|ABD’nin para birimi hangisidir?|Dolar|Avro|Sterlin|Ruble
805|2|X|Türkiye’nin uluslararası telefon kodu kaçtır?|+90|+1|+44|+49
806|2|X|Artık olmayan bir yıl kaç gündür?|365|360|355|370
807|2|X|Barışın simgesi sayılan kuş hangisidir?|Güvercin|Karga|Kartal|Papağan
808|2|X|İngilizcede “teşekkürler” nasıl denir?|Thank you|Good night|Please|Hello
809|2|X|Zil çalınca öğrencilerin çıktığı dinlenme arasına ne denir?|Teneffüs|Tatil|Mesai|Nöbet
810|3|G|Sağlıklı bir insanın vücut sıcaklığı yaklaşık kaç derecedir?|36,5|30|42|25
811|3|G|Grip en çok hangi yolla bulaşır?|Solunum yoluyla|Güneş ışığıyla|Gürültüyle|Topraktan
812|3|G|Hangi uzman dişlerle ilgilenir?|Ortodontist|Kardiyolog|Ürolog|Psikolog
813|3|S|Basketbolda çizginin gerisinden atılan basket kaç sayıdır?|3|2|4|1
814|3|S|“12 Dev Adam” hangi sporun millî takımıdır?|Basketbol|Voleybol|Futbol|Hentbol
815|3|S|“Filenin Sultanları” hangi sporun millî takımıdır?|Voleybol|Tenis|Basketbol|Hentbol
816|3|S|Judoda en üst dereceyi gösteren kuşaklardan biri hangi renktir?|Siyah|Sarı|Yeşil|Turuncu
817|3|X|İngiltere’nin para birimi hangisidir?|Sterlin|Avro|Dolar|Frank
818|3|X|Japonya’nın para birimi hangisidir?|Yen|Yuan|Won|Rupi
819|3|X|Kanada bayrağında hangi ağacın yaprağı vardır?|Akçaağaç|Meşe|Çınar|Defne
820|3|X|Zodyakta kaç burç vardır?|12|10|7|24
821|3|X|Dünya Kadınlar Günü hangi tarihte kutlanır?|8 Mart|1 Mayıs|14 Şubat|21 Mart
822|3|X|14 Şubat’ta ne kutlanır?|Sevgililer Günü|Anneler Günü|Öğretmenler Günü|İşçi Bayramı
823|4|G|Kansızlığın tıptaki adı nedir?|Anemi|Astım|Migren|Gut
824|4|G|Cilt hastalıklarıyla ilgilenen uzman kimdir?|Dermatolog|Nörolog|Kardiyolog|Ortopedist
825|4|G|Göz hastalıkları uzmanına ne ad verilir?|Oftalmolog|Ürolog|Onkolog|Jinekolog
826|4|G|Besinlerin sindirimi vücutta nerede başlar?|Ağızda|Midede|İnce bağırsakta|Yemek borusunda
827|4|S|Futbolda penaltı noktası kaleye kaç metre uzaklıktadır?|11|9|16|20
828|4|S|Lionel Messi hangi ülkenin millî takımında oynamıştır?|Arjantin|Brezilya|İspanya|Uruguay
829|4|S|Cristiano Ronaldo hangi ülkenin futbolcusudur?|Portekiz|İspanya|Brezilya|İtalya
830|4|S|Pelé hangi ülkenin futbolcusuydu?|Brezilya|Arjantin|Portekiz|Kolombiya
831|4|X|Evliliğin 50. yılına ne ad verilir?|Altın yıl|Gümüş yıl|Pırlanta yıl|İnci yıl
832|4|X|Rusya’nın para birimi hangisidir?|Ruble|Leva|Kron|Zloti
833|4|X|UNICEF kimlerin hakları için çalışır?|Çocukların|Hayvanların|Denizcilerin|Sporcuların
834|4|X|Yunan mitolojisinde tanrıların babası sayılan kimdir?|Zeus|Hermes|Apollon|Ares
835|4|X|Big Ben saat kulesi hangi şehirdedir?|Londra|Paris|New York|Dublin
836|4|X|Nobel ödülleri hangi ülkeyle özdeşleşmiştir?|İsveç|Almanya|Fransa|İsviçre
837|5|G|Kalp hastalıklarıyla ilgilenen tıp dalı hangisidir?|Kardiyoloji|Nöroloji|Üroloji|Dermatoloji
838|5|G|Kansızlığa en sık hangi mineralin eksikliği yol açar?|Demir|Kalsiyum|Sodyum|İyot
839|5|G|İnsan kalbi kaç odacıklıdır?|4|2|3|6
840|5|G|Vücudu mikroplara karşı savunan kan hücreleri hangileridir?|Akyuvarlar|Alyuvarlar|Trombositler|Yağ hücreleri
841|5|S|Toprak kortta oynanan Grand Slam turnuvası hangisidir?|Roland Garros|Wimbledon|ABD Açık|Avustralya Açık
842|5|S|Michael Schumacher hangi sporda şampiyon olmuştur?|Formula 1|Tenis|Kayak|Bisiklet
843|5|S|Tekvando hangi ülkede doğmuştur?|Kore|Japonya|Çin|Tayland
844|5|S|Yaşar Doğu hangi sporda efsaneleşmiştir?|Güreş|Halter|Boks|Okçuluk
845|5|X|Yunan mitolojisinde deniz tanrısı kimdir?|Poseidon|Hades|Zeus|Dionysos
846|5|X|1932’de dünya güzeli seçilen Türk kimdir?|Keriman Halis|Afife Jale|Safiye Ayla|Cahide Sonku
847|5|X|Birleşmiş Milletler’in genel merkezi hangi şehirdedir?|New York|Cenevre|Brüksel|Londra
848|5|X|Brezilya’da hangi dil konuşulur?|Portekizce|İspanyolca|Fransızca|İtalyanca
849|5|X|Avrupa’da hareketli harflerle matbaayı geliştiren kimdir?|Johannes Gutenberg|Leonardo da Vinci|Galileo Galilei|Martin Luther
850|5|X|Kâğıdı ilk üretenler kimlerdir?|Çinliler|Romalılar|Mısırlılar|Araplar
851|6|G|Osteoporoz halk arasında nasıl bilinir?|Kemik erimesi|Şeker hastalığı|Kalp krizi|Bel fıtığı
852|6|G|Kanın pıhtılaşmasını sağlayan hücreler hangileridir?|Trombositler|Alyuvarlar|Akyuvarlar|Sinir hücreleri
853|6|G|Çocuk hastalıklarıyla ilgilenen tıp dalı hangisidir?|Pediatri|Geriatri|Psikiyatri|Radyoloji
854|6|S|Türkiye 2010 Dünya Basketbol Şampiyonası’nı kaçıncı bitirmiştir?|İkinci|Üçüncü|Dördüncü|Altıncı
855|6|S|Hamza Yerlikaya hangi sporda olimpiyat şampiyonu olmuştur?|Güreş|Halter|Boks|Tekvando
856|6|S|Kenan Sofuoğlu hangi sporda dünya şampiyonu olmuştur?|Motosiklet|Otomobil|Bisiklet|Yelken
857|6|X|Pandora’nın kutusunda en son ne kalmıştır?|Umut|Altın|Ateş|Bilgelik
858|6|X|İskandinav mitolojisinde çekiciyle bilinen tanrı kimdir?|Thor|Odin|Loki|Balder
859|6|X|Dünya Mirası Listesi’ni hangi kuruluş hazırlar?|UNESCO|UNICEF|NATO|FIFA
860|6|X|Yunan mitolojisinde bilgelik tanrıçası kimdir?|Athena|Afrodit|Hera|Demeter
861|6|X|İsviçre’nin kaç ulusal dili vardır?|4|1|2|3
862|7|G|Hepatit hangi organın iltihabıdır?|Karaciğer|Böbrek|Mide|Akciğer
863|7|G|Çocuklarda raşitizme hangi vitaminin eksikliği yol açar?|D|C|A|K
864|7|G|Gece körlüğü hangi vitaminin eksikliğinde görülür?|A|C|D|E
865|7|G|Kanser hastalıklarıyla ilgilenen tıp dalı hangisidir?|Onkoloji|Nefroloji|Hematoloji|Nöroloji
866|7|S|Olimpiyat meşalesi geleneksel olarak hangi ülkede yakılır?|Yunanistan|İtalya|Fransa|İsviçre
867|7|S|Maradona “Tanrı’nın Eli” golünü hangi takıma atmıştır?|İngiltere|Almanya|Belçika|İtalya
868|7|S|Rafael Nadal en çok hangi Grand Slam’i kazanmıştır?|Roland Garros|Wimbledon|ABD Açık|Avustralya Açık
869|7|X|Görme engellilerin kullandığı kabartma alfabeyi kim geliştirmiştir?|Louis Braille|Samuel Morse|Louis Pasteur|Helen Keller
870|7|X|Bakışıyla insanları taşa çeviren mitolojik varlık hangisidir?|Medusa|Siren|Kentaur|Pegasus
871|7|X|Ateşi tanrılardan çalıp insanlara veren kimdir?|Prometheus|Herakles|Akhilleus|İkaros
872|7|X|Birleşmiş Milletler hangi yıl kurulmuştur?|1945|1919|1939|1950
873|8|G|Çiçek aşısını geliştiren hekim kimdir?|Edward Jenner|Louis Pasteur|Joseph Lister|Robert Koch
874|8|G|Verem mikrobunu keşfeden bilim insanı kimdir?|Robert Koch|Louis Pasteur|Alexander Fleming|Paul Ehrlich
875|8|G|“El-Kanun fi’t-Tıb”ın yazarı kimdir?|İbn Sina|Farabi|Biruni|Harezmî
876|8|S|1960 Roma maratonunu çıplak ayakla kazanan atlet kimdir?|Abebe Bikila|Haile Gebrselassie|Emil Zátopek|Paavo Nurmi
877|8|S|Basketbolu 1891’de icat eden kişi kimdir?|James Naismith|William Morgan|Walter Camp|Abner Doubleday
878|8|S|FIFA’nın merkezi hangi şehirdedir?|Zürih|Paris|Londra|Nyon
879|8|X|Kızılhaç’ın kuruluşuna öncülük eden kişi kimdir?|Henry Dunant|Florence Nightingale|Albert Schweitzer|Fridtjof Nansen
880|8|X|Eyfel Kulesi 1889’da hangi etkinlik için yapılmıştır?|Dünya Fuarı|Olimpiyatlar|Kraliyet düğünü|Zafer kutlaması
881|8|X|Minotor’un yaşadığı labirent hangi adadadır?|Girit|Rodos|Sicilya|Kıbrıs
882|9|G|1628’de kan dolaşımını açıklayan hekim kimdir?|William Harvey|Andreas Vesalius|Galenos|Ambroise Paré
883|9|G|Böbrek hastalıklarıyla ilgilenen tıp dalı hangisidir?|Nefroloji|Hepatoloji|Pulmonoloji|Endokrinoloji
884|9|S|“Fosbury Flop” hangi atletizm dalında kullanılır?|Yüksek atlama|Uzun atlama|Sırıkla atlama|Üç adım atlama
885|9|S|Bir NBA maçında 100 sayı atan oyuncu kimdir?|Wilt Chamberlain|Michael Jordan|Kobe Bryant|Bill Russell
886|9|S|Ryder Kupası hangi sporda düzenlenir?|Golf|Tenis|Yelken|Binicilik
887|9|X|Uluslararası Adalet Divanı hangi şehirdedir?|Lahey|Cenevre|Strazburg|Viyana
888|9|X|Eski Mısır’ın güneş tanrısı kimdir?|Ra|Anubis|Osiris|Horus
889|9|X|Macaristan’ın para birimi hangisidir?|Forint|Zloti|Leva|Koruna
890|9|X|Güney Kore’nin para birimi hangisidir?|Won|Yen|Yuan|Baht
891|10|G|İnsandan insana ilk kalp naklini 1967’de kim yapmıştır?|Christiaan Barnard|Denton Cooley|Michael DeBakey|Norman Shumway
892|10|G|Stetoskopu 1816’da icat eden hekim kimdir?|René Laennec|Louis Pasteur|Joseph Lister|Claude Bernard
893|10|S|Eddy Merckx hangi sporun efsanesidir?|Bisiklet|Kayak|Tenis|Yelken
894|10|S|Bir Dünya Kupası’nda 13 gol atarak rekor kıran futbolcu kimdir?|Just Fontaine|Gerd Müller|Pelé|Eusébio
895|10|X|Yapay dil Esperanto’yu kim oluşturmuştur?|L. L. Zamenhof|J. R. R. Tolkien|Noam Chomsky|Ferdinand de Saussure
896|10|X|Interpol’ün merkezi hangi şehirdedir?|Lyon|Brüksel|Lahey|Viyana
897|10|X|Gılgamış’ın yakın dostu kimdir?|Enkidu|Marduk|Hammurabi|Enlil
898|10|X|Gürcistan’ın para birimi hangisidir?|Lari|Dram|Manat|Som
899|11|G|El yıkamanın lohusa hummasını azalttığını gösteren hekim kimdir?|Ignaz Semmelweis|Joseph Lister|Rudolf Virchow|John Snow
900|11|G|İnsülini 1921’de elde eden ikili hangisidir?|Banting ile Best|Watson ile Crick|Marshall ile Warren|Florey ile Chain
901|11|S|1960’ta ilk Avrupa Futbol Şampiyonası’nı kim kazanmıştır?|Sovyetler Birliği|İspanya|Yugoslavya|Fransa
902|11|S|1950 Dünya Kupası’nı Maracanã’da kazanan ülke hangisidir?|Uruguay|Brezilya|İtalya|İsveç
903|11|X|1840’ta çıkan ilk yapışkanlı posta pulu hangisidir?|Penny Black|Blue Mauritius|Inverted Jenny|Red Mercury
904|11|X|İason ve arkadaşlarının Altın Post’u aradığı geminin adı nedir?|Argo|Triton|Pegasus|Olympias
905|11|X|Tayland’ın para birimi hangisidir?|Baht|Dong|Kip|Ringgit
906|12|G|Çocuk felcine karşı ilk etkili aşıyı 1955’te kim geliştirmiştir?|Jonas Salk|Albert Sabin|Maurice Hilleman|Max Theiler
907|12|G|Beyinde konuşma üretimiyle ilişkilendirilen bölge hangisidir?|Broca alanı|Hipotalamus|Beyincik|Amigdala
908|12|S|Olimpiyatlarda altın madalya kazanan ilk Türk sporcu kimdir?|Yaşar Erkan|Yaşar Doğu|Celal Atik|Gazanfer Bilge
909|12|X|İskandinav mitolojisinde dünyaları taşıyan ağacın adı nedir?|Yggdrasil|Valhalla|Ragnarök|Mjölnir
910|12|X|Vietnam’ın para birimi hangisidir?|Dong|Riel|Baht|Kyat
911|13|G|“De humani corporis fabrica” ile modern anatomiyi kuran kimdir?|Andreas Vesalius|Galenos|William Harvey|Marcello Malpighi
912|13|S|1950’de ilk Formula 1 dünya şampiyonu olan pilot kimdir?|Giuseppe Farina|Juan Manuel Fangio|Alberto Ascari|Stirling Moss
913|13|X|Yunan mitolojisinde insan ömrünün ipliğini ören kader tanrıçaları kimlerdir?|Moiralar|Musalar|Erinyeler|Nereidler
914|13|X|Moğolistan’ın para birimi hangisidir?|Tugrik|Tenge|Som|Yuan
915|14|G|Mide ülserinin nedeni olan bakteriyi bulup Nobel alan ikili hangisidir?|Marshall ile Warren|Banting ile Best|Hubel ile Wiesel|Köhler ile Milstein
916|14|S|Voleybolu 1895’te geliştiren kişi kimdir?|William G. Morgan|James Naismith|Walter Wingfield|Hiram Conibear
917|14|S|1904 Olimpiyatları hangi şehirde yapılmıştır?|St. Louis|Paris|Chicago|Londra
918|14|X|Bhutan’ın para birimi hangisidir?|Ngultrum|Taka|Rupi|Rufiyaa
919|15|G|1846’da eterle anesteziyi halka açık bir ameliyatta gösteren kimdir?|William Morton|John Snow|James Simpson|Humphry Davy
920|15|S|1877’de ilk Wimbledon tekler şampiyonu olan kimdir?|Spencer Gore|William Renshaw|Frank Hadow|John Hartley
921|15|X|Etiyopya’nın para birimi hangisidir?|Birr|Naira|Rand|Cedi
922|2|C|İngiltere’nin başkenti neresidir?|Londra|Dublin|Edinburgh|Manchester
923|2|C|Fransa’nın başkenti neresidir?|Paris|Brüksel|Lyon|Marsilya
924|2|C|Rusya’nın başkenti neresidir?|Moskova|Kiev|St. Petersburg|Minsk
925|2|C|Azerbaycan’ın başkenti neresidir?|Bakü|Tiflis|Erivan|Aşkabat
926|3|C|Çin’in başkenti neresidir?|Pekin|Tokyo|Şanghay|Seul
927|3|C|ABD’nin başkenti neresidir?|Washington|New York|Los Angeles|Chicago
928|3|C|Portekiz’in başkenti neresidir?|Lizbon|Madrid|Porto|Barselona
929|3|C|Avusturya’nın başkenti neresidir?|Viyana|Berlin|Bern|Salzburg
930|3|C|Bulgaristan’ın başkenti neresidir?|Sofya|Bükreş|Belgrad|Üsküp
931|3|C|Hollanda’nın başkenti neresidir?|Amsterdam|Brüksel|Rotterdam|Kopenhag
932|4|C|Belçika’nın başkenti neresidir?|Brüksel|Amsterdam|Lüksemburg|Anvers
933|4|C|Macaristan’ın başkenti neresidir?|Budapeşte|Bükreş|Prag|Viyana
934|4|C|Polonya’nın başkenti neresidir?|Varşova|Prag|Kraków|Budapeşte
935|4|C|İsveç’in başkenti neresidir?|Stockholm|Oslo|Kopenhag|Helsinki
936|4|C|Danimarka’nın başkenti neresidir?|Kopenhag|Oslo|Stockholm|Helsinki
937|4|C|Romanya’nın başkenti neresidir?|Bükreş|Budapeşte|Sofya|Belgrad
938|4|C|Gürcistan’ın başkenti neresidir?|Tiflis|Erivan|Bakü|Batum
939|3|C|İran’ın başkenti neresidir?|Tahran|Bağdat|İsfahan|Şam
940|3|C|Irak’ın başkenti neresidir?|Bağdat|Şam|Tahran|Basra
941|4|C|Hindistan’ın başkenti neresidir?|Yeni Delhi|Mumbai|İslamabad|Dakka
942|5|C|Tayland’ın başkenti neresidir?|Bangkok|Hanoi|Kuala Lumpur|Manila
943|5|C|Küba’nın başkenti neresidir?|Havana|San Juan|Santo Domingo|Kingston
944|5|C|İrlanda’nın başkenti neresidir?|Dublin|Edinburgh|Belfast|Cardiff
945|5|C|Hırvatistan’ın başkenti neresidir?|Zagreb|Belgrad|Ljubljana|Saraybosna
946|5|C|Sırbistan’ın başkenti neresidir?|Belgrad|Zagreb|Üsküp|Sofya
947|6|C|Şili’nin başkenti neresidir?|Santiago|Buenos Aires|Lima|Montevideo
948|6|C|Peru’nun başkenti neresidir?|Lima|Quito|Bogotá|Santiago
949|6|C|Vietnam’ın başkenti neresidir?|Hanoi|Bangkok|Ho Chi Minh|Manila
950|6|C|Malezya’nın başkenti neresidir?|Kuala Lumpur|Cakarta|Singapur|Bangkok
951|5|C|Ukrayna’nın başkenti neresidir?|Kiev|Minsk|Varşova|Moskova
952|6|C|Pakistan’ın başkenti neresidir?|İslamabad|Karaçi|Kabil|Dakka
953|7|C|Kolombiya’nın başkenti neresidir?|Bogotá|Caracas|Quito|Lima
954|8|C|Uruguay’ın başkenti neresidir?|Montevideo|Asunción|Buenos Aires|Santiago
955|7|C|Kenya’nın başkenti neresidir?|Nairobi|Kampala|Mombasa|Addis Ababa
956|8|C|Etiyopya’nın başkenti neresidir?|Addis Ababa|Nairobi|Hartum|Asmara
957|6|C|Özbekistan’ın başkenti neresidir?|Taşkent|Semerkant|Bişkek|Astana
958|7|C|Kırgızistan’ın başkenti neresidir?|Bişkek|Taşkent|Duşanbe|Almatı
959|7|C|Türkmenistan’ın başkenti neresidir?|Aşkabat|Taşkent|Duşanbe|Bişkek
960|9|C|Tacikistan’ın başkenti neresidir?|Duşanbe|Bişkek|Aşkabat|Kabil
961|8|C|Slovenya’nın başkenti neresidir?|Ljubljana|Zagreb|Bratislava|Maribor
962|7|C|Slovakya’nın başkenti neresidir?|Bratislava|Ljubljana|Prag|Budapeşte
963|9|C|Letonya’nın başkenti neresidir?|Riga|Vilnius|Tallinn|Helsinki
964|9|C|Litvanya’nın başkenti neresidir?|Vilnius|Riga|Tallinn|Minsk
965|8|C|Moldova’nın başkenti neresidir?|Kişinev|Bükreş|Odessa|Tiraspol
966|9|C|Karadağ’ın başkenti neresidir?|Podgorica|Tiran|Üsküp|Priştine
967|9|C|Senegal’in başkenti neresidir?|Dakar|Bamako|Abidjan|Konakri
968|10|C|Gana’nın başkenti neresidir?|Akra|Lagos|Lomé|Abidjan
969|7|C|Nepal’in başkenti neresidir?|Katmandu|Thimphu|Dakka|Yeni Delhi
970|10|C|Kamboçya’nın başkenti neresidir?|Phnom Penh|Vientiane|Hanoi|Bangkok
971|11|C|Laos’un başkenti neresidir?|Vientiane|Phnom Penh|Hanoi|Yangon
972|11|C|Zambiya’nın başkenti neresidir?|Lusaka|Harare|Lilongve|Gaborone
973|12|C|Namibya’nın başkenti neresidir?|Windhoek|Gaborone|Harare|Luanda
974|11|C|Madagaskar’ın başkenti neresidir?|Antananarivo|Maputo|Moroni|Port Louis
975|13|C|Surinam’ın başkenti neresidir?|Paramaribo|Georgetown|Cayenne|Caracas
976|13|C|Brunei’nin başkenti neresidir?|Bandar Seri Begawan|Kuala Lumpur|Dili|Manila
977|12|C|Eritre’nin başkenti neresidir?|Asmara|Addis Ababa|Cibuti|Mogadişu
978|13|C|Papua Yeni Gine’nin başkenti neresidir?|Port Moresby|Honiara|Suva|Dili
979|14|C|Malavi’nin başkenti neresidir?|Lilongve|Lusaka|Blantyre|Harare
980|15|C|Kiribati’nin başkenti neresidir?|Tarawa|Funafuti|Majuro|Apia
981|15|C|Komorlar’ın başkenti neresidir?|Moroni|Port Louis|Victoria|Antananarivo
982|15|C|Lesotho’nun başkenti neresidir?|Maseru|Mbabane|Gaborone|Maputo
983|2|C|34 plaka kodu hangi ilimize aittir?|İstanbul|Ankara|Antalya|Samsun
984|2|C|06 plaka kodu hangi ilimize aittir?|Ankara|Trabzon|İzmir|İstanbul
985|3|C|35 plaka kodu hangi ilimize aittir?|İzmir|Ankara|İstanbul|Adana
986|3|C|01 plaka kodu hangi ilimize aittir?|Adana|İstanbul|Antalya|Samsun
987|4|C|07 plaka kodu hangi ilimize aittir?|Antalya|Konya|Trabzon|İzmir
988|4|C|16 plaka kodu hangi ilimize aittir?|Bursa|Antalya|Adana|İzmir
989|4|C|61 plaka kodu hangi ilimize aittir?|Trabzon|Adana|Bursa|Gaziantep
990|5|C|42 plaka kodu hangi ilimize aittir?|Konya|Gaziantep|Samsun|Trabzon
991|5|C|27 plaka kodu hangi ilimize aittir?|Gaziantep|Erzurum|Antalya|Trabzon
992|5|C|55 plaka kodu hangi ilimize aittir?|Samsun|Şanlıurfa|Trabzon|Gaziantep
993|6|C|63 plaka kodu hangi ilimize aittir?|Şanlıurfa|Malatya|Van|Kayseri
994|6|C|38 plaka kodu hangi ilimize aittir?|Kayseri|Muğla|Gaziantep|Malatya
995|6|C|25 plaka kodu hangi ilimize aittir?|Erzurum|Şanlıurfa|Van|Diyarbakır
996|6|C|21 plaka kodu hangi ilimize aittir?|Diyarbakır|Konya|Kayseri|Şanlıurfa
997|7|C|44 plaka kodu hangi ilimize aittir?|Malatya|Muğla|Van|Diyarbakır
998|7|C|48 plaka kodu hangi ilimize aittir?|Muğla|Van|Kayseri|Edirne
999|7|C|33 plaka kodu hangi ilimize aittir?|Mersin|Muğla|Şanlıurfa|Malatya
1000|7|C|65 plaka kodu hangi ilimize aittir?|Van|Rize|Erzurum|Sivas
1001|8|C|58 plaka kodu hangi ilimize aittir?|Sivas|Düzce|Malatya|Mersin
1002|7|C|53 plaka kodu hangi ilimize aittir?|Rize|Muğla|Erzurum|Mersin
1003|8|C|22 plaka kodu hangi ilimize aittir?|Edirne|Sivas|Muğla|Mersin
1004|8|C|81 plaka kodu hangi ilimize aittir?|Düzce|Mersin|Malatya|Van
1005|4|C|Erzurum hangi coğrafi bölgemizdedir?|Doğu Anadolu|Karadeniz|İç Anadolu|Akdeniz
1006|3|C|Mersin hangi coğrafi bölgemizdedir?|Akdeniz|Ege|Marmara|Karadeniz
1007|3|C|Aydın hangi coğrafi bölgemizdedir?|Ege|Akdeniz|Marmara|İç Anadolu
1008|3|C|Ordu hangi coğrafi bölgemizdedir?|Karadeniz|Marmara|Doğu Anadolu|Ege
1009|4|C|Mardin hangi coğrafi bölgemizdedir?|Güneydoğu Anadolu|Doğu Anadolu|Akdeniz|İç Anadolu
1010|6|C|Sivas hangi coğrafi bölgemizdedir?|İç Anadolu|Doğu Anadolu|Karadeniz|Ege
1011|4|C|Kırklareli hangi coğrafi bölgemizdedir?|Marmara|Karadeniz|Ege|İç Anadolu
1012|7|C|Kütahya hangi coğrafi bölgemizdedir?|Ege|Marmara|İç Anadolu|Karadeniz
1013|7|C|Malatya hangi coğrafi bölgemizdedir?|Doğu Anadolu|Güneydoğu Anadolu|İç Anadolu|Akdeniz
1014|7|C|Kahramanmaraş hangi coğrafi bölgemizdedir?|Akdeniz|Güneydoğu Anadolu|Doğu Anadolu|İç Anadolu
1015|2|C|Pisa Kulesi hangi ülkededir?|İtalya|Fransa|İspanya|Yunanistan
1016|4|C|Kremlin Sarayı hangi ülkededir?|Rusya|Polonya|Ukrayna|Finlandiya
1017|6|C|Petra Antik Kenti hangi ülkededir?|Ürdün|Suriye|Mısır|Lübnan
1018|8|C|Angkor Wat Tapınağı hangi ülkededir?|Kamboçya|Tayland|Vietnam|Endonezya
1019|5|C|Niagara Şelalesi’nin bir yakası hangi ülkededir?|Kanada|Meksika|Brezilya|Norveç
1020|3|C|Fuji Dağı hangi ülkededir?|Japonya|Çin|Endonezya|Nepal
1021|5|C|Elhamra Sarayı hangi ülkededir?|İspanya|Fas|Portekiz|Cezayir
1022|6|C|Etna Yanardağı hangi ülkededir?|İtalya|Yunanistan|İzlanda|Portekiz
1023|5|C|Stonehenge hangi ülkededir?|İngiltere|İrlanda|Fransa|Danimarka
1024|6|C|Great Barrier (Büyük Set) Resifi hangi ülkededir?|Avustralya|Endonezya|Filipinler|Meksika
1025|7|C|Chichén Itzá hangi ülkededir?|Meksika|Peru|Guatemala|Kolombiya
1026|7|C|Persepolis harabeleri hangi ülkededir?|İran|Irak|Suriye|Afganistan
1027|7|C|Neuschwanstein Şatosu hangi ülkededir?|Almanya|Avusturya|İsviçre|Çekya
1028|10|C|Timbuktu kenti hangi ülkededir?|Mali|Nijer|Çad|Sudan
1029|10|C|Borobudur Tapınağı hangi ülkededir?|Endonezya|Tayland|Myanmar|Sri Lanka
1030|12|C|Lalibela kaya kiliseleri hangi ülkededir?|Etiyopya|Eritre|Sudan|Kenya
1031|9|C|Potala Sarayı hangi ülkededir?|Çin|Nepal|Hindistan|Bhutan
1032|11|C|Tikal Maya kenti hangi ülkededir?|Guatemala|Meksika|Honduras|Belize
1033|7|C|Ihlara Vadisi hangi ilimizdedir?|Aksaray|Konya|Kırşehir|Karaman
1034|6|C|Köprülü Kanyon hangi ilimizdedir?|Antalya|Isparta|Mersin|Burdur
1035|3|C|Uzungöl hangi ilimizdedir?|Trabzon|Rize|Artvin|Giresun
1036|4|C|Ayder Yaylası hangi ilimizdedir?|Rize|Trabzon|Ordu|Bolu
1037|3|C|Abant Gölü hangi ilimizdedir?|Bolu|Sakarya|Düzce|Kocaeli
1038|2|C|Ölüdeniz hangi ilimizdedir?|Muğla|İzmir|Aydın|Mersin
1039|5|C|Hasankeyf hangi ilimizdedir?|Batman|Siirt|Mardin|Diyarbakır
1040|4|C|Akdamar Adası hangi ilimizdedir?|Van|Bitlis|Kars|Ağrı
1041|5|C|Bergama Antik Kenti hangi ilimizdedir?|İzmir|Balıkesir|Manisa|Aydın
1042|7|C|Afrodisias Antik Kenti hangi ilimizdedir?|Aydın|Denizli|Muğla|Burdur
1043|8|C|Sardes Antik Kenti hangi ilimizdedir?|Manisa|Uşak|İzmir|Kütahya
1044|8|C|Gordion Antik Kenti hangi ilimizdedir?|Ankara|Eskişehir|Çorum|Kırıkkale
1045|8|C|Alacahöyük hangi ilimizdedir?|Çorum|Yozgat|Amasya|Kastamonu
1046|9|C|Sagalassos Antik Kenti hangi ilimizdedir?|Burdur|Isparta|Antalya|Denizli
1047|9|C|Karain Mağarası hangi ilimizdedir?|Antalya|Mersin|Hatay|Burdur
1049|6|C|Cumalıkızık köyü hangi ilimizdedir?|Bursa|Bilecik|Balıkesir|Yalova
1050|7|C|Divriği Ulu Camii hangi ilimizdedir?|Sivas|Erzincan|Malatya|Tokat
1051|8|C|Çifte Minareli Medrese ve Üç Kümbetler hangi ilimizdedir?|Erzurum|Bayburt|Bitlis|Kars
1052|9|C|Kaunos kaya mezarları hangi ilimizdedir?|Muğla|Antalya|Aydın|Denizli
1053|2|T|İstanbul hangi yıl fethedilmiştir?|1453|1071|1299|1923
1054|3|T|Atatürk hangi yıl doğmuştur?|1881|1876|1890|1871
1055|2|T|Atatürk hangi yıl vefat etmiştir?|1938|1930|1945|1923
1056|4|T|Ankara hangi yıl başkent olmuştur?|1923|1920|1925|1930
1057|6|T|Amasya Genelgesi hangi yıl yayımlanmıştır?|1919|1918|1920|1921
1058|4|T|Büyük Taarruz hangi yıl yapılmıştır?|1922|1919|1920|1921
1059|6|T|Mondros Ateşkesi hangi yıl imzalanmıştır?|1918|1914|1920|1923
1060|6|T|Sevr Antlaşması hangi yıl imzalanmıştır?|1920|1918|1922|1923
1061|4|T|Harf Devrimi hangi yıl yapılmıştır?|1928|1923|1925|1934
1062|6|T|Şapka Kanunu hangi yıl kabul edilmiştir?|1925|1923|1928|1934
1063|7|T|Türk Medeni Kanunu hangi yıl kabul edilmiştir?|1926|1923|1928|1930
1064|5|T|Kıbrıs Barış Harekâtı hangi yıl yapılmıştır?|1974|1964|1980|1983
1065|6|T|Çernobil faciası hangi yıl yaşanmıştır?|1986|1979|1991|1995
1066|7|T|ABD Başkanı Kennedy hangi yıl suikasta uğramıştır?|1963|1958|1968|1972
1067|4|T|İnsan Ay’a ilk kez hangi yıl ayak basmıştır?|1969|1959|1975|1981
1068|6|T|Sovyetler Birliği hangi yıl dağılmıştır?|1991|1985|1989|1997
1069|7|T|Amerikan Bağımsızlık Bildirgesi hangi yıl kabul edilmiştir?|1776|1789|1812|1865
1070|9|T|Niğbolu Savaşı hangi yıl yapılmıştır?|1396|1389|1402|1444
1071|10|T|Varna Savaşı hangi yıl yapılmıştır?|1444|1396|1402|1448
1072|8|T|I. Kosova Savaşı hangi yıl yapılmıştır?|1389|1364|1396|1448
1073|8|T|Karlofça Antlaşması hangi yıl imzalanmıştır?|1699|1606|1718|1774
1074|7|T|II. Viyana Kuşatması hangi yıl yapılmıştır?|1683|1529|1606|1699
1075|9|T|Patrona Halil İsyanı hangi yıl çıkmıştır?|1730|1703|1807|1826
1076|8|T|31 Mart Vakası hangi yıl yaşanmıştır?|1909|1876|1908|1913
1077|6|T|II. Meşrutiyet hangi yıl ilan edilmiştir?|1908|1876|1839|1920
1078|8|T|Trablusgarp Savaşı hangi yıl başlamıştır?|1911|1908|1912|1914
1079|11|T|Selahaddin Eyyubi Kudüs’ü hangi yıl almıştır?|1187|1099|1204|1258
1080|13|T|Roma’nın geleneksel kuruluş tarihi hangisidir?|MÖ 753|MÖ 509|MÖ 146|MÖ 27
1081|12|T|Büyük Londra Yangını hangi yıl çıkmıştır?|1666|1605|1707|1755
1082|12|T|Büyük Lizbon depremi hangi yıl olmuştur?|1755|1666|1783|1812
1083|5|T|Osmanlı’nın son padişahı kimdir?|VI. Mehmet Vahdettin|V. Mehmet Reşat|II. Abdülhamit|Abdülmecit
1084|6|T|Türkiye’nin üçüncü cumhurbaşkanı kimdir?|Celal Bayar|Cemal Gürsel|İsmet İnönü|Fahri Korutürk
1085|4|T|“Yavuz” sanıyla anılan padişah kimdir?|I. Selim|II. Selim|I. Mehmet|II. Osman
1086|2|T|İstiklal Savaşı’nın “Gazi” sanlı başkomutanı kimdir?|Mustafa Kemal Paşa|Kâzım Karabekir|İsmet Paşa|Fevzi Paşa
1087|3|T|Çanakkale’de 215 kiloluk mermiyi taşıdığı anlatılan er kimdir?|Seyit Onbaşı|Hasan Tahsin|Ezineli Yahya Çavuş|Sütçü İmam
1088|6|T|Kurtuluş Savaşı’nda Doğu Cephesi komutanı kimdir?|Kâzım Karabekir|Ali Fuat Cebesoy|Refet Bele|Nurettin Paşa
1089|4|T|Moğol İmparatorluğu’nun kurucusu kimdir?|Cengiz Han|Kubilay Han|Timur|Attila
1090|5|T|Avrupa Hun hükümdarı, “Tanrı’nın Kırbacı” kimdir?|Attila|Mete Han|Balamir|Bumin Kağan
1091|7|T|Büyük Selçuklu’nun kurucusu kimdir?|Tuğrul Bey|Alparslan|Melikşah|Sencer
1092|8|T|“Siyasetname”nin yazarı Selçuklu veziri kimdir?|Nizamülmülk|Amidülmülk|Sadeddin Köpek|Sokullu
1093|6|T|İkinci Dünya Savaşı’nda İngiltere başbakanı kimdir?|Winston Churchill|Neville Chamberlain|Clement Attlee|Anthony Eden
1094|4|T|Fransa’da kendini imparator ilan eden general kimdir?|Napolyon Bonapart|Charles de Gaulle|XIV. Louis|Robespierre
1095|5|T|Güney Afrika’nın ilk siyahi devlet başkanı kimdir?|Nelson Mandela|Desmond Tutu|Thabo Mbeki|Kofi Annan
1096|5|T|Küba Devrimi’nin önderi kimdir?|Fidel Castro|Che Guevara|Hugo Chávez|Salvador Allende
1097|8|T|Rus Çarlığı’nın son çarı kimdir?|II. Nikolay|III. Aleksandr|I. Petro|II. Aleksandr
1098|13|T|Mısır Memlük sultanı, Ayn Calut galibi kimdir?|Kutuz|Kansu Gavri|Kayıtbay|Aybek
1099|9|T|Tutankhamun’un mezarını 1922’de bulan arkeolog kimdir?|Howard Carter|Arthur Evans|Flinders Petrie|Leonard Woolley
1100|12|T|Knossos Sarayı’nı kazan arkeolog kimdir?|Arthur Evans|Heinrich Schliemann|Howard Carter|Carl Blegen
1101|6|T|Dünyanın çevresini dolaşan ilk seferi başlatan denizci kimdir?|Macellan|Kristof Kolomb|Vasco da Gama|James Cook
1102|7|T|Hindistan’a Ümit Burnu’ndan giden Portekizli denizci kimdir?|Vasco da Gama|Bartolomeu Dias|Macellan|Pedro Cabral
1103|4|T|“Seyahatname”nin yazarı kimdir?|Evliya Çelebi|Kâtip Çelebi|Piri Reis|İbn Battuta
1104|7|T|İbranilerin bilge kralı, Davut’un oğlu kimdir?|Süleyman|Saul|Musa|Yusuf
1105|7|T|Roma’ya karşı köle isyanını yöneten gladyatör kimdir?|Spartaküs|Leonidas|Hannibal|Vercingetorix
1106|8|T|Termopylai’de 300 Spartalıya komuta eden kral kimdir?|Leonidas|Perikles|Agamemnon|Lykurgos
1107|7|T|İngiltere’nin altı kez evlenen kralı kimdir?|VIII. Henry|I. Charles|III. Richard|V. George
1108|12|T|Fatih’in fetihten sonra idam ettirdiği Çandarlı sadrazam kimdir?|Halil Paşa|Ali Paşa|İbrahim Paşa|Hayrettin Paşa
1109|5|B|Gümüş elementinin simgesi hangisidir?|Ag|Au|Gm|Al
1110|5|B|Bakır elementinin simgesi hangisidir?|Cu|Ba|Co|Cr
1111|2|B|Oksijen elementinin simgesi hangisidir?|O|Ok|X|H
1112|3|B|Karbon elementinin simgesi hangisidir?|C|K|Ca|Kr
1113|6|B|Sodyum elementinin simgesi hangisidir?|Na|So|S|Sd
1114|6|B|Potasyum elementinin simgesi hangisidir?|K|P|Po|Pt
1115|7|B|Cıva elementinin simgesi hangisidir?|Hg|Cv|Ag|Mg
1116|6|B|Çinko elementinin simgesi hangisidir?|Zn|Cn|Zr|Ci
1117|3|B|Helyum elementinin simgesi hangisidir?|He|H|Hl|Hy
1118|5|B|Uranyum elementinin simgesi hangisidir?|U|Ur|Un|Rn
1119|11|B|Antimon elementinin simgesi hangisidir?|Sb|An|At|Am
1120|9|B|Manganez elementinin simgesi hangisidir?|Mn|Mg|Ma|Mo
1121|9|B|Arsenik elementinin simgesi hangisidir?|As|Ar|Ac|Rs
1122|12|B|Stronsiyum elementinin simgesi hangisidir?|Sr|St|Sn|Sm
1123|6|B|Rüzgâr hızı hangi aletle ölçülür?|Anemometre|Barometre|Higrometre|Termometre
1124|7|B|Havadaki nem hangi aletle ölçülür?|Higrometre|Barometre|Anemometre|Altimetre
1125|6|B|Elektrik akımı hangi aletle ölçülür?|Ampermetre|Voltmetre|Barometre|Kronometre
1126|8|B|Yükseklik hangi aletle ölçülür?|Altimetre|Batimetre|Odometre|Takometre
1127|7|B|Kuvvet hangi aletle ölçülür?|Dinamometre|Termometre|Kronometre|Ampermetre
1128|9|B|Motorun devir sayısı hangi aletle ölçülür?|Takometre|Odometre|Altimetre|Manometre
1129|9|B|Kapalı kaptaki gaz basıncı hangi aletle ölçülür?|Manometre|Barograf|Higrometre|Piknometre
1130|5|B|Kuvvetin birimi hangisidir?|Newton|Joule|Watt|Volt
1131|6|B|Gücün birimi hangisidir?|Watt|Newton|Pascal|Ohm
1132|6|B|Enerjinin birimi hangisidir?|Joule|Newton|Hertz|Amper
1133|5|B|Elektrik akımının birimi hangisidir?|Amper|Volt|Ohm|Watt
1134|10|B|Manyetik akı yoğunluğunun birimi hangisidir?|Tesla|Henry|Farad|Weber
1135|9|B|Elektrik yükünün birimi hangisidir?|Coulomb|Farad|Siemens|Tesla
1136|11|B|Sığanın birimi hangisidir?|Farad|Henry|Coulomb|Siemens
1137|11|B|Radyoaktivitenin SI birimi hangisidir?|Becquerel|Sievert|Gray|Curie
1138|5|B|Güneş’e yakınlıkta dördüncü sırada olan hangi gezegendir?|Mars|Venüs|Jüpiter|Merkür
1139|4|B|Güneş’e en uzak olan hangi gezegendir?|Neptün|Uranüs|Satürn|Jüpiter
1140|5|B|“Çoban Yıldızı” diye anılan hangi gezegendir?|Venüs|Mars|Merkür|Jüpiter
1141|8|B|Yan yatmış gibi dönen hangi gezegendir?|Uranüs|Neptün|Satürn|Mars
1142|6|B|Büyük Kırmızı Leke’siyle bilinen hangi gezegendir?|Jüpiter|Mars|Satürn|Venüs
1143|9|B|Phobos ve Deimos adlı uyduları olan hangi gezegendir?|Mars|Jüpiter|Neptün|Uranüs
1144|5|B|Üç hareket yasasını ortaya koyan bilim insanı kimdir?|Isaac Newton|Albert Einstein|Johannes Kepler|Niels Bohr
1145|4|B|“Dünya dönüyor” dediği için yargılanan bilgin kimdir?|Galileo Galilei|Nikolaus Kopernik|Tycho Brahe|Giordano Bruno
1146|7|B|Güneş merkezli evren modelini 1543’te yayımlayan kimdir?|Nikolaus Kopernik|Johannes Kepler|Batlamyus|Tycho Brahe
1147|2|B|Elektrik ampulünü geliştirmesiyle tanınan mucit kimdir?|Thomas Edison|Alexander Graham Bell|James Watt|Samuel Morse
1148|5|B|Buhar makinesini verimli duruma getiren mucit kimdir?|James Watt|George Stephenson|Thomas Edison|Rudolf Diesel
1149|3|B|Uçağı ilk uçuran kardeşlerin soyadı nedir?|Wright|Lumière|Montgolfier|Grimm
1150|5|B|Alternatif akım çalışmalarıyla tanınan mucit kimdir?|Nikola Tesla|Thomas Edison|Alessandro Volta|Michael Faraday
1151|7|B|İlk pili yapan bilim insanı kimdir?|Alessandro Volta|Luigi Galvani|André Ampère|Georg Ohm
1152|9|B|Elektromanyetik indüksiyonu bulan kimdir?|Michael Faraday|James Maxwell|Heinrich Hertz|Hans Ørsted
1153|8|B|Elektron yörüngeli atom modelinin sahibi Danimarkalı kimdir?|Niels Bohr|Ernest Rutherford|John Dalton|Max Born
1154|10|B|“Hücre” adını ilk kullanan bilim insanı kimdir?|Robert Hooke|Antonie van Leeuwenhoek|Theodor Schwann|Rudolf Virchow
1155|6|B|X ışınlarını bulan bilim insanı kimdir?|Wilhelm Röntgen|Henri Becquerel|Marie Curie|Max Planck
1156|8|B|Evrenin genişlediğini gözleyen gök bilimci kimdir?|Edwin Hubble|Carl Sagan|Harlow Shapley|Georges Lemaître
1157|5|B|“Zamanın Kısa Tarihi”nin yazarı kimdir?|Stephen Hawking|Carl Sagan|Richard Feynman|Albert Einstein
1158|4|B|Nobel alan ilk Türk bilim insanı kimdir?|Aziz Sancar|Cahit Arf|Gazi Yaşargil|Feza Gürsey
1159|6|B|10 liralık banknotta yer alan matematikçi kimdir?|Cahit Arf|Aziz Sancar|Ali Kuşçu|Feza Gürsey
1160|7|B|Cebir biliminin kurucusu sayılan bilgin kimdir?|Harezmî|Biruni|İbn Sina|Farabi
1161|10|B|Kıtaların kaydığını öne süren bilim insanı kimdir?|Alfred Wegener|Charles Lyell|James Hutton|Charles Richter
1162|13|B|Pulsarları keşfeden gök bilimci kimdir?|Jocelyn Bell Burnell|Vera Rubin|Annie Cannon|Henrietta Leavitt
1163|9|B|Kuantum kuramını 1900’de başlatan kimdir?|Max Planck|Werner Heisenberg|Erwin Schrödinger|Albert Einstein
1164|14|B|Sefeid yıldızlarında dönem-parlaklık ilişkisini bulan kimdir?|Henrietta Leavitt|Vera Rubin|Cecilia Payne|Annie Cannon
1165|15|B|Yıldızların çoğunlukla hidrojenden oluştuğunu gösteren kimdir?|Cecilia Payne|Henrietta Leavitt|Vera Rubin|Caroline Herschel
1166|3|B|Buzun erimesi hangi olaydır?|Hâl değişimi|Yanma|Paslanma|Çürüme
1167|4|B|Demirin paslanması nasıl bir değişimdir?|Kimyasal|Fiziksel|Mekanik|Nükleer
1168|4|B|Güneş tutulmasında ortada kalan gök cismi hangisidir?|Ay|Dünya|Güneş|Mars
1169|1|B|Suyun gaz hâline ne denir?|Buhar|Buz|Kar|Dolu
1170|1|B|Bitkinin toprağa tutunan bölümü hangisidir?|Kök|Yaprak|Çiçek|Meyve
1171|1|B|Yaprakları sonbaharda dökülen hangisidir?|Ağaç|Kaktüs|Mantar|Yosun
1172|1|B|Gündüz gökyüzünü aydınlatan nedir?|Güneş|Ay|Yıldız|Şimşek
1173|2|B|Mıknatıs hangisini çeker?|Demiri|Tahtayı|Camı|Plastiği
1174|1|B|Deniz suyunun tadı nasıldır?|Tuzlu|Şekerli|Ekşi|Acı
1175|3|B|Hangisi yenilenebilir enerji kaynağıdır?|Rüzgâr|Kömür|Petrol|Doğal gaz
1176|4|B|Hangisi fosil yakıttır?|Kömür|Rüzgâr|Güneş|Dalga
1177|5|B|Dünya’nın katmanlarından en dıştaki hangisidir?|Yer kabuğu|Manto|Dış çekirdek|İç çekirdek
1178|7|B|Ay, Dünya’nın çevresini yaklaşık kaç günde dolanır?|27|14|60|365
1179|7|B|Dünya’nın yaşı yaklaşık kaç milyar yıldır?|4,5|1,5|13,8|45
1180|4|B|Limon suyu hangi özelliktedir?|Asidik|Bazik|Nötr|Metalik
1181|6|B|Sabun hangi özelliktedir?|Bazik|Asidik|Nötr|Radyoaktif
1182|4|B|Çeliğin temel bileşeni hangisidir?|Demir|Bakır|Alüminyum|Kalay
1183|7|B|Bronz hangi iki metalin alaşımıdır?|Bakır ve kalay|Demir ve çinko|Altın ve gümüş|Kurşun ve nikel
1184|8|B|Pirinç alaşımı bakır ile hangi metalden oluşur?|Çinko|Kalay|Nikel|Kurşun
1185|8|B|Kuru buz hangi maddenin katı hâlidir?|Karbondioksit|Azot|Metan|Amonyak
1186|9|B|Güneş’in yüzey sıcaklığı yaklaşık kaç santigrat derecedir?|5.500|1.000|20.000|15 milyon
1187|9|B|Işığın renklere ayrılması olayına ne denir?|Dağılma|Yansıma|Soğurma|Girişim
1188|8|B|Sıcaklığın SI birimi hangisidir?|Kelvin|Celsius|Fahrenheit|Rankine
1189|6|B|Atomun çekirdeğinde hangisi bulunmaz?|Elektron|Proton|Nötron|Kuark
1190|7|B|Bir elementin atom numarası neyin sayısıdır?|Protonların|Nötronların|Katmanların|Moleküllerin
1191|10|B|En hafif metal hangisidir?|Lityum|Alüminyum|Magnezyum|Titanyum
1192|10|B|Erime noktası en yüksek metal hangisidir?|Tungsten|Demir|Platin|Titanyum
1193|14|B|İlk yapay radyoaktifliği bulan çift kimlerdir?|Joliot-Curie’ler|Curie’ler|Lavoisier’ler|Cori’ler
1194|8|B|Evrenin yaşı yaklaşık kaç milyar yıldır?|13,8|4,5|2,1|100
1195|1|M|9 + 6 kaç eder?|15|14|16|13
1196|1|M|20 − 8 kaç eder?|12|11|14|10
1197|1|M|3 × 5 kaç eder?|15|12|18|20
1198|2|M|8 × 9 kaç eder?|72|63|81|74
1199|2|M|7 × 8 kaç eder?|56|54|49|64
1200|2|M|50 + 75 kaç eder?|125|115|135|120
1201|2|M|100 ÷ 4 kaç eder?|25|20|40|50
1202|3|M|11 × 11 kaç eder?|121|111|131|122
1203|3|M|15 × 6 kaç eder?|90|80|95|96
1204|3|M|144 ÷ 12 kaç eder?|12|14|11|16
1205|3|M|250’nin yarısı kaç eder?|125|120|150|115
1206|3|M|1000 − 275 kaç eder?|725|825|735|675
1207|4|M|25 × 8 kaç eder?|200|180|225|250
1208|4|M|13 × 7 kaç eder?|91|81|97|84
1209|4|M|60’ın üçte ikisi kaç eder?|40|30|45|20
1210|5|M|200’ün yüzde 15’i kaç eder?|30|15|45|20
1211|5|M|17 × 6 kaç eder?|102|96|112|108
1212|5|M|3 üzeri 4 kaç eder?|81|64|12|27
1213|6|M|2 üzeri 8 kaç eder?|256|128|512|196
1214|7|M|19’un karesi kaç eder?|361|381|341|371
1215|7|M|450’nin yüzde 12’si kaç eder?|54|48|45|60
1216|6|M|0,5 × 0,5 kaç eder?|0,25|2,5|1,0|0,55
1217|8|M|6 faktöriyel (6!) kaç eder?|720|120|600|5040
1218|9|M|11’in küpü kaç eder?|1331|1221|1441|1210
1219|11|M|2 üzeri 16 kaç eder?|65.536|32.768|16.384|64.000
1220|9|M|2’nin karekökü yaklaşık kaçtır?|1,414|1,732|1,118|2,236
1221|10|M|Cos 60° kaç eder?|1/2|√3/2|√2/2|1
1222|9|M|Tan 45° kaç eder?|1|0|√3|1/2
1223|10|M|Log 1000 (10 tabanında) kaç eder?|3|10|100|2
1224|13|M|1 radyan yaklaşık kaç derecedir?|57,3|45|60|90
1225|2|M|Beşgenin kaç kenarı vardır?|5|4|6|8
1226|3|M|Sekizgenin kaç köşesi vardır?|8|6|7|10
1227|4|M|Dairenin çevresini bulmak için hangi sayı kullanılır?|Pi|Sıfır|Yüz|On iki
1228|3|M|Roma rakamı “X” kaçı gösterir?|10|5|50|100
1229|6|M|Roma rakamı “D” kaçı gösterir?|500|50|100|1000
1230|4|M|Roma rakamıyla “XIX” kaçtır?|19|21|14|9
1231|5|M|Dik üçgende en uzun kenara ne denir?|Hipotenüs|Kiriş|Yarıçap|Taban
1232|6|M|Çemberin merkezinden geçen kirişe ne denir?|Çap|Teğet|Yay|Açıortay
1233|5|M|Bir düzlemde paralel iki doğru nerede kesişir?|Kesişmez|Merkezde|Köşede|Orta noktada
1234|5|M|Yarım saat kaç saniyedir?|1800|3600|900|600
1235|6|M|Bir gün kaç dakikadır?|1440|1240|2400|720
1236|8|M|Bir hektar kaç metrekaredir?|10.000|1.000|100|100.000
1237|7|M|Bir dönüm kaç metrekare kabul edilir?|1.000|100|500|10.000
1238|5|M|Hangisi üçe bölünür?|111|112|113|100
1239|7|M|İlk beş pozitif tek sayının toplamı kaçtır?|25|15|30|20
1240|10|M|On kenarlı çokgenin iç açıları toplamı kaç derecedir?|1440|1800|1260|1620
1241|12|M|Yirmi yüzlü düzgün cisme ne ad verilir?|İkosahedron|Dodekahedron|Oktahedron|Tetrahedron
1242|11|M|Kaç tane platonik cisim vardır?|5|4|6|8
1243|10|M|Matematiğin Nobel’i sayılan madalya hangisidir?|Fields|Turing|Wolf|Pulitzer
1244|6|M|Bir zar atıldığında çift gelme olasılığı nedir?|1/2|1/3|1/6|2/3
1245|10|M|İki zarın toplamının 7 gelme olasılığı nedir?|1/6|1/12|1/36|1/4
1246|11|M|Kendisi dışındaki bölenlerinin toplamına eşit olan sayı hangisidir?|6|8|10|12
1247|4|S|Rıza Kayaalp hangi sporla tanınır?|Güreş|Boks|Halter|Judo
1248|5|S|Taha Akgül hangi sporla tanınır?|Güreş|Tekvando|Atletizm|Boks
1249|5|S|Busenaz Sürmeneli hangi sporla tanınır?|Boks|Güreş|Tekvando|Voleybol
1250|3|S|Mete Gazoz hangi sporla tanınır?|Okçuluk|Atıcılık|Eskrim|Golf
1251|3|S|Ebrar Karakurt hangi sporla tanınır?|Voleybol|Basketbol|Tenis|Hentbol
1252|4|S|Alperen Şengün hangi sporla tanınır?|Basketbol|Futbol|Voleybol|Hentbol
1253|2|S|Arda Güler hangi sporla tanınır?|Futbol|Basketbol|Tenis|Voleybol
1254|3|S|Hakan Şükür hangi sporla tanınır?|Futbol|Basketbol|Güreş|Boks
1255|5|S|Halil Mutlu hangi sporla tanınır?|Halter|Güreş|Boks|Atletizm
1256|7|S|Servet Tazegül hangi sporla tanınır?|Tekvando|Boks|Karate|Judo
1257|4|S|Serena Williams hangi sporla tanınır?|Tenis|Golf|Atletizm|Basketbol
1258|4|S|Roger Federer hangi sporla tanınır?|Tenis|Golf|Futbol|Yüzme
1259|4|S|Novak Djokovic hangi sporla tanınır?|Tenis|Basketbol|Voleybol|Kayak
1260|5|S|Tiger Woods hangi sporla tanınır?|Golf|Tenis|Beyzbol|Atletizm
1261|3|S|Mike Tyson hangi sporla tanınır?|Boks|Güreş|Futbol|Tenis
1262|3|S|LeBron James hangi sporla tanınır?|Basketbol|Futbol|Beyzbol|Tenis
1263|4|S|Kobe Bryant hangi sporla tanınır?|Basketbol|Beyzbol|Boks|Golf
1264|4|S|Lewis Hamilton hangi sporla tanınır?|Formula 1|Motosiklet|Bisiklet|Tenis
1265|6|S|Valentino Rossi hangi sporla tanınır?|Motosiklet|Formula 1|Kayak|Futbol
1266|6|S|Simone Biles hangi sporla tanınır?|Jimnastik|Yüzme|Atletizm|Buz pateni
1267|8|S|Katie Ledecky hangi sporla tanınır?|Yüzme|Atletizm|Kürek|Tenis
1268|6|S|Magnus Carlsen hangi sporla tanınır?|Satranç|Curling|Okçuluk|Kayak
1269|6|S|Garri Kasparov hangi sporla tanınır?|Satranç|Halter|Güreş|Buz hokeyi
1270|8|S|Wayne Gretzky hangi sporla tanınır?|Buz hokeyi|Beyzbol|Basketbol|Golf
1271|9|S|Babe Ruth hangi sporla tanınır?|Beyzbol|Boks|Amerikan futbolu|Golf
1272|8|S|Tom Brady hangi sporla tanınır?|Amerikan futbolu|Beyzbol|Buz hokeyi|Basketbol
1273|7|S|Lance Armstrong hangi sporla tanınır?|Bisiklet|Yüzme|Koşu|Triatlon
1274|9|S|Sergey Bubka hangi sporla tanınır?|Sırıkla atlama|Yüksek atlama|Uzun atlama|Cirit atma
1275|9|S|Björn Borg hangi sporla tanınır?|Tenis|Kayak|Golf|Buz hokeyi
1276|13|S|Jahangir Khan hangi sporla tanınır?|Squash|Kriket|Badminton|Hokey
1277|11|S|Sachin Tendulkar hangi sporla tanınır?|Kriket|Squash|Hokey|Badminton
1278|13|S|Ingemar Stenmark hangi sporla tanınır?|Alp disiplini kayak|Tenis|Kürek|Buz pateni
1279|2|S|Smaç hangi sporun terimidir?|Voleybol|Yüzme|Güreş|Halter
1280|2|S|Nakavt hangi sporun terimidir?|Boks|Tenis|Golf|Voleybol
1281|2|S|Korner hangi sporun terimidir?|Futbol|Tenis|Yüzme|Boks
1282|4|S|Ribaund hangi sporun terimidir?|Basketbol|Voleybol|Futbol|Tenis
1283|6|S|As (servisten doğrudan sayı) hangi sporun terimidir?|Tenis|Futbol|Boks|Güreş
1284|5|S|Koparma ve silkme hangi sporun terimidir?|Halter|Güreş|Boks|Gülle atma
1285|5|S|Künde hangi sporun terimidir?|Güreş|Boks|Halter|Eskrim
1286|7|S|Touchdown hangi sporun terimidir?|Amerikan futbolu|Beyzbol|Rugby|Buz hokeyi
1287|7|S|Home run hangi sporun terimidir?|Beyzbol|Kriket|Golf|Basketbol
1288|4|S|Pit stop hangi sporun terimidir?|Formula 1|Bisiklet|Tenis|Kayak
1289|8|S|Ippon hangi sporun terimidir?|Judo|Boks|Eskrim|Kürek
1290|8|S|Hole-in-one hangi sporun terimidir?|Golf|Bowling|Bilardo|Okçuluk
1291|5|S|Strike (tüm lobutları devirme) hangi sporun terimidir?|Bowling|Golf|Bilardo|Dart
1292|6|S|Libero hangi sporun terimidir?|Voleybol|Basketbol|Tenis|Güreş
1293|10|S|Scrum hangi sporun terimidir?|Rugby|Buz hokeyi|Kriket|Beyzbol
1294|11|S|Wicket hangi sporun terimidir?|Kriket|Beyzbol|Rugby|Golf
1295|2|S|Koşuya nasıl bir sesle başlanır?|Tabanca sesiyle|Davulla|Marşla|Çan sesiyle
1296|2|S|Olimpiyatta üçüncüye hangi madalya verilir?|Bronz|Gümüş|Altın|Demir
1297|7|S|Bir basketbol potasının yüksekliği yaklaşık kaç metredir?|3,05|2,43|3,50|2,75
1298|4|S|Yüz metre koşusunda dünya rekoru kimindir?|Usain Bolt|Carl Lewis|Justin Gatlin|Yohan Blake
1299|8|S|Dünya Kupası’nda en çok gol atan Alman futbolcu kimdir?|Miroslav Klose|Gerd Müller|Jürgen Klinsmann|Thomas Müller
1300|4|S|Sporcunun yasaklı madde kullanmasına ne denir?|Doping|Tribün|Transfer|Depar
1301|3|S|Masa tenisinin diğer adı hangisidir?|Pinpon|Squash|Badminton|Bocce
1302|4|S|Futbolda bir oyuncunun maçta üç gol atmasına ne denir?|Hat-trick|Penaltı|Derbi|Asist
1303|4|S|Aynı şehrin iki takımı arasındaki maça ne denir?|Derbi|Final|Rövanş|Play-off
1304|5|S|Olimpiyat halkaları neyi simgeler?|Kıtaları|Mevsimleri|Okyanusları|Gezegenleri
1305|7|S|2000 Yaz Olimpiyatları hangi şehirde yapılmıştır?|Sydney|Atlanta|Atina|Barselona
1306|6|S|2008 Yaz Olimpiyatları hangi şehirde yapılmıştır?|Pekin|Londra|Atina|Tokyo
1307|6|S|2016 Yaz Olimpiyatları hangi şehirde yapılmıştır?|Rio de Janeiro|Londra|Pekin|Paris
1308|9|S|1972 Yaz Olimpiyatları hangi şehirde yapılmıştır?|Münih|Roma|Montreal|Mexico City
1309|6|S|1998 Dünya Kupası’nı hangi ülke kazanmıştır?|Fransa|Brezilya|Almanya|İtalya
1310|7|S|2006 Dünya Kupası’nı hangi ülke kazanmıştır?|İtalya|Fransa|Almanya|Brezilya
1311|6|S|2010 Dünya Kupası’nı hangi ülke kazanmıştır?|İspanya|Hollanda|Almanya|Brezilya
1312|6|S|2014 Dünya Kupası’nı hangi ülke kazanmıştır?|Almanya|Arjantin|Brezilya|Hollanda
1313|4|S|2022 Dünya Kupası’nı hangi ülke kazanmıştır?|Arjantin|Fransa|Hırvatistan|Brezilya
1314|9|S|1966 Dünya Kupası’nı hangi ülke kazanmıştır?|İngiltere|Almanya|Brezilya|Portekiz
1315|7|S|2004 Avrupa Şampiyonu olan sürpriz ülke hangisidir?|Yunanistan|Portekiz|Çekya|Danimarka
1316|10|S|1992 Avrupa Şampiyonu olan ülke hangisidir?|Danimarka|Hollanda|Almanya|İsveç
1317|5|S|Bir maraton koşusu adını hangi ülkedeki yerden alır?|Yunanistan|İtalya|Türkiye|Mısır
1318|6|S|Triatlonda hangisi yoktur?|Okçuluk|Yüzme|Bisiklet|Koşu
1319|8|S|Biatlonda kayakla birlikte hangisi yapılır?|Atıcılık|Buz pateni|Yüzme|Eskrim
1320|8|S|Heptatlon kaç yarıştan oluşur?|7|5|8|10
1321|3|S|Karate hangi ülkeyle özdeşleşmiştir?|Japonya|Kore|Brezilya|Tayland
1322|7|S|Capoeira hangi ülkede doğmuştur?|Brezilya|İspanya|Küba|Portekiz
1323|6|S|Muay Thai hangi ülkenin dövüş sporudur?|Tayland|Vietnam|Japonya|Kore
1324|14|S|İlk Süper Bowl’u 1967’de hangi takım kazanmıştır?|Green Bay Packers|Kansas City Chiefs|Dallas Cowboys|New York Jets
1325|12|S|Londra 1908’de maratonun mesafesi kaç kilometre olarak koşulmuştur?|42,195|40,0|41,5|43,1
1326|8|S|Fenerbahçe erkek basketbol takımı ilk EuroLeague kupasını hangi yıl kazanmıştır?|2017|2012|2015|2019
1327|7|S|Türk futbolunda “Taçsız Kral” olarak anılan kimdir?|Metin Oktay|Lefter Küçükandonyadis|Can Bartu|Baba Hakkı
1328|9|S|“Ordinaryüs” lakaplı Fenerbahçeli futbolcu kimdir?|Lefter Küçükandonyadis|Can Bartu|Metin Oktay|Cemil Turan
1330|1|G|Görmemizi sağlayan organ hangisidir?|Göz|Kulak|Burun|Dil
1331|1|G|Koku almamızı sağlayan organ hangisidir?|Burun|Göz|El|Kulak
1332|1|G|Tat almamızı sağlayan organ hangisidir?|Dil|Göz|Burun|Kulak
1333|1|G|Grip olunca hangisi sık görülür?|Ateş ve öksürük|Saç uzaması|Boy kısalması|Göz renginin değişmesi
1334|1|G|Dişleri en çok hangisi çürütür?|Şeker|Su|Süt|Peynir
1335|1|G|Sıcak havada bol bol ne içmeliyiz?|Su|Sirke|Deniz suyu|Yağ
1336|1|G|Hangisi sağlıklı bir atıştırmalıktır?|Elma|Cips|Gofret|Jelibon
1337|1|G|Kırılan kola ne yapılır?|Alçıya alınır|Boyanır|Yıkanır|Kesilir
1338|1|G|Yaralıya gelen araç hangisidir?|Ambulans|Tramvay|Traktör|Taksi
1339|3|G|Ameliyatı yapan doktora ne denir?|Cerrah|Eczacı|Hemşire|Diyetisyen
1340|1|G|Aşı genellikle neyle yapılır?|İğneyle|Makasla|Bantla|Kaşıkla
1341|5|G|Vücudumuzun yaklaşık yüzde kaçı sudur?|60|10|30|95
1342|1|G|Uyku sırasında görülen görüntülere ne denir?|Rüya|Hafıza|Dikkat|Refleks
1343|2|G|Sigara en çok hangi organa zarar verir?|Akciğer|Dalak|Kulak|Böbrek üstü bezi
1344|3|G|Kulak, burun ve boğaz hastalıkları hangi kısaltmayla anılır?|KBB|EKG|MR|TV
1345|5|G|Kalbin elektriksel çalışmasını gösteren kayıt hangisidir?|EKG|MR|EEG|PET
1346|8|G|Beyin dalgalarını kaydeden inceleme hangisidir?|EEG|EKG|EMG|BT
1347|8|G|MR cihazı görüntü almak için ne kullanır?|Mıknatıs|X ışını|Kızılötesi|Morötesi
1348|4|G|Zatürre hangi organın iltihabıdır?|Akciğer|Mide|Böbrek|Karaciğer
1349|7|G|Menenjit hangi yapının iltihabıdır?|Beyin zarının|Kalp kasının|Mide duvarının|Deri altının
1350|6|G|Gastrit hangi organın iltihabıdır?|Mide|Karaciğer|Dalak|Safra kesesi
1351|5|G|Sinüzit nerede görülür?|Yüz kemiklerindeki boşluklarda|Dizde|Midede|Ayak bileğinde
1352|5|G|Siroz hangi organın hastalığıdır?|Karaciğer|Akciğer|Kalp|Böbrek
1353|4|G|Katarakt hangi organın hastalığıdır?|Göz|Kulak|Burun|Deri
1354|4|G|Bronşit hangi sistemin hastalığıdır?|Solunum|Sindirim|Sinir|Boşaltım
1355|5|G|Epilepsinin halk arasındaki adı nedir?|Sara|Sarılık|Kuduz|Uçuk
1356|4|G|Hipertansiyonun halk arasındaki adı nedir?|Yüksek tansiyon|Şeker hastalığı|Kansızlık|Guatr
1357|5|G|Verem hastalığının tıptaki adı nedir?|Tüberküloz|Kolera|Tifüs|Difteri
1358|5|G|Suçiçeğine ne yol açar?|Virüs|Bakteri|Mantar|Parazit
1359|6|G|Kolera en çok nasıl bulaşır?|Kirli suyla|Sivrisinekle|Güneş ışığıyla|Tozla
1360|4|G|Sıtmayı insanlara hangi hayvan bulaştırır?|Sivrisinek|Kene|Fare|Karasinek
1361|5|G|Kırım Kongo Kanamalı Ateşi’ni en çok hangisi bulaştırır?|Kene|Sivrisinek|Pire|Örümcek
1362|3|G|Kuduz genellikle nasıl bulaşır?|Hayvan ısırığıyla|Kirli havayla|Güneşle|Gürültüyle
1363|5|G|Renk körlüğünde en sık karıştırılan renkler hangileridir?|Kırmızı ve yeşil|Siyah ve beyaz|Sarı ve mor|Mavi ve beyaz
1364|4|G|Uzağı net görememeye ne denir?|Miyopluk|Hipermetropluk|Katarakt|Şaşılık
1365|9|G|Yaşla birlikte yakını görememeye ne denir?|Presbiyopi|Astigmat|Glokom|Renk körlüğü
1366|8|G|Göz tansiyonunun tıptaki adı nedir?|Glokom|Katarakt|Astigmat|Konjonktivit
1367|5|G|Çölyak hastaları hangi maddeyi yiyemez?|Gluten|Laktoz|Kafein|Kalsiyum
1368|6|G|Süt şekerine ne ad verilir?|Laktoz|Fruktoz|Maltoz|Sakaroz
1369|7|G|Meyve şekerine ne ad verilir?|Fruktoz|Laktoz|Galaktoz|Maltoz
1370|3|G|Kaslarımızı oluşturan temel besin ögesi hangisidir?|Protein|Şeker|Yağ|Tuz
1371|4|G|Havuçta bol bulunan ve göze iyi gelen vitamin hangisidir?|A|C|D|K
1372|8|G|Adrenalin hangi bezden salgılanır?|Böbrek üstü bezi|Tiroit|Hipofiz|Pankreas
1373|8|G|Büyüme hormonunu hangi bez salgılar?|Hipofiz|Tiroit|Pankreas|Böbrek üstü bezi
1374|6|G|Melatonin hangi durumla ilgilidir?|Uyku|Sindirim|Görme|Kan şekeri
1375|5|G|“Mutluluk hormonu” diye anılan madde hangisidir?|Serotonin|İnsülin|Tiroksin|Kortizol
1376|8|G|Stres hormonu olarak bilinen madde hangisidir?|Kortizol|İnsülin|Melatonin|Östrojen
1377|3|G|İnsülin eksikliğinde hangi hastalık ortaya çıkar?|Diyabet|Astım|Gut|Migren
1378|7|G|Ürik asit birikmesiyle eklemlerde ağrı yapan hastalık hangisidir?|Gut|Siroz|Astım|Epilepsi
1379|6|G|Kaburgalarımız kaç çifttir?|12|10|14|8
1380|10|G|Omurgamızın boyun bölümünde kaç omur vardır?|7|5|12|9
1381|11|G|Akciğerlerden vücuda giden temiz kan kalbin hangi odacığına döner?|Sol kulakçık|Sağ kulakçık|Sol karıncık|Sağ karıncık
1382|5|G|Vücudun en büyük atardamarı hangisidir?|Aort|Şah damarı|Akciğer damarı|Kapı damarı
1383|5|G|En güçlü tendonumuz olan Aşil nerededir?|Topuğun arkasında|Dizde|Omuzda|Dirsekte
1384|6|G|Soluk almada en önemli kas hangisidir?|Diyafram|Pazı|Baldır|Karın kası
1385|5|G|Yetişkin insanda yaklaşık kaç litre kan bulunur?|5|1|12|20
1386|3|G|Kalp dakikada ortalama kaç kez atar?|70|20|150|200
1387|6|G|Süt dişleri kaç tanedir?|20|32|16|28
1388|6|G|Sindirimin tamamlandığı, besinlerin emildiği yer neresidir?|İnce bağırsak|Mide|Kalın bağırsak|Yutak
1389|9|G|Yemek borusu ile soluk borusunu ayıran kapakçık nerededir?|Gırtlakta|Midede|Akciğerde|Kalpte
1390|9|G|Yaşlılarla ilgilenen tıp dalı hangisidir?|Geriatri|Pediatri|Onkoloji|Ortopedi
1391|7|G|Sindirim sistemi hastalıkları dalı hangisidir?|Gastroenteroloji|Nöroloji|Üroloji|Kardiyoloji
1392|8|G|Hormon hastalıkları dalı hangisidir?|Endokrinoloji|Hematoloji|Dermatoloji|Radyoloji
1393|9|G|Kan hastalıkları dalı hangisidir?|Hematoloji|Nefroloji|Endokrinoloji|Romatoloji
1394|5|G|Sinir hastalıkları dalı hangisidir?|Nöroloji|Üroloji|Kardiyoloji|Ortopedi
1395|8|G|Bir ilacın hastalık yerine etkisiz madde verilerek denenmesine ne ad verilir?|Plasebo|Antikor|Reçete|Enfeksiyon
1396|9|G|Aspirinin etken maddesinin elde edildiği ağaç hangisidir?|Söğüt|Çam|Zeytin|Meşe
1397|11|G|Sıtma tedavisinde kullanılan kinin hangi ağaçtan elde edilir?|Kınakına|Okaliptüs|Söğüt|Defne
1398|5|G|“Tıbbın babası” sayılan hekim kimdir?|Hipokrat|Galenos|İbn Sina|Paracelsus
1399|5|G|Modern hemşireliğin öncüsü kimdir?|Florence Nightingale|Marie Curie|Clara Barton|Safiye Hüseyin Elbi
1400|6|G|Türkiye’de beyin cerrahisinin dünyaca ünlü ismi kimdir?|Gazi Yaşargil|Aziz Sancar|Mehmet Öz|Hulusi Behçet
1401|7|G|Behçet hastalığına adını veren hekim kimdir?|Hulusi Behçet|Gazi Yaşargil|Cemil Topuzlu|Besim Ömer
1402|12|G|1854 Londra kolera salgınının kaynağını bulan hekim kimdir?|John Snow|Joseph Lister|Edward Jenner|Thomas Sydenham
1403|11|G|Antiseptik cerrahinin öncüsü kimdir?|Joseph Lister|John Snow|William Harvey|Robert Koch
1404|11|G|Çiçek hastalığının yok edildiği hangi yıl ilan edilmiştir?|1980|1960|1970|1995
1405|10|G|İlk tüp bebek 1978’de hangi ülkede doğmuştur?|İngiltere|ABD|Fransa|İsveç
1406|15|G|MR görüntülemeyle 2003 Nobel’ini alan ikili hangisidir?|Lauterbur ile Mansfield|Hounsfield ile Cormack|Banting ile Macleod|Watson ile Crick
1407|15|G|Sarı humma aşısıyla Nobel alan bilim insanı kimdir?|Max Theiler|Jonas Salk|Albert Sabin|Walter Reed
1408|13|G|Kan basıncını ölçen aletin tıptaki adı nedir?|Sfigmomanometre|Stetoskop|Otoskop|Spirometre
1409|11|G|Akciğer kapasitesini ölçen alet hangisidir?|Spirometre|Otoskop|Glukometre|Oftalmoskop
1410|10|G|Kulağın içine bakmakta kullanılan alet hangisidir?|Otoskop|Stetoskop|Endoskop|Mikroskop
1411|12|G|Vücutta demir depolayan protein hangisidir?|Ferritin|Keratin|Kolajen|Albümin
1412|7|G|Deriye esneklik veren protein hangisidir?|Kolajen|Hemoglobin|İnsülin|Gluten
1413|7|G|Saç ve tırnağın temel proteini hangisidir?|Keratin|Kolajen|Kazein|Miyozin
1414|5|G|Deriye rengini veren pigment hangisidir?|Melanin|Hemoglobin|Keratin|Karoten
1415|3|X|Japonya bayrağında hangisi vardır?|Kırmızı daire|Yeşil yıldız|Mavi haç|Sarı ay
1416|6|X|Lübnan bayrağında hangisi vardır?|Sedir ağacı|Palmiye|Zeytin dalı|Çınar yaprağı
1417|5|X|Azerbaycan bayrağında hangisi vardır?|Hilal ve sekiz köşeli yıldız|Haç|Kartal|Güneş
1418|7|X|Güney Kore bayrağında hangisi vardır?|Yin-yang simgesi|Ejderha|Lotus çiçeği|Kaplan
1419|7|X|Arjantin bayrağında hangisi vardır?|Güneş|Hilal|Kartal|Yıldız
1420|6|X|Arnavutluk bayrağında hangisi vardır?|Çift başlı kartal|Aslan|Ejderha|Haç
1421|9|X|Kıbrıs Cumhuriyeti bayrağında hangisi vardır?|Ada haritası|Güneş|Kartal|Gemi
1422|9|X|Galler bayrağında hangisi vardır?|Ejderha|Aslan|Haç|Kartal
1423|7|X|Brezilya bayrağında hangisi vardır?|Yıldızlı mavi küre|Güneş|Papağan|Ağaç
1424|9|X|Meksika bayrağında hangisi vardır?|Yılan yiyen kartal|Jaguar|Kaktüs çiçeği|Piramit
1425|2|X|TBMM kısaltması neyi anlatır?|Türkiye Büyük Millet Meclisi|Türk Bilim Merkezi|Türkiye Bankalar Birliği|Tarım Bakanlığı
1426|2|X|TDK kısaltması neyi anlatır?|Türk Dil Kurumu|Türk Deniz Kuvvetleri|Türkiye Demir Yolları|Tarih Dergisi Kurulu
1427|2|X|TRT kısaltması neyi anlatır?|Türkiye Radyo Televizyon Kurumu|Türk Rüzgâr Tesisi|Tarım Tohum|Türkiye Reklam Topluluğu
1428|2|X|THY kısaltması neyi anlatır?|Türk Hava Yolları|Tarım ve Hayvancılık|Türk Halk Yayınları|Trafik Hızı Yönetimi
1429|4|X|AFAD kısaltması neyi anlatır?|Afet ve Acil Durum Yönetimi|Avrupa Futbol Derneği|Aile ve Fidan Dairesi|Akdeniz Fuarı
1430|3|X|NASA kısaltması neyi anlatır?|ABD uzay ajansı|Avrupa bankası|Asya futbol birliği|Rus haber ajansı
1431|6|X|WHO kısaltması neyi anlatır?|Dünya Sağlık Örgütü|Dünya Ticaret Örgütü|Dünya Doğa Vakfı|Dünya Bankası
1432|6|X|IMF kısaltması neyi anlatır?|Uluslararası Para Fonu|Uluslararası Müzik Federasyonu|Uluslararası Af Örgütü|İslam Meclisi
1433|5|X|NATO kısaltması neyi anlatır?|Kuzey Atlantik Antlaşması Örgütü|Doğal Tarım Örgütü|Asya Ticaret Birliği|Avrupa Güvenlik Konseyi
1434|6|X|WWF kısaltması neyi anlatır?|Dünya Doğa Vakfı|Dünya Su Fuarı|Dünya Kadın Forumu|Uluslararası Hava Birliği
1435|4|X|TÜBİTAK kısaltması neyi anlatır?|Türkiye Bilimsel ve Teknolojik Araştırma Kurumu|Türkiye Tarım Bankası|Türk Bitki Tanıma Kulübü|Türkiye Turizm Birliği
1436|5|X|TEMA kısaltması neyi anlatır?|Erozyonla mücadele eden vakıf|Tiyatro ödülü|Taşımacılık şirketi|Spor kulübü
1437|4|X|Çin’in para birimi hangisidir?|Yuan|Yen|Won|Dong
1438|4|X|Hindistan’ın para birimi hangisidir?|Rupi|Riyal|Dinar|Baht
1439|4|X|İsviçre’nin para birimi hangisidir?|Frank|Avro|Kron|Mark
1440|6|X|Azerbaycan’ın para birimi hangisidir?|Manat|Lari|Tenge|Som
1441|7|X|Bulgaristan’ın 2025’e kadar kullandığı para birimi hangisidir?|Leva|Forint|Dinar|Ley
1442|8|X|Kazakistan’ın para birimi hangisidir?|Tenge|Som|Manat|Ruble
1443|7|X|Polonya’nın para birimi hangisidir?|Zloti|Forint|Koruna|Leva
1444|5|X|Suudi Arabistan’ın para birimi hangisidir?|Riyal|Dinar|Dirhem|Lira
1445|7|X|Birleşik Arap Emirlikleri’nin para birimi hangisidir?|Dirhem|Dinar|Riyal|Rupi
1446|7|X|Kuveyt’in para birimi hangisidir?|Dinar|Riyal|Dirhem|Lira
1447|5|X|Meksika’nın para birimi hangisidir?|Peso|Real|Dolar|Sol
1448|7|X|Brezilya’nın para birimi hangisidir?|Real|Peso|Sol|Bolivar
1449|9|X|Güney Afrika’nın para birimi hangisidir?|Rand|Naira|Şilin|Cedi
1450|9|X|Ukrayna’nın para birimi hangisidir?|Grivna|Ruble|Zloti|Leva
1451|8|X|İsrail’in para birimi hangisidir?|Şekel|Dinar|Lira|Dirhem
1452|11|X|Malezya’nın para birimi hangisidir?|Ringgit|Rupiah|Baht|Peso
1453|11|X|Nijerya’nın para birimi hangisidir?|Naira|Rand|Cedi|Şilin
1454|12|X|Peru’nun para birimi hangisidir?|Sol|Real|Bolivar|Guarani
1455|13|X|Paraguay’ın para birimi hangisidir?|Guarani|Real|Sol|Kordoba
1456|14|X|Myanmar’ın para birimi hangisidir?|Kyat|Kip|Dong|Taka
1457|13|X|Bangladeş’in para birimi hangisidir?|Taka|Rupi|Kyat|Ngultrum
1458|7|X|Aşk ve güzellik tanrıçası Afrodit’in Roma’daki karşılığı kimdir?|Venüs|Diana|Minerva|Juno
1459|6|X|Yunan yer altı tanrısı kimdir?|Hades|Poseidon|Ares|Apollon
1460|6|X|Yunan savaş tanrısı kimdir?|Ares|Hermes|Hephaistos|Dionysos
1461|7|X|Yunan mitolojisinde tanrıların kanatlı sandaletli habercisi kimdir?|Hermes|Apollon|Ares|Eros
1462|7|X|Yunan mitolojisinde şarap ve eğlence tanrısı kimdir?|Dionysos|Ares|Hermes|Hades
1463|7|X|Yunan mitolojisinde avcılık tanrıçası kimdir?|Artemis|Athena|Hera|Demeter
1464|5|X|Yunan mitolojisinde on iki görevi yerine getiren kahraman kimdir?|Herakles|Theseus|Perseus|Akhilleus
1465|6|X|Yunan mitolojisinde balmumundan kanatları eriyen genç kimdir?|İkaros|Orpheus|Narkissos|Adonis
1466|6|X|Yunan mitolojisinde suda kendi yansımasına âşık olan genç kimdir?|Narkissos|İkaros|Paris|Hyakinthos
1467|8|X|Yunan mitolojisinde kayayı sonsuza dek tepeye çıkaran kral kimdir?|Sisifos|Tantalos|Midas|Minos
1468|6|X|Yunan mitolojisinde gökyüzünü omuzlarında taşıyan titan kimdir?|Atlas|Kronos|Prometheus|Okeanos
1469|8|X|Yunan mitolojisinde ölüler ülkesinin üç başlı köpeğinin adı nedir?|Kerberos|Kimera|Hydra|Argos
1470|9|X|Yunan mitolojisinde karısını lirle yer altından geri almaya giden ozan kimdir?|Orpheus|Homeros|Hesiodos|Linos
1471|11|X|Yunan mitolojisinde dokumada Athena’ya meydan okuyup örümceğe çevrilen kız kimdir?|Arakhne|Daphne|Ekho|Penelope
1472|8|X|Mısır’ın çakal başlı ölüler tanrısı kimdir?|Anubis|Horus|Seth|Thoth
1473|7|X|İskandinavların tek gözlü baş tanrısı kimdir?|Odin|Thor|Loki|Freyr
1474|9|X|Hint inancında yıkım ve yenilenme tanrısı kimdir?|Şiva|Vişnu|Brahma|Ganeşa
1475|9|X|Türk mitolojisinde gök tanrısı kimdir?|Ülgen|Erlik|Umay|Asena
1476|10|X|Türk mitolojisinde yer altının hâkimi kimdir?|Erlik|Ülgen|Umay|Kayra
1477|12|X|Azteklerin tüylü yılan tanrısı kimdir?|Quetzalcoatl|Viracocha|Inti|Pele
1478|12|X|Babil’in baş tanrısı kimdir?|Marduk|Enki|Aşur|İştar
1479|1|X|Doğum günümüz yılda kaç kez olur?|1|2|4|12
1480|1|X|Kırmızı ile beyaz karışınca hangi renk olur?|Pembe|Yeşil|Mor|Siyah
1481|2|X|Sarı ile mavi karışınca hangi renk olur?|Yeşil|Mor|Turuncu|Kahverengi
1482|1|X|Yaş günü kutlamasında hediye neye sarılır?|Paket kâğıdına|Halıya|Gazoz kutusuna|Yastığa
1483|2|X|Mektubun üzerine ne yapıştırılır?|Pul|Bant|Rozet|Çıkartma
1484|1|X|Sınıfta öğrencilere ders veren kimdir?|Öğretmen|Aşçı|Postacı|Hakem
1485|1|X|Gazete nereden alınır?|Büfeden|Eczaneden|Kuaförden|Bankadan
1486|2|X|Yolda karşıya geçerken önce nereye bakılır?|Sola|Yukarıya|Yere|Arkaya
1487|1|X|Emniyet kemeri nerede takılır?|Otomobilde|Yatakta|Sinemada|Asansörde
1488|1|X|Haftanın son günü hangisidir?|Pazar|Cuma|Çarşamba|Salı
1489|3|X|Öğretmenler Günü hangi tarihte kutlanır?|24 Kasım|10 Kasım|1 Ekim|23 Nisan
1490|2|X|İşçi Bayramı hangi tarihte kutlanır?|1 Mayıs|1 Ocak|8 Mart|30 Ağustos
1491|2|X|Anneler Günü hangi ayda kutlanır?|Mayıs|Haziran|Mart|Kasım
1492|3|X|Demokrasi ve Millî Birlik Günü hangi tarihtedir?|15 Temmuz|19 Mayıs|30 Ağustos|29 Ekim
1493|11|X|Kırkıncı evlilik yılına ne ad verilir?|Yakut|Altın|Gümüş|Elmas
1494|4|X|Satrançta kaç taşla oyuna başlanır (tek oyuncu)?|16|8|12|20
1495|4|X|İskambilde kaç kart vardır (joker hariç)?|52|48|54|40
1496|2|X|Tavlada kaç zar kullanılır?|2|1|3|4
1497|5|X|Domino taşında en yüksek sayı genellikle kaçtır?|6|5|9|10
1498|2|X|Pasaport hangi durumda gerekir?|Yurt dışına çıkarken|Markete giderken|Sinemada|Okulda
1499|4|X|Noter ne iş yapar?|Belge onaylar|Bina yapar|Haber sunar|Hasta muayene eder
1500|3|X|Yeşilay neyle mücadele eder?|Bağımlılıkla|Erozyonla|Trafikle|Gürültüyle
1501|3|X|“Beyaz Saray” hangi ülke liderinin konutudur?|ABD|Rusya|İngiltere|Fransa
1502|4|X|Buckingham Sarayı hangi şehirdedir?|Londra|Paris|Madrid|Edinburgh
1503|3|X|Papa’nın yaşadığı devlet hangisidir?|Vatikan|Malta|Monako|San Marino
1504|5|X|Wall Street hangi alanla özdeşleşmiştir?|Finans|Sinema|Moda|Spor
1505|3|X|Hollywood neyle ünlüdür?|Sinema|Balıkçılık|Kayak|Otomobil
1506|5|X|Dünyanın en çok konuşulan ana dili hangisidir?|Çince|İngilizce|İspanyolca|Hintçe
1507|3|X|Meksika’da hangi dil konuşulur?|İspanyolca|Portekizce|İngilizce|Fransızca
1508|10|X|“Kremlin” sözcüğü Rusçada ne anlama gelir?|Kale|Kilise|Pazar|Köprü
1509|4|X|Origami hangi sanattır?|Kâğıt katlama|Çiçek düzenleme|Güzel yazı|Taş oyma
1510|9|X|İkebana hangi sanattır?|Çiçek düzenleme|Kâğıt katlama|Mürekkep resmi|Çay sunumu
1511|7|X|Haiku hangi ülkenin şiir türüdür?|Japonya|Çin|Kore|Hindistan
1512|4|X|Kilt hangi ülkenin geleneksel giysisidir?|İskoçya|İrlanda|Norveç|Macaristan
1513|3|X|Kimono hangi ülkenin geleneksel giysisidir?|Japonya|Çin|Kore|Tayland
1514|4|X|Sari hangi ülkenin geleneksel giysisidir?|Hindistan|İran|Endonezya|Mısır
1515|3|X|Matruşka hangi ülkenin simgesidir?|Rusya|Polonya|Macaristan|Finlandiya
1516|5|X|Oktoberfest hangi şehirde düzenlenir?|Münih|Berlin|Viyana|Hamburg
1517|3|X|Rio Karnavalı hangi ülkededir?|Brezilya|Arjantin|Portekiz|Meksika
1518|6|X|Domates savaşı La Tomatina hangi ülkede yapılır?|İspanya|İtalya|Portekiz|Yunanistan
1519|7|X|Pulitzer Ödülü hangi alanla en çok anılır?|Gazetecilik|Mimarlık|Matematik|Tıp
1520|10|X|Pritzker Ödülü hangi alanda verilir?|Mimarlık|Gazetecilik|Müzik|Kimya
1521|11|X|Nobel ödülleri hangi ayda törenle verilir?|Aralık|Ekim|Ocak|Mayıs
1522|6|X|Nobel Barış Ödülü’nü en genç yaşta alan kimdir?|Malala Yusufzay|Greta Thunberg|Nadia Murad|Rigoberta Menchú
1523|9|X|Altın Ayı ödülü hangi festivalde verilir?|Berlin|Cannes|Venedik|Locarno
1524|5|X|Titanik nereye doğru yola çıkmıştı?|New York|Boston|Lizbon|Oslo
1525|9|X|Braille alfabesinde bir harf en çok kaç noktadan oluşur?|6|4|8|9
1526|7|X|Mors alfabesinde “SOS” nasıl gösterilir?|... --- ...|--- ... ---|.-. .-. .-.|-.- -.- -.-
1527|6|X|İlk çağın yedi harikasından bugün ayakta kalan hangisidir?|Keops Piramidi|İskenderiye Feneri|Babil’in Asma Bahçeleri|Rodos Heykeli
1528|7|X|İlk çağın yedi harikasından biri olan Mozole hangi ilçemizdedir?|Bodrum|Selçuk|Kaş|Fethiye
1529|7|X|Artemis Tapınağı hangi ilçemizdedir?|Selçuk|Bodrum|Bergama|Didim
1530|5|X|Türkiye’nin ilk kadın başbakanı kimdir?|Tansu Çiller|Türkan Akyol|Nermin Neftçi|Behice Boran
1531|5|X|“Mavi Vatan” hangi alanı anlatır?|Denizlerimizi|Göllerimizi|Gökyüzümüzü|Ormanlarımızı
1532|1|X|Kapalıçarşı hangi şehirdedir?|İstanbul|Ankara|İzmir|Bursa
1533|9|X|Anıtkabir’in mimarları kimlerdir?|Emin Onat ve Orhan Arda|Sedad Eldem ve Emin Onat|Vedat Tek ve Kemaleddin|Turgut Cansever ve Orhan Arda
1534|3|K|Bağlama hangi tür çalgıdır?|Telli|Üflemeli|Vurmalı|Tuşlu
1535|3|K|Zurna hangi tür çalgıdır?|Üflemeli|Telli|Vurmalı|Tuşlu
1536|3|K|Darbuka hangi tür çalgıdır?|Vurmalı|Telli|Üflemeli|Yaylı
1537|5|K|Akordeon hangi tür çalgıdır?|Tuşlu ve körüklü|Vurmalı|Telli|Yaylı
1538|5|K|Viyolonsel hangi tür çalgıdır?|Yaylı|Üflemeli|Vurmalı|Tuşlu
1539|7|K|Obua hangi tür çalgıdır?|Üflemeli|Yaylı|Vurmalı|Telli
1540|9|K|Santur hangi tür çalgıdır?|Telli|Üflemeli|Yaylı|Tuşlu
1541|9|K|Çembalo hangi tür çalgıdır?|Tuşlu|Üflemeli|Vurmalı|Yaylı
1542|6|K|Ksilofon hangi tür çalgıdır?|Vurmalı|Üflemeli|Yaylı|Telli
1543|4|K|“Son Akşam Yemeği” tablosu kime aittir?|Leonardo da Vinci|Michelangelo|Raffaello|Botticelli
1544|6|K|“Belleğin Azmi” (eriyen saatler) tablosu kime aittir?|Salvador Dalí|Pablo Picasso|René Magritte|Joan Miró
1545|7|K|“Öpücük” (altın yaldızlı) tablosu kime aittir?|Gustav Klimt|Edvard Munch|Egon Schiele|Henri Matisse
1546|8|K|“Atina Okulu” freski kime aittir?|Raffaello|Michelangelo|Leonardo da Vinci|Tiziano
1547|4|K|“Ayçiçekleri” tablosu serisi kime aittir?|Vincent van Gogh|Claude Monet|Paul Gauguin|Paul Cézanne
1548|8|K|“İzlenim: Gün Doğumu” tablosu kime aittir?|Claude Monet|Édouard Manet|Edgar Degas|Camille Pissarro
1549|10|K|“Kırda Öğle Yemeği” tablosu kime aittir?|Édouard Manet|Claude Monet|Pierre Auguste Renoir|Gustave Courbet
1550|12|K|“Medusa’nın Salı” tablosu kime aittir?|Théodore Géricault|Eugène Delacroix|Jacques Louis David|Gustave Courbet
1551|9|K|“Halka Yol Gösteren Özgürlük” tablosu kime aittir?|Eugène Delacroix|Jacques Louis David|Théodore Géricault|Francisco Goya
1552|10|K|“3 Mayıs 1808” tablosu kime aittir?|Francisco Goya|Diego Velázquez|El Greco|Pablo Picasso
1553|9|K|“Bu Bir Pipo Değildir” tablosu kime aittir?|René Magritte|Salvador Dalí|Marcel Duchamp|Max Ernst
1554|7|K|“Campbell Çorba Konserveleri” kime aittir?|Andy Warhol|Roy Lichtenstein|Jackson Pollock|Keith Haring
1555|12|K|“Gece Kuşları” tablosu kime aittir?|Edward Hopper|Grant Wood|Andrew Wyeth|Mark Rothko
1556|14|K|“Büyükelçiler” tablosu kime aittir?|Hans Holbein|Albrecht Dürer|Lucas Cranach|Jan van Eyck
1557|13|K|“Avcılar Karda” tablosu kime aittir?|Pieter Bruegel|Hieronymus Bosch|Jan van Eyck|Johannes Vermeer
1558|5|K|“Türk Marşı” olarak bilinen piyano sonatı kime aittir?|Mozart|Beethoven|Chopin|Liszt
1559|6|K|“Ay Işığı Sonatı” kime aittir?|Beethoven|Mozart|Chopin|Schubert
1560|6|K|“Mavi Tuna” valsi kime aittir?|Johann Strauss|Richard Strauss|Franz Schubert|Johannes Brahms
1561|6|K|“Fındıkkıran” balesi kime aittir?|Çaykovski|Prokofyev|Stravinski|Rahmaninov
1562|7|K|“Aida” operası kime aittir?|Giuseppe Verdi|Giacomo Puccini|Gioachino Rossini|Georges Bizet
1563|8|K|“Sevil Berberi” operası kime aittir?|Gioachino Rossini|Mozart|Giuseppe Verdi|Gaetano Donizetti
1564|8|K|“Madama Butterfly” operası kime aittir?|Giacomo Puccini|Giuseppe Verdi|Georges Bizet|Vincenzo Bellini
1565|10|K|“Yeni Dünyadan” senfonisi kime aittir?|Antonín Dvořák|Bedřich Smetana|Gustav Mahler|Jean Sibelius
1566|11|K|“Finlandia” senfonik şiiri kime aittir?|Jean Sibelius|Edvard Grieg|Carl Nielsen|Antonín Dvořák
1567|12|K|“Gezegenler” orkestra süiti kime aittir?|Gustav Holst|Edward Elgar|Benjamin Britten|Henry Purcell
1568|11|K|“Carmina Burana” (1937) kime aittir?|Carl Orff|Richard Strauss|Kurt Weill|Paul Hindemith
1569|15|K|“Pierrot Lunaire” kime aittir?|Arnold Schönberg|Alban Berg|Anton Webern|Igor Stravinski
1570|8|K|“Yunus Emre Oratoryosu” kime aittir?|Ahmet Adnan Saygun|Ulvi Cemal Erkin|Cemal Reşit Rey|Ferit Tüzün
1571|11|K|“Köçekçe” orkestra rapsodisi kime aittir?|Ulvi Cemal Erkin|Ahmet Adnan Saygun|Necil Kâzım Akses|Cemal Reşit Rey
1572|9|K|“Onuncu Yıl Marşı”nın bestesi kime aittir?|Cemal Reşit Rey|Osman Zeki Üngör|Ahmet Adnan Saygun|Ulvi Cemal Erkin
1573|6|K|İstiklal Marşı’nın bugünkü bestesi kime aittir?|Osman Zeki Üngör|Cemal Reşit Rey|Ali Rıfat Çağatay|Muzaffer Sarısözen
1574|1|K|Ressam resmini neyle yapar?|Fırçayla|Makasla|Çekiçle|Süpürgeyle
1575|1|K|Şarkıcı sesini neyle duyurur?|Mikrofonla|Teleskopla|Pusulayla|Teraziyle
1576|3|K|Do, re, mi diye başlayan dizide kaç farklı nota adı vardır?|7|5|6|8
1577|2|K|“Do”dan sonra gelen nota hangisidir?|Re|Fa|Sol|La
1578|2|K|Mermerden figür yontan sanatçıya ne denir?|Heykeltıraş|Hattat|Bestekâr|Koreograf
1579|5|K|Güzel yazı yazma sanatına ne denir?|Hat|Tezhip|Minyatür|Çini
1580|7|K|El yazmalarını altın yaldızla süsleme sanatı hangisidir?|Tezhip|Ebru|Hat|Kakma
1581|3|K|Orkestrayı yöneten kişiye ne denir?|Şef|Solist|Kemancı|Besteci
1582|6|K|Dansları tasarlayan kişiye ne denir?|Koreograf|Dekoratör|Suflör|Yönetmen
1583|7|K|Tiyatroda unutulan repliği fısıldayan kimdir?|Suflör|Figüran|Rejisör|Koreograf
1584|13|K|Uçları seyreltilmiş ışık-gölge tekniğine Rönesans’ta ne ad verilir?|Sfumato|Fresk|Pastiş|Kolaj
1585|8|K|Yaş sıva üzerine yapılan duvar resmine ne denir?|Fresk|Mozaik|Vitray|Gravür
1586|6|K|Renkli camlardan yapılan pencere süslemesine ne denir?|Vitray|Fresk|Mozaik|Gravür
1587|5|K|“Bozkırın Tezenesi” olarak anılan ozan kimdir?|Neşet Ertaş|Âşık Veysel|Âşık Mahzuni Şerif|Musa Eroğlu
1588|3|K|“Minik Serçe” olarak anılan şarkıcı kimdir?|Sezen Aksu|Ajda Pekkan|Nilüfer|Sibel Can
1589|10|K|Karagöz oyununda perdenin arkasındaki sanatçıya ne denir?|Hayalî|Meddah|Kavuklu|Suflör
1590|7|K|Ortaoyununun iki baş kişisi kimdir?|Kavuklu ile Pişekâr|Hacivat ile Karagöz|Meddah ile Zenne|İbiş ile Memiş
1591|5|F|“Avatar” filminin yönetmeni kimdir?|James Cameron|Steven Spielberg|Peter Jackson|George Lucas
1592|5|F|“Yıldız Savaşları”nın ilk filminin yönetmeni kimdir?|George Lucas|Steven Spielberg|Ridley Scott|James Cameron
1593|6|F|“Er Ryan’ı Kurtarmak” filminin yönetmeni kimdir?|Steven Spielberg|Clint Eastwood|Oliver Stone|Ridley Scott
1594|5|F|“Başlangıç” (Inception) filminin yönetmeni kimdir?|Christopher Nolan|David Fincher|Denis Villeneuve|Ridley Scott
1595|7|F|“Gladyatör” filminin yönetmeni kimdir?|Ridley Scott|James Cameron|Mel Gibson|Wolfgang Petersen
1596|7|F|“Dövüş Kulübü” filminin yönetmeni kimdir?|David Fincher|Quentin Tarantino|Darren Aronofsky|Danny Boyle
1597|7|F|“2001: Bir Uzay Macerası” filminin yönetmeni kimdir?|Stanley Kubrick|Ridley Scott|George Lucas|Andrey Tarkovski
1598|8|F|“Piyanist” filminin yönetmeni kimdir?|Roman Polanski|Steven Spielberg|Miloš Forman|Lars von Trier
1599|9|F|“Amadeus” filminin yönetmeni kimdir?|Miloš Forman|Roman Polanski|Peter Weir|Sydney Pollack
1600|7|F|“Parazit” filminin yönetmeni kimdir?|Bong Joon-ho|Park Chan-wook|Kim Ki-duk|Wong Kar-wai
1601|9|F|“Cinema Paradiso” filminin yönetmeni kimdir?|Giuseppe Tornatore|Federico Fellini|Roberto Benigni|Nanni Moretti
1602|8|F|“Hayat Güzeldir” (1997) filminin yönetmeni kimdir?|Roberto Benigni|Giuseppe Tornatore|Nanni Moretti|Vittorio De Sica
1603|10|F|“Amélie” filminin yönetmeni kimdir?|Jean-Pierre Jeunet|Luc Besson|Mathieu Kassovitz|Michel Gondry
1604|8|F|“Leon” filminin yönetmeni kimdir?|Luc Besson|Jean-Pierre Jeunet|Mathieu Kassovitz|Claude Chabrol
1605|8|F|“İyi, Kötü ve Çirkin” filminin yönetmeni kimdir?|Sergio Leone|Sergio Corbucci|John Ford|Clint Eastwood
1606|12|F|“Dersu Uzala” filminin yönetmeni kimdir?|Akira Kurosawa|Andrey Tarkovski|Kenji Mizoguchi|Elem Klimov
1607|11|F|“Kirazın Tadı” filminin yönetmeni kimdir?|Abbas Kiyarüstemi|Asgar Ferhadi|Cafer Penahi|Mecid Mecidi
1608|9|F|“Bir Ayrılık” filminin yönetmeni kimdir?|Asgar Ferhadi|Abbas Kiyarüstemi|Cafer Penahi|Bahman Gobadi
1609|6|F|“Bir Zamanlar Anadolu’da” filminin yönetmeni kimdir?|Nuri Bilge Ceylan|Zeki Demirkubuz|Semih Kaplanoğlu|Reha Erdem
1610|9|F|“Bal” (Berlin’de Altın Ayı alan) filminin yönetmeni kimdir?|Semih Kaplanoğlu|Nuri Bilge Ceylan|Derviş Zaim|Yeşim Ustaoğlu
1611|9|F|“Masumiyet” (1997) filminin yönetmeni kimdir?|Zeki Demirkubuz|Nuri Bilge Ceylan|Reha Erdem|Semih Kaplanoğlu
1612|6|F|“Issız Adam” filminin yönetmeni kimdir?|Çağan Irmak|Yılmaz Erdoğan|Ömer Vargı|Fatih Akın
1613|8|F|“Ayla” filminin yönetmeni kimdir?|Can Ulkay|Çağan Irmak|Mahsun Kırmızıgül|Özcan Alper
1614|8|F|“Duvara Karşı” filminin yönetmeni kimdir?|Fatih Akın|Ferzan Özpetek|Nuri Bilge Ceylan|Çağan Irmak
1615|9|F|“Hamam” filminin yönetmeni kimdir?|Ferzan Özpetek|Fatih Akın|Zeki Demirkubuz|Yavuz Turgul
1616|10|F|“Muhsin Bey” filminin yönetmeni kimdir?|Yavuz Turgul|Ertem Eğilmez|Atıf Yılmaz|Zeki Ökten
1617|10|F|“Çöpçüler Kralı” filminin yönetmeni kimdir?|Zeki Ökten|Ertem Eğilmez|Kartal Tibet|Yavuz Turgul
1618|12|F|“Persona” filminin yönetmeni kimdir?|Ingmar Bergman|Carl Theodor Dreyer|Michelangelo Antonioni|Luis Buñuel
1619|13|F|“Nosferatu” (1922) filminin yönetmeni kimdir?|F. W. Murnau|Fritz Lang|Robert Wiene|Carl Theodor Dreyer
1620|14|F|“Dr. Caligari’nin Muayenehanesi” filminin yönetmeni kimdir?|Robert Wiene|F. W. Murnau|Fritz Lang|Paul Leni
1621|14|F|“Kameralı Adam” filminin yönetmeni kimdir?|Dziga Vertov|Sergey Ayzenştayn|Vsevolod Pudovkin|Aleksandr Dovjenko
1622|13|F|“Pather Panchali” filminin yönetmeni kimdir?|Satyajit Ray|Mrinal Sen|Raj Kapoor|Guru Dutt
1623|1|F|Film nerede izlenir?|Sinemada|Eczanede|Fırında|Berberde
1624|1|F|Sinemada en çok ne yenir?|Patlamış mısır|Mercimek çorbası|Pilav|Turşu
1625|1|F|Çizgi filmde Temel Reis güçlenmek için ne yer?|Ispanak|Havuç|Pasta|Elma
1626|2|F|Batman’in simgesi hangi hayvandır?|Yarasa|Kartal|Kedi|Baykuş
1627|2|F|Filmde konuşmaların yazıyla verilmesine ne denir?|Altyazı|Fragman|Afiş|Jenerik
1628|3|F|Filmin tanıtım videosuna ne denir?|Fragman|Altyazı|Dublaj|Jenerik
1629|3|F|Yabancı filmi Türkçe seslendirmeye ne denir?|Dublaj|Kurgu|Montaj|Sansür
1630|3|F|Akademi Ödülleri hangi adla bilinir?|Oscar|Emmy|Grammy|Tony
1631|7|F|Televizyon alanında verilen ABD ödülü hangisidir?|Emmy|Oscar|Grammy|Pulitzer
1632|5|F|Müzik alanında verilen ABD ödülü hangisidir?|Grammy|Emmy|Oscar|Tony
1633|4|F|“Kara Murat” ve “Malkoçoğlu” filmleriyle tanınan oyuncu kimdir?|Cüneyt Arkın|Kadir İnanır|Ediz Hun|Tarık Akan
1634|5|F|“Neşeli Günler”de turşucu babayı kim canlandırır?|Münir Özkul|Şener Şen|Hulusi Kentmen|Kemal Sunal
1635|5|F|“Züğürt Ağa”yı kim canlandırmıştır?|Şener Şen|Kemal Sunal|İlyas Salman|Halit Akçatepe
1636|4|F|“Yeşilçam” adını hangi şehirdeki bir sokaktan alır?|İstanbul|Ankara|Adana|İzmir
1637|4|F|Altın Portakal Film Festivali hangi ilde yapılır?|Antalya|Adana|İzmir|Muğla
1638|6|F|Altın Koza Film Festivali hangi ilde yapılır?|Adana|Antalya|Bursa|Ankara
1639|3|F|James Bond’un kod numarası kaçtır?|007|911|101|999
1640|1|N|Televizyonu uzaktan ne kapatır?|Kumanda|Süpürge|Terlik|Makas
1641|3|N|İnternette sayfa gezmek için ne kullanılır?|Tarayıcı|Yazıcı|Tarak|Tornavida
1642|4|N|Bilgisayarda yanlış işlemi geri alan kısayol hangisidir?|Ctrl + Z|Ctrl + P|Ctrl + S|Ctrl + F
1643|3|N|Bilgisayarda kopyalama kısayolu hangisidir?|Ctrl + C|Ctrl + Z|Ctrl + P|Ctrl + O
1644|3|N|“USB bellek” ne işe yarar?|Dosya taşımaya|Fotoğraf çekmeye|Ses yükseltmeye|Ekran silmeye
1645|2|N|Google en çok ne olarak kullanılır?|Arama motoru|Fotoğraf makinesi|Hesap defteri|Kargo şirketi
1646|1|N|YouTube’da en çok ne izlenir?|Video|Harita|Fatura|Takvim
1647|4|N|İstenmeyen e-postalara ne ad verilir?|Spam|Cloud|Cookie|Byte
1648|3|N|Bilgisayara zarar veren yazılımlara genel olarak ne denir?|Virüs|Font|Piksel|Modem
1649|7|N|Hesap çalmak için sahte sayfaya yönlendirmeye ne denir?|Oltalama|Yedekleme|Sıkıştırma|Senkronlama
1650|5|N|Ekrandaki görüntünün en küçük noktasına ne denir?|Piksel|Bayt|Bit|Font
1651|4|N|Konum bulmayı sağlayan uydu sistemi hangisidir?|GPS|USB|PDF|RAM
1652|3|N|Elektrikli otomobil markası hangisidir?|Tesla|Nokia|Bosch|Canon
1653|2|N|Türkiye’nin yerli elektrikli otomobil markası hangisidir?|Togg|Anadol|Tofaş|Karsan
1654|5|N|1961’de üretilen ilk Türk otomobili hangisidir?|Devrim|Anadol|Murat 124|Togg
1655|4|N|Bayraktar TB2 nedir?|İnsansız hava aracı|Yolcu uçağı|Denizaltı|Yarış otomobili
1656|5|N|Türkiye’nin ilk haberleşme uydularının adı hangisidir?|Türksat|Göktürk|Rasat|Bilsat
1657|3|N|Apple’ın kurucularından biri kimdir?|Steve Jobs|Bill Gates|Jeff Bezos|Larry Ellison
1658|5|N|Amazon’un kurucusu kimdir?|Jeff Bezos|Elon Musk|Larry Page|Jack Ma
1659|7|N|Google’ı kuran ikili hangisidir?|Larry Page ile Sergey Brin|Steve Jobs ile Steve Wozniak|Bill Gates ile Paul Allen|Jerry Yang ile David Filo
1660|4|N|SpaceX’in kurucusu kimdir?|Elon Musk|Jeff Bezos|Richard Branson|Bill Gates
1661|4|N|ChatGPT’yi geliştiren şirket hangisidir?|OpenAI|Google|Apple|IBM
1662|7|N|Claude adlı yapay zekâyı geliştiren şirket hangisidir?|Anthropic|OpenAI|Meta|Microsoft
1663|8|N|Android sürümlerinin eski adları nelerden seçilirdi?|Tatlılardan|Yıldızlardan|Hayvanlardan|Şehirlerden
1664|9|N|Bluetooth adını kimden alır?|Bir Viking kralından|Bir balıktan|Bir mühendisten|Bir şehirden
1665|11|N|İlk cep telefonu görüşmesini 1973’te yapan mühendis kimdir?|Martin Cooper|Joel Engel|Steve Wozniak|Vint Cerf
1666|11|N|Transistörü bulanlardan biri kimdir?|William Shockley|Jack Kilby|Claude Shannon|Gordon Moore
1667|13|N|Entegre devreyi geliştiren Nobel ödüllü mühendis kimdir?|Jack Kilby|William Shockley|Martin Cooper|Ray Tomlinson
1668|9|N|Çip üzerindeki transistör sayısının artışını öngören yasa hangisidir?|Moore yasası|Murphy yasası|Hooke yasası|Ohm yasası
1669|12|N|Bilgi kuramının kurucusu kimdir?|Claude Shannon|Alan Turing|Norbert Wiener|John von Neumann
1670|13|N|İnternetin TCP/IP protokolünü geliştiren ikili hangisidir?|Cerf ile Kahn|Page ile Brin|Jobs ile Wozniak|Diffie ile Hellman
1671|12|N|İlk derleyicilerden birini yazan amiral kimdir?|Grace Hopper|Ada Lovelace|Margaret Hamilton|Katherine Johnson
1672|13|N|Apollo yazılım ekibini yöneten mühendis kimdir?|Margaret Hamilton|Grace Hopper|Katherine Johnson|Dorothy Vaughan
1673|8|N|Bitcoin’i duyuran kişinin takma adı nedir?|Satoshi Nakamoto|Vitalik Buterin|Hal Finney|Nick Szabo
1674|10|N|Analitik Makine’yi tasarlayan matematikçi kimdir?|Charles Babbage|Blaise Pascal|George Boole|Gottfried Leibniz
1675|13|N|Java programlama dilini kim geliştirmiştir?|James Gosling|Guido van Rossum|Dennis Ritchie|Anders Hejlsberg
1676|10|N|İlk web sayfası hangi kuruluşta yayımlanmıştır?|CERN|NASA|MIT|IBM
1677|8|N|İkilik sistemde 1010 kaçtır?|10|8|12|5
1678|11|N|On altılık sistemde “FF” kaçtır?|255|256|250|1515
1679|6|N|Bir terabayt yaklaşık kaç gigabayttır?|1000|100|10|10.000
1680|3|N|İnternet sitesi adresindeki “.tr” neyi gösterir?|Türkiye’yi|Ticareti|Trafiği|Turizmi
1681|5|N|QWERTY nedir?|Klavye düzeni|İşletim sistemi|Oyun konsolu|Yazı tipi
1682|4|N|3D yazıcı neyi basar?|Üç boyutlu nesneyi|Yalnız fotoğrafı|Faturayı|Bilet koçanını
1683|5|Y|Tantuni hangi ilimizle anılır?|Mersin|Adana|Hatay|Antalya
1684|5|Y|Kokulu mesir macunu hangi ilimizle anılır?|Manisa|Aydın|İzmir|Uşak
1685|3|Y|Pastırma hangi ilimizle anılır?|Kayseri|Bursa|Edirne|Rize
1686|4|Y|Tava ciğeri hangi ilimizle anılır?|Edirne|Kırklareli|Tekirdağ|Samsun
1687|4|Y|Etli ekmek hangi ilimizle anılır?|Konya|Ankara|Sivas|Bursa
1688|8|Y|Cevizli sucuk ve pestil köme hangi ilimizle anılır?|Gümüşhane|Ordu|Bolu|Sinop
1689|4|Y|Kestane şekeri hangi ilimizle anılır?|Bursa|Aydın|Yalova|Kocaeli
1690|8|Y|Höşmerim hangi ilimizle anılır?|Balıkesir|Kütahya|Uşak|Bolu
1691|4|Y|Boyoz hangi ilimizle anılır?|İzmir|Antalya|Mersin|Çanakkale
1692|3|Y|Leblebi hangi ilimizle anılır?|Çorum|Konya|Sivas|Amasya
1693|3|Y|Kuymak ve hamsi hangi ilimizle anılır?|Trabzon|Sivas|Isparta|Adana
1694|9|Y|Perde pilavı hangi ilimizle anılır?|Siirt|Batman|Bitlis|Muş
1695|9|Y|Büryan kebabı hangi ilimizle anılır?|Bitlis|Van|Erzurum|Ağrı
1696|4|Y|Çiğ köfte ve isot hangi ilimizle anılır?|Şanlıurfa|Antalya|Bolu|Rize
1697|7|Y|Kaz eti hangi ilimizle anılır?|Kars|Muğla|Bursa|Sakarya
1698|4|Y|Elma hangi ilimizle anılır?|Amasya|Rize|Zonguldak|Batman
1699|4|Y|İncir hangi ilimizle anılır?|Aydın|Ankara|Kars|Trabzon
1700|6|Y|Muz hangi ilimizle anılır?|Mersin|Bolu|Sivas|Edirne
1701|4|Y|Kruvasan hangi ülkenin yemeğidir?|Fransa|İtalya|İspanya|Belçika
1702|7|Y|Sauerkraut (lahana turşusu) hangi ülkenin yemeğidir?|Almanya|İtalya|Portekiz|İrlanda
1703|5|Y|Fish and chips hangi ülkenin yemeğidir?|İngiltere|Hollanda|Danimarka|ABD
1704|7|Y|Moussaka’nın beşamelli hâli hangi ülkenin yemeğidir?|Yunanistan|Bulgaristan|Sırbistan|Romanya
1705|3|Y|Lazanya hangi ülkenin yemeğidir?|İtalya|Fransa|Yunanistan|İspanya
1706|9|Y|Pho çorbası hangi ülkenin yemeğidir?|Vietnam|Tayland|Kore|Malezya
1707|7|Y|Pad Thai hangi ülkenin yemeğidir?|Tayland|Vietnam|Çin|Filipinler
1708|8|Y|Biryani hangi ülkenin yemeğidir?|Hindistan|Türkiye|Çin|Fas
1709|10|Y|Ceviche hangi ülkenin yemeğidir?|Peru|Meksika|Küba|Portekiz
1710|8|Y|Hachapuri hangi ülkenin yemeğidir?|Gürcistan|Ermenistan|Azerbaycan|Ukrayna
1711|10|Y|Haggis hangi ülkenin yemeğidir?|İskoçya|İrlanda|Norveç|Galler
1712|7|Y|Couscous ve tajin hangi ülkenin yemeğidir?|Fas|Mısır|Lübnan|İran
1713|13|Y|Smørrebrød hangi ülkenin yemeğidir?|Danimarka|Finlandiya|Hollanda|Avusturya
1714|12|Y|Feijoada hangi ülkenin yemeğidir?|Brezilya|Arjantin|Meksika|Şili
1715|2|Y|Çay hangi bardakta geleneksel olarak içilir?|İnce belli|Kristal kadeh|Kulplu kupa|Şarap kadehi
1716|2|Y|Menemenin içinde hangisi mutlaka vardır?|Yumurta|Pirinç|Nohut|Balık
1717|2|Y|Mercimek çorbasına en çok ne sıkılır?|Limon|Portakal|Bal|Ketçap
1718|1|Y|Sütün mayalanmasıyla ne elde edilir?|Yoğurt|Reçel|Turşu|Pekmez
1719|1|Y|Reçel yapmak için meyveye ne eklenir?|Şeker|Tuz|Sirke|Karabiber
1720|1|Y|Kahvaltıda ekmeğe en çok ne sürülür?|Tereyağı|Salça|Ketçap|Hardal
1721|6|Y|Aşurenin pişirildiği ay hangisidir?|Muharrem|Ramazan|Şaban|Recep
1722|5|Y|Ravioliye en çok benzeyen Türk yemeği hangisidir?|Mantı|Lahmacun|Pide|Börek
1723|6|Y|Parmesan hangi ülkenin peyniridir?|İtalya|Fransa|İsviçre|Hollanda
1724|7|Y|Rokfor (Roquefort) hangi ülkenin peyniridir?|Fransa|İtalya|İspanya|Danimarka
1725|8|Y|Gouda hangi ülkenin peyniridir?|Hollanda|Belçika|Almanya|İsviçre
1726|7|Y|Feta hangi ülkeyle tescillenmiştir?|Yunanistan|Bulgaristan|İtalya|Türkiye
1727|9|Y|Sakenin ham maddesi hangisidir?|Pirinç|Arpa|Üzüm|Patates
1728|9|Y|Tekilanın ham maddesi hangisidir?|Agav|Mısır|Şeker kamışı|Çavdar
1729|10|Y|Romun ham maddesi hangisidir?|Şeker kamışı|Agav|Patates|Pirinç
1730|7|Y|Tofunun ham maddesi hangisidir?|Soya|Nohut|Pirinç|Badem
1731|12|Y|Vanilya hangi bitki ailesindendir?|Orkide|Gül|Nane|Zambak
1732|5|Y|Zerdeçal yemeğe hangi rengi verir?|Sarı|Yeşil|Mavi|Mor
1733|7|Y|Pesto sosunun ana bitkisi hangisidir?|Fesleğen|Maydanoz|Nane|Roka
1734|8|Y|“Al dente” makarnanın hangi pişme durumudur?|Dişe gelir sertlikte|Çok yumuşak|Çiğ|Yanık
1735|10|Y|“Beşinci tat” umami hangi dilden gelir?|Japonca|İtalyanca|Çince|Hintçe
1736|1|H|Havlayan hayvan hangisidir?|Köpek|Kedi|At|Ördek
1737|2|H|Yavrusunu kesesinde taşıyan hayvan hangisidir?|Kanguru|Tavşan|Tilki|Fil
1738|1|H|Hangi hayvanın hörgücü vardır?|Deve|At|Zebra|Aslan
1739|1|H|Sırtı dikenlerle kaplı hayvan hangisidir?|Kirpi|Tavşan|Kedi|Koyun
1740|5|H|Kurbağanın yavrusuna ne denir?|İribaş|Enik|Civciv|Tay
1741|2|H|Ceviz saklayan kuyruklu ağaç hayvanı hangisidir?|Sincap|Köstebek|Yengeç|Karga
1742|1|H|Siyah beyaz çizgili hayvan hangisidir?|Zebra|Zürafa|Geyik|Aslan
1743|2|H|Bal yapan arının yaşadığı yere ne denir?|Kovan|Kümes|Ahır|Ağıl
1744|6|H|Örümcek hangi gruptandır?|Eklem bacaklılar|Memeliler|Sürüngenler|Omurgalılar
1745|4|H|Böceklerin kaç bacağı vardır?|6|8|4|10
1746|6|H|Hangisi böcek değildir?|Örümcek|Karınca|Kelebek|Arı
1747|5|H|Yunuslar nasıl soluk alır?|Akciğerleriyle|Solungaçlarıyla|Derileriyle|Yüzgeçleriyle
1748|4|H|Uçabilen tek memeli hangisidir?|Yarasa|Sincap|Penguen|Fare
1749|3|H|Van kedisinin en bilinen özelliği nedir?|Gözlerinin farklı renkte olması|Uçması|Kuyruksuz olması|Tüysüz olması
1750|3|H|Ankara’nın tiftiğiyle ünlü hayvanı hangisidir?|Keçi|Deve|Manda|Tavşan
1751|3|H|Caretta caretta nedir?|Deniz kaplumbağası|Kuş türü|Balina|Yılan
1752|4|H|Akdeniz foku hangi durumdadır?|Nesli tükenmekte|Evcilleştirilmiş|Çölde yaşıyor|Tamamen yok olmuş
1753|6|H|Nesli 17. yüzyılda tükenen uçamayan kuş hangisidir?|Dodo|Emu|Kivi|Penguen
1754|5|H|Kivi kuşu hangi ülkenin simgesidir?|Yeni Zelanda|Avustralya|Endonezya|Madagaskar
1755|3|H|Pandanın anavatanı neresidir?|Çin|Hindistan|Japonya|Rusya
1756|5|H|Bukalemun avını neyle yakalar?|Diliyle|Kuyruğuyla|Pençesiyle|Zehriyle
1757|6|H|Yılanlar koku almak için hangi organını çıkarır?|Dilini|Kuyruğunu|Dişini|Kulağını
1758|7|H|En büyük balık türü hangisidir?|Balina köpek balığı|Orkinos|Mersin balığı|Vatoz
1759|8|H|Mavi balina ne ile beslenir?|Kril|Fok|Yosun|Ton balığı
1760|7|H|En büyük kedigil hangisidir?|Kaplan|Aslan|Leopar|Puma
1761|9|H|Hangisi primatlardandır?|Lemur|Sincap|Rakun|Kunduz
1762|8|H|Kobayın diğer adı hangisidir?|Gine domuzu|Hamster|Gelincik|Çinçilla
1763|5|H|Gagasının altında kesesi olan kuş hangisidir?|Pelikan|Leylek|Flamingo|Martı
1764|9|H|Dalışta en hızlı kuş hangisidir?|Gökdoğan|Kartal|Atmaca|Albatros
1765|11|H|Kanat açıklığı en büyük kuş hangisidir?|Gezgin albatros|Akbaba|Flamingo|Harpia kartalı
1766|5|H|Kozasından ipek elde edilen böcek ne yaprağıyla beslenir?|Dut|Zeytin|Çam|Üzüm
1767|4|H|Kunduz neyle ünlüdür?|Baraj kurmasıyla|Renk değiştirmesiyle|Uçmasıyla|Zehriyle
1768|9|H|Kuşların bilimine ne denir?|Ornitoloji|Entomoloji|Herpetoloji|İhtiyoloji
1769|10|H|Böceklerin bilimine ne denir?|Entomoloji|Ornitoloji|Botanik|Etoloji
1770|12|H|Balıkların bilimine ne denir?|İhtiyoloji|Herpetoloji|Ornitoloji|Malakoloji
1771|11|H|Hayvan davranışlarını inceleyen bilim hangisidir?|Etoloji|Etnoloji|Ekoloji|Entomoloji
1772|13|H|Kazların kendilerini izlemesiyle ünlü bilim insanı kimdir?|Konrad Lorenz|Jane Goodall|Karl von Frisch|Nikolaas Tinbergen
1773|8|H|Şempanzelerle çalışmalarıyla tanınan bilim insanı kimdir?|Jane Goodall|Dian Fossey|Rachel Carson|Konrad Lorenz
1774|14|H|Arıların dansını çözen bilim insanı kimdir?|Karl von Frisch|Konrad Lorenz|Jean-Henri Fabre|Alfred Wallace
1775|11|H|1938’de canlı bulunan ve “yaşayan fosil” sayılan balık hangisidir?|Latimeria|Vatoz|Mersin balığı|Murana
1776|4|H|Kopyalanan ilk memeli koyunun adı nedir?|Dolly|Molly|Polly|Bella
1777|4|H|Uzaya giden ilk köpeğin adı nedir?|Layka|Hachiko|Balto|Rex
1778|1|D|“Acele işe ... karışır” atasözü nasıl tamamlanır?|şeytan|melek|komşu|rüzgâr
1779|1|D|“Bugünün işini ... bırakma” atasözü nasıl tamamlanır?|yarına|geceye|komşuya|akşama
1780|3|D|“Güvenme varlığa, düşersin ...” atasözü nasıl tamamlanır?|darlığa|yollara|kuyuya|karanlığa
1781|3|D|“İşleyen demir ...” atasözü nasıl tamamlanır?|ışıldar|kırılır|ısınır|eğilir
1782|2|D|“Taşıma suyla ... dönmez” atasözü nasıl tamamlanır?|değirmen|dünya|teker|dolap
1783|1|D|“Bir fincan kahvenin ... yıl hatırı vardır” atasözü nasıl tamamlanır?|kırk|on|yüz|üç
1784|2|D|“Üzüm üzüme baka baka ...” atasözü nasıl tamamlanır?|kararır|tatlanır|kurur|büyür
1785|1|D|“Sütten ağzı yanan ... üfleyerek yer” atasözü nasıl tamamlanır?|yoğurdu|çorbayı|ekmeği|balı
1786|2|D|“Perşembenin gelişi ... bellidir” atasözü nasıl tamamlanır?|çarşambadan|pazardan|akşamdan|sabahtan
1787|2|D|“Mum dibine ... vermez” atasözü nasıl tamamlanır?|ışık|gölge|sıcak|renk
1788|2|D|“Balık ... kokar” atasözü nasıl tamamlanır?|baştan|kuyruktan|denizde|yazın
1789|2|D|“Rüzgâr eken ... biçer” atasözü nasıl tamamlanır?|fırtına|buğday|yağmur|bulut
1790|2|D|“Terzi kendi ... dikemez” atasözü nasıl tamamlanır?|söküğünü|ceketini|perdesini|düğmesini
1791|1|D|“Aç ayı ...” atasözü nasıl tamamlanır?|oynamaz|uyumaz|ağlamaz|kaçmaz
1792|3|D|“Körle yatan ... kalkar” atasözü nasıl tamamlanır?|şaşı|yorgun|geç|topal
1793|1|D|“Tatlı dil ... deliğinden çıkarır” atasözü nasıl tamamlanır?|yılanı|fareyi|arıyı|tilkiyi
1794|7|D|“El elden üstündür, ta ... kadar” atasözü nasıl tamamlanır?|arşa|yarına|denize|dağa
1795|3|D|“Minareyi çalan ... hazırlar” atasözü nasıl tamamlanır?|kılıfını|yolunu|duasını|çantasını
1796|1|D|“Besle kargayı, oysun ...” atasözü nasıl tamamlanır?|gözünü|elini|evini|ekmeğini
1797|1|D|“Davulun sesi ... hoş gelir” atasözü nasıl tamamlanır?|uzaktan|geceleri|yakından|düğünde
1798|2|D|“Vakit ...” atasözü nasıl tamamlanır?|nakittir|erkendir|gecedir|yoldur
1799|3|D|“Keskin sirke ... zarar” atasözü nasıl tamamlanır?|küpüne|salataya|mideye|ustaya
1800|2|D|“Dereyi görmeden ... sıvama” atasözü nasıl tamamlanır?|paçayı|kolları|duvarı|çamuru
1801|3|D|“Lafla ... gemisi yürümez” atasözü nasıl tamamlanır?|peynir|yelken|savaş|balık
1802|3|D|“Burnu havada olmak” deyimi ne anlama gelir?|Kibirli olmak|Hasta olmak|Uzun boylu olmak|Koku almak
1803|3|D|“Kulak misafiri olmak” deyimi ne anlama gelir?|Konuşmayı istemeden duymak|Misafirliğe gitmek|Sağır olmak|Telefon etmek
1804|4|D|“Ağzında bakla ıslanmamak” deyimi ne anlama gelir?|Sır saklayamamak|Aç kalmak|Yemek pişirmek|Konuşamamak
1805|6|D|“İpe un sermek” deyimi ne anlama gelir?|Bahaneyle işten kaçmak|Ekmek yapmak|Temizlik yapmak|Cömert olmak
1806|2|D|“Dört gözle beklemek” deyimi ne anlama gelir?|Sabırsızlıkla beklemek|Gözlük takmak|Uyuyakalmak|Vazgeçmek
1807|4|D|“Etekleri tutuşmak” deyimi ne anlama gelir?|Telaşlanmak|Sevinmek|Yanmak|Dans etmek
1808|2|D|“Bir taşla iki kuş vurmak” deyimi ne anlama gelir?|Tek işle iki sonuç almak|Avlanmak|Kavga etmek|Boşa uğraşmak
1809|4|D|“Saman altından su yürütmek” deyimi ne anlama gelir?|Gizlice iş çevirmek|Tarla sulamak|Yardım etmek|Yavaş yürümek
1810|2|D|“Ateş pahası” deyimi ne anlama gelir?|Çok pahalı|Çok sıcak|Yanıcı|Çok hızlı
1811|2|D|“Pireyi deve yapmak” deyimi ne anlama gelir?|Küçük şeyi büyütmek|Hayvan sevmek|Yalan söylemek|Güçlenmek
1812|5|D|“Abayı yakmak” deyimi ne anlama gelir?|Âşık olmak|Üşümek|Yoksullaşmak|Sinirlenmek
1813|5|D|“Çam devirmek” deyimi ne anlama gelir?|Pot kırmak|Ormancılık yapmak|Çok güçlü olmak|Uyumak
1814|5|D|“Foyası ortaya çıkmak” deyimi ne anlama gelir?|Yalanı anlaşılmak|Zengin olmak|Işıldamak|Ünlenmek
1815|4|D|“Balık kavağa çıkınca” deyimi ne anlama gelir?|Hiçbir zaman|Yazın|Yağmurda|Bayramda
1816|3|D|“Öğrenci” sözcüğünün eş anlamlısı hangisidir?|Talebe|Muallim|Mektep|Kalem
1817|2|D|“Cevap” sözcüğünün eş anlamlısı hangisidir?|Yanıt|Soru|Konu|Mektup
1818|1|D|“Yıl” sözcüğünün eş anlamlısı hangisidir?|Sene|Ay|Gün|Hafta
1819|1|D|“Beyaz” sözcüğünün eş anlamlısı hangisidir?|Ak|Kara|Al|Boz
1820|5|D|“Uçak” sözcüğünün eş anlamlısı hangisidir?|Tayyare|Şimendifer|Otomobil|Vapur
1821|8|D|“Tren” sözcüğünün eş anlamlısı hangisidir?|Şimendifer|Tayyare|Fayton|Tramvay
1822|3|D|“Zelzele” sözcüğünün eş anlamlısı hangisidir?|Deprem|Sel|Fırtına|Yangın
1823|3|D|“Vazife” sözcüğünün eş anlamlısı hangisidir?|Görev|Tatil|Ücret|Sınav
1824|8|D|“Müstakil” sözcüğünün eş anlamlısı hangisidir?|Bağımsız|Kalabalık|Pahalı|Eski
1825|4|D|“Mesut” sözcüğünün eş anlamlısı hangisidir?|Mutlu|Üzgün|Yorgun|Suçlu
1826|5|D|“Merasim” sözcüğünün eş anlamlısı hangisidir?|Tören|Savaş|Yolculuk|Yemek
1827|1|D|“Gece” sözcüğünün zıt anlamlısı hangisidir?|Gündüz|Akşam|Karanlık|Yıldız
1828|1|D|“Zengin” sözcüğünün zıt anlamlısı hangisidir?|Fakir|Cömert|Güçlü|Mutlu
1829|1|D|“Yaşlı” sözcüğünün zıt anlamlısı hangisidir?|Genç|Hasta|Uzun|Eski
1830|1|D|“Doğu” sözcüğünün zıt anlamlısı hangisidir?|Batı|Kuzey|Güney|Yön
1831|4|D|“Kabul” sözcüğünün zıt anlamlısı hangisidir?|Ret|Onay|Davet|Rıza
1832|4|D|“Galibiyet” sözcüğünün zıt anlamlısı hangisidir?|Mağlubiyet|Beraberlik|Zafer|Başarı
1833|6|D|“İktidar” sözcüğünün zıt anlamlısı hangisidir?|Muhalefet|Hükûmet|Meclis|Bakanlık
1834|5|D|“Soyut” sözcüğünün zıt anlamlısı hangisidir?|Somut|Boyut|Belirsiz|Hayalî
1835|3|D|“İyimser” sözcüğünün zıt anlamlısı hangisidir?|Kötümser|Neşeli|Umutlu|Kararlı
1836|7|D|“Arz” sözcüğünün zıt anlamlısı hangisidir?|Talep|Sunum|Üretim|Pazar
1837|4|D|“Ev, okul, masa” sözcükleri hangi türdendir?|İsim|Fiil|Zarf|Edat
1838|3|D|“Koşmak, yazmak” sözcükleri hangi türdendir?|Fiil|İsim|Sıfat|Zamir
1839|5|D|“Ben, sen, o” sözcükleri hangi türdendir?|Zamir|Sıfat|Bağlaç|Fiil
1840|4|D|“Kırmızı elma”da “kırmızı” hangi türdendir?|Sıfat|Zamir|Fiil|Edat
1841|4|D|Türkçede kaç ünlü harf vardır?|8|5|6|10
1842|3|D|“Ali’nin” sözcüğündeki işarete ne denir?|Kesme işareti|Kısa çizgi|Tırnak|Üç nokta
1843|6|D|İçinde bulunulan zamanı anlatan ek hangisidir?|-yor|-miş|-ecek|-di
1844|3|D|Anlamı aynı, yazılışı farklı sözcüklere ne denir?|Eş anlamlı|Zıt anlamlı|Eş sesli|Türemiş
1845|5|D|“Yüz” gibi yazılışı aynı, anlamı farklı sözcüklere ne denir?|Eş sesli|Eş anlamlı|Zıt anlamlı|Birleşik
1846|10|D|Tersten okunuşu da aynı olan söze ne denir?|Palindrom|Anagram|Akrostiş|Kafiye
1847|11|D|Harflerinin yeri değişince başka sözcük oluşmasına ne denir?|Anagram|Palindrom|Aliterasyon|Metafor
1848|10|D|Dize başında yinelenen seslerin uyumuna ne denir?|Aliterasyon|Teşbih|Tezat|Kinaye
1849|6|D|“Aslan gibi çocuk” sözünde hangi söz sanatı vardır?|Benzetme|Abartma|Karşıtlık|Kişileştirme
1850|2|D|Hangisi doğru yazılmıştır?|pantolon|pantalon|pontolon|pantolan
1851|3|D|Hangisi doğru yazılmıştır?|kravat|kıravat|kravvat|kuravat
1852|3|D|Hangisi doğru yazılmıştır?|şoför|şöför|şofor|şöfor
1853|4|D|Hangisi doğru yazılmıştır?|satranç|santranç|satranc|satıranç
1854|5|D|Hangisi doğru yazılmıştır?|laboratuvar|labaratuvar|laboratuar|laburatuvar
1855|7|D|Hangisi doğru yazılmıştır?|zatürre|zatürree|zatüre|zattüre
1856|6|D|Hangisi doğru yazılmıştır?|meteoroloji|metoroloji|meteroloji|meteorloji
1857|3|D|Hangisi doğru yazılmıştır?|aferin|aferim|afferin|aferın
1858|4|D|Hangisi doğru yazılmıştır?|karnabahar|karnıbahar|karnabahır|karnebahar
1859|5|D|Hangisi doğru yazılmıştır?|antrenman|antreman|antreneman|antremen
1860|3|D|Hangisi doğru yazılmıştır?|poğaça|poaça|poğça|boğaça
1861|4|D|Hangisi doğru yazılmıştır?|muhallebi|muhallabi|mahallebi|muhalebi
1862|7|E|“Semaver” öykü kitabı kimin eseridir?|Sait Faik Abasıyanık|Orhan Kemal|Memduh Şevket Esendal|Haldun Taner
1863|6|E|“Kuyucaklı Yusuf” kimin eseridir?|Sabahattin Ali|Yaşar Kemal|Orhan Kemal|Refik Halit Karay
1864|8|E|“Bereketli Topraklar Üzerinde” kimin eseridir?|Orhan Kemal|Yaşar Kemal|Kemal Tahir|Fakir Baykurt
1865|9|E|“Yılanların Öcü” kimin eseridir?|Fakir Baykurt|Orhan Kemal|Talip Apaydın|Samim Kocagöz
1866|8|E|“Devlet Ana” kimin eseridir?|Kemal Tahir|Tarık Buğra|Yaşar Kemal|Attilâ İlhan
1867|9|E|“Küçük Ağa” kimin eseridir?|Tarık Buğra|Kemal Tahir|Peyami Safa|Halide Edip Adıvar
1868|6|E|“Dokuzuncu Hariciye Koğuşu” kimin eseridir?|Peyami Safa|Reşat Nuri Güntekin|Ahmet Hamdi Tanpınar|Refik Halit Karay
1869|6|E|“Sinekli Bakkal” kimin eseridir?|Halide Edip Adıvar|Reşat Nuri Güntekin|Yakup Kadri Karaosmanoğlu|Hüseyin Rahmi Gürpınar
1870|4|E|“Masumiyet Müzesi” kimin eseridir?|Orhan Pamuk|Elif Şafak|İhsan Oktay Anar|Zülfü Livaneli
1871|6|E|“Serenad” kimin eseridir?|Zülfü Livaneli|Ahmet Ümit|Orhan Pamuk|Ayşe Kulin
1872|7|E|“İki Şehrin Hikâyesi” kimin eseridir?|Charles Dickens|Victor Hugo|Thomas Hardy|Jane Austen
1873|7|E|“Gurur ve Önyargı” kimin eseridir?|Jane Austen|Charlotte Brontë|Emily Brontë|George Eliot
1874|8|E|“Uğultulu Tepeler” kimin eseridir?|Emily Brontë|Jane Austen|Charlotte Brontë|Mary Shelley
1875|8|E|“Frankenstein” kimin eseridir?|Mary Shelley|Bram Stoker|Edgar Allan Poe|H. G. Wells
1876|4|E|“Denizler Altında Yirmi Bin Fersah” kimin eseridir?|Jules Verne|H. G. Wells|Mark Twain|Daniel Defoe
1877|5|E|“Bin Dokuz Yüz Seksen Dört” kimin eseridir?|George Orwell|Aldous Huxley|Ray Bradbury|Yevgeni Zamyatin
1878|9|E|“Cesur Yeni Dünya” kimin eseridir?|Aldous Huxley|George Orwell|Ray Bradbury|H. G. Wells
1879|6|E|“İhtiyar Balıkçı ve Deniz” kimin eseridir?|Ernest Hemingway|John Steinbeck|Herman Melville|Jack London
1880|4|E|“Simyacı” kimin eseridir?|Paulo Coelho|Gabriel García Márquez|Isabel Allende|José Saramago
1881|9|E|“Körlük” kimin eseridir?|José Saramago|Fernando Pessoa|Paulo Coelho|Javier Marías
1882|9|E|“Çavdar Tarlasında Çocuklar” kimin eseridir?|J. D. Salinger|Harper Lee|F. Scott Fitzgerald|John Updike
1883|9|E|“Babalar ve Oğullar” kimin eseridir?|Turgenyev|Tolstoy|Gogol|Çehov
1884|11|E|“Doktor Jivago” kimin eseridir?|Boris Pasternak|Mihail Şolohov|Mihail Bulgakov|Aleksandr Soljenitsin
1885|12|E|“Büyülü Dağ” kimin eseridir?|Thomas Mann|Hermann Hesse|Robert Musil|Alfred Döblin
1886|13|E|“Huzursuzluğun Kitabı” kimin eseridir?|Fernando Pessoa|José Saramago|Eça de Queirós|António Lobo Antunes
1887|9|E|“Aylak Adam” kimin eseridir?|Yusuf Atılgan|Oğuz Atay|Bilge Karasu|Sevim Burak
1888|15|E|“Hayrabat” kimin eseridir?|Nâbî|Nedim|Şeyh Galip|Nef’î
1889|12|G|Pankreasta insülin salgılayan hücreler hangisidir?|Beta hücreleri|Alfa hücreleri|Delta hücreleri|Goblet hücreleri
1890|12|X|İskandinav mitolojisinde dünyanın sonunu getiren savaşın adı nedir?|Ragnarök|Valhalla|Midgard|Bifröst
1891|13|B|Neptün’ün en büyük uydusu hangisidir?|Triton|Titan|Oberon|Miranda
1892|13|S|1954 Dünya Kupası finalinde Batı Almanya’nın yendiği ülke hangisidir?|Macaristan|Avusturya|Brezilya|İsveç
1893|13|S|Bir mili resmî olarak ilk kez 4 dakikanın altında koşan atlet kimdir?|Roger Bannister|John Landy|Paavo Nurmi|Sebastian Coe
1894|13|T|Magna Carta’yı 1215’te onaylayan İngiltere kralı kimdir?|Kral John|Aslan Yürekli Richard|II. Henry|III. Edward
1895|13|T|Japonya’da imparatorluk yönetimini 1868’de geri getiren dönüşümün adı nedir?|Meiji Restorasyonu|Taika Reformu|Genpei Savaşı|Edo Dönemi
1896|13|M|Fibonacci dizisinde 100’ü geçen ilk sayı kaçtır?|144|121|123|134
1897|14|C|Hint Okyanusu’ndaki Réunion Adası hangi ülkeye bağlıdır?|Fransa|Birleşik Krallık|Portekiz|Madagaskar
1898|14|G|Penisilini ilaç hâline getirip Fleming’le Nobel’i paylaşan ikili hangisidir?|Florey ile Chain|Banting ile Macleod|Watson ile Crick|Hodgkin ile Huxley
1899|14|G|Niasin eksikliğinde görülen hastalık hangisidir?|Pellagra|Beriberi|Skorbüt|Raşitizm
1900|14|S|1896 Atina Olimpiyatları’nda maratonu kazanan atlet kimdir?|Spiridon Louis|James Connolly|Thomas Burke|Launceston Elliot
1901|14|S|Yüksek atlamada çıtayı sırtüstü geçme tekniğini 1968’de dünyaya tanıtan atlet kimdir?|Dick Fosbury|Javier Sotomayor|Bob Beamon|Valeriy Brumel
1902|14|S|1968 Olimpiyatları’nda uzun atlamada 8,90 metre atlayan atlet kimdir?|Bob Beamon|Carl Lewis|Mike Powell|Ralph Boston
1903|14|S|1969’da dört büyük tenis turnuvasının hepsini kazanan erkek oyuncu kimdir?|Rod Laver|Björn Borg|Roy Emerson|Ken Rosewall
1904|14|T|Pizarro’nun 1533’te idam ettirdiği İnka hükümdarı kimdir?|Atahualpa|Moctezuma|Cuauhtémoc|Pachacuti
1905|14|T|1066’daki Hastings Savaşı’nı kazanan kimdir?|Normandiyalı William|Harold Godwinson|Harald Hardrada|Büyük Knud
1906|14|X|Guatemala’nın para birimi hangisidir?|Quetzal|Lempira|Balboa|Kolon
1907|14|X|Gana’nın para birimi hangisidir?|Cedi|Naira|Birr|Dalasi
1908|14|X|Odin’in sekiz bacaklı atının adı nedir?|Sleipnir|Fenrir|Huginn|Pegasos
1909|14|X|Mısır mitolojisinde ölünün kalbi terazide neyle tartılır?|Tüy|Altın|Buğday|Taş
1910|14|N|Mikrodalga fırını, radar üzerinde çalışırken bulan mühendis kimdir?|Percy Spencer|Lee de Forest|Philo Farnsworth|John Logie Baird
1911|14|N|Voyager 1 uzay aracı hangi yıl fırlatılmıştır?|1977|1969|1973|1981
1912|14|M|3 üzeri 7 kaç eder?|2187|729|2048|6561
1913|14|M|Königsberg köprüleri problemini 1736’da çözen matematikçi kimdir?|Leonhard Euler|Carl Friedrich Gauss|Pierre de Fermat|Blaise Pascal
1914|14|B|DNA’nın yapısını aydınlatan “Fotoğraf 51” hangi bilim insanının araştırmasından çıkmıştır?|Rosalind Franklin|Barbara McClintock|Dorothy Hodgkin|Lise Meitner
1915|14|K|“Şelale Evi”nin (Fallingwater) mimarı kimdir?|Frank Lloyd Wright|Mies van der Rohe|Alvar Aalto|Louis Kahn
1916|14|K|“Bir Sergiden Tablolar”ın bestecisi kimdir?|Modest Musorgski|Aleksandr Borodin|Mihail Glinka|Sergey Rahmaninov
1917|14|F|“Bir Endülüs Köpeği”ni Salvador Dalí ile yazıp çeken yönetmen kimdir?|Luis Buñuel|Jean Cocteau|René Clair|Jean Vigo
1918|14|H|Sürüngenleri ve iki yaşamlıları inceleyen bilim dalı hangisidir?|Herpetoloji|Malakoloji|Entomoloji|Primatoloji
1919|14|D|Hiçbir dille akrabalığı kanıtlanamamış Avrupa dili hangisidir?|Baskça|Katalanca|Fince|Arnavutça
1920|14|Y|İnjera ekmeği hangi ülkenin mutfağındandır?|Etiyopya|Hindistan|Peru|Fas
1921|15|C|Palau’nun başkenti neresidir?|Ngerulmud|Majuro|Funafuti|Apia
1922|15|C|Kerguelen Adaları hangi ülkeye aittir?|Fransa|Avustralya|Norveç|Birleşik Krallık
1923|15|C|Tristan da Cunha hangi ülkenin denizaşırı toprağıdır?|Birleşik Krallık|Portekiz|Fransa|Hollanda
1924|15|G|İlk başarılı böbrek naklini 1954’te yapan cerrah kimdir?|Joseph Murray|Christiaan Barnard|Thomas Starzl|Alexis Carrel
1925|15|G|Streptomisinin bulunuşuyla 1952 Nobel Tıp Ödülü’nü alan kimdir?|Selman Waksman|Gerhard Domagk|Howard Florey|Paul Ehrlich
1926|15|G|Elektrokardiyografiyi geliştirdiği için 1924 Nobel’ini alan kimdir?|Willem Einthoven|Hans Berger|Werner Forssmann|Charles Sherrington
1927|15|S|100 metreyi elektronik ölçümle 10 saniyenin altında koşan ilk atlet kimdir?|Jim Hines|Carl Lewis|Jesse Owens|Calvin Smith
1928|15|S|Dünya Kupası tarihinin ilk golünü 1930’da atan futbolcu kimdir?|Lucien Laurent|Guillermo Stábile|Bert Patenaude|Héctor Castro
1929|15|S|1952’de 5000 metre, 10.000 metre ve maratonu birlikte kazanan atlet kimdir?|Emil Zátopek|Paavo Nurmi|Vladimir Kuts|Alain Mimoun
1930|15|S|Bobby Fischer’den sonra 1975’te dünya satranç şampiyonu ilan edilen kimdir?|Anatoli Karpov|Garri Kasparov|Tigran Petrosyan|Mihail Tal
1931|15|T|Nantes Fermanı’nı 1598’de çıkaran Fransa kralı kimdir?|IV. Henri|XIII. Louis|I. François|III. Henri
1932|15|T|Kartaca’yı MÖ 146’da yıkan Romalı komutan kimdir?|Scipio Aemilianus|Marcus Crassus|Fabius Maximus|Gaius Marius
1933|15|T|Linear B yazısını 1952’de çözen mimar kimdir?|Michael Ventris|Arthur Evans|Henry Rawlinson|Howard Carter
1934|15|X|Botsvana’nın para birimi hangisidir?|Pula|Rand|Kwacha|Loti
1935|15|X|Honduras’ın para birimi hangisidir?|Lempira|Quetzal|Balboa|Córdoba
1936|15|X|Yunan mitolojisinde yer altındaki unutuş ırmağının adı nedir?|Lethe|Styks|Akheron|Kokytos
1937|15|N|C++ programlama dilini geliştiren kişi kimdir?|Bjarne Stroustrup|Ken Thompson|Brian Kernighan|Niklaus Wirth
1938|15|N|Uzaya çıkan ilk kadının 1963’teki uzay aracı hangisidir?|Vostok 6|Vostok 1|Soyuz 1|Voshod 2
1939|15|B|Işığın hızının sonlu olduğunu 1676’da gösteren gök bilimci kimdir?|Ole Rømer|Christiaan Huygens|Giovanni Cassini|Edmond Halley
1940|15|B|Atom numarası 118 olan element hangisidir?|Oganesson|Tennesin|Livermoryum|Flerovyum
1941|15|M|Fields Madalyası kazanan ilk kadın matematikçi kimdir?|Meryem Mirzahani|Emmy Noether|Sofya Kovalevskaya|Karen Uhlenbeck
1942|15|K|“Sonsuz Sütun” heykeli kime aittir?|Constantin Brâncuși|Alberto Giacometti|Henry Moore|Jean Arp
1943|15|K|“Villa Savoye”nin mimarı kimdir?|Le Corbusier|Walter Gropius|Adolf Loos|Oscar Niemeyer
1944|15|F|“Jeanne d’Arc’ın Tutkusu” (1928) filminin yönetmeni kimdir?|Carl Theodor Dreyer|Abel Gance|Victor Sjöström|Robert Bresson
1945|15|E|“Gecenin Sonuna Yolculuk”un yazarı kimdir?|Louis-Ferdinand Céline|André Malraux|André Gide|Georges Bernanos
1946|15|H|Karıncaları inceleyen bilim dalı hangisidir?|Mirmekoloji|Araknoloji|Malakoloji|Herpetoloji
1947|15|Y|Dünyanın en pahalı baharatı safran hangi cins bitkiden elde edilir?|Crocus|Curcuma|Iris|Allium
1948|12|B|Uranüs’ü 1781’de keşfeden gök bilimci kimdir?|William Herschel|Galileo Galilei|Johannes Kepler|Percival Lowell
1949|12|C|Grönland’dan sonra dünyanın en büyük adası hangisidir?|Yeni Gine|Borneo|Madagaskar|Sumatra
1950|12|T|Endülüs Emevilerinin başkenti hangi şehirdi?|Kurtuba|Gırnata|Toledo|Sevilla
1951|12|G|İnsan vücudunun en uzun ve en kalın siniri hangisidir?|Siyatik siniri|Vagus siniri|Ulnar sinir|Görme siniri
1952|13|S|Dünya Kupası’nı iki kez kazanan tek teknik direktör kimdir?|Vittorio Pozzo|Mário Zagallo|Carlos Bilardo|Helmut Schön
1953|13|S|1988’de dört büyük turnuvayı ve olimpiyat altınını birlikte kazanan tenisçi kimdir?|Steffi Graf|Martina Navratilova|Chris Evert|Monica Seles
1954|13|G|Kırmızı kan hücresi yapımını uyaran hormon hangisidir?|Eritropoietin|Tiroksin|Kortizol|Glukagon
1955|13|G|Parkinson hastalığında beyinde eksilen madde hangisidir?|Dopamin|Serotonin|Melatonin|Histamin
1956|13|B|Plüton’u 1930’da keşfeden gök bilimci kimdir?|Clyde Tombaugh|Percival Lowell|Edwin Hubble|Gerard Kuiper
1957|13|C|Victoria Şelalesi hangi ırmak üzerindedir?|Zambezi|Kongo|Nil|Nijer
1958|13|T|Napolyon sonrası Avrupa’yı düzenleyen Viyana Kongresi hangi yıl toplanmıştır?|1814|1789|1830|1848
1959|14|S|Fransa Bisiklet Turu’nu 1991-1995 arasında beş kez üst üste kazanan kimdir?|Miguel Induráin|Eddy Merckx|Bernard Hinault|Greg LeMond
1960|14|C|Samoa’nın başkenti neresidir?|Apia|Suva|Honiara|Majuro
1961|14|X|Kamboçya’nın para birimi hangisidir?|Riel|Kip|Baht|Dong
1962|15|D|Volapük adlı yapay dili 1879’da hazırlayan rahip kimdir?|Johann Martin Schleyer|Otto Jespersen|Edward Sapir|Franz Bopp
`;
