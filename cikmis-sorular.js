// Yarışmada çıkmış sorular; ana havuzla karışmaz. Her satır: numara|soru sırası(1-15)|konu|soru|doğru|yanlış|yanlış|yanlış
// Sıra, sorunun yarışmada kaçıncı soru olarak çıktığıdır. Yeni sorular sona yeni numarayla eklenir; numaralar değiştirilmez.
const CIKMIS = `
1|1|X|“Kısa topuklu olsun” diyen biri mağazada neye bakıyordur?|Çizmeye|Buzdolabına|Bisiklete|Televizyona
2|1|X|Sökülen düğmesini diken biri hangi ikiliyi kullanır?|İğne ile iplik|Çekiç ile çivi|Makas ile bant|Fırça ile boya
3|1|N|Bir kanalın yeni videolarından anında haberdar olmak için neyi açmak gerekir?|Bildirimleri|Kamerayı|Bluetooth’u|El fenerini
4|1|X|“Koltuk asansöre sığmaz, merdivenden indirelim” sözü en çok ne zaman duyulur?|Ev taşırken|Yemek yaparken|Araba yıkarken|Ders çalışırken
5|1|X|Açacak en çok ne için kullanılır?|Şişe kapağı açmak|Sebze doğramak|Vida sıkmak|Kâğıt delmek
6|1|X|“Parçası gelsin, arabanı haftaya alırsın” diyen kişi büyük olasılıkla kimdir?|Oto tamircisi|Berber|Eczacı|Kütüphaneci
7|2|D|Güzel sözlerle gönül alan, karşısındakini kandırabilen kişiye ne denir?|Tatlı dilli|Eli açık|Ağzı sıkı|Gözü pek
8|2|D|Her şeyi öğrenmek, anlamak isteyen kişiye ne denir?|Meraklı|İlgisiz|Üşengeç|Kayıtsız
9|2|Y|Bardağın altına konan mutfak eşyası hangisidir?|Çay tabağı|Kevgir|Rende|Oklava
10|2|B|“Katı, sıvı, gaz” cevabını veren öğrenciye ne sorulmuştur?|Maddenin hâlleri|Ana yönler|Notalar|Mevsimler
11|2|D|“Geliyor musun?” sorusuna “Mutlaka” diyen biri ne demek istemiştir?|Kesinlikle|Belki|Sanmıyorum|Kararsızım
12|2|D|“Hayalî” sözcüğü nasıl şeyler için kullanılır?|Gerçekte var olmayan|Kanıtlanmış olan|Elle tutulabilen|Yaşanmış olan
13|3|X|Türkiye’deki üniversitelerde hangi adla bir lisans programı yoktur?|Kaynana Dili ve Edebiyatı|İngiliz Dil Bilimi|Almanca Öğretmenliği|Fransızca Mütercim ve Tercümanlık
14|3|D|“Çetin” sözcüğü nasıl işler için kullanılır?|Başarılması güç|Çabucak biten|Çok kolay|Zevkli
15|3|D|Nazlı, işveli ve hoş tavırlı kişiye ne denir?|Edalı|Paslı|Vefalı|Belalı
16|3|D|Girintisi çıkıntısı olmayan yüzeye ne denir?|Düz|Engebeli|Pürüzlü|Yamuk
17|3|T|Hangisi Antik Çağ’da yaşamış bir Yunan filozofudur?|Pisagor|Newton|Farabi|Descartes
18|4|N|Telefonlarda ekran parlaklığı ayarı genellikle hangi simgeyle gösterilir?|Güneş|Zarf|Çöp kutusu|Çalar saat
19|4|X|Okka, dirhem, çeki ve batman neyi ölçmekte kullanılırdı?|Ağırlığı|Uzunluğu|Sıcaklığı|Zamanı
20|4|H|Türkiye’de “boz” türü yaşayan hayvan hangisidir?|Ayı|Koala|Kanguru|Lama
21|4|G|Yirmi yaş dişinin öteki adı nedir?|Akıl dişi|Süt dişi|Köpek dişi|Kesici diş
22|4|X|Köyün ya da mahallenin işlerini yürütmek için orada oturanların seçtiği kişi kimdir?|Muhtar|Vali|Kaymakam|Milletvekili
23|5|D|Bir şeyi benzerlerinden ayrı tutmaya ne denir?|İstisna|İntikal|İhtimal|İstikrar
24|5|X|Dantel ve yün örülen, ucu çengelli kısa şişe ne denir?|Tığ|Duy|Mezura|Falçata
25|6|K|Suzidil, suzidilara ve suzinak hangi sanatın terimleridir?|Müzik|Resim|Heykel|Fotoğrafçılık
26|6|C|Almanya’dan Romanya’ya tekneyle hangi suyu izleyerek gidilir?|Tuna Nehri|Baykal Gölü|Atlas Okyanusu|Akdeniz
27|6|B|Adını Güneş sistemindeki bir gezegenden alan element hangisidir?|Uranyum|Kripton|Vanadyum|Titanyum
28|6|C|Başkentinin adı ters okununca “batı” anlamına gelen sözcük çıkan ülke hangisidir?|Çekya|Portekiz|İspanya|İtalya
29|6|X|Lastik değiştirirken arabayı yerden kaldıran alet hangisidir?|Kriko|Kroki|Grogi|Triko
30|6|C|DLM ve BJV kodlu havalimanlarının ikisi de hangi ildedir?|Muğla|İzmir|Antalya|İstanbul
31|7|S|Kariyeri kortlarda geçen sporcu hangisidir?|Rafael Nadal|Rafael Benitez|Rafael Ağayev|Rafael Leão
32|7|S|Galatasaray’ın Şampiyonlar Ligi’ndeki en erken golünü 65. saniyede atan futbolcu kimdir?|Yunus Akgün|Mauro Icardi|Mario Jardel|Dries Mertens
33|7|C|Hangisi Güney Amerika ülkesi değildir?|Kamboçya|Şili|Uruguay|Bolivya
34|7|X|Uçakta yetişkin kucağında, bebek kemeriyle yolculuk eden bebekler hangi yaş aralığındadır?|0-2|0-3|0-4|0-5
35|7|C|Anavarza Antik Kenti ile Yılan Kalesi hangi ildedir?|Adana|Mersin|Hatay|Gaziantep
36|7|X|İngiltere’de yasama meclislerine verilen ad hangisidir?|Kamara|Kompartıman|Lokomotif|Römork
37|8|C|Patagonya hangi kıtadadır?|Güney Amerika|Asya|Afrika|Avrupa
38|8|D|“Herkes aklını pazara çıkarmış, …” atasözü nasıl biter?|yine kendi aklını almış|yok pahasına satmış|satamadan getirmiş|tezgâhlar boş kalmış
39|8|T|Kaynaklarda “ed-Devletü’t-Türkiyye” adıyla da geçen devlet hangisidir?|Memlükler|Karahanlılar|Gazneliler|Hunlar
40|8|M|10¹¹ ile 11¹⁰ karşılaştırılırsa hangisi doğrudur?|10¹¹ daha büyüktür|11¹⁰ daha büyüktür|İkisi eşittir|Hesaplanamaz
41|8|E|“Eski Şiirin Rüzgârıyla” hangi şairin divan şiiri tarzındaki kitabıdır?|Yahya Kemal Beyatlı|Orhan Veli Kanık|Cahit Sıtkı Tarancı|William Shakespeare
42|9|H|Hangisi bir kuş türünün adı değildir?|Dal kuşu|Tarla kuşu|İskele kuşu|Çalı kuşu
43|9|X|2025’te Türkiye’de kişi başına yaklaşık kaç kilogram çiğ süt üretilmiştir?|250|100|50|25
44|9|S|Süper Lig’i iki sezon üst üste ikinci bitirmemiş takım hangisidir?|Galatasaray|Fenerbahçe|Beşiktaş|Trabzonspor
45|10|E|“Cihannüma” sözcüğü ne anlama gelir?|Dünya haritası|Dünya âlem|Dünya turu|Dünya şehri
46|10|M|Akreple yelkovan bir günde kaç kez üst üste gelir?|22|2|12|24
47|11|T|Nene Hatun’un Soyadı Kanunu’yla aldığı soyadı nedir?|Kırkgöz|Karasu|Hatun|Dadaş
48|12|C|2024 FAO verilerine göre Türkiye hangi ürünün üretiminde dünya birincisi değildir?|Elma|İncir|Keçiboynuzu|Kiraz
49|1|X|Kuryeler yemek dağıtırken motosikletten başka hangisini kullanır?|Bisiklet|Denizaltı|Tren|Yelkenli
50|1|D|Çok terleyen biri için ne denir?|Su gibi terledi|Taş gibi terledi|Kuş gibi terledi|Buz gibi terledi
51|1|X|Mesleği şoförlük olan biri işte ne yapar?|Araba kullanır|Saç keser|Yemek pişirir|Haber sunar
52|1|D|Bir krem “düzenli kullanın” diyorsa nasıl sürülmelidir?|Aksatmadan|Ara sıra|Yalnızca bir kez|Aklına geldikçe
53|1|G|Eller sabunla en az ne kadar ovulmalıdır?|20 saniye|1 saniye|2 saat|1 gün
54|2|H|En çok karıncayla beslenen hayvan hangisidir?|Karıncayiyen|Su aygırı|Anakonda|Komodo ejderi
55|2|X|Şapka vücudun neresine giyilir?|Başa|Ele|Dize|Ayağa
56|2|D|“Bir sürü” sözü ne anlama gelir?|Pek çok|Pek az|Pek küçük|Pek uzak
57|2|M|Dikdörtgenin kaç kenarı vardır?|4|3|5|6
58|2|D|“Ok gibi fırladı” denen kişi nasıl gitmiştir?|Çok hızlı|Yavaş yavaş|Geri geri|İstemeye istemeye
59|3|D|“Paha biçilmez” sözü nasıl şeyler için söylenir?|Değeri ölçülemeyecek kadar yüksek|Bedavaya yakın|Çöpe atılacak|Önemsiz
60|3|D|İlgi uyandıran, beğenilen anlamındaki sözcük hangisidir?|Çekici|Kırıcı|Geçici|Bulaşıcı
61|3|X|Akrep ve yelkovan hangisinde bulunur?|Duvar saatinde|Terazide|Pusulada|Termometrede
62|3|Y|Hangisinin süzgeçli çeşidi vardır?|Çaydanlığın|Kulaklığın|Televizyonun|Güneş gözlüğünün
63|4|Y|Trileçe, panna cotta ve crème brûlée menüde hangi başlık altında yer alır?|Tatlılar|Çorbalar|Salatalar|İçecekler
64|4|K|“Arım, balım, peteğim” diye başlayan şarkının devamı nasıldır?|Gülüm, dalım, çiçeğim|Nar tanem, nur tanem|Karadutum, çatal karam|Canım, cicim, bir tanem
65|4|K|“Karadır kaşların …” türküsünün ilk dizesi nasıl biter?|ferman yazdırır|yollar gezdirir|dağlar deldirir|beni güldürür
66|4|C|Kutuplarda ve yüksek dağlarda bulunan büyük buz kütlesine ne denir?|Buzul|Buzağı|Buzuki|Buzluk
67|4|D|“İnsan yedisinde neyse yetmişinde de odur” sözü neyin değişmediğini anlatır?|Huyun|Boyun|Kilonun|Yaşın
68|5|C|Dokuz Eylül Üniversitesinin merkez yerleşkesi hangi bölgededir?|Ege|Marmara|Karadeniz|Doğu Anadolu
69|6|G|Dermatolojinin öteki adı hangisidir?|Cildiye|Dahiliye|Asabiye|Bevliye
70|6|D|Hangi bağlacın sonuna “hut” eklenince eş anlamlısı elde edilir?|Veya|Ama|İse|Ve
71|6|H|Hangi kuş uçamaz?|Deve kuşu|Tavus kuşu|Guguk kuşu|Sinek kuşu
72|6|Y|Hangi sebze, bitkisinin henüz açmamış çiçek tomurcuğudur?|Enginar|Kereviz|Havuç|Patates
73|6|K|Kontrbas ne tür bir çalgıdır?|Yaylı|Nefesli|Tuşlu|Vurmalı
74|7|C|Hangi başkent Uzak Doğu’da değildir?|Rabat|Tokyo|Pekin|Bangkok
75|7|M|Kaynayan suda 10 yumurta 10 dakikada haşlanıyorsa 1 yumurta kaç dakikada haşlanır?|10|1|5|100
76|7|M|8’in küpü kaçtır?|512|216|343|729
77|7|S|“Fenomen” lakaplı Ronaldo hangi ülkenin millî takımında oynamıştır?|Brezilya|Portekiz|İtalya|Nijerya
78|7|F|Hangisi İtalyan bir film yönetmeni değildir?|Vito Corleone|Sergio Leone|Federico Fellini|Bernardo Bertolucci
79|8|D|Hangi cümle özneyle başlar?|O dayı odayı odaya katmış.|Odayı odaya o dayı katmış.|Odaya odayı o dayı katmış.|Odayı o dayı odaya katmış.
80|8|D|“Çaresiz” anlamına gelen sözcük hangisidir?|Umarsız|Müstesna|Berhudar|Payidar
81|8|C|İzmir Adnan Menderes Havalimanı’nın kodu hangisidir?|ADB|SAW|AYT|ESB
82|8|C|Nil ve Amazon’dan sonra dünyanın en uzun nehri hangisidir?|Yangtze|Volga|Fırat|Tuna
83|9|G|Yetişkin bir insanın beyni ortalama kaç gramdır?|1400|2400|3400|4400
84|9|S|Logosundaki kuruluş yılı en eski olan kulüp hangisidir?|Eyüpspor|Kasımpaşa|Fatih Karagümrük|İstanbulspor
85|9|D|“Herek” ne demektir?|Sırık|Halı|Sepet|Arı kovanı
86|9|M|Saat 03.15’te akreple yelkovan arasındaki dar açı kaç derecedir?|7,5|0|15|22,5
87|10|X|2025’te Türkiye’de trafiğe kaydedilen otomobillerde en çok hangi renk vardı?|Gri|Beyaz|Siyah|Kırmızı
88|10|X|Türkiye’de plastik alışveriş poşetleri hangi yıl ücretli olmuştur?|2019|2010|2014|2022
89|10|T|Ölümü bir günden uzun süre gizlenen ilk Osmanlı padişahı kimdir?|Çelebi Mehmet|Yıldırım Bayezid|Fatih Sultan Mehmet|Kanuni Sultan Süleyman
90|11|T|“Barış şehri” anlamındaki Medinetü’s-Selâm adıyla kurulan şehir bugün hangisidir?|Bağdat|Şam|Medine|Kudüs
91|11|S|Olimpiyat madalyası kazanan ilk Afrika ülkesi hangisidir?|Güney Afrika|Kenya|Nijerya|Fas
92|1|X|En çok küçük çocukların izlediği televizyon yayını hangisidir?|Çizgi film|Haber bülteni|Açık oturum|Belgesel
93|1|X|Hangisini yapan kişiye “Çok yaşa!” denir?|Hapşırana|Esneyene|Hıçkırana|Gülene
94|1|Y|Kekik, nane ve kimyonun ortak adı nedir?|Baharat|Bakliyat|Tahıl|Meyve
95|1|D|Sevindirici haber alan birine ne denir?|Gözün aydın|Geçmiş olsun|Başın sağ olsun|Kolay gelsin
96|1|X|Sandalyenin kırılan ayağı için ne yapılır?|Tamir edilir|Yıkanır|Boyanır|Ütülenir
97|1|X|Sunucu yarışmaya başlamadan önce yarışmacıya genellikle ne sorar?|Hazır mısınız?|Acıktınız mı?|Uykunuz mu geldi?|Saat kaç?
98|2|Y|Laktozsuz süt neyi kolaylaştırdığı için tercih edilir?|Sindirimi|Uyumayı|Görmeyi|Koşmayı
99|2|D|Bir yerde uzun süre kalan kişi, deyime göre oraya ne atar?|Demir|Altın|Bakır|Çelik
100|2|D|“Dili bir karış” deyimi kimler için kullanılır?|Her söze karşılık verenler|Az konuşanlar|Yabancı dil bilenler|Yavaş konuşanlar
101|2|X|Bugün çarşambaysa dün hangi gündü?|Salı|Pazartesi|Perşembe|Cuma
102|2|X|Milyoner’de bir yakınını aramanı sağlayan joker hangisidir?|Telefon|Seyirci|Yarı yarıya|Çift cevap
103|2|K|Piyano çalmayı meslek edinen kişiye ne denir?|Piyanist|Gitarist|Kemancı|Davulcu
104|3|D|Bir işi başarmak için çok çaba gösteren kişi nasıldır?|Gayretli|Üşengeç|Kayıtsız|Tembel
105|3|X|Türkiye’de sıfır elektronik eşyanın yasal garantisi en az ne kadardır?|2 yıl|3 ay|6 ay|1 yıl
106|3|D|“Çalışmakta olan, etkin” anlamındaki sözcük hangisidir?|Faal|Atıl|Pasif|Durgun
107|3|C|Hafif sisli, bulanık havaya ne denir?|Puslu|Açık|Güneşli|Ayaz
108|3|N|İçten yanmalı motor hangisinde bulunur?|Otomobilde|Kaykayda|El arabasında|Yelkenlide
109|4|E|Grimm Kardeşler’in de derlediği masal hangisidir?|Külkedisi|Pinokyo|Küçük Prens|Kibritçi Kız
110|4|M|200 lirası olan biri, 100 lirası olan arkadaşına kaç lira verirse paraları eşitlenir?|50|25|75|100
111|4|D|“Kat kat elbisesi var” bilmecesinin cevabı olan sebze hangisidir?|Lahana|Havuç|Patates|Salatalık
112|4|X|Türkiye’de toplu konut yapan kurumun kısaltması hangisidir?|TOKİ|TÜİK|TDK|THY
113|4|D|“İşe yarar, amaca uygun” anlamındaki sözcük hangisidir?|İşlevsel|İşsiz|İşlemeli|İşveli
114|5|C|Dalgakıranla yapılmış limana ne denir?|Mendirek|Tersane|Rıhtım|İskele
115|5|S|Denizlispor’un simgesi olan hayvan hangisidir?|Horoz|Kartal|Kanarya|Aslan
116|6|C|Yanardağ ağzında su birikmesiyle oluşan göle ne denir?|Krater gölü|Obruk gölü|Lagün|Buzul gölü
117|6|C|Uluslararası plaka işareti “H” olan ülke hangisidir?|Macaristan|Hollanda|Hırvatistan|Hindistan
118|6|M|Romen rakamlarında 50 hangi harfle gösterilir?|L|C|D|M
119|6|K|“Konsol” adlı türü olan çalgı hangisidir?|Piyano|Keman|Gitar|Bağlama
120|6|S|Neymar ve Pelé’nin en golcü oyuncuları arasında yer aldığı millî takım hangisidir?|Brezilya|Arjantin|Portekiz|İspanya
121|6|D|TDK’nin “self servis” için önerdiği karşılık hangisidir?|Seçal|Algit|Kendial|Tekal
122|7|C|Kısaltması ÇAKÜ olan üniversite hangi ilimizdedir?|Çankırı|Çanakkale|Çorum|Adana
123|7|H|TDK sözlüğünde “hörgüçlü yaban öküzü” diye tanımlanan hayvan hangisidir?|Bizon|Gergedan|Su aygırı|Zürafa
124|7|C|Sapanca Gölü’nün çevresini dolaşan biri hangi iki ilden geçer?|Kocaeli ve Sakarya|Bursa ve Yalova|Bolu ve Düzce|Sakarya ve Bilecik
125|7|X|Robot hizmetçi Rosie hangi çizgi filmdedir?|Jetgiller|Taş Devri|Şirinler|Simpsonlar
126|7|D|Bir düzey üstündeki yıkık, çatlak ya da aralığa ne denir?|Gedik|Tümsek|Oluk|Kerte
127|7|D|“Hamiline yazılı çek”teki “hamil” ne demektir?|Elinde bulunduran|İmzalayan|Kefil olan|İptal eden
128|8|F|Biff Tannen hangi film serisinin kötü karakteridir?|Geleceğe Dönüş|Matrix|Yıldız Savaşları|Yüzüklerin Efendisi
129|8|N|Türkçe Q klavyede K ile Ş’nin arasında hangi harf vardır?|L|J|H|G
130|8|Y|İçinde muz, üstünde kakaolu kek kırıntısı olan pasta hangisidir?|Köstebek pasta|Tiramisu|Profiterol|Kazandibi
131|8|X|Türkiye’de okunan ezanda “Allahu ekber” toplam kaç kez söylenir?|6|4|5|8
132|8|M|Tavuk ve ineklerden oluşan 20 hayvanın toplam 56 ayağı varsa kaçı inektir?|8|6|10|12
133|8|H|Hangisi bir tavuk ırkı değildir?|Kaniş|Brahma|Sussex|Ligorin
134|9|T|İstanbul kaç günlük kuşatmanın sonunda fethedilmiştir?|54|40|45|50
135|9|D|“… malum olur” atasözü hangi sözcükle başlar?|Abdala|Cahile|Bilgine|Hırsıza
136|9|C|2024 FAO verilerine göre en çok patates üreten ülke hangisidir?|Çin|Hindistan|Rusya|ABD
137|9|C|Tokyo’nun eski adı nedir?|Edo|Kyoto|Osaka|Nara
138|10|S|Türkiye yaz olimpiyatlarında hangi dalda altın madalya kazanmamıştır?|Karate|Boks|Judo|Tekvando
139|10|X|2016’da Londra’da yapılan araştırmaya göre insanların rahat hissettiği göz teması ortalama kaç saniyedir?|3,3|1,2|6,5|10
140|10|D|TDK sözlüğü “franchising” yerine hangi karşılığı verir?|İmtiyaz hakkı|Bayilik hakkı|Marka devri|Lisans hakkı
141|1|D|“Kolay” sözcüğü nasıl işler için kullanılır?|Yorulmadan yapılan|Çok çaba isteyen|Güçlük çıkaran|Uzun süren
142|1|X|Karikatürlerde başında taçla çizilen kişi genellikle kimdir?|Kral|Aşçı|Doktor|Denizci
143|1|X|“Süt içmezsen …” diye çocuklara söylenen söz nasıl biter?|boyun uzamaz|saçın kesilmez|adın değişmez|sesin duyulmaz
144|1|X|Uyumadan önce en çok kimlere masal okunur?|Küçük çocuklara|Öğretmenlere|Şoförlere|Hâkimlere
145|1|D|“Şıp diye” olan bir şey nasıl olmuştur?|Birdenbire|Azar azar|Yavaş yavaş|Güç bela
146|1|X|Milyoner’de hangi şık yoktur?|Ç şıkkı|A şıkkı|B şıkkı|D şıkkı
147|2|X|Şişenin dibinde kalan şampuanı kullanabilmek için içine genellikle ne eklenir?|Su|Zeytinyağı|Gazoz|Süt
148|2|Y|Yaprak sarma ve enginar menüde hangi başlık altındadır?|Zeytinyağlılar|Çorbalar|Tatlılar|İçecekler
149|2|X|“Hava soğudu, artık şunu açalım” diyen biri evde büyük olasılıkla neyi kastediyordur?|Kombiyi|Buzdolabını|Vantilatörü|Radyoyu
150|2|G|Doktorun yazdığı ilaçlar nereden alınır?|Eczaneden|Pastaneden|Kütüphaneden|Postaneden
151|2|T|Türkiye’de 19 Mayıs’ta hangi bayram kutlanır?|Atatürk’ü Anma, Gençlik ve Spor Bayramı|Zafer Bayramı|Cumhuriyet Bayramı|Ulusal Egemenlik ve Çocuk Bayramı
152|2|Y|Sosu harika, Hatay usulü yapılan yiyecek hangisi olabilir?|Döner|Krem brüle|Sütlaç|Aşure
153|3|D|Hangisi Türk alfabesinde vardır?|J|X|Q|W
154|3|D|Korkusuz kişinin, deyime göre nesi karadır?|Gözü|Burnu|Kulağı|Dudağı
155|3|D|Uzmanlık isteyen bir konuda görüşü alınan kişiye ne denir?|Bilirkişi|Elçi|Tanık|Noter
156|3|Y|“Soğuk sıkım” yazısı genellikle hangi üründe bulunur?|Zeytinyağı|Ketçap|Maden suyu|Mayonez
157|3|X|Dumanı ocaktan dışarı veren yola ne denir?|Baca|Kepenk|Fıçı|Çıkrık
158|4|G|Duyu organlarıyla ilgili hangisi doğrudur?|Dil tat alır|Göz koku alır|Burun işitir|Kulak görür
159|4|G|Işın bilimi hangisidir?|Radyoloji|Nöroloji|Üroloji|Odyoloji
160|4|D|“… neler doğar” diye biten atasözü nasıl başlar?|Gün doğmadan|Güneş batmadan|Akşam olmadan|Ay çıkmadan
161|4|K|Pena hangi tür çalgılarda kullanılır?|Telli|Üflemeli|Vurmalı|Tuşlu
162|5|M|Hangi sayı 17’ye tam bölünmez?|72|34|51|119
163|5|H|Tavukların yumurtlaması için hazırlanan yere ne denir?|Folluk|Pulluk|Yolluk|Kulluk
164|5|N|“Bir şeyleri kaçırma korkusu”nun İngilizce kısaltması hangisidir?|FOMO|DM|VLOG|LOL
165|6|F|Homer Simpson nerede çalışır?|Springfield Nükleer Santrali’nde|Daily Planet gazetesinde|Los Pollos Hermanos’ta|Hogwarts’ta
166|6|B|Flor elementinin simgesi hangisidir?|F|Fl|Fr|Fe
167|6|N|Millî Eğitim Bakanlığına bağlı okulların internet adresleri genellikle nasıl biter?|.k12.tr|.bel.tr|.org.tr|.net.tr
168|6|F|“Altın Çocuk” lakabıyla anılan, “Samanyolu” filmiyle ünlenen oyuncu kimdir?|Göksel Arsoy|Ekrem Bora|Fikret Hakan|Tanju Gürsu
169|6|F|Daniel Radcliffe, Emma Watson ve Rupert Grint hangi film serisinde oynamıştır?|Harry Potter|Açlık Oyunları|Narnia Günlükleri|Yüzüklerin Efendisi
170|6|C|Hangisi İtalya’da bir havalimanı değildir?|Charles de Gaulle|Marco Polo|Galileo Galilei|Leonardo da Vinci
171|7|M|Art arda gelen iki 29 Şubat arasında genellikle kaç gün geçer?|1461|365|730|1095
172|7|Y|İpe dizilen cevizin nişastalı üzüm şırasına batırılmasıyla yapılan tatlının adı nedir?|Sucuk|Sosis|Salam|Pastırma
173|7|K|Sayfaları altın yaldız ve boyayla süsleme sanatına ne denir?|Tezhip|Tezkire|Tefrika|Tezayüt
174|7|D|“Karıncadan ibret al, …” atasözü nasıl biter?|yazdan kışı karşılar|çok çalışır az yer|gece gündüz demez|yuvasını hiç unutmaz
175|7|X|Plajdaki sarı-kırmızı bayrak neyi bildirir?|Cankurtaranın görevde olduğunu|Denizin dalgalı olduğunu|Yüzmenin yasak olduğunu|Suyun soğuk olduğunu
176|8|C|Yüzölçümü en büyük olan hangisidir?|Konya|Belçika|Arnavutluk|Lübnan
177|8|C|Hangisi dünyanın en kalabalık beş ülkesinden biri değildir?|Rusya|Endonezya|Pakistan|ABD
178|8|B|Küçük mavi çiçekler açan süs bitkisi hangisidir?|Unutmabeni|Gelincik|Akşamsefası|Kardelen
179|8|S|Hangisi Kış Olimpiyatları’nda yapılan bir spordur?|Kayaklı koşu|Kızaklı jimnastik|Patenli sörf|Buzda güreş
180|9|T|Kâtip Çelebi ile Evliya Çelebi hangi yüzyılda yaşamıştır?|17|13|15|19
181|9|D|“Akıl defteri” hangisiyle eş anlamlıdır?|Ajanda|Sözlük|Anket|Galeri
182|9|G|2024’te doğup yaşayan en erken doğmuş bebek olarak rekora giren Nash Keen kaç haftalık doğmuştur?|21|11|14|18
183|9|C|Hangisi Isparta’nın bir ilçesidir?|Gelendost|Güzelyurt|Sevenköy|Dosteli
184|10|B|Ay’ın çapı Dünya’nın çapının yaklaşık kaçta kaçıdır?|4’te biri|40’ta biri|400’de biri|4000’de biri
185|1|X|Helikopterle yolculuk eden biri hangi yolu kullanmış olur?|Hava yolunu|Kara yolunu|Deniz yolunu|Demir yolunu
186|1|X|Uzmanlar uzun süre bilgisayar başında çalışanlara ne önerir?|Ara vermelerini|Işığı kapatmalarını|Daha hızlı yazmalarını|Hiç kıpırdamamalarını
187|1|H|Komik videolarda robot süpürgenin üstünde gezen hayvan genellikle hangisidir?|Kedi|İnek|At|Fil
188|1|F|Bugs Bunny Türkçe dublajda en çok hangisini söyler?|N’aber canım?|İyi geceler efendim|Yine bekleriz|Kolay gelsin usta
189|2|H|Kocaman kulaklarıyla tanınan hayvan hangisidir?|Fil|Yılan|Solucan|Balık
190|2|D|Düğümü açan biri düğümü ne yapmış olur?|Çözmüş|Dikmiş|Silmiş|Örmüş
191|2|X|Kuaförde hangisi bulunur?|Saç kurutma makinesi|Kıyma makinesi|Çim biçme makinesi|Dikiş makinesi
192|2|X|“Basketbol oynuyor musun?” sorusu en çok kimlere sorulur?|Uzun boylulara|Mavi gözlülere|Gözlüklülere|Sakallılara
193|3|X|“İmarlı, müstakil tapulu” yazan ilanda ne satılıyordur?|Arsa|Araba|Telefon|Bisiklet
194|3|X|Üzerinde “100 ml” yazan ürün hangisi olabilir?|Parfüm|Ekmek|Kulaklık|Defter
195|3|X|Kanepe hangisinin bir çeşididir?|Koltuğun|Halının|Perdenin|Avizenin
196|3|N|Mavi ışık filtresi genellikle hangisinde bulunur?|Gözlükte|Eldivende|Kemerde|Şapkada
197|4|X|Perma nereye yapılır?|Saça|Dişe|Tırnağa|Kaşa
198|4|D|“Fiyakalı olmuşsun” diyen biri ne anlatmak istiyordur?|Gösterişli göründüğünü|Özensiz göründüğünü|Yorgun göründüğünü|Üzgün göründüğünü
199|4|E|Emily Brontë’nin 1847’de yayımlanan romanı hangisidir?|Uğultulu Tepeler|Gurur ve Önyargı|Jane Eyre|Büyük Umutlar
200|5|D|Sayfanın altına yazılan açıklamaya ne denir?|Dipnot|Tirat|Güfte|Eskiz
201|6|C|Hem Akdeniz’e hem Karadeniz’e kıyısı olan tek ülke hangisidir?|Türkiye|Bulgaristan|Ukrayna|Mısır
202|6|S|Hamza Yerlikaya 1996 ve 2000 olimpiyatlarında hangi dalda altın madalya kazanmıştır?|Güreş|Halter|Boks|Atletizm
203|6|X|Karamel rengi nasıl bir renktir?|Kahverengiye çalan sarı|Siyaha yakın yeşil|Açık mavi|Koyu mor
204|6|C|Denizli, Ege’den başka hangi bölgenin sınırları içinde de yer alır?|Akdeniz|Marmara|Karadeniz|Doğu Anadolu
205|7|S|2026 FIFA Dünya Kupası’nı hangi ülke kazanmıştır?|İspanya|Arjantin|Fransa|Brezilya
206|7|X|Borunun içine yiv açmakta kullanılan araç hangisidir?|Kılavuz|Kargaburnu|Dübel|Keser
207|7|D|“Koru” ne demektir?|Bakımlı küçük orman|Geniş meydan|Sert rüzgâr|Buz parçası
208|7|D|“Üstün özellikler taşıyan çok değerli şey” anlamı da olan sözcük hangisidir?|Kimya|Fizik|Tarih|Matematik
209|8|E|“Aganta Burina Burinata”nın yazarı Cevat Şakir Kabaağaçlı hangi adla tanınır?|Halikarnas Balıkçısı|Yaşar Kemal|Aka Gündüz|Orhan Kemal
210|8|D|“Altın yere düşmekle …” atasözü nasıl biter?|pul olmaz|toz olmaz|pas olmaz|taş olmaz
211|8|Y|Tatlı, tuzlu, ekşi ve acıyla birlikte beşinci temel tat hangisidir?|Umami|Vasabi|Miso|Kimçi
212|8|S|Beşiktaş’ta 1988-1998 arasında oynayan “Takoz” lakaplı sağ bek kimdir?|Recep Çetin|Rıza Çalımbay|Metin Tekin|Mehmet Özdilek
213|9|D|Hangisi TDK Güncel Türkçe Sözlük’te yer almaz?|Tontiş|Ponçik|Minnoş|Cimcime
214|9|C|Hangisi bir bitki örtüsü değildir?|İmbat|Savan|Maki|Step
215|9|S|1984’te profesyonel teniste tek sayı için oynanan en uzun ralli kaç dakika sürmüştür?|29|9|19|59
216|9|B|Kibrit kutusunun yan yüzeyinde bulunan temel yanıcı madde hangisidir?|Kırmızı fosfor|Kükürt|Karbon|Sodyum
217|10|C|Juba hangi ülkenin başkentidir?|Güney Sudan|Çad|Eritre|Uganda
218|10|X|Kâfirûn suresinin son sözcüğü Türkçede ne anlama gelir?|Din|Af|Kurtuluş|Cehennem
219|11|B|Dünya ile Ay arasındaki uzaklık Dünya’nın çevresinin yaklaşık kaç katıdır?|10|1|100|1000
220|12|D|Hangisi bir atasözüdür?|Her şeyin yokluğu yokluktur|Her şeyin yokluğu varlıktır|Her şeyin varlığı varlıktır|Her şeyin varlığı yokluktur
221|1|D|“Uykucu” kime denir?|Uyumayı çok sevene|Erken kalkana|Yatak satana|Hiç uyumayana
222|1|X|Tepesinde “Dolu” ya da “Boş” yazan araç hangisidir?|Taksi|Gemi|Uçak|Tren
223|1|D|“Kombi error verdi” diyen biri ne demek ister?|Kombi arızalandı|Kombi yenilendi|Kombi ucuzladı|Kombi satıldı
224|1|X|Araç yaklaşırken istasyonda yolculara hangi uyarı yapılır?|Koşmayınız|Gülmeyiniz|Oturmayınız|Konuşmayınız
225|1|X|El feneri ne işe yarar?|Aydınlatmaya|Süzmeye|Isıtmaya|Ölçmeye
226|2|X|“Sağ yap, topla, gel gel, tamam” denilen kişi ne yapıyordur?|Araba park ediyordur|Yemek yapıyordur|Ders çalışıyordur|Resim çiziyordur
227|2|D|Çabuk kavrayan kişi, deyime göre “lep” demeden neyi anlar?|Leblebiyi|Lepiskayı|Lahmacunu|Limonu
228|2|D|“Haberi duyunca bayram etti” denen kişi nasıldır?|Çok sevinmiştir|Çok korkmuştur|Çok kızmıştır|Çok üzülmüştür
229|2|D|“Eminim” diyen biri ne demek ister?|Şüphem yok|Kararsızım|Bilmiyorum|Tereddütlüyüm
230|2|Y|Sütlaç menüde hangi başlık altında yer alır?|Sütlü tatlılar|Ana yemekler|Çorbalar|Ara sıcaklar
231|3|Y|“Karıştırmazsan dibi tutar” uyarısı hangisini yapana söylenir?|Muhallebi|Salata|Ayran|Sandviç
232|3|X|“Yüksek kira getirili” yazan ilanda ne satılıyordur?|Dükkân|Buzdolabı|Gözlük|Bisiklet
233|3|G|İlacın bir kerede alınması gereken miktarına ne denir?|Doz|Dem|Tomar|Külçe
234|3|X|Cımbız ne işe yarar?|Kıl gibi ince şeyleri çekmeye|Ayakkabı boyamaya|Metal eritmeye|Toprak kazmaya
235|4|D|Hangisi akrabalık bildiren bir sözcük değildir?|Kayındayı|Kayınpeder|Kayınvalide|Kayınbirader
236|4|X|Portmanto nedir?|Askılık|Çalgı|Kahve|Masa oyunu
237|4|D|“Bugünden tezi yok” ne demektir?|Hemen şimdi|Daha sonra|Başka zaman|Hiçbir zaman
238|4|D|Hangi adda bir dil vardır?|Çekçe|Senetçe|Bonoca|Tahvilce
239|4|D|“Burnu büyük” kime denir?|Kibirli kişiye|Hoşgörülü kişiye|Alçak gönüllü kişiye|Cömert kişiye
240|6|M|Pi sayısı hangisinden küçüktür?|2’nin karesinden|6’nın yarısından|8’in çeyreğinden|1’in 2 katından
241|6|F|Kartal Tibet’in sinemada canlandırdığı karakter hangisidir?|Tarkan|Turist Ömer|İnek Şaban|Kara Murat
242|6|C|Hangisi Bursa’nın coğrafi işaretli ürünü değildir?|Bursa timsahı|Bursa bıçağı|Bursa havlusu|Bursa kestane şekeri
243|6|D|Hangi sözcüğün ilk hecesi “han” değildir?|Hanımeli|Hangi|Hancı|Hantal
244|7|E|Sekiz heceli dizelerden oluşan İspanyol şiir türü hangisidir?|Romans|Sone|Haiku|Balat
245|7|D|Hangisi yanlış yazılmıştır?|Yanlız|Birçok|Hiçbir|Her şey
246|7|M|2, 6, 12, 20, 30 diye giden dizide sıradaki sayı kaçtır?|42|38|40|44
247|7|K|Edirne’deki ünlü cami hangisidir?|Selimiye|Sultanahmet|Aziziye|Kocatepe
248|8|X|TÜİK’in 2025 araştırmasına göre insanları en çok ne mutlu ediyor?|Sağlık|Para|Sevgi|Başarı
249|8|C|Finlandiya’da bulunan şehir hangisidir?|Turku|Bergen|Malmö|Tartu
250|8|S|Hangi iki kulübün statları kuş uçuşu birbirine en yakındır?|Beşiktaş ve Fenerbahçe|Fenerbahçe ve Galatasaray|Galatasaray ve Beşiktaş|Trabzonspor ve Fenerbahçe
251|8|M|Artık olmayan bir yıl kaç saattir?|8760|365|4380|17.520
252|9|N|Türkiye’de telefon numaralarında kaç coğrafi alan kodu kullanılır?|82|67|68|81
253|9|B|Kırmızı çiçek açan, uzun boylu süs bitkisi hangisidir?|Acem borusu|Papatya|Menekşe|Çuha çiçeği
254|9|B|İzotop iki atom için hangisi yanlıştır?|Periyodik tablodaki yerleri farklıdır|Proton sayıları aynıdır|Nötron sayıları farklıdır|Atom numaraları aynıdır
255|9|H|TDK sözlüğündeki “antilop” tanımında hangisi geçer?|Zarif görünüşlü|Sert bakışlı|Kısa bacaklı|Kalın postlu
256|10|T|15 Temmuz şehidi Ömer Halisdemir’in kabri nerededir?|Niğde, Bor|Trabzon, Maçka|Elazığ, Baskil|Çorum, Osmancık
257|10|C|Rusya ile birlikte 14 kara komşusuyla dünyada en çok komşusu olan ülke hangisidir?|Çin|Hindistan|Kazakistan|Brezilya
258|11|X|2025’te Türkiye’de günde ortalama kaç çift evlenmiştir?|1500|50|500|5000
259|1|S|Maçtan önce rakibe iyi niyetle ne söylenir?|İyi oynayan kazansın|Sen hiç oynama|Biz çoktan kazandık|Evinize dönün
260|1|X|“Ekranların sevilen yüzü” kimler için söylenir?|Oyuncu ve sunucular|Kuryeler|Tesisatçılar|Şoförler
261|1|G|“Ağzını aç, ‘a’ de” diyen doktor nereye bakıyordur?|Boğaza|Dize|Kulağa|Topuğa
262|1|D|Korkudan yüzü bembeyaz olan kişi için ne denir?|Beti benzi attı|Ağzı kulaklarına vardı|Burnu büyüdü|Eli açıldı
263|1|X|Şantiye girişindeki levhada hangisi yazabilir?|Dikkat, iş makinesi çıkabilir|Dikkat, köpek var|Sessiz olunuz|Çimlere basmayınız
264|2|X|Küpe nereye takılır?|Kulağa|Bileğe|Parmağa|Boyna
265|2|X|Sandalı ilerletmek için ne kullanılır?|Kürek|Pergel|Kürdan|Pipet
266|2|D|Deneyimli kişiler için ne denir?|Dünya görmüş|Ay görmüş|Güneş görmüş|Yıldız görmüş
267|2|C|Orta Doğu, Balkanlar ve Kafkasya’nın kesiştiği yerdeki ülke hangisidir?|Türkiye|Norveç|Japonya|Arjantin
268|2|D|“Hemencecik” yapılan bir şey nasıl yapılmıştır?|Çabucak|Özenle|Ağır ağır|Zorla
269|3|D|Hiçbir özelliği olmayan şeye ne denir?|Sıradan|Seçkin|Şatafatlı|Eşsiz
270|3|D|“Bildiğini okur” sözü kimler için söylenir?|İstediği gibi davrananlar|Öğüt dinleyenler|Çok kitap okuyanlar|Herkese danışanlar
271|3|D|“İnce” sözcüğünün zıt anlamlısı hangisidir?|Kalın|Dar|Kısa|Küçük
272|3|S|Turnuvada “namağlup” olan takım için hangisi doğrudur?|Hiç yenilmemiştir|Hiç kazanmamıştır|Bir kez yenilmiştir|Turnuvadan elenmiştir
273|4|D|Bir şeyi çekerek uzatıp esnetmeye ne denir?|Sündürmek|Katlamak|Büzmek|Sıkıştırmak
274|4|M|Hangi işlemin sonucu 3’tür?|1 + 2|3 − 3|2 × 2|4 ÷ 2
275|4|D|İspanyolların üç harfli sevinç ünlemi hangisidir?|Ole|Hey|Vay|Bis
276|4|D|“Ne kadar saygısızca!” anlamına gelen yazım hangisidir?|Ne densizce!|Nedensizce!|Neden sizce?|Nedense sizce!
277|5|D|Bir şeyin olağandan çok bulunmasını anlatan, İtalyanca kökenli sözcük hangisidir?|Furya|Fulya|Fanya|Falya
278|5|M|987.654.321 ile 123.456.789 çarpılırsa sonuç nasıl olur?|Pozitif ve tek|Pozitif ve çift|Negatif ve tek|Negatif ve çift
279|6|X|Ayaklı askılığın bir çeşidine ne ad verilir?|Dilsiz uşak|Sağır kâhya|Kör bahçıvan|Topal aşçı
280|6|Y|Beyti kebabı hangisinin dürüme sarılıp dilimlenmesiyle hazırlanır?|Adana kebabı|Tavuk göğsü|Hindi füme|Kalamar
281|6|Y|Hamsiköy sütlacı hangi ilimize aittir?|Trabzon|Sinop|Kocaeli|Tekirdağ
282|6|M|Hangi iki sayının toplamı tektir?|43.210 ve 98.765|321 ve 987|3210 ve 9876|543.210 ve 987.654
283|6|C|Kireç taşının erimesiyle oluşan doğal kuyuya ne denir?|Düden|Lagün|Fiyort|Falez
284|7|S|Wesley Sneijder Türkiye’de hangi takımda oynamıştır?|Galatasaray|Fenerbahçe|Beşiktaş|Trabzonspor
285|7|M|Hangisi en kısa süredir?|300 gün|45 hafta|1 yıl|13 ay
286|7|D|“Çabucak” anlamındaki sözcüğün doğru yazımı hangisidir?|Alelacele|Alalacele|Alelecele|Alalcele
287|7|H|Hangisi bir sığır ırkıdır?|Jersey|Merinos|Alpaka|Angora
288|7|B|Hangi üçü kabakgillerdendir?|Kavun, karpuz, hıyar|Domates, biber, patlıcan|Havuç, kereviz, maydanoz|Pazı, pancar, ıspanak
289|8|C|Uçmakdere’de yamaç paraşütü yapmak için hangi ile gidilir?|Tekirdağ|Muğla|Kayseri|Denizli
290|8|C|Hangisi Afrika’da değil, Okyanusya’dadır?|Papua Yeni Gine|Gine|Gine-Bissau|Ekvator Ginesi
291|8|C|Afrika’nın güneydoğusunda, Hint Okyanusu’ndaki ada ülkesi hangisidir?|Madagaskar|Küba|İzlanda|Jamaika
292|8|N|Ekim 2026’da e-Devlet Kapısı’nın yaklaşık kaç milyon kullanıcısı vardı?|70|23|45|90
293|8|C|Hangi ikisi Birleşmiş Milletler üyesi iki ayrı devlettir?|Kuzey Kore ve Güney Kore|Kuzey İrlanda ve Güney İrlanda|Kuzey Afrika ve Güney Afrika|Kuzey Makedonya ve Güney Makedonya
294|9|B|Hangisi zehirli bir mantarın adıdır?|Köygöçüren|Kuzugöbeği|Kanlıca|Çıntar
295|9|D|“Tiyatro, oyun” anlamında eskiden kullanılan sözcük hangisidir?|Temaşa|Tefrika|Teşbih|Tenzilat
296|9|H|19 yıla yakın yaşayıp türünün en yaşlısı olarak rekora giren Flopsy hangi hayvandı?|Tavşan|Köpek|Karga|Martı
297|9|S|NBA’de bir maçta 100 sayı atan oyuncu kimdir?|Wilt Chamberlain|Michael Jordan|LeBron James|Kareem Abdul-Jabbar
298|10|X|2023’teki bir analize göre çiftler en az hangi yönden birbirine benzer?|IQ|Siyasi görüş|Dinî inanç|Eğitim düzeyi
299|11|K|Birbirine ters duran iki çiçekli nakış motifinin adı nedir?|Elti eltiye küstü|Dünür dünüre gücendi|Görümce geline küstü|Kaynana gelini övdü
300|12|E|Mehmet Âkif Ersoy İstiklal Marşı’nı hangi şehirde yazmıştır?|Ankara|İstanbul|Çanakkale|Kastamonu
301|1|G|Uzmanlar sağlıklı yaşam için hangisini önerir?|Düzenli spor|Az uyku|Sürekli oturmak|Bol şeker
302|1|G|Gözün ortasında, ışığa göre büyüyüp küçülen deliğe ne denir?|Göz bebeği|Göz kapağı|Kirpik|Kaş
303|1|X|Hangisi genellikle banyoda bulunur?|Duşakabin|Fırın|Buzdolabı|Bulaşık makinesi
304|1|Y|Fırında satılan yiyecek hangisidir?|Köy ekmeği|Köy yumurtası|Köy peyniri|Köy tereyağı
305|1|X|Bebeklerin ilk sözcükleri arasında hangisi bulunmaz?|Bilmukabele|Anne|Baba|Mama
306|1|X|Milyoner’de hangi joker yoktur?|Bir şans daha|Telefon|Seyirci|Yarı yarıya
307|1|D|Kahkaha atan biri ne yapmıştır?|Yüksek sesle gülmüştür|Sessizce ağlamıştır|Derin düşünmüştür|İç çekmiştir
308|1|X|Teneffüs zili çalınca ne olur?|Ders biter|Sınav başlar|Okul kapanır|Servis kalkar
309|2|D|“Gür saç” nasıl saçtır?|Bol ve güçlü|İnce ve cılız|Seyrek|Çok kısa
310|2|Y|Üzerinde “zengin mineralli” yazan ürün hangisi olabilir?|Maden suyu|Sakız|Çikolata|Un
311|2|H|Tavuk yavrusuna ne denir?|Civciv|Buzağı|Kuzu|Enik
312|2|D|“İzahı olmayan şeyin …” sözü nasıl biter?|mizahı olur|sabahı olur|tamiri olur|zararı olur
313|2|Y|Kabak tatlısının üstüne genellikle ne konur?|Tahin ve ceviz|Ketçap|Zeytin|Turşu suyu
314|2|X|Biyometrik fotoğraf hangisi için istenir?|Kimlik yenilemek için|Ekmek almak için|Otobüse binmek için|Saç kestirmek için
315|2|X|Hangisi yiyecek satar?|Tatlıcı|Kuyumcu|Emlakçı|Hırdavatçı
316|2|Y|“Bir Adana, bir Urfa” diyen müşteri ne sipariş etmiştir?|Kebap|Çay|Tatlı|Çorba
317|3|D|Önemsiz bir şey neyi doldurmaz?|Fındık kabuğunu|Su bardağını|Pazar filesini|Ceviz sandığını
318|3|D|İzin verileceğini belli eden biri deyime göre ne yakar?|Yeşil ışık|Sarı lamba|Kırmızı mum|Beyaz fener
319|3|D|“Kasten” yapılan bir şey nasıl yapılmıştır?|Bilerek|İstemeden|Yanlışlıkla|Farkında olmadan
320|3|G|Hangi ameliyattan sonra dondurma yenmesi önerilir?|Bademcik|Apandisit|Katarakt|Menisküs
321|3|S|Atılan gol geçerliyse yan hakem genellikle ne yapar?|Orta çizgiye doğru koşar|Bayrağını kaldırır|Oyuncu değiştirir|Kırmızı kart gösterir
322|3|D|“Çevreye verdiğimiz … özür dileriz” cümlesindeki boşluğa hangisi gelir?|rahatsızlık için|neşe için|yardım için|hizmet için
323|3|C|Venedik’te gondol nerede gider?|Suda|Rayda|Havada|Karda
324|3|D|“Hünerli” kişinin hangi yönü övülür?|Becerisi|Boyu|Sesi|Yaşı
325|4|D|Hangi cümle olumsuzdur?|Beni seçme.|Beni ara.|Beni bekle.|Beni dinle.
326|4|H|Hangisi kurbağa için söylenemez?|Hörgücü vardır|İyi yüzer|Yumurtayla ürer|Sıçrar
327|4|M|İki dakika kaç saniyedir?|120|60|90|30
328|4|T|“Muhteşem” lakabıyla anılan Osmanlı padişahı kimdir?|I. Süleyman|I. Selim|II. Bayezid|II. Mehmed
329|4|Y|İnce kesilip kurutulan hamura ne denir?|Erişte|Mantı|Yufka|Bazlama
330|4|D|“Bunu ben senden önce yaptım” anlamında “Sen giderken …” denir. Devamı nasıldır?|ben geliyordum|ben duruyordum|ben bakıyordum|ben uyuyordum
331|5|X|Türkiye’de araç plakalarında hangi harf kullanılmaz?|Ğ|J|I|K
332|5|D|“Açık pembe” demek için “pembe”nin başına hangisi getirilir?|Toz|Pul|Tüy|Çim
333|6|X|Hangisi ayağa giyilir?|Çarık|Kalpak|Fes|Kavuk
334|6|G|Sfigmomanometre neyi ölçer?|Tansiyonu|Ateşi|Kan şekerini|Kiloyu
335|6|F|Arnold Schwarzenegger hangi film serisinin başrolündedir?|Terminatör|Rocky|Karate Kid|Geleceğe Dönüş
336|6|B|Hangisi ne bitki ne hayvandır?|Mantar|Sünger|Karpuz|Mercan
337|6|X|Takunya nereye giyilir?|Ayağa|Başa|Ele|Bele
338|6|D|“Amma velakin” ne demektir?|Ne var ki|Kısacası|Kesinlikle|Sonuç olarak
339|6|Y|Tarsus şalgamı hangi ilimize aittir?|Mersin|Adana|Hatay|Kayseri
340|6|C|Troya Tarihî Millî Parkı hangi ilimizdedir?|Çanakkale|İzmir|Bursa|Balıkesir
341|7|B|E = mc² formülüne göre enerji, kütle ile neyin çarpımıdır?|Işık hızının karesinin|İvmenin karesinin|Akımın karesinin|Hacmin karesinin
342|7|E|Hangisi Tolstoy’un eseridir?|İvan İlyiç’in Ölümü|Babalar ve Oğullar|Budala|Müfettiş
343|7|C|Biri Samsun’un, öteki Ordu’nun ilçesi olan iki gün adı hangisidir?|Çarşamba ve Perşembe|Pazartesi ve Salı|Salı ve Çarşamba|Perşembe ve Cuma
344|7|M|Yarım düzine, bir destenin yüzde kaçıdır?|60|30|40|50
345|7|D|“Boşboğaz” kişi nasıldır?|Düşünmeden konuşur|Çok yemek yer|Yüksek sesle güler|Horlayarak uyur
346|7|F|“Turist Ömer Uzay Yolunda” filminde Turist Ömer, Mr. Spock’a ne der?|Kabakulak|Bastıbacak|Sivriburun|Fırçakaş
347|7|K|“Yedinci sanat” hangisidir?|Sinema|Heykel|Müzik|Resim
348|8|C|“Asya” adı tarihte ilk olarak neredeki bir bölge için kullanılmıştır?|Anadolu|Çin|Hindistan|Sibirya
349|8|T|“Avcı” lakaplı Osmanlı padişahı kimdir?|IV. Mehmed|II. Murad|III. Ahmed|I. Selim
350|8|E|Orhan Veli “Eskiler Alıyorum” şiirinde neye “ruhun gıdasıdır” der?|Musikiye|Şiire|Resme|Rakıya
351|8|T|1639 Kasr-ı Şirin Antlaşması’nın sınırları, İran’ın bugün hangi iki komşusuyla olan sınırına çok yakındır?|Irak ve Türkiye|Afganistan ve Pakistan|Pakistan ve Irak|Türkiye ve Afganistan
352|8|D|Hangisi “yaygaracı” anlamına gelir?|Vayvaycı|Laklakçı|Dehdehçi|Tıktıkçı
353|8|X|Uçak kanadında uçuş rekorunu 2026’da yenileyen Betty Bromage kaç yaşındaydı?|97|77|87|107
354|9|G|2026’nın ilk 5 ayında Kızılay’a kan verenlerin yaklaşık yüzde kaçı erkektir?|85|25|45|65
355|9|X|Gemilerde çalışabilmek için alınması gereken resmî belgenin adı nedir?|Gemiadamı cüzdanı|Balıkadam kartı|Liman karnesi|Kaptan pasaportu
356|9|G|2008’deki bir araştırmaya göre eşi sigarayı bırakan kişinin sigara içme olasılığı yüzde kaç düşer?|67|17|34|89
357|10|S|Futbolcu Leroy Sané’nin ikinci adı nedir?|Aziz|Ahmet|Cem|Mahmut
358|11|D|“Zırnık koklatmamak” deyimindeki “zırnık” Farsçada ne demektir?|Arsenik|Para|Tuz|Pul
359|1|X|“Asansör kabinini görmeden …” uyarısı nasıl biter?|binmeyiniz|gülmeyiniz|konuşmayınız|uyumayınız
360|1|G|Dirsek vücudun hangi bölümündedir?|Kolda|Bacakta|Boyunda|Sırtta
361|1|X|“Yükseklerde 1 metreye ulaştı” diyen hava durumu sunucusu neden söz ediyordur?|Kar kalınlığından|Sıcaklıktan|Rüzgârdan|Sisten
362|1|D|“Ciddi biridir” denen kişi nasıldır?|Ağırbaşlı|Şımarık|Yılışık|Geveze
363|1|D|“Kapkara” ne demektir?|Simsiyah|Kıpkırmızı|Yemyeşil|Masmavi
364|1|D|“Gözümü ondan alamadım” diyen kişi ne duymuştur?|Hayranlık|Öfke|Utanç|Korku
365|1|G|Derece hastanın neyini ölçer?|Vücut sıcaklığını|Boyunu|Kilosunu|Tansiyonunu
366|1|D|“Bardaktan boşanırcasına” yağan yağmur nasıldır?|Çok şiddetli|Çok hafif|Çok kısa|Çok ince
367|1|X|Eskiden ütü masasında ütüyle düzleştirilen neydi?|Saç|Kaş|Tırnak|Kirpik
368|1|G|Sporla fazla kilolardan kurtulmaya ne denir?|Yağ yakmak|Yağ ısıtmak|Yağ dökmek|Yağ çekmek
369|1|X|Hangi adda bir araç vardır?|Tırnak makası|Diş makası|Kulak makası|Burun makası
370|1|X|Manavda meyvenin tatlı olduğunu anlatan yazı hangisi olabilir?|Onun gülüşü kadar tatlı|Onun suratı kadar asık|Onun bakışı kadar soğuk|Onun sözü kadar acı
371|1|D|Akla uymayan, düşünülmeden söylenen söz nasıldır?|Saçma sapan|Derli toplu|Kısa öz|Ağırbaşlı
372|1|X|Sürücü silecekleri ne zaman çalıştırır?|Yağmur yağınca|Güneş açınca|Hava kararınca|Yol bitince
373|1|X|Seksek oynarken yere çizilen karelerin içine ne yazılır?|Rakamlar|Şiirler|Tarifler|Adresler
374|1|X|Otomobilde fren ve gaz pedalına neyle basılır?|Ayakla|Elle|Dizle|Dirsekle
375|1|D|“Dört dörtlük” ne demektir?|Kusursuz|Yarım|Bozuk|Eksik
376|1|X|Sözlenen çift hangisini takar?|Söz yüzüğü|Söz kolyesi|Söz saati|Söz küpesi
377|1|G|Yanak vücudun neresindedir?|Yüzde|Kolda|Ayakta|Bacakta
378|1|X|Düğünde halay başı ne oynar?|Halay|Tango|Vals|Rumba
379|1|X|Balayındaki çift genellikle nerededir?|Tatilde|Toplantıda|Sınavda|Eğitimde
380|1|X|“Kalın giyin, üşürsün” sözünü genellikle kim kime söyler?|Anne babalar çocuklarına|Hâkimler avukatlara|Yolcular pilotlara|Müşteriler kasiyerlere
381|1|D|“Bir içim su” kimler için söylenir?|Çok güzel olanlar|Çok susayanlar|Çok yorulanlar|Çok konuşanlar
382|1|G|Reklamlarda aşırısından kaçınmamız istenen üçlü hangisidir?|Şeker, yağ ve tuz|Taş, kâğıt ve makas|Deniz, kum ve güneş|Gez, göz ve arpacık
383|1|X|Saksı ne için kullanılır?|Çiçek yetiştirmek|Meyve sıkmak|Yemek pişirmek|Su ısıtmak
384|1|X|Evden çıkarken cepte genellikle hangisi aranmaz?|Tencere|Anahtar|Cüzdan|Telefon
385|1|Y|Biber dolmasının ana malzemesi hangisidir?|Biber|Çilek|Portakal|Havuç
386|1|D|Temizliğe aşırı düşkün kişiye ne denir?|Titiz|Pasaklı|Dağınık|Savruk
387|1|X|“Buraya çöp atmak …” yazısı nasıl biter?|yasaktır|ücretlidir|serbesttir|zorunludur
388|1|X|Kucakta hafifçe sallanıp “pışpışlanan” kimdir?|Bebek|Öğretmen|Kaleci|Berber
389|1|X|Ramazan gecelerinde mani söyleyen kişi hangi çalgıyı taşır?|Davul|Gitar|Piyano|Kontrbas
390|1|H|Boncuk, Pamuk ve Minnoş en çok hangilerine konan adlardır?|Evcil hayvanlara|Arabalara|Telefonlara|Mobilyalara
391|1|X|Arabalarda hangi gösterge bulunur?|Yağ göstergesi|Süt göstergesi|Tuz göstergesi|Şeker göstergesi
392|1|X|Nikâh memuru görev yaparken genellikle nerededir?|Düğünde|Sınavda|Muayenede|Maçta
393|1|C|Fiziki haritada hangisi maviyle gösterilmez?|Dağ|Göl|Deniz|Nehir
394|1|X|Vinç operatörü ne kullanır?|Vinç|Otobüs|Kamyon|Traktör
395|1|D|Unutulup yalnız adı kalan şey deyime göre neye karışır?|Tarihe|Coğrafyaya|Kimyaya|Fiziğe
396|1|X|Lekeli çamaşır için hangisi kullanılır?|Deterjan|Parfüm|Kolonya|Şampanya
397|1|D|“Tıka basa” nasıl kullanılır?|Tıka basa yemek|Tıka basa uyumak|Tıka basa bakmak|Tıka basa susmak
398|1|X|Çıkarken yanına şemsiye alan kişi az önce neye bakmıştır?|Hava durumuna|Puan durumuna|Film listesine|Yemek tarifine
399|1|D|İşini önemsemeyen, savsaklayan kişiye ne denir?|İhmalkâr|Disiplinli|Özverili|Çalışkan
400|1|H|Hangi hayvanın ruh hâli kuyruğunun hareketinden anlaşılmaya çalışılır?|Kedinin|Kurbağanın|Örümceğin|Salyangozun
401|1|X|İş ilanında adaydan hangisi istenir?|Sorumluluk alması|Bahane bulması|İşte uyuması|Hep geç gelmesi
402|1|X|Toz almak ya da boya sürmek için hangisi kullanılır?|Fırça|Olta|Düdük|Cezve
403|1|D|Girişken kişi nasıldır?|Atılgan|Utangaç|Çekingen|İçe kapanık
404|1|X|Kapı önündeki paspas neyin altını temizlemek içindir?|Ayakkabının|Şapkanın|Çantanın|Gözlüğün
405|1|Y|Hangi adda bir meyve vardır?|Mandalina|Kömüşlina|Danalina|Kuzulina
406|1|X|Karpuz seçerken genellikle ne yapılır?|Karpuza vurulur|Karpuz koklanıp atılır|Karpuz yıkanır|Karpuz soyulur
407|1|S|“Yeşil sahaların yıldızı” kimdir?|Futbolcu|Oyuncu|Şarkıcı|Manken
408|1|Y|Pirinci yağda kavurup sıcak su ekleyen kişi ne yapıyordur?|Pilav|Şekerpare|Mercimek köftesi|Menemen
409|1|D|“Tecrübeli” ne demektir?|Deneyimli|Acemi|Toy|Amatör
410|2|G|Hangisi bir tıp dalı değildir?|Emoji|Kardiyoloji|Nöroloji|Üroloji
411|2|X|Mavi tükenmez kalem hangisi için kullanılır?|Dilekçe yazmak|Diş fırçalamak|Yufka açmak|Mangal yakmak
412|2|X|Yolcular bagaj bandının başında nerede bekler?|Havalimanında|Metroda|Dolmuş durağında|Vapurda
413|2|X|“Fış fış kayıkçı” tekerlemesinde “hop hop” eden nedir?|Yürek|Göbek|Dalak|Böbrek
414|2|C|Hangisi hem bitki hem ülke adıdır?|Mısır|Arpa|Buğday|Pirinç
415|2|D|“Güler yüzlü” kişi nasıldır?|İçten ve sıcak|Soğuk ve mesafeli|Hep somurtan|Hep susan
416|2|X|“Bugün lenslerimi takamadım” diyen kişi büyük olasılıkla ne takmıştır?|Gözlük|Şapka|Kravat|Eldiven
417|2|X|İş ilanlarında İngilizcenin genellikle hangi düzeyde bilinmesi istenir?|İyi düzeyde|Hiç bilinmemesi|Yalnız sayacak kadar|Yalnız selam verecek kadar
418|2|D|“Eli kulağında” ne demektir?|Neredeyse olacak|Asla olmayacak|Çok uzun sürecek|Yıllar önce oldu
419|2|E|“Uyuyan Güzel” masalında prenses ne kadar uyur?|100 yıl|100 gün|100 ay|100 saat
420|2|X|Hangisi mutfak gereci değildir?|Beton mikseri|Çay süzgeci|Tost makinesi|Düdüklü tencere
421|2|X|Hangisi büyük olasılıkla ötekilerden daha yaşlıdır?|Doktora mezunu|İlkokul öğrencisi|Kreş öğrencisi|Anaokulu öğrencisi
422|2|X|Tramvay hangi yolda gider?|Demir yolunda|Deniz yolunda|Hava yolunda|Orman yolunda
423|2|D|“Suskun” kişi nasıldır?|Az konuşan|Çok gülen|Çok konuşan|Çok gezen
424|2|X|“Dişini fırçalarken musluğu kapat” öğüdü neyi korumak içindir?|Suyu|Elektriği|Doğal gazı|İnterneti
425|2|D|Bir şeyden kuşkulanan kişi ne der?|İçime kurt düştü|İçime kuş kondu|İçime arı girdi|İçime balık kaçtı
426|2|X|“Yarım kilo kıyma al” denen kişi nereye gider?|Kasaba|Terziye|Fırına|Çilingire
427|2|D|İlkbaharda yazlık giyene ne denir?|Yazı getirmişsin|Kışı uzatmışsın|Güzü özlemişsin|Baharı satmışsın
428|2|X|Papatya, gül ve karanfil nerede satılır?|Çiçekçide|Balıkçıda|Fırında|Kuruyemişçide
429|2|C|Güneydoğu Asya ve Orta Asya hangi kıtadadır?|Asya|Afrika|Avrupa|Amerika
430|2|X|Dil kursu reklamında hangisi yazabilir?|Öğrenme garantili|Sıkılma garantili|Unutma garantili|Vazgeçme garantili
431|2|D|İşi baştan savan kişi “Bugün git …” deyip nasıl bitirir?|yarın gel|hiç gelme|dün gel|hemen dön
432|2|X|Hangi meslek 30 yıl önce yoktu?|YouTuberlık|Eczacılık|Öğretmenlik|Mimarlık
433|2|D|“Ağlarsa anam ağlar, gerisi …” atasözü nasıl biter?|yalan ağlar|çok ağlar|sessiz ağlar|sonra ağlar
434|2|D|“Banal” ne demektir?|Sıradan|Kusursuz|Gözde|Değerli
435|2|X|“Hatasız, boyasız” yazan ilanda ne satılıyordur?|Otomobil|Tarla|Arsa|Gemi
436|2|X|“Milyonlarca öğrenci ders başı yaptı” haberinde ne açılmıştır?|Okullar|Oteller|Plajlar|Sinemalar
437|2|S|Röveşata hangi sporda yapılır?|Futbolda|Teniste|Basketbolda|Yüzmede
438|2|D|“Dip bucak” ne demektir?|Ayrıntılı biçimde|Üstünkörü|Ara sıra|Gizlice
439|2|D|“İkide bir” ne demektir?|Sık sık|Nadiren|Hiçbir zaman|Bir kez
440|2|D|Bir örtüyü sallayarak kırıntılarını düşürmeye ne denir?|Silkelemek|Katlamak|Ütülemek|Boyamak
441|2|Y|Çorba neyle içilir?|Kaşıkla|Çatalla|Bıçakla|Maşayla
442|2|D|Çabuk kavrayan kişiye ne denir?|Zeki|Saf|Şapşal|Dalgın
443|2|X|Öğretmenler gülüşen öğrencilere en çok ne der?|Bize de söyleyin, biz de gülelim|Haydi eve gidin|Ders bitti|Daha yüksek sesle gülün
444|2|X|Hangisi bileylenir?|Bıçak|Tabak|Bardak|Tepsi
445|2|D|Türkçede ünlü olmayan harflere ne ad verilir?|Sessiz harf|Uslu harf|Sakin harf|Küçük harf
446|2|X|Gıcırdayan kapının neresi yağlanır?|Menteşesi|Camı|Eşiği|Zili
447|2|X|Fincanın tutulan yerine ne denir?|Kulp|İbik|Kapak|Dip
448|2|X|530 lira tutan alışverişte satıcının hangi sözü müşteriyi sevindirir?|500 ver yeter|600 olsun|750’ye bağlayalım|1000 diyelim
449|2|G|Ekşi yiyince ne kamaşır?|Diş|Diz|Topuk|Dirsek
450|2|X|Matara nedir?|Su kabı|Lamba|Makas|Yastık
451|2|X|“Zemin kat” hangi kattır?|Giriş katı|En üst kat|Çatı katı|Beşinci kat
452|2|D|“Sıhhatler olsun” kime denir?|Yıkanana|Yorulana|Yola çıkana|Acıkana
453|2|X|“Akşam pazarı!” diye bağıranlar genellikle kimlerdir?|Pazarcılar|Öğretmenler|Eczacılar|Kaptanlar
454|2|H|Videolarda sincaplar yanaklarına genellikle ne doldurur?|Fıstık|Balık|Peynir|Et
455|2|D|Çok becerikli kişinin on parmağında ne vardır?|On marifet|On yüzük|On mazeret|On kalem
456|2|D|Çok sevinen kişi ne der?|Dünyalar benim oldu|Dünya başıma yıkıldı|Dünya küçük|Dünya dönüyor
457|2|D|“Elinden her iş gelir” denen kişi nasıldır?|Becerikli|Tembel|Sakar|Uyuşuk
458|2|D|Önlemini önceden alan kişiye ne denir?|Tedbirli|Dalgın|Gamsız|Aceleci
459|2|D|Kimler “el üstünde tutulur”?|Sevilip sayılanlar|Hiç sevilmeyenler|Unutulanlar|Kovulanlar
460|2|G|Kafatasının içindeki iki yarım küreli organ hangisidir?|Beyin|Mide|Böbrek|Kalp
461|3|D|“Acıyarak ve koruyarak seven” kişiye ne denir?|Sevecen|Sevimli|Sevinçli|Sevdalı
462|3|M|Permütasyon ve kombinasyon hangi dersin konularıdır?|Matematik|Biyoloji|Coğrafya|Tarih
463|3|G|İnsan yüzü için hangisi doğrudur?|Gözün üstünde kaş vardır|Burnun üstünde ağız vardır|Çenenin altında kulak vardır|Ağzın altında alın vardır
464|3|K|Davul ve zurna sırasıyla ne tür çalgılardır?|Vurmalı ve nefesli|Telli ve yaylı|Tuşlu ve telli|Nefesli ve vurmalı
465|3|X|Kozmetik reyonunda ne satılır?|Cilt bakım ürünü|Mobilya|Lastik|Kablo
466|3|B|Hidrojenin kütle numarası 3 olan izotopu hangisidir?|Trityum|Titanyum|Tellür|Talyum
467|3|X|Hangisi ötekilerden çok önce icat edilmiştir?|Tekerlek|Akıllı telefon|Tablet|Televizyon
468|3|D|“Adı gibi sır” denen kişinin adı hangisi olabilir?|Gizem|Yıldız|Kumsal|Bahar
469|3|X|Postal nereye giyilir?|Ayağa|Başa|Ele|Bele
470|3|D|“Parça parça” anlamında “bölük …” denir. Boşluğa hangisi gelir?|pörçük|tıkış|boğuk|kesik
471|3|X|“Yağ satarım” oyununda ardından ne denir?|Bal satarım|Un satarım|Tuz satarım|Süt satarım
472|3|D|“… kolunu alamaz” deyimi nasıl başlar?|Elini veren|Parmağını uzatan|Avucunu açan|Tırnağını kesen
473|3|F|Türkiye’de yayımlanmış ünlü çizgi film hangisidir?|Pembe Panter|Turuncu Çita|Mavi Kaplan|Sarı Leopar
474|3|X|Eskiden çocuk yıkanan yayvan kaba ne denir?|Leğen|Testi|Güğüm|Cezve
475|3|Y|“Tiryaki” adıyla en çok ne satılır?|Çay|Sünger|Makarna|Sabun
476|3|G|Yüzün “T bölgesi”nde hangisi yoktur?|Kulak|Alın|Burun|Çene
477|3|D|Bulutsuz gökyüzünün rengi hangisidir?|Mavi|Yeşil|Pembe|Kahverengi
478|3|X|İlköğretim ile yükseköğretim arasında ne vardır?|Ortaöğretim|Okul öncesi|Yüksek lisans|Doktora
479|3|X|“Bilgi verir herkese, en güzel dosttur bize” bilmecesinin cevabı nedir?|Kitap|Ayna|Gölge|Saat
480|3|Y|“Ice tea” isteyen müşteri ne içecektir?|Buzlu çay|Filtre kahve|Limonata|Ayran
481|3|D|Fotoğrafta net olmayan görüntüye ne denir?|Flu|Duru|Berrak|Şeffaf
482|3|H|Zürafa için hangisi söylenemez?|Boynu kısadır|Derisi beneklidir|Ot yer|Geviş getirir
483|3|D|“Fırça gibi” saç nasıldır?|Sık ve sert|Seyrek ve ince|Uzun ve dalgalı|Yumuşak ve parlak
484|3|X|Türkiye’de kimlerin arkasından su dökülür?|Uzun yola çıkanların|Uyuyanların|Yemek yiyenlerin|Ders çalışanların
485|3|Y|Hangi adda bir baharat vardır?|Yenibahar|Eskiyaz|İlkkış|Songüz
486|3|D|“Yılan hikâyesi” ne için söylenir?|Uzayıp giden sorunlar|Kısa öyküler|Hemen biten işler|Hayvan masalları
487|3|X|Eski sokak satıcıları “… balon!” diye bağırırdı. Boşluğa hangisi gelir?|Bebelere|Dedelere|Nenelere|Beylere
488|3|X|İçinde merdiven olan iki katlı daireye ne denir?|Dubleks|Lateks|Refleks|Endeks
489|3|X|Hangisinin buharlı çeşidi vardır?|Ütünün|Telefonun|Tabletin|Antenin
490|3|X|Alışveriş merkezinde eşyalar nereye bırakılır?|Emanet dolabına|Ecza dolabına|Buz dolabına|Yük asansörüne
491|3|Y|Pidecide “kuşkaş” ne demektir?|Kuşbaşılı kaşarlı|Kuşburnulu kaşarlı|Kuşüzümlü kaymaklı|Kuşkonmazlı kaşarlı
492|3|H|Hangisi yumurtlayarak çoğalır?|Kuş|Kedi|At|Köpek
493|3|Y|“Fast food” için TDK’nin karşılığı hangisidir?|Hazır yemek|Ev yemeği|Sulu yemek|Tencere yemeği
494|3|C|Hangi adda bir ara yön yoktur?|Kuzeygüney|Kuzeydoğu|Güneybatı|Güneydoğu
495|3|X|Aracın hızını ayarlayan dişliler topluluğuna ne denir?|Şanzıman|Klakson|Torpido|Flaşör
496|3|D|“Kişi …ndan bellidir” atasözündeki boşluğa hangisi gelir?|arkadaşı|kapısı|çarşısı|sofrası
497|3|B|Fotosentez, enzim ve bakteri hangi dersin konularıdır?|Biyoloji|Tarih|Geometri|Coğrafya
498|3|X|Görüntüyü çok büyüten aynaya ne denir?|Dev aynası|Cadı aynası|Prenses aynası|Kral aynası
499|3|D|Atasözüne göre taş nerede ağırdır?|Yerinde|Suda|Elde|Yolda
500|3|X|Makyaj reyonunda hangisi bulunmaz?|Kornişon|Rimel|Ruj|Fondöten
501|3|D|“Hesaplı” kişi nasıldır?|Tutumlu|Savurgan|Savruk|Cömert
502|3|D|“Harikulade” ne demektir?|Olağanüstü|Sıradan|Çok kötü|Çok eski
503|3|X|“Üstüme gelme, ben zaten …” yazısı nerede görülür ve nasıl biter?|Dolmuşta, “dolmuşum”|Takside, “taksiyim”|Vapurda, “vapurum”|Trende, “trenim”
504|3|D|Zenginleşince gösterişe kapılan kişiye ne denir?|Sonradan görme|Kanaatkâr|Mütevazı|Tutumlu
505|3|D|Zamir, edat ve bağlaç hangi dersin konusudur?|Türkçe|Coğrafya|Matematik|Biyoloji
506|3|K|Hangisi bir nota değildir?|Ne|Do|Re|Mi
507|3|X|Nedime düğünde kime yardım eder?|Geline|Damada|Aşçıya|Nikâh memuruna
508|4|E|Efsaneye göre Aşil neresinden vurulmuştur?|Topuğundan|Göğsünden|Dizinden|Boynundan
509|4|E|“İngiliz filolojisi” okuyan kişi ne öğrenir?|İngiliz dili ve edebiyatı|İngiliz tarihi|İngiliz mutfağı|İngiliz hukuku
510|4|B|Güneş’e uzaklıkta yedinci sıradaki gezegen hangisidir?|Uranüs|Neptün|Satürn|Jüpiter
511|4|D|Hangisi Türkçeye Fransızcadan geçmemiştir?|Şalvar|Bulvar|Konservatuvar|Repertuvar
512|4|N|İstenmeden gönderilen toplu iletiye ne denir?|Spam|Vlog|Podcast|Selfie
513|4|C|Solunda kuzey, sağında güney olan kişi hangi yöne bakıyordur?|Doğu|Batı|Kuzey|Güney
514|4|F|He-Man’in ünlü sözü hangisidir?|Gölgelerin gücü adına!|Kılıcımın hakkı için!|Dünyayı kurtaracağım!|Hepimiz birimiz için!
515|4|X|Hangisi aydınlatma aracı değildir?|Berjer|Avize|Abajur|Lambader
516|4|N|Ayarlar menüsünün simgesi genellikle neye benzer?|Dişli çarka|Şemsiyeye|Zarfa|Kapıya
517|4|S|Hangisi satranç terimi değildir?|Kapı almak|Mat etmek|Rok yapmak|Şah çekmek
518|4|D|“Koyu ve katılaşmış” anlamındaki benzetme hangisidir?|Yoğurt gibi|Su gibi|Çay gibi|Sirke gibi
519|4|C|Hangisi ilçe değil, ildir?|Osmaniye|Osmancık|Osmangazi|Osmaneli
520|4|X|Komodin nedir?|Küçük dolap|Halı|Perde|Yastık
521|4|X|Ağaç ve demir kesmeye yarayan dişli araç hangisidir?|Testere|Keser|Törpü|Rende
522|4|C|Şelalenin küçüğüne ne denir?|Çağlayan|Pınar|Gölet|Dere
523|4|K|Rusya’nın iç içe geçen tahta bebeklerine ne denir?|Matruşka|Kapuska|Balalayka|Semaver
524|4|E|Hangisi bir şiir türüdür?|Didaktik|Akrobatik|Aromatik|Katalitik
525|4|S|2026’da üst üste ikinci kez Avrupa şampiyonu olan kadın voleybol takımı hangi ülkenindir?|Türkiye|İtalya|Sırbistan|Almanya
526|4|X|Adını hayvandan alan kırık beyaz renk hangisidir?|Fil dişi|Deve tüyü|Ördek başı|Kanarya sarısı
527|4|Y|Kızarmış patlıcan yarılıp içine kıyma konursa ne olur?|Karnıyarık|Musakka|Hünkârbeğendi|İmambayıldı
528|4|X|Tarlayı bir süre ekmeden bırakmaya ne denir?|Nadas|Hasat|Harman|İmece
529|4|D|Üstün ve kalıcı esere ne denir?|Şaheser|Taslak|Kopya|Karalama
530|4|M|Hangisi 4’e tam bölünmez?|42|12|24|36
531|4|C|Astana, Taşkent ve Bişkek nerede yer alır?|Orta Asya’da|Kuzey Afrika’da|İskandinavya’da|Balkanlar’da
532|4|N|Ekran boyutu hangi birimle belirtilir?|İnç|Arşın|Mil|Fersah
533|4|D|Sevdadan kendini kaybetmiş kişiye ne denir?|Mecnun|Vezir|Seyyah|Bilge
534|4|K|Hangi adda ünlü bir türkü vardır?|Mavilim Mavişelim|Sarılım Sarışelim|Morlum Morişelim|Yeşilim Yeşişelim
535|4|D|“Hemşehrim” anlamında hangisi söylenir?|Toprağım|Ateşim|Suyum|Taşım
536|4|D|“Alışmış kudurmuştan …” atasözü nasıl biter?|beterdir|iyidir|büyüktür|uzaktır
537|4|D|“Ayaklı kütüphane” kime denir?|Çok bilgili kişiye|Kitap satana|Çok yürüyene|Kütüphaneciye
538|4|C|Hangisi Edirne’nin ilçesidir?|Meriç|Gediz|Seyhan|Aras
539|4|D|Duru havada çıkan kuru soğuğa ne denir?|Ayaz|Meltem|Pus|Sağanak
540|4|G|Hangisi tıp fakültesi mezunudur?|Tabip|Sarraf|Arzuhâlci|Tayyareci
541|4|X|Bayramda kapıya gelen çocuklara genellikle hangisi verilmez?|Ders kitabı|Şeker|Para|Mendil
542|4|X|Mart ayının ilk günlerinde doğan kişinin burcu hangisidir?|Balık|Kova|Koç|Boğa
543|4|M|Saat 23.00’te başlayıp 4 saat çalışan kişi saat kaçta bitirir?|03.00|01.00|02.00|04.00
544|4|D|Suçundan utanan kişi neye döner?|Süt dökmüş kediye|Kuyruğu kopmuş fareye|Yolunu şaşırmış arıya|Balı bitmiş ayıya
545|4|Y|Ana malzemesi un, yumurta ve şeker olan hangisidir?|Kek|Humus|Kısır|Keşkek
546|4|S|Hem gazete başlığı hem voleybol terimi olan hangisidir?|Manşet|Smaç|Blok|Servis
547|4|M|Hangi toplam 100’dür?|88 + 12|55 + 55|66 + 44|77 + 33
548|5|M|Hangisi geometride anlamlı değildir?|Dikdörtgenin yarıçapı|Dairenin çapı|Altıgenin köşegeni|Dik üçgenin hipotenüsü
549|5|M|Rakamları aynı olan üç basamaklı her sayı hangisine tam bölünür?|3’e|2’ye|4’e|5’e
550|5|B|Hangisi hacim ölçüsüdür?|Galon|Watt|Saniye|Volt
551|5|E|D’Artagnan hangi romanın kahramanıdır?|Üç Silahşorlar|Sefiller|Savaş ve Barış|Monte Kristo Kontu
552|5|K|Hangisi vurmalı çalgıdır?|Kös|Sitar|Trombon|Ukulele
553|5|D|“… ektim, darı çıktı” sözündeki boşluğa hangisi gelir?|Arpa|Mısır|Pirinç|Nohut
554|5|Y|İşkembeyle yapılan yemek hangisidir?|Tuzlama|Kavurma|Haşlama|Tandır
555|5|T|Almanya Soğuk Savaş’ta hangi adlarla ikiye ayrılmıştı?|Doğu ve Batı|Kuzey ve Güney|Aşağı ve Yukarı|Büyük ve Küçük
556|5|S|İlk yarısı 1-1, sonu 2-1 olan maçın ikinci yarısında kesin olan nedir?|Gol|Ofsayt|Korner|Kırmızı kart
557|5|X|Anneannenin annesi, annenin nesidir?|Anneannesi|Annesi|Teyzesi|Halası
558|5|T|Yaklaşık 46 yılla en uzun tahtta kalan Osmanlı padişahı kimdir?|Kanuni Sultan Süleyman|Fatih Sultan Mehmet|IV. Mehmed|Yavuz Sultan Selim
559|5|X|Endaze ve arşın ne ölçer?|Uzunluk|Ağırlık|Sıcaklık|Zaman
560|5|K|Eser sahibinin eserinden doğan hakkına ne denir?|Telif|Paraf|Numune|Profil
561|5|X|Seracılıkta genellikle ne yetiştirilir?|Sebze|Balık|Arı|Koyun
562|5|S|Resmî futbol maçının normal süresi kaç dakikadır?|90|60|80|120
563|5|H|“Aslan zararsız, tavuk tehlikeli” diyen fabl kahramanı kim olabilir?|Solucan|Zebra|Antilop|Ceylan
564|6|S|Satrançta piyon ilk hamlesinde en fazla kaç kare ilerleyebilir?|2|1|3|4
565|6|S|Galatasaray’ı 1987’de 13 yıl sonra şampiyon yapan teknik direktör kimdir?|Jupp Derwall|Mustafa Denizli|Fatih Terim|Karl-Heinz Feldkamp
566|6|C|Kamçatka Yarımadası hangi ülkededir?|Rusya|Kanada|Çin|Japonya
567|6|B|Atasözünde söz ve sükûtun benzetildiği elementlerin simgeleri sırasıyla hangisidir?|Ag ve Au|Fe ve Zn|Cu ve Al|Ni ve Co
568|6|C|Salzburg, Tirol ve Karintiya hangi ülkenin eyaletleridir?|Avusturya|Almanya|İsviçre|Macaristan
569|6|C|Hangi ülke Kuzey Yarım Küre’dedir?|Meksika|Yeni Zelanda|Mozambik|Güney Afrika
570|6|C|Hangi millî park Bolu’dadır?|Abant Gölü|Spil Dağı|Munzur Vadisi|Sultan Sazlığı
571|6|C|Türkçe adı “ç” ile biten iki ülke hangi kıtadadır?|Avrupa|Asya|Afrika|Güney Amerika
572|6|S|Hangisi voleybolda bir mevkidir?|Smaçör|Pivot|Stoper|Oyun kurucu forvet
573|6|T|Hangi eşleştirme yanlıştır?|İlhanlılar - İlhan|Timurlular - Timur|Osmanlılar - Osman|Çağatay Hanlığı - Çağatay
574|6|D|“İnşallah” ne demektir?|Allah isterse|Allah korusun|Çok şükür|Allah razı olsun
575|6|S|Kadir Has Stadyumu hangi takımın sahasıdır?|Kayserispor|Bursaspor|Samsunspor|Sivasspor
576|6|H|Kurbağa ve semender hangi hayvan sınıfındandır?|İki yaşamlılar|Sürüngenler|Memeliler|Balıklar
577|6|E|Şair Yahya Kemal’in soyadı nedir?|Beyatlı|Dıranas|Tarancı|Tanpınar
578|6|F|“Bizimkiler” dizisinde Şükrü’nün ailesi hangi ülkeden kesin dönüş yapar?|Almanya|Hollanda|Fransa|Belçika
579|6|H|En büyük türü “imparator” adıyla anılan hayvan hangisidir?|Penguen|Yunus|Fil|Pelikan
580|6|B|Güneş tutulmasında Dünya ile Güneş arasına ne girer?|Ay|Venüs|Merkür|Mars
581|6|Y|Zeytinin sıkıldıktan sonra kalan posasına ne denir?|Pirina|Şıra|Fava|Kepek
582|6|S|Hangisi bir NBA takımı değildir?|Boca Juniors|Chicago Bulls|Los Angeles Lakers|Golden State Warriors
583|6|C|Pamukkale travertenleri hangi ilimizdedir?|Denizli|Muğla|Aydın|Burdur
584|6|D|“Anane” sözcüğünün sözlük anlamı nedir?|Gelenek|Annenin annesi|Aile büyüğü|Alışkanlık
585|6|C|Türkçe adı “g” ile biten ülke hangi kıtadadır?|Avrupa|Asya|Afrika|Güney Amerika
586|6|D|Hangisi işteş bir fiil değildir?|Eşmek|Tartışmak|Tanışmak|Dövüşmek
587|6|X|Bisikletin yön verilen parçasına ne denir?|Gidon|Sele|Pedal|Jant
588|6|E|Fyodor Mihayloviç hangi yazarın adıdır?|Dostoyevski|Tolstoy|Çehov|Gogol
589|6|D|“Defaatle” ne demektir?|Defalarca|Gizlice|Bir kez|Umursamadan
590|6|D|“Hanguk saramimnida” diyen kişi hangi ülkedendir?|Kore|Japonya|Estonya|Tayland
591|6|S|Hagi, Alex ve Sergen’in takımlarında giydiği ortak forma numarası kaçtır?|10|7|9|11
592|6|G|“İç hastalıkları” bölümünün öteki adı hangisidir?|Dahiliye|Hariciye|Asabiye|Bevliye
593|6|D|“Işık tutulmuş tavşan gibi” sözü kimler için söylenir?|Olduğu yerde donup kalanlar|Sağa sola koşanlar|Çok konuşanlar|Her şeye kananlar
594|6|C|Güneybatı Asya ülkelerini kapsayan bölge hangisidir?|Orta Doğu|Balkanlar|Uzak Doğu|İskandinavya
595|6|M|Fiyatı önce %50 artırılıp sonra %50 indirilen ürün için hangisi doğrudur?|%25 ucuzlar|Fiyatı değişmez|%25 pahalanır|%50 ucuzlar
596|6|C|31. BM İklim Değişikliği Konferansı’na (COP31) 2026’da hangi şehir ev sahipliği yapmıştır?|Antalya|İstanbul|Paris|Dubai
597|6|F|Hangisi “Matrix” karakteridir?|Trinity|Arwen|Galadriel|Fiona
598|6|E|“Bir küçücük fıçıcık” tekerlemesinde fıçının içi ne doludur?|Turşucuk|Boncuk|Sucuk|Balcık
599|6|D|“Öykü piyano çalarken …” cümlesi nasıl biterse bütün ünlüleri içerir?|uyukladı|ağladı|yoruldu|gülümsedi
600|6|B|“Flynn etkisi” hangi alandaki kuşak değişimini anlatır?|Zekâ testi puanları|Boy uzunluğu|Uyku süresi|Yaşam süresi
601|6|D|İstiklal Marşı’ndaki “cüda etmek” ne demektir?|Ayrı bırakmak|Bağlamak|Emanet etmek|Bağışlamak
602|6|S|Tribünde “Yeşil-beyaz, en büyük …” tezahüratını hangi takımın taraftarı yapar?|Konyaspor|Samsunspor|Göztepe|Trabzonspor
603|6|C|Edremit adında ilçesi olan iki ilimiz hangisidir?|Balıkesir ve Van|İzmir ve Ağrı|Sivas ve Erzurum|Denizli ve Adıyaman
604|6|D|Hangisinin yazımı doğrudur?|Beşamel|Beşemel|Başemel|Beşamal
605|6|D|“Teferruat” ne demektir?|Ayrıntı|Hedef|Varsayım|Tavsiye
606|6|S|İspanya’da oynanan ulusal futbol kupasının adı nedir?|Kral Kupası|Sultan Kupası|Çar Kupası|İmparator Kupası
607|6|E|“Tutunamayanlar”da Turgut Özben’in hayalî arkadaşı kimdir?|Olric|Hikmet|Selim|Zebercet
608|6|M|Hangisi 1 trilyondur?|1 milyon × 1 milyon|1000 × 1000|1 milyar × 1 milyar|1 milyon × 1000
609|7|E|1870’lerde “Kırkambar” dergisini çıkaran yazar kimdir?|Ahmet Mithat Efendi|Namık Kemal|Ziya Paşa|Şinasi
610|7|F|“Baba” (2020) filmiyle En İyi Erkek Oyuncu Oscar’ını alan kimdir?|Anthony Hopkins|Jack Nicholson|Robert De Niro|Gary Oldman
611|7|F|“Hız Tuzağı”nda bombalı otobüsteki yolcuları kurtaran ikiliyi kimler oynar?|Keanu Reeves ve Sandra Bullock|Brad Pitt ve Jennifer Aniston|Tom Cruise ve Nicole Kidman|George Clooney ve Julia Roberts
612|7|E|Divan edebiyatında savaşları anlatan eserlere ne denir?|Gazavatname|Sefaretname|Mersiye|Surname
613|7|C|Flaman ve Valon bölgeleri hangi ülkededir?|Belçika|İsviçre|Hollanda|Fransa
614|7|T|IV. Murad’a sunduğu risaleyle tanınan devlet adamı kimdir?|Koçi Bey|Evliya Çelebi|Kâtip Çelebi|Ahmet Cevdet Paşa
615|7|E|“Rahatı Kaçan Ağaç” kimin şiiridir?|Melih Cevdet Anday|Orhan Veli Kanık|Oktay Rifat|Cemal Süreya
616|7|E|“Anadolu Notları” hangi yazarın gezi kitabıdır?|Reşat Nuri Güntekin|Faruk Nafiz Çamlıbel|Falih Rıfkı Atay|Halide Edip Adıvar
617|7|F|“Notting Hill”de Julia Roberts’a eşlik eden başrol oyuncusu kimdir?|Hugh Grant|Colin Firth|Al Pacino|Richard Gere
618|7|E|“Evler” şiiriyle tanınan şair kimdir?|Behçet Necatigil|Orhan Veli Kanık|Cenap Şahabettin|Namık Kemal
619|7|D|Karadeniz’de “havlamak” anlamında kullanılan sözcük hangisidir?|Afkurmak|Böğürmek|Kişnemek|Uşumak
620|7|M|İstiklal Marşı’nın ilk dizesinde kaç tek heceli sözcük vardır?|2|0|1|3
621|7|E|“Merdiven” şiiri kimindir?|Ahmet Haşim|Cemal Süreya|Orhan Veli Kanık|Tevfik Fikret
622|7|S|Takım 9 isabetli şut çekip gol atamadıysa rakip ne yapmıştır?|9 kurtarış|9 faul|9 korner|9 ofsayt
623|7|F|Adile Naşit hangi filmde oynamamıştır?|Çöpçüler Kralı|Neşeli Günler|Gülen Gözler|Hababam Sınıfı
624|7|S|UEFA Avrupa Ligi şampiyonu ertesi sezon nereye doğrudan katılır?|Şampiyonlar Ligi’ne|Konferans Ligi’ne|Dünya Kupası’na|Uluslar Ligi’ne
625|7|K|Asıl adı Subutay Kesgin olan şarkıcı kimdir?|Azer Bülbül|Ceza|Ciguli|Sagopa Kajmer
626|7|C|Hangi ilin adının ilk üç harfi kendi ilçelerinden birinin adıdır?|Çanakkale|Hatay|Balıkesir|Tokat
627|7|E|“Cemile” ve “Murtaza” hangi yazarın romanlarıdır?|Orhan Kemal|Yaşar Kemal|Kemal Tahir|Sabahattin Ali
628|7|C|Türkçe adı “ö” ile başlayan ülke hangi kıtadadır?|Asya|Afrika|Avrupa|Güney Amerika
629|7|T|Hangisi Antik Yunan filozofudur?|Aristoteles|Konfüçyüs|Descartes|Nietzsche
630|7|H|Bir yaşındaki oğlağa ne denir?|Çebiç|Toklu|Dana|Sıpa
631|7|X|Uçakta el bagajındaki sıvılar en çok kaç mililitrelik kaplarda taşınabilir?|100|50|250|500
632|7|Y|Konya’nın coğrafi işaretli pidesi hangisidir?|Bıçakarası|Kaşıkarası|Çatalarası|Tabakarası
633|7|C|Hangisi İstanbul’un ilçesi değildir?|Mecidiyeköy|Çekmeköy|Arnavutköy|Bakırköy
634|7|B|Zooarkeoloji neyi inceler?|Hayvan kalıntılarını|Taşları|Madenleri|Yer şekillerini
635|7|T|Hangi olay 17. yüzyılda olmuştur?|II. Viyana Kuşatması|Fransız İhtilali|İstanbul’un Fethi|Berlin Duvarı’nın yıkılması
636|7|C|Hangi nehrin adını taşıyan bir üniversitemiz yoktur?|Kızılırmak|Fırat|Dicle|Bakırçay
637|7|T|Osmanlı’da yaya savaşan askere ne denir?|Piyade|Akıncı|Sipahi|Topçu
638|7|X|Hangisi bir koltuk türü değildir?|Zigon|Berjer|Markiz|Şezlong
639|7|E|Orhan Veli’nin “Bir elinde cımbız, bir elinde ayna” dizesinin devamı nasıldır?|Umurunda mı dünya!|Ben yanarım sana|Dön de bak bana|Gülümse biraz daha
640|7|B|Demografi neyi inceler?|Nüfusu|Müziği|Dilleri|Haritaları
641|7|B|Boşlukta saniyede 299.792.458 metre yol alan nedir?|Işık|Ses|Yer çekimi|Nötron
642|7|C|Trabzon ile Gümüşhane arasındaki ünlü geçit hangisidir?|Zigana|Kop|Sertavul|Çubuk
643|7|S|Romelu Lukaku’nun babası Türkiye’de hangi takımda oynamıştır?|Gençlerbirliği|Beşiktaş|Bursaspor|Trabzonspor
644|7|H|Yeni Zelanda’da yaşayan, uçamayan kuş hangisidir?|Kivi|Emu|Penguen|Dodo
645|7|C|İstanbul’un Anadolu Yakası’nda kaç ilçe vardır?|14|9|21|25
646|7|M|Bakkal 100 lira fazla verdi, müşteri bununla 70 liralık alışveriş yapıp üstünü aldı. Bakkalın zararı kaç liradır?|100|130|170|200
647|7|Y|“Gala” hangi meyvenin bir çeşididir?|Elma|Armut|Mandalina|Üzüm
648|7|G|Sindirim sistemi hastalıklarına bakan bölüm hangisidir?|Gastroenteroloji|Onkoloji|Patoloji|Nefroloji
649|7|F|Hangi çizgi kahraman köpek değildir?|Garfield|Snoopy|Scooby-Doo|Pluto
650|7|D|Kararsız, huysuz kişiler için hangisi söylenir?|Mart havası gibi|Temmuz sıcağı gibi|Şubat soğuğu gibi|Nisan yağmuru gibi
651|7|S|Edin Džeko hangi ülkenin millî takımının en golcü oyuncusudur?|Bosna-Hersek|Hırvatistan|Sırbistan|Karadağ
652|7|N|TÜİK’e göre 2026’da Türkiye’de üretken yapay zekâ kullananların oranı yaklaşık yüzde kaçtı?|38|19|26|55
653|7|C|Adının son iki harfi ünsüz olan kaç ilimiz vardır?|3|1|2|5
654|7|X|Depozitolu ambalajlardaki “doğa” işareti hangi renklerdedir?|Yeşil ve siyah|Kırmızı ve mavi|Turuncu ve mor|Lacivert ve beyaz
655|8|C|Türkiye’de adı “li” ile biten kaç il vardır?|4|2|6|8
656|8|T|Hangi Osmanlı padişahı Anadolu yakasında ölmüştür?|Fatih Sultan Mehmet|Yavuz Sultan Selim|Kanuni Sultan Süleyman|IV. Murad
657|8|H|Hangisi göçebe bir kuş diye tanımlanmaz?|Karabatak|Turna|Kırlangıç|Bıldırcın
658|8|B|Hangi hücrenin çekirdeği yoktur?|Bakteri|Bitki|Hayvan|Mantar
659|8|D|Atasözüne göre “ev sahibini ağırlayan” kimdir?|Şaşkın misafir|Yavuz hırsız|Aç komşu|Dertli kiracı
660|8|N|YouTube’a yüklenen ilk video hangi hayvanların önünde çekilmiştir?|Fil|Aslan|Zürafa|Maymun
661|8|C|Hangi ilçe Karadeniz Bölgesi’ndedir?|Gölköy|Göle|Gölhisar|Gölbaşı
662|8|X|İletişim Başkanlığının yanlış bilgiyle ilgilenen biriminin adı nedir?|Dezenformasyonla Mücadele Merkezi|Siber Olaylar Platformu|Ulusal Doğrulama Ajansı|Dijital Güvenlik Kurumu
663|8|C|Türkiye’nin kaç ili Güney Yarım Küre’dedir?|0|1|40|81
664|8|C|Büyük Britanya adasında İngiltere ve Galler’den başka neresi vardır?|İskoçya|İrlanda|Kuzey İrlanda|İzlanda
665|8|S|2026 Dünya Kupası’nda Altın Top’u kazanan futbolcu kimdir?|Rodri|Lamine Yamal|Harry Kane|Kylian Mbappé
666|8|M|Birler basamağı 1 olan iki basamaklı kaç asal sayı vardır?|5|4|6|7
667|8|X|Birleşmiş Milletler’in 1973’te eklenen altıncı resmî dili hangisidir?|Arapça|Almanca|Japonca|Portekizce
668|8|F|“Sil Baştan” (2004) filminde Kate Winslet’in rol arkadaşı kimdir?|Jim Carrey|Brad Pitt|Edward Norton|Leonardo DiCaprio
669|8|E|Sancho Panza ve Dulcinea hangi romanın kahramanlarıdır?|Don Kişot|Sefiller|Moby Dick|Anna Karenina
670|8|E|Din büyüklerinin olağanüstü yaşamlarını anlatan hikâyelere ne denir?|Menkıbe|Hicviye|Münacat|Kaside
671|8|G|“İlk yardım”ın eski adı nedir?|Sıhhi imdat|Sıhhi destek|Hızır acil|Cankurtaran
672|8|X|Okullardaki birer haftalık ara tatiller ilk kez hangi öğretim yılında uygulanmıştır?|2019-2020|2017-2018|2021-2022|2023-2024
673|8|S|Kurtdereli Mehmet Pehlivan güreşleri hangi ilimizde yapılır?|Balıkesir|Edirne|Antalya|Ordu
674|8|E|“Esir Şehrin İnsanları” romanındaki “esir şehir” hangisidir?|İstanbul|İzmir|Kars|Gaziantep
675|8|X|TÜİK’e göre 2026’da erkeklerin yaklaşık yüzde kaçı internetten alışveriş yapmıştır?|63|29|39|49
676|8|E|Erzurumlu ve Ercişli adlarıyla iki halk ozanı olan ad hangisidir?|Emrah|Veysel|Zihni|Sümmani
677|8|T|II. Mehmed ile I. Mehmed’in akrabalığı nedir?|II. Mehmed torunudur|II. Mehmed oğludur|II. Mehmed kardeşidir|II. Mehmed yeğenidir
678|8|X|Güneş’in batışıyla doğuşu arasındaki sürenin tam ortasına ne denir?|Gece yarısı|Seher|İkindi|Akşamüstü
679|8|C|Türk Hava Yollarının 1947’deki ilk yurt dışı uçuşu hangi şehreydi?|Atina|Roma|Paris|Londra
680|8|D|“Müjgân” ne demektir?|Kirpik|Dudak|Gülüş|Yanak
681|8|E|“Rahatı Kaçan Ağaç” şiirinde hangi yerin adı geçer?|Etlik bağları|Gesi bağları|Meram bağları|Germir bağları
682|8|G|“Ortopedi” sözcüğünü oluşturan köklerin anlamı nedir?|Düzgün ve çocuk yetiştirme|Kemik ve kırık|Ayak ve yürüme|Dik ve alçı
683|8|F|“Taksi Şoförü”nde Travis aynaya bakıp ne der?|Benimle mi konuşuyorsun?|Kim var orada?|Beni tanıyor musun?|Neden gülüyorsun?
684|8|X|TÜİK’e göre 2025’te erkekler ev ve aile bakımına günde yaklaşık ne kadar zaman ayırmıştır?|1 saat|2 saat|3 saat|4 saat
685|8|C|Küçük Ağrı Dağı’nın yüksekliği kaç metredir?|3896|2543|4810|5642
686|8|C|Suşehri hangi ilimizin ilçesidir?|Sivas|Giresun|Samsun|Denizli
687|8|C|Hangi nehir Türkiye’den doğmaz?|Tuna|Fırat|Dicle|Aras
688|8|X|Trafik levhaları arasında hangisi vardır?|El arabası giremez|Oyuncak araba giremez|Akülü araba giremez|Pazar arabası giremez
689|8|Y|Türkçedeki adı bir ülkeden gelen meyve hangisidir?|Portakal|Ananas|Avokado|Mango
690|8|H|Hangisi eklem bacaklı değildir?|Denizyıldızı|Kene|Tarantula|Yengeç
691|8|T|III. Selim’in tahta çıktığı yıl hangi olay başlamıştır?|Fransız İhtilali|Kırım Savaşı|Balkan Savaşları|Otuz Yıl Savaşları
692|9|Y|Hem ağacın hem çekirdeğinin hem de içeceğinin adı olan hangisidir?|Kakao|Tarçın|Zencefil|Nane
693|9|C|Hırvatistan bayrağındaki armada ne deseni vardır?|Dama tahtası|Yıldız|Aslan|Kartal
694|9|X|Galatasaray Üniversitesinin logosundaki G ve S harfleri sırasıyla hangi renktir?|Kırmızı ve sarı|Sarı ve kırmızı|Sarı ve sarı|Kırmızı ve kırmızı
695|9|H|Adı bir ağaçla aynı olan sansargil hangisidir?|Porsuk|Vizon|Kakım|Gelincik
696|9|N|Lüksmetre neyi ölçer?|Aydınlığı|Nemi|Basıncı|Sesi
697|9|Y|Kayısı ve erik kurusuna ne ad verilir?|Çir|Köme|Koruk|Pestil
698|9|F|“Cesur Yürek”teki Kral I. Edward’ın lakabı nedir?|Uzun Bacaklı|Aslan Yürekli|Demir Yumruklu|Kızıl Sakallı
699|9|H|Bülbül ve kumru gibi kuşlara verilen ortak ad hangisidir?|Seher kuşu|Akşam kuşu|Gece kuşu|Bahar kuşu
700|9|H|83 yıl yaşayıp türünün en yaşlısı olarak rekora giren Cookie hangi hayvandı?|Papağan|Kaplumbağa|Yılan|Fil
701|9|T|ABD Kongresi’nde kabartması bulunan Osmanlı padişahı kimdir?|Kanuni Sultan Süleyman|Fatih Sultan Mehmet|II. Abdülhamid|Yavuz Sultan Selim
702|9|T|“Kule-i Duhter” hangi yapının eski adıdır?|Kız Kulesi|Galata Kulesi|Beyazıt Kulesi|Adalet Kulesi
703|9|N|İlk sohbet robotu ELIZA hangi yıl tanıtılmıştır?|1966|1976|1986|1996
704|9|T|Aristoteles’ten ders alan ünlü hükümdar kimdir?|Büyük İskender|Jül Sezar|Hammurabi|Pers kralı Kiros
705|9|K|Hangi adda bir çalgı vardır?|Bas klarnet|Bas piyano|Bas keman|Bas davulcu
706|9|E|Hangi iki romanın yazarı aynı kişi değildir?|Moby Dick ve Bülbülü Öldürmek|Gazap Üzümleri ve İnci|Oliver Twist ve David Copperfield|İnsancıklar ve Yeraltından Notlar
707|9|X|Kur’an’ın en kısa suresi Kevser kaç ayettir?|3|1|5|7
708|9|F|“Hababam Sınıfı Tatilde”de Şeref, Mahmut Hoca’nın hangi liseden öğrencisidir?|Sivas|Kayseri|Erzurum|Antakya
709|9|X|NATO zirvesine genellikle hangi ülkenin lideri katılmaz?|Rusya|Türkiye|İtalya|ABD
710|9|Y|TDK’de krem peynirle beyaz peynir arası diye tanımlanan peynir hangisidir?|Süzme peynir|Lor|Kaşar|Tulum
711|9|X|TÜİK’e göre 2025’te birinci ve ikinci doğum arasında ortalama kaç yıl vardı?|4,3|1,2|2,4|6,2
712|9|M|Kendisi dışındaki bölenlerinin toplamına eşit sayıya ne denir?|Mükemmel sayı|Asal sayı|Harika sayı|Dost sayı
713|9|F|“Gülen Gözler”de Vecihi, Fikret’i hangi şarkıyı uyarlayarak ister?|Kan ve Gül|Kemancı|Çöpçüler|Sevenler Ağlarmış
714|9|D|“Alacağına şahin, …” sözü nasıl biter?|vereceğine karga|vereceğine serçe|vereceğine leylek|vereceğine doğan
715|9|E|“İstanbul’u Dinliyorum” şiirinin son dizesi nasıldır?|İstanbul’u dinliyorum|Gözlerim kapalı|Eski günler gibi|Bir kuş çırpınıyor
716|9|D|İngilizce “trust” ile aynı kökten geldiği söylenen sözcük hangisidir?|Dürüst|Fırsat|Tezat|Cömert
717|9|F|Hangisi Örümcek Adam’ı oynamamıştır?|Christian Bale|Tom Holland|Andrew Garfield|Tobey Maguire
718|9|M|3 kapağa 1 gazoz veren marketten 15 gazoz alan çocuk en çok kaç bedava gazoz alır?|7|5|6|8
719|9|B|“Ağır hidrojen”in öteki adı nedir?|Döteryum|Trityum|Helyum|Protiyum
720|9|T|Yoksul çocukları kolonilerine gönderdiği için 2010’da özür dileyen ülke hangisidir?|Birleşik Krallık|Fransa|Hollanda|İspanya
721|9|S|UEFA’nın 2026 raporuna göre ürün satışından en çok kazanan kulüp hangisidir?|Barcelona|Real Madrid|Bayern Münih|Liverpool
722|10|T|Hangisi en son gerçekleşmiştir?|I. Dünya Savaşı’nın başlaması|İlk Nobel Ödülleri|Süveyş Kanalı’nın açılması|Kuduz aşısının bulunması
723|10|D|“Şehriyar” ne demektir?|Padişah|Mimar|Vali|Şair
724|10|X|Tomio Okamura hangi ülkenin siyasetçisidir?|Çekya|Japonya|Paraguay|Güney Kore
725|10|D|“Düğün aşıyla …” atasözü nasıl biter?|dost ağırlanmaz|gelin alınmaz|karın doymaz|komşu gücenmez
726|10|X|1985’te New Orleans’ta cankurtaranların “boğulmasız yaz” partisinde ne olmuştur?|Bir konuk havuzda boğulmuştur|Yangın çıkmıştır|Sel basmıştır|Elektrik kesilmiştir
727|10|S|Hangisi en çok kupa kazanan ilk üç teknik direktörden biri değildir?|José Mourinho|Alex Ferguson|Pep Guardiola|Mircea Lucescu
728|10|X|Türkiye’de bir günde yaklaşık kaç bebek doğar?|2700|270|27.000|270.000
729|10|C|Türkiye topraklarının yaklaşık yüzde kaçı Avrupa’dadır?|3|8|13|18
730|10|N|Yuri Gagarin’in uzaya fırlatıldığı yer bugün hangi ülkededir?|Kazakistan|Rusya|Ukrayna|Özbekistan
731|10|N|Apollo 11 astronotları Dünya’ya dönünce hangi belgeyi imzalamıştır?|Gümrük beyannamesi|Göçmenlik formu|Vergi iadesi|Uçuş sigortası
732|10|T|Sultan İbrahim’in annesi kimdir?|Kösem Sultan|Hürrem Sultan|Safiye Sultan|Hafsa Sultan
733|10|D|“Umumi efkâr” ne demektir?|Kamuoyu|Büyük dert|Genel af|Toplu taşıma
734|10|D|Hangi sözcük sözlükte vardır?|Otomatikman|Sistematikman|Psikolojikman|Sosyolojikman
735|10|D|“Ekmeğin büyüğü …” atasözü nasıl biter?|hamurun çoğundan olur|fırının sıcağından olur|unun iyisinden olur|ustanın elinden olur
736|10|B|Hangisi ötekilerden farklı bir bitki ailesindendir?|Kabak|Patates|Domates|Patlıcan
737|10|T|Hangi Osmanlı padişahı İstanbul’u kuşatmamıştır?|II. Bayezid|I. Bayezid|II. Murad|II. Mehmed
738|10|F|Ayhan Işık ve Sadri Alışık için hangisi yanlıştır?|Hiç birlikte oynamadılar|İkisi de resim okudu|Sadri Alışık daha önce doğdu|Ayhan Işık daha önce öldü
739|10|D|Çince ile aynı dil ailesinden olan hangisidir?|Tibetçe|Japonca|Korece|Hintçe
740|10|Y|TasteAtlas’ın 2026’daki en iyi 100 çorba listesine Türkiye’den hangisi girmemiştir?|Yayla|Mercimek|Kelle paça|Domates
741|10|T|Sultan Abdülmecid’in kaç oğlu padişah olmuştur?|4|2|3|6
742|10|C|Hangi ilimizin Yenişehir adında ilçesi yoktur?|Eskişehir|Bursa|Mersin|Diyarbakır
743|11|D|Satrancın Azerbaycan Türkçesindeki adı nedir?|Şahmat|Satranç|Dama|Şahlık
744|11|D|Hangi ayın adı bir atasözünde geçmez?|Ekim|Mart|Nisan|Kasım
745|11|D|Üç nokta ile soru işareti birlikte nasıl yazılır?|?..|...?|..?|?...
746|11|X|İETT’nin Haziran 2026’daki kayıp eşya satışında hangisi yoktu?|Akvaryum|Drone|Davul fırın|Elektrikli süpürge
747|11|X|Türkiye’de kaç devlet üniversitesi vardır?|129|81|92|154
748|11|B|Polonyum adını nereden alır?|Polonya’dan|Kutup Yıldızı’ndan|Marco Polo’dan|Kuzey Kutbu’ndan
749|11|K|“We Are the World”ü söyleyenler arasında kim yoktu?|Madonna|Michael Jackson|Tina Turner|Ray Charles
750|11|K|Munch’un “Çığlık” tablosundaki silik notta ne yazar?|Ancak bir deli çizebilirdi|Sesimi duyan var mı|Beni affedin|Bu benim çığlığım
751|12|X|En yaygın soyadın “Khan” olduğu ülke hangisidir?|Suudi Arabistan|Moğolistan|Hindistan|Kazakistan
752|12|S|Hiç satranç büyükustası vatandaşı olmamış ülke hangisidir?|Japonya|Türkiye|Hindistan|Zambiya
753|12|K|Ölü doğdu sanılıp doktor amcasının hayata döndürdüğü ünlü kimdir?|Pablo Picasso|Salvador Dalí|Vincent van Gogh|Claude Monet
754|12|D|İrlanda’da İngilizce ve İrlandacadan sonra en çok konuşulan dil hangisidir?|Lehçe|Galce|İspanyolca|Fransızca
755|12|B|Hangisi en uzun yaşamıştır?|Nikola Tesla|Thomas Edison|Albert Einstein|Marie Curie
756|12|M|Türkiye’nin 12 cumhurbaşkanının soyadlarında en çok geçen harf hangisidir?|E|A|Ö|Ü
757|12|X|Kur’an’da kendisine doğrudan adıyla seslenilmeyen peygamber kimdir?|Hz. Muhammed|Hz. Musa|Hz. İsa|Hz. Âdem
758|12|T|Türkiye’nin 12 cumhurbaşkanından hiçbirinin doğmadığı il hangisidir?|Rize|Bursa|İstanbul|Isparta
759|1|Y|Acı yiyip ağzı yanana genellikle ne verilir?|Ayran|Biber|Turşu|Hardal
760|1|G|Kışın banyodan sonra ne yapanın hasta olacağı söylenir?|Dışarı çıkanın|Diş fırçalayanın|Kitap okuyanın|Erken yatanın
761|1|D|“Sadakatli” kişi nasıldır?|Bağlılığı içten|Çıkarcı|Güvenilmez|Vefasız
762|1|D|“Özür dilerim” anlamında hangisi söylenir?|Pardon|Bravo|Aferin|Pekâlâ
763|1|X|Zeytin ve peynir almak için nereye gidilir?|Şarküteriye|Kırtasiyeye|Nalbura|Terziye
764|1|S|Fitness salonunda ne yapılır?|Ağırlık çalışması|Direksiyon sınavı|Diş dolgusu|Kına gecesi
765|1|D|“Serin” hava nasıldır?|Ilık ile soğuk arası|Kaynar|Çok sıcak|Dondurucu
766|1|D|İstediklerini rastlantıyla elde eden kişiye ne denir?|Şanslı|Çalışkan|Talihsiz|Kısmetsiz
767|1|X|Kalemi açan araç hangisidir?|Kalemtıraş|Silgi|Cetvel|Pergel
768|1|D|“Kıvrak zekâlı” kişi nasıl düşünür?|Hızlı|Ağır|Yanlış|Hiç
769|1|Y|Yumurta çatalla hızlı hızlı karıştırılırsa ne olur?|Çırpılır|Örülür|Budanır|Sıvanır
770|1|D|Çok üşüyen kişi ne der?|Dondum|Eridim|Yandım|Piştim
771|1|G|Göz doktoru hastadan ne okumasını ister?|Harfleri|Şiir|Gazete|Tarif
772|1|D|“Eğriye eğri, doğruya …” atasözü nasıl biter?|doğru|eğri|büyük|yanlış
773|1|D|Birine aşırı hayranlık duyan kişi onun nesidir?|Hayranı|Rakibi|Komşusu|Patronu
774|1|D|“Boşuna” olan bir şey nasıldır?|İşe yaramaz|Çok yararlı|Çok pahalı|Çok eski
775|1|S|Futbolcuya sarı kartı kim gösterir?|Hakem|Kaleci|Seyirci|Masör
776|1|T|Osmanlı Devleti’nin yükselişi hangi derste anlatılır?|Tarih|Fizik|Kimya|Geometri
777|1|E|Kırmızı Başlıklı Kız elinde ne taşır?|Sepet|Şemsiye|Fener|Bavul
778|1|X|Alışveriş sitesinde stok azalınca ne yazar?|Tükenmek üzere|Yorulmak üzere|Uyumak üzere|Bıkmak üzere
779|1|X|Halay başı elinde genellikle ne sallar?|Mendil|Kitap|Anahtar|Bardak
780|1|X|Tahta başında dersi kim anlatır?|Öğretmen|Şoför|Kasiyer|Garson
781|1|D|“Çok tuhaf!” diyen kişi ne hissediyordur?|Şaşkınlık|Açlık|Yorgunluk|Uyku
782|1|X|Metroda kapıya ne yapmamız istenmez?|Yaslanmamız|Bakmamız|Gülmemiz|Selam vermemiz
783|1|D|“Tadında bırakalım” ne demektir?|Aşırıya kaçmayalım|Daha çok yiyelim|Hiç başlamayalım|Yeniden yapalım
784|1|D|“Kiminle yazışıyordun?” diye sorup duran kişi ne duyuyordur?|Kıskançlık|Huzur|Güven|Neşe
785|1|D|“Hassas” kişi nasıldır?|Çabuk etkilenir|Hiç aldırmaz|Hep güler|Çok konuşur
786|1|D|“Acısıyla …” sözü nasıl tamamlanır?|tatlısıyla|ekşisiyle|tuzlusuyla|soğuğuyla
787|1|X|Burma bilezik nerede satılır?|Kuyumcuda|Kasapta|Manavda|Nalburda
788|1|F|Neler Oscar’a aday gösterilir?|Filmler|Kitaplar|Maçlar|Yemekler
789|1|Y|Kahvaltı menüsünde hangisi bulunur?|Sahanda yumurta|Karnıyarık|Kuru fasulye|Balık çorbası
790|1|D|Onurlu kişinin başı nasıldır?|Dik|Eğik|Yatık|Kıvrık
791|1|X|Yiyecekleri soğuk tutan eşya hangisidir?|Buzdolabı|Ütü|Fırın|Portmanto
792|1|D|Rahat ve deliksiz uyuyan kişi ne gibi uyur?|Bebek|Horoz|Arı|Tilki
793|1|X|Otomobilde hava basılan parça hangisidir?|Lastik|Ayna|Plaka|Koltuk
794|1|X|Buzdolabı ve çamaşır makinesinin ortak adı nedir?|Beyaz eşya|Züccaciye|Tuhafiye|Hırdavat
795|1|X|Makas ne için kullanılır?|Kesmek|Yıkamak|Boyamak|Tartmak
796|1|X|Hangisi bir burç adıdır?|Kova|Sürahi|Leğen|Tencere
797|1|D|Arıtılan su nasıl olur?|Temiz|Paslı|Tozlu|Bulanık
798|1|D|Doğruluktan ayrılmayan kişiye ne denir?|Dürüst|Sinsi|Fesat|İkiyüzlü
799|1|D|Üstüne su dökülen şeye ne olur?|Islanır|Yanar|Kurur|Paslanır
800|1|N|Adım sayar ve uyku takibi hangisinde bulunur?|Akıllı saatte|Çalar saatte|Duvar saatinde|Kum saatinde
801|1|T|Eski Türklerde hükümdara ne denirdi?|Hakan|Çavuş|Kâhya|Elçi
802|1|X|“Doğma büyüme …” cevabı hangi soruya verilir?|Nerelisin?|Kaç yaşındasın?|Boyun kaç?|Saat kaç?
803|1|S|Maçta faul kararını kim verir?|Hakem|Taraftar|Kaleci|Spiker
804|1|D|“Hızla, aceleyle” anlamına gelen hangisidir?|Koşar adım|Ağır aksak|Yavaş yavaş|Adım adım
805|1|X|Bijuteride hangisi satılmaz?|Et|Kolye|Küpe|Bileklik
806|1|Y|Etli yaprak sarma genellikle neyle yenir?|Yoğurtla|Reçelle|Çikolatayla|Sütle
807|1|D|Evleri yakın olan kişilere ne denir?|Komşu|Rakip|Müşteri|Yolcu
808|1|X|İlkokul çantasında hangisi bulunur?|Defter|Tencere|Çekiç|Halat
809|1|H|Kedinin aşısı nerede yapılır?|Veterinerde|Kütüphanede|Berberde|Postanede
810|1|X|“İleride kasis var” uyarısı kime yapılır?|Araba sürücüsüne|Gemi kaptanına|Pilota|Makiniste
811|1|D|Kahveyi toz hâline getirmeye ne denir?|Öğütmek|Yoğurmak|Örmek|Budamak
812|1|D|Hafta başında işe dönmenin verdiği sıkıntıya ne denir?|Pazartesi sendromu|Salı sendromu|Cuma sendromu|Pazar sendromu
813|1|K|“Besteci” ne yapar?|Müzik eseri|Bina|Elbise|Resim
814|1|D|“Hoş geldiniz” denen konuğa ardından ne denir?|Sefalar getirdiniz|Güle güle|Geçmiş olsun|Afiyet olsun
815|1|D|Yağmur şiirlerde neyin ağlamasına benzetilir?|Bulutların|Yıldızların|Dağların|Kuşların
816|1|M|Top nasıl bir şekildir?|Yuvarlak|Köşeli|Sivri|Dümdüz
817|1|D|Yemek için “Nefisti!” diyen kişi ne demek ister?|Çok güzeldi|Tatsızdı|Çok azdı|Soğuktu
818|1|D|Çok genç ve toy olanın ağzı ne kokar?|Süt|Kahve|Nane|Soğan
819|1|D|“… su ile değirmen dönmez” atasözü nasıl başlar?|Taşıma|Kaynar|Tuzlu|Bulanık
820|1|X|Okul taşıtı kimleri taşır?|Öğrencileri|Turistleri|Hastaları|Askerleri
821|1|D|Üzülen birine teselli için ne denir?|Canın sağ olsun|Yazıklar olsun|Alacağın olsun|Oh olsun
822|1|X|“Ben giderim o gider, üstümde gölge eder” bilmecesinin cevabı nedir?|Şemsiye|Vazo|Tabure|Oklava
823|1|D|Bir şeyden çok emin olan kişi neyini basar?|Kalıbını|Dizini|Kapısını|Kitabını
824|2|D|“Bakarsan bağ olur, bakmazsan …” atasözü nasıl biter?|dağ olur|yağ olur|sağ olur|çağ olur
825|2|X|Araba kullanırken hangisi kullanılmamalıdır?|Cep telefonu|Direksiyon|Dikiz aynası|Emniyet kemeri
826|2|Y|Kesme tahtasında ne kesilir?|Yiyecek|Kumaş|Demir|Cam
827|2|Y|Fırından çıkan pidenin üstüne ne sürülür?|Tereyağı|Reçel|Krema|Hardal
828|2|D|“Bıçak gibi” benzetmesi ne anlatır?|Keskinliği|Yumuşaklığı|Sıcaklığı|Tatlılığı
829|2|E|Türkülerde sevgilinin saçı neye benzetilir?|Sırmaya|Tele|Halata|Çalıya
830|2|X|“Kırışık önleme” özelliği hangisinde bulunur?|Çamaşır kurutma makinesinde|Hesap makinesinde|Kahve makinesinde|Yazı makinesinde
831|2|Y|“Sezar” adıyla bilinen yemek türü hangisidir?|Salata|Reçel|Hoşaf|Çorba
832|2|X|Tuğla ne yapımında kullanılır?|Duvar|Yufka|Elbise|Kâğıt
833|2|Y|Ispanak, brokoli ve lahana nedir?|Sebze|Meyve|Bakliyat|Baharat
834|2|D|Aktif ve hareketli kişiye ne denir?|Enerjik|Uyuşuk|Durgun|Tembel
835|2|X|Tel zımbayla ne tutturulur?|Kâğıt|Demir|Taş|Cam
836|2|Y|Bitki çayına tatlandırmak için ne konur?|Bal|Tuz|Sirke|Un
837|2|X|“Topuk yüksekliği” hangi üründe yazar?|Ayakkabıda|Gözlükte|Aynada|Şapkada
838|2|Y|Kuruyemişçide hangisi satılmaz?|Kiremit|Fındık|Leblebi|Fıstık
839|2|D|İşine çok özen gösteren kişi işine kaç elle sarılır?|Dört|İki|Üç|Beş
840|2|E|“Eşsiz mısralarıyla” tanınan kişi kimdir?|Şair|Aşçı|Terzi|Cerrah
841|2|D|“Ne şiş yansın, …” atasözü nasıl biter?|ne kebap|ne köfte|ne ateş|ne ekmek
842|2|X|“İyi ki doğdun” yazan balonlar nerede asılır?|Doğum gününde|Sınavda|Muayenede|Toplantıda
843|2|D|“Rüzgâr gibi cevapladı” ne demektir?|Çabucak|Güçlükle|İsteksizce|Sessizce
844|2|X|Yazılı yoklamayı kim yapar?|Öğretmen|Hakem|Şoför|Müzisyen
845|2|S|Yarışmada “lider” kaçıncıdır?|1.|2.|3.|4.
846|2|N|Alışveriş sitesinde kalp simgesine basmak ne yapar?|Favorilere ekler|Siparişi siler|Hesabı kapatır|Ürünü gönderir
847|2|X|Terzi ne diker?|Giysi|Ağaç|Duvar|Ekmek
848|2|G|Ense vücudun neresidir?|Boynun arkası|Alnın ortası|Dizin üstü|Topuk
849|2|X|Hangisi yanlış yere takılmıştır?|Peruk - parmak|Eldiven - el|Çorap - ayak|Kasket - baş
850|2|X|Otomobilde genellikle hangisinden dört tane vardır?|Tekerlek|Direksiyon|El freni|Vites kolu
851|2|D|Virgül ve ünlem nedir?|Noktalama işareti|Nota|Rakam|Element
852|2|K|Davul neyle çalınır?|Tokmakla|Yayla|Penayla|Üflenerek
853|2|X|Beşikte ne sallanır?|Bebek|Çay|Sandal|Top
854|2|Y|Mühürleme, buğulama ve soteleme neyin teknikleridir?|Yemek pişirmenin|Resim yapmanın|Dikişin|Cilt bakımının
855|2|D|Çalışmayı sevmeyen kişiye ne denir?|Tembel|Titiz|Planlı|Disiplinli
856|2|H|Kapı koluna zıplayıp kapıyı açabilen evcil hayvan hangisidir?|Kedi|Balık|Kaplumbağa|Muhabbet kuşu
857|2|S|“Süratli” futbolcu nasıldır?|Çok hızlı|Çok uzun|Çok yavaş|Çok sakin
858|2|X|“Lütfen rahatsız etmeyiniz” kartı nereye asılır?|Otel odasının kapısına|Uçağın kanadına|Vitrine|Ağaca
859|2|Y|Üzerinde “200 ml” yazan ürün hangisi olabilir?|Maden suyu|Ekmek|Top|Havlu
860|2|D|Araç satana “Alıcısına şimdiden …” ilanında ne yazar?|hayırlı olsun|geçmiş olsun|yazık olsun|afiyet olsun
861|2|X|Tezgâhtar “giydikçe açılır” diyorsa giysi nasıldır?|Dar|Bol|Uzun|Renksiz
862|2|X|Jöle nereye sürülür?|Saça|Dişe|Tırnağa|Göze
863|2|S|Hangisi atletizmde bir atlama dalı değildir?|İp atlama|Yüksek atlama|Uzun atlama|Sırıkla atlama
864|2|X|Ücretsiz kitap nereden ödünç alınır?|Kütüphaneden|Pastaneden|Galeriden|Eczaneden
865|2|H|Hangisi uçabilir?|Güvercin|Su aygırı|Balina|Fil
866|2|T|Çivi yazısını hangi uygarlık bulmuştur?|Sümerler|Mısırlılar|Romalılar|Fenikeliler
867|2|D|“Cici” ne demektir?|Sevimli, güzel|Soğuk, itici|Vahşi|Ürkütücü
868|2|X|“Çok karanlık, şunu aç” diyen kişi neyi kastediyordur?|Lambayı|Kapağı|Musluğu|Klimayı
869|2|X|Cumartesi hangi iki günün arasındadır?|Cuma ve pazar|Salı ve perşembe|Çarşamba ve cuma|Pazar ve salı
870|2|D|“Az rastlanan” anlamındaki sözcük hangisidir?|Seyrek|Sıkça|Sürekli|Daima
871|2|D|Türk alfabesinin ilk harfi nasıl bir harftir?|Ünlü|Ünsüz|Sessiz|Sert ünsüz
872|2|X|Elektrikçide hangisi satılır?|Üçlü priz|Üçlü koltuk|Üçlü takım|Üçlü çorap
873|2|D|“Büyük ünlü uyumu” hangi dersin konusudur?|Türkçe|Müzik|Resim|Tarih
874|2|X|Pilot neden “Alçalmaya başlıyoruz” der?|İniş için|Kalkış için|Yakıt için|Yemek için
875|2|S|Maçtan önce futbolcular sahada ne yapar?|Isınır|Uyur|Yemek yer|Ders çalışır
876|2|S|Hangi sporda raket kullanılır?|Teniste|Güreşte|Boksta|Atletizmde
877|2|S|Rakibini sürekli baskı altında tutan takım için ne denir?|Tek kale oynadı|Üç kale oynadı|Boş kale oynadı|Kale kapattı
878|2|X|Giysi etiketinde hangi bilgi bulunmaz?|Hangi gün giyileceği|Ütülenip ütülenmeyeceği|Kaç derecede yıkanacağı|Kurutulup kurutulmayacağı
879|2|X|Saç ve sakal tıraşı için nereye gidilir?|Berbere|Terziye|Gözlükçüye|Postaneye
880|2|X|ATM’de işlem bitince ekranda ne yazar?|Kartınızı alınız|Kapıyı çalınız|Kemerinizi bağlayınız|Fişinizi yırtınız
881|2|K|DJ’lerin en çok kullandığı araç hangisidir?|Kulaklık|Çekiç|Fırça|Pergel
882|2|S|“Depara kalkan” koşucu ne yapar?|Birden hızlanır|Yavaşlar|Durur|Geri döner
883|2|D|“Son model” ne demektir?|Yeni çıkmış|Eskimiş|Bozuk|Kullanılmış
884|2|S|Hangi sporcular maç sonunda forma değiştirir?|Futbolcular|Yüzücüler|Güreşçiler|Okçular
885|2|G|Alın yüzün neresindedir?|Saç ile kaş arasında|Burun ile ağız arasında|Çenenin altında|Kulağın arkasında
886|3|X|Eczanede hangisi satılmaz?|Tornavida|Pastil|Şurup|Gazlı bez
887|3|D|“Bugün bana, …” sözü nasıl biter?|yarın sana|dün ona|hep bana|asla sana
888|3|S|Hangi adda bir satranç taşı yoktur?|Mat|Kale|Piyon|Vezir
889|3|X|Halka ve sallantılı çeşitleri olan takı hangisidir?|Küpe|Yüzük|Kol düğmesi|Broş
890|3|H|Ceylan kovalamasıyla ünlü çok hızlı hayvan hangisidir?|Çita|Koala|Salyangoz|Panda
891|3|S|Futbolda ceza alanında topu elle kim tutabilir?|Kaleci|Sağ bek|Santrfor|Stoper
892|3|X|Üzerinde ünlem olan üçgen levha ne anlatır?|Dikkat|Dur|Park yeri|Hastane
893|3|D|“Sütten ağzı yanan …” atasözünde ne üflenerek yenir?|Yoğurt|Çorba|Ekmek|Peynir
894|3|K|1960’lardan beri sahnede olan sanatçı hangisidir?|Ajda Pekkan|Aleyna Tilki|Hadise|Simge
895|3|D|Felsefe yapmayı seven kişiye mecazen ne denir?|Filozof|Marangoz|Çilingir|Bahçıvan
896|3|S|Pilateste hangisi kullanılır?|Direnç bandı|Mala|Keser|Raket
897|3|D|“Bana balık verme, …” sözü nasıl biter?|balık tutmayı öğret|ekmek ver|denize götür|kılçığını ayıkla
898|3|X|“Sızdırmaz kapaklı” ürün hangisi olabilir?|Termos|Tarak|Oklava|Çatal
899|3|D|“Cevval” kişi nasıldır?|Çabuk ve atak|Ağır ve yavaş|Çekingen|Kararsız
900|3|X|“İstop” oyununda ebe topu ne yapıp isim söyler?|Havaya atar|Yere gömer|Saklar|Patlatır
901|3|X|İkinci el araç satışı nerede yapılır?|Noterde|Eczanede|Belediyede|Bankamatikte
902|3|M|Hangi sayı en küçüktür?|−2,345|−2|−2,3|−2,34
903|3|D|“Ben milyoner olmak isterim” cümlesinin öznesi hangisidir?|Ben|Milyoner|Olmak|İsterim
904|3|M|Kaç ay 30 ya da 31 gün çeker?|11|7|12|4
905|3|K|Orgun ve piyanonun nesi vardır?|Klavyesi|Teli|Kamışı|Yayı
906|3|X|“Eski sobalar, buzdolapları!” diye bağıran kimdir?|Hurdacı|Boyacı|Simitçi|Postacı
907|3|Y|Çin ve Japonya’da yemek neyle yenir?|Çubukla|Kürekle|Oklavayla|Bıçakla
908|3|D|“Teselli etmek” anlamında kullanılan sözcük hangisidir?|Pışpışlamak|Azarlamak|Kışkırtmak|Tersine çevirmek
909|3|X|Kıskaç ne işe yarar?|Tutup sıkmaya|Isıtmaya|Parlatmaya|Süpürmeye
910|3|D|“İşleyen demir pas tutmaz” neyin önemini anlatır?|Çalışmanın|Şansın|Paranın|Uykunun
911|3|D|Bir metni ezberden kusursuz söyleyen kişi nasıl bilir?|Su gibi|Taş gibi|Kar gibi|Toz gibi
912|3|K|Vokalist kime eşlik eder?|Soliste|Makiniste|Rejisöre|Kasiyere
913|3|D|“… ola harman ola” atasözü nasıl başlar?|Gün|Ay|Yıl|Saat
914|3|G|Diş hekimleri hangisini yapar?|Diş beyazlatma|Diş boyama|Diş törpüleme yarışı|Diş sarartma
915|3|X|Şenliklerde yumurta ağızda neyle taşınır?|Kaşıkla|Çatalla|Tabakla|Maşayla
916|3|X|Şampuan reklamında saça ne kazandırdığı söylenir?|Hacim|Yarıçap|Açı|Kenar
917|3|M|Tavla zarı hangi şekildedir?|Küp|Küre|Silindir|Koni
918|3|D|“Basımevi” ne demektir?|Matbaa|Hamam|Otogar|Depo
919|3|D|“Endamlı” kişi nasıldır?|Boylu boslu|Kısa boylu|Çok zayıf|Çilli
920|3|Y|İnce uzun yeşil biberin adı nedir?|Sivri|Dolmalık|Kapya|Pul
921|3|C|En kalabalık şehri iki kıtaya yayılan ülke hangisidir?|Türkiye|Mısır|Arjantin|İspanya
922|3|X|Garda ne beklenir?|Tren|Uçak|Gemi|Taksi
923|3|Y|“Gül” ve “süt” sözcüklerine hangi hece eklenince tatlı olur?|laç|lü|lük|cü
924|3|X|Metro girişinde ne vardır?|Turnike|Şezlong|Hamak|Salıncak
925|3|D|“Yarar elde etmek” anlamındaki deyim hangisidir?|Meyvesini almak|Çiçeğini almak|Yaprağını almak|Kökünü almak
926|3|D|Kılığı dağınık, perişan kişiye ne denir?|Pejmürde|Elit|Şık|Asortik
927|3|C|Kaç ilimizin plaka kodu üç basamaklıdır?|0|1|2|5
928|3|S|“Gerçekleri tarih yazar, tarihi de …” tezahüratı hangi takımındır?|Galatasaray|Beşiktaş|Bursaspor|Göztepe
929|3|E|“İğne battı, canımı yaktı” tekerlemesinde arabanın nesi patlar?|Tekeri|Motoru|Camı|Farı
930|3|D|Hangisi bir cisim adıdır?|Sarkaç|Vurkaç|Kapkaç|Verkaç
931|3|K|Üflenerek çalınan çalgı hangisidir?|Borazan|Bağlama|Darbuka|Gitar
932|3|D|“Bin bilsen de …” atasözü nasıl biter?|bir bilene danış|kimseye söyleme|yine çalış|hiç susma
933|3|X|Temassız teslimatta kurye paketi nereye bırakır?|Kapıya|Çatıya|Bahçeye|Asansöre
934|3|X|“Bisiklet yaka” hangi giyside bulunur?|Kazakta|Çorapta|Eldivende|Berede
935|3|D|Şaka günü olarak bilinen tarih hangisidir?|1 Nisan|1 Mayıs|1 Ekim|1 Ocak
936|3|D|Hangisi “şıkır şıkır” yapılır?|Oynamak|Uyumak|Beklemek|Düşünmek
937|3|D|“Hapşırmak” ile eş anlamlı olan hangisidir?|Aksırmak|Öksürmek|Esnemek|Hıçkırmak
938|3|X|“Zili var, kapısı yok” bilmecesinin cevabı nedir?|Telefon|Bisiklet|Okul|Saat
939|3|M|Yarım saat kaç dakikadır?|30|60|15|45
940|3|D|Acı sözün bıraktığı kırgınlığa ne denir?|Dil yarası|El yarası|Göz yarası|Diz yarası
941|3|D|Hangisi gözle ilgili bir deyim değildir?|Gözlerini ütülemek|Gözlerini kaçırmak|Gözlerini devirmek|Gözlerini belertmek
942|3|H|Bulmacada iki harfli kuzu sesi hangisidir?|Me|Mö|Hav|Cik
943|3|D|Gevşeyip sarkan sebzeye ne denir?|Pörsümüş|Olgun|Taze|Ham
944|3|C|Moda, İstanbul’un hangi ilçesindedir?|Kadıköy|Beşiktaş|Üsküdar|Şişli
945|3|B|İçinde hiçbir madde bulunmayan suya ne denir?|Saf su|Maden suyu|Deniz suyu|Kireçli su
946|3|X|“Dört yanı suyla çevrili çay” hangisidir?|Ada çayı|Papatya çayı|Yeşil çay|Melisa çayı
947|3|D|Bulmacada “yabancı” sorusunun iki harfli cevabı nedir?|El|Kol|Öz|İç
948|3|H|Çip numarası ve aşılar hangi belgede yazar?|Evcil hayvan pasaportunda|Diplomada|Faturada|Tapuda
949|3|D|“Zararın neresinden dönülse …” atasözü nasıl biter?|kârdır|zarardır|geçtir|azdır
950|3|D|Harf kodlamasında (Adana, Bolu …) hangi harf için sözcük yoktur?|Ğ|J|Z|I
951|3|B|“Yenilenebilir” ve “yenilenemez” diye ayrılan nedir?|Enerji kaynakları|Hayvanlar|Mevsimler|Gezegenler
952|3|F|Sessiz sinemada hangi film için iki parmak gösterilir?|Salak Milyoner|Köyden İndim Şehire|Tosun Paşa’nın Dönüşü|Baba Bizi Eversene
953|4|C|Anadolu Hisarı ve Rumeli Hisarı sırasıyla hangi kıtadadır?|Asya ve Avrupa|Avrupa ve Asya|Asya ve Asya|Avrupa ve Avrupa
954|4|C|Hangisi İstanbul’un ilçesidir?|Kartal|Şahin|Doğan|Atmaca
955|4|D|“Saat üç …” sözünde yaklaşık zamanı hangisi bildirir?|sularında|ateşinde|toprağında|havasında
956|4|E|“Ayaşlı ile Kiracıları” romanı hangi şehirde geçer?|Ankara|İstanbul|İzmir|Bursa
957|4|G|Omurganın alt ucuna ne denir?|Kuyruk sokumu|Bıngıldak|Köprücük|Leğen
958|4|M|Karekökü 3 olan sayının karesi kaçtır?|81|9|27|3
959|4|C|Bosna-Hersek’in denize kıyısını büyük ölçüde hangi ülke kapatır?|Hırvatistan|Karadağ|Sırbistan|Slovenya
960|4|D|Fransızcada “çok teşekkür ederim” nasıl denir?|Merci beaucoup|Bonjour|Au revoir|Bonsoir
961|4|D|“Sükûnet” ne demektir?|Dinginlik|Coşku|Gizlilik|Öfke
962|4|X|Annenin annesi neyin olur?|Anneannen|Babaannen|Teyzen|Halan
963|4|D|İtalya’da “bay” anlamında kullanılan sözcük hangisidir?|Sinyor|Madam|Markiz|Kontes
964|4|K|Barış Manço’nun şarkısında Mehmet Ağa’nın çizmesi ne renktir?|Sarı|Siyah|Kırmızı|Mavi
965|4|D|Azerbaycan Türkçesindeki “süni intellekt” ne demektir?|Yapay zekâ|Suni çiçek|Yapay kalp|Uzay aracı
966|4|Y|Adını Türkiye dışındaki bir yerden alan yemek hangisidir?|Elbasan tava|Akçaabat köftesi|Maraş dondurması|Çorum leblebisi
967|4|X|Arabaya parlatmak için ne çekilir?|Pasta|Börek|Krep|Çörek
968|4|E|“… daldan elma düşürdüm” tekerlemesi nasıl başlar?|Üşüdüm üşüdüm|Yoruldum yoruldum|Uyudum uyudum|Koştum koştum
969|4|N|Eksantrik kayışı nerede bulunur?|Otomobil motorunda|Buzdolabında|Bisiklette|Saatte
970|4|M|Pi sayısı hangi iki sayı arasındadır?|3 ve 4|1 ve 2|2 ve 3|4 ve 5
971|4|B|“Mol kavramı” hangi dersin konusudur?|Kimya|Geometri|Edebiyat|Coğrafya
972|4|X|Bakraç nedir?|Küçük kova|Gözlük|Lamba|Kilim
973|4|D|“Jakuzi” sözcüğünde hangi harf değişince bir perde türü olur?|K, L olur|J, S olur|Z, R olur|U, A olur
974|4|B|Bazı bitkilerin beyaz öz suyuna ne denir?|Süt|Yoğurt|Ayran|Kaymak
975|4|T|Hangi tarih millî bayramımızdır?|30 Ağustos|4 Temmuz|14 Şubat|23 Eylül
976|4|C|Ağrı’dan Ardahan’a düz uçan kuş hangi ilin üstünden geçer?|Kars|Van|Muş|Bitlis
977|4|X|Sevgililer Günü hangi ayın 14’üdür?|Şubat|Mart|Mayıs|Kasım
978|4|F|He-Man’deki Orko’nun giysisinde hangi harf vardır?|O|H|K|A
979|4|X|Bir kadının görümcesi kimdir?|Eşinin kız kardeşi|Eşinin annesi|Kardeşinin eşi|Kızının eşi
980|4|M|Hangisi bir ayın sondan bir önceki günü olamaz?|31|27|28|30
981|4|D|“… etin yahnisi yavan olur” atasözü nasıl başlar?|Ucuz|Yağlı|Taze|Tuzlu
982|4|M|Hangi çiftin boy farkı en azdır?|174 - 190 cm|170 - 188 cm|162 - 182 cm|178 - 200 cm
983|4|X|Branda nedir?|Su geçirmez örtü|Yaka iğnesi|Hamur tahtası|Saç maşası
984|4|B|Hangisi fiziksel değişimdir?|Kâğıdın yırtılması|Odunun yanması|Demirin paslanması|Limonun küflenmesi
985|4|D|Ürün çeşidi çok olan mağazanın nesi geniştir?|Yelpazesi|Kemeri|Tokası|Şapkası
986|4|X|Tel kesen, penseye benzer alet hangisidir?|Yankeski|Tornavida|Dübel|Keser
987|4|D|“Ser verip …” deyimi nasıl tamamlanır?|sır vermemek|el vermemek|söz almak|yol göstermek
988|4|T|Hangisi Anadolu’da kurulmuş bir uygarlıktır?|Hititler|Aztekler|Mayalar|Vikingler
989|4|X|Vapurun halatını iskeleye bağlayan kişi kimdir?|Çımacı|Nalbant|Sahaf|Aktar
990|4|M|Bölen 5, bölüm 4, kalan 3 ise bölünen kaçtır?|23|12|17|32
991|4|D|“Mat” ne demektir?|Parlak olmayan|Ekşi olmayan|Kısa olmayan|Ucuz olmayan
992|4|D|“Genelgeçer” ne demektir?|Herkesçe benimsenen|Kişiye özel|Olağan dışı|Çok eski
993|4|D|Uzmanın yaptığı incelemeye ne denir?|Ekspertiz|Broker|Simsar|Reçete
994|4|K|Hangi adda bir türkü yoktur?|Denizli’nin Plajları|Ordu’nun Dereleri|Kütahya’nın Pınarları|İzmir’in Kavakları
995|4|M|“6 : 3” işleminin sonucu kaçtır?|2|3|9|18
996|4|D|“Günlerim heder oldu” ne demektir?|Zamanım boşa gitti|Çok eğlendim|Çok yemek yedim|Zengin oldum
997|4|D|“Bittabi” ne demektir?|Doğal olarak|Örneğin|Son olarak|Belki de
998|4|C|Türkiye’de güneş en erken hangi ilde doğar?|Iğdır|Edirne|Hatay|Sinop
999|4|C|Hangisi akarsu adı değildir?|Vadi|Çay|Irmak|Dere
1000|4|D|“İşinden anlayan kişi” anlamındaki sözcük hangisidir?|Erbap|Evsaf|Evkaf|Esvap
1001|4|K|Tambura benzer telli çalgı hangisidir?|Cümbüş|Zurna|Kudüm|Ney
1002|5|S|Hangi sporcunun dalı yanlış verilmiştir?|Mete Gazoz - Yüzme|Nurcan Taylan - Halter|Busenaz Sürmeneli - Boks|Hamza Yerlikaya - Güreş
1003|5|F|Goriller tarafından büyütülen kahraman kimdir?|Tarzan|Zorro|Batman|Mogli
1004|5|M|Çeyreğinin yarısı 4 olan sayı kaçtır?|32|16|64|80
1005|5|S|Hangisi voleybol terimidir?|Dört vuruş hatası|Taç atışı|Yedi metre atışı|Endirekt vuruş
1006|5|X|Kral Charles hangi ülkenin kralıdır?|Birleşik Krallık|Danimarka|Norveç|İspanya
1007|5|D|“Dil bilgisi” hangisidir?|Gramer|İmla|Fonetik|Lehçe
1008|5|S|Anelka, van Hooijdonk ve Sow hangi takımımızda oynamıştır?|Fenerbahçe|Galatasaray|Beşiktaş|Trabzonspor
1009|5|B|Hangisi canlıların sınıflandırılmasında kullanılmaz?|Okul|Sınıf|Şube|Âlem
1010|5|Y|Hangisi bir peynirdir?|Kars gravyeri|Hatay sarısı|Bayramiç beyazı|Rize pepeçurası
1011|5|E|José Mauro de Vasconcelos’un ünlü romanı hangisidir?|Şeker Portakalı|Küçük Prens|Simyacı|Martı
1012|5|X|“DSİ” kısaltmasındaki “S” neyi anlatır?|Su|Saat|Sağlık|Sanat
1013|5|E|Gabriel García Márquez’in kitabı hangisidir?|Albaya Mektup Yok|Generale Selam Söyle|Yüzbaşının Kızı|Asker Doğmayanlar
1014|5|Y|Uzun ve ince patlıcana ne ad verilir?|Kemer|Bostan|Topan|Kınalı
1015|5|D|“Emrivaki” ne demektir?|Oldubitti|Dedikodu|Gelişigüzel|Emirname
1016|5|T|İspanya’nın fethine önderlik eden komutan kimdir?|Tarık bin Ziyad|Selahaddin Eyyubi|Hannibal|Halid bin Velid
1017|5|D|“Bilişsel” sözcüğünün eş anlamlısı hangisidir?|Kognitif|İnovatif|Primitif|Palyatif
1018|5|B|Hangisi bir süs bitkisidir?|Cam güzeli|Taş güzeli|Kum güzeli|Demir güzeli
1019|5|E|William Shakespeare kimdir?|Oyun yazarı ve şair|Ressam|Besteci|Kâşif
1020|5|X|Akademik unvanların en yükseği hangisidir?|Profesör|Doçent|Araştırma görevlisi|Doktor öğretim üyesi
1021|5|K|Hangisi tablo değil, heykeldir?|Düşünen Adam|İnci Küpeli Kız|Yıldızlı Gece|Guernica
1022|5|X|Kil ve kalkerin pişirilmesiyle yapılan inşaat malzemesi hangisidir?|Çimento|Alçı|Zift|Cam
1023|5|C|Bavyera ve Brandenburg hangi ülkenin eyaletleridir?|Almanya|İsviçre|Avusturya|Belçika
1024|5|H|Goril ve orangutan hangi gruptandır?|Primatlar|Kemirgenler|Keseliler|Etçiller
1025|5|M|Romen rakamlarında 500 hangi harfle gösterilir?|D|C|L|M
1026|5|Y|Papaya nedir?|Tropikal meyve|Balık|Baharat|Peynir
1027|5|X|Temel din bilgilerini içeren kitaba ne denir?|İlmihal|Lügat|Ansiklopedi|Divan
1028|5|S|Formula 1’de yedişer kez şampiyon olan iki pilot kimlerdir?|Schumacher ve Hamilton|Vettel ve Lauda|Prost ve Senna|Verstappen ve Alonso
1029|5|D|“Nazaran” ne demektir?|Göre, kıyasla|Kesinlikle|Asla|Gizlice
1030|5|C|Gediz Nehri hangi denize dökülür?|Ege|Marmara|Karadeniz|Akdeniz
1031|5|H|Katırın annesi hangi hayvandır?|Kısrak|İnek|Maral|Dişi deve
1032|5|E|Attila İlhan’ın “Aysel Git Başımdan” şiirindeki dize hangisidir?|Ben sana göre değilim|Sen bana göresin|Beni bırakıp gitme|Yine bekle beni
1033|5|G|Uyluk kemiğinin öteki adı nedir?|Femur|Tibia|Ulna|Patella
1034|5|F|Çakal Coyote çizgi filmde kimi kovalar?|Road Runner|Tweety|Bugs Bunny|Garfield
1035|5|C|Hangi göl Doğu Anadolu’dadır?|Çıldır|Beyşehir|Mogan|İznik
1036|5|G|Hangisi kemik adı değildir?|Bademcik|İncik|Elmacık|Köprücük
1037|5|E|Yahya Kemal “Sade bir semtini sevmek …” dizesini hangi şehir için yazmıştır?|İstanbul|Ankara|Bursa|İzmir
1038|5|B|Hangisi bitki değildir?|Orkinos|Ortanca|Okaliptüs|Orkide
1039|5|M|En küçük pozitif tam sayı, en büyük negatif tam sayıdan kaç fazladır?|2|0|1|3
1040|5|X|Hangisi deniz taşıtı değildir?|Katar|Şilep|Katamaran|Feribot
1041|6|K|Kopuz nasıl bir çalgıdır?|Telli|Üflemeli|Vurmalı|Tuşlu
1042|6|H|“Köşek” hangi hayvanın yavrusudur?|Deve|At|Hindi|Koyun
1043|6|D|“Nâr” sözcüğü ne anlama gelir?|Ateş|Su|Hava|Toprak
1044|6|E|“Çile” adlı şiir kitabı kimindir?|Necip Fazıl Kısakürek|Turgut Uyar|Edip Cansever|Özdemir Asaf
1045|6|B|Hücrenin enerji santrali olan organel hangisidir?|Mitokondri|Koful|Lizozom|Ribozom
1046|6|X|Eğim ölçen alet hangisidir?|Klinometre|Dinamometre|Kronometre|Higrometre
1047|6|E|“İnce Memed” kimin romanıdır?|Yaşar Kemal|Kemal Tahir|Orhan Kemal|Fakir Baykurt
1048|6|C|Hangi ada Çanakkale’ye bağlıdır?|Bozcaada|Burgazada|Heybeliada|Marmara Adası
1049|6|E|Goethe’nin Werther’i eserin adında nasıl anılır?|Genç|Fakir|Gururlu|Yalnız
1050|6|Y|Erzurum’un coğrafi işaretli tatlısı hangisidir?|Kadayıf dolması|Künefe|Höşmerim|Kemalpaşa
1051|6|C|Hangi ada Marmara Denizi’ndedir?|Sedef|Kekova|Akdamar|Rodos
1052|6|S|Sekiz takımlı play-off’ta dördüncü takım kaçıncıyla eşleşir?|5.|3.|6.|7.
1053|6|K|Hangisi “besteci” anlamına gelmez?|Güfteci|Bestekâr|Kompozitör|Maestro
1054|6|X|Hangisi bir yapı bölümü değildir?|Saban|Sahanlık|Subasman|Sundurma
1055|6|N|F klavyenin sol üst harfi hangisidir?|F|Q|G|Z
1056|6|F|Hangisi “Harry Potter”daki büyülü nesnelerden değildir?|Tek Yüzük|Seçmen Şapka|Mürver Asa|Görünmezlik Pelerini
1057|6|H|Hangisi balık değildir?|Balina|Köpek balığı|Denizatı|Vatoz
1058|6|F|Tahsin Sütçüoğlu hangi dizinin karakteridir?|Avrupa Yakası|Asmalı Konak|Zerda|İkinci Bahar
1059|6|T|Hangi olay 18. yüzyılda olmuştur?|Fransız İhtilali|İstanbul’un Fethi|II. Dünya Savaşı|Berlin Duvarı’nın yıkılması
1060|6|F|“Ninja Kaplumbağalar”daki April O’Neil hangi renk tulum giyer?|Sarı|Kırmızı|Yeşil|Mor
1061|6|C|Ahi Evran Üniversitesi hangi ilimizdedir?|Kırşehir|Kırklareli|Malatya|Nevşehir
1062|6|X|Türkiye’de hangi adda bir üniversite vardır?|Hitit|Asur|Lidya|Sümer
1063|6|K|Hangisi Karagöz oyununun kişilerindendir?|Beberuhi|Tepegöz|Bamsı Beyrek|Deli Dumrul
1064|6|M|Her 70 dakikadan sonra 10 dakika mola veren kişi 5 saatte kaç mola verir?|3|2|4|5
1065|6|Y|Hangi meyvenin “bardak” çeşidi vardır?|Eriğin|Kirazın|Kavunun|Narın
1066|6|C|Lüle Taşı Müzesi hangi ilimizdedir?|Eskişehir|Kütahya|Erzurum|Şanlıurfa
1067|6|T|Eski Yunan kentlerinde tapınakların bulunduğu iç kaleye ne denir?|Akropol|Metropol|Agora|Hipodrom
1068|6|C|Hangi tarihî yer Ürdün’dedir?|Petra|Efes|Pompeii|Palmira
1069|6|K|“Son Akşam Yemeği”nin ressamı kimdir?|Leonardo da Vinci|Michelangelo|Raffaello|Caravaggio
1070|6|D|“İzzet” ne demektir?|Yücelik|Sunum|Benlik|Hüzün
1071|6|M|Yarıçapı 10 cm olan dairenin alanı, π 3 yerine 3,14 alınırsa kaç cm² artar?|14|10|28|31
1072|6|C|Türkiye’nin en kalabalık ilçelerinden Şahinbey hangi ilimizdedir?|Gaziantep|Ankara|Bursa|Adana
1073|6|C|Mısır ve Libya’da esen sıcak çöl rüzgârı hangisidir?|Hamsin|Poyraz|Mistral|Bora
1074|6|C|Yumurtalık Lagünü hangi ilimizdedir?|Adana|Mersin|Muğla|Hatay
1075|6|T|İstanbul Arkeoloji Müzeleri’nde sergilenen eser hangisidir?|İskender Lahdi|Kaşıkçı Elması|Rosetta Taşı|Çingene Kızı mozaiği
1076|6|C|Hangi boğaz Güney Amerika’dadır?|Macellan|Cebelitarık|Messina|Bering
1077|6|S|Sualtı Sporları Federasyonu’na bağlı yüzme dalı hangisidir?|Paletli|Boneli|Sırtüstü|Kelebek
1078|6|X|Kışın en soğuk 40 gününe ne denir?|Erbain|Hazan|Cemre|Nevruz
1079|6|X|Ahşap ve metal işlemekte kullanılan keskin uçlu araç hangisidir?|Iskarpela|Paraketa|Tirbuşon|Firkete
1080|6|D|“Taşıl” ne demektir?|Fosil|Mercan|Reçine|Kaya
1081|6|C|Endülüs ve Galiçya hangi ülkenin bölgeleridir?|İspanya|İtalya|Portekiz|Cezayir
1082|6|B|Elmas ve grafit hangi elementten oluşur?|Karbon|Kükürt|Silisyum|Fosfor
1083|6|C|Güney dönencesi adını hangi hayvanın yavrusundan alır?|Keçinin|Koyunun|İneğin|Atın
1084|6|K|Altının dövülerek inceltilmiş yaprağına ne denir?|Varak|Telkâri|Kakma|Mine
1085|6|F|“Deli Yürek”in müziğinde “Varlığın yakıyor” sözünün devamı nedir?|Yokluğun yok ediyor|Yokluğun üşütüyor|Yokluğun ağlatıyor|Yokluğun dağıtıyor
1086|6|T|“Mareşal”in eski karşılığı nedir?|Müşir|Miralay|Ferik|Mülazım
1087|6|S|“Old Firm” derbisi hangi ülkede oynanır?|İskoçya|İrlanda|Galler|İngiltere
1088|6|F|Türkan Şoray ve Kadir İnanır’ın birlikte oynadığı film hangisidir?|Devlerin Aşkı|Mavi Boncuk|Süt Kardeşler|Ah Nerede
1089|6|E|“Kendini martılarla bir tutma” dizesi hangi şairindir?|Attila İlhan|Ümit Yaşar Oğuzcan|Yahya Kemal Beyatlı|Orhan Veli Kanık
1090|6|T|Sınırları Büyük Okyanus’tan Karadeniz’e uzanan devlet hangisidir?|Moğol İmparatorluğu|Memlükler|Roma İmparatorluğu|Venedik Cumhuriyeti
1091|6|S|Futbolda topu kalecinin üstünden aşırtmaya ne denir?|Şandel|Kontrpiye|Markaj|Presing
1092|6|G|Östaki borusu orta kulağı nereye bağlar?|Geniz boşluğuna|Beyne|Yemek borusuna|Akciğere
1093|7|F|“Eşkıya” filminde Berfo’yu kim oynamıştır?|Kamran Usluer|Halit Akçatepe|Zeki Alasya|Ediz Hun
1094|7|E|“Ya Tahammül Ya Sefer” hangi öykücünün kitabıdır?|Mustafa Kutlu|Yusuf Atılgan|Ömer Seyfettin|Sait Faik Abasıyanık
1095|7|D|Alfabemizi sondan sayarsak “ğ” kaçıncı sırada gelir?|21|19|20|23
1096|7|C|Somali’nin başkenti hangisidir?|Mogadişu|Nairobi|Asmara|Kampala
1097|7|C|Almanca hangi ülkede resmî dil değildir?|Hollanda|Belçika|Lihtenştayn|İsviçre
1098|7|E|“Gazoz Ağacı” adlı öykü kitabı kimindir?|Sabahattin Kudret Aksal|Sait Faik Abasıyanık|Haldun Taner|Halit Ziya Uşaklıgil
1099|7|C|Faroe ve Yeşil Burun Adaları hangi okyanustadır?|Atlas Okyanusu|Hint Okyanusu|Büyük Okyanus|Güney Okyanusu
1100|7|F|“Demir Leydi” filminde Margaret Thatcher’ı kim oynamıştır?|Meryl Streep|Helen Mirren|Jodie Foster|Judi Dench
1101|7|K|Metallica’nın bateristi kimdir?|Lars Ulrich|James Hetfield|Kirk Hammett|Cliff Burton
1102|7|F|“Sahte Kabadayı”da Sabri’nin lakabı nedir?|Dikiştutmaz|Külyutmaz|Varyemez|Sözdinlemez
1103|7|C|Hangi sıradağlar Amerika kıtasındadır?|And Dağları|Karpatlar|Atlas Dağları|Pireneler
1104|7|F|Nuri Bilge Ceylan’ın filmi hangisidir?|Üç Maymun|Av Mevsimi|Tabutta Rövaşata|Gemide
1105|7|F|“Yeşil Yol”un yönetmeni kimdir?|Frank Darabont|Clint Eastwood|Ron Howard|Sidney Lumet
1106|7|F|Hangisi bir “Transformers” karakteridir?|Bumblebee|Wolverine|Groot|Iskeletor
1107|7|B|Mercanlar hangi canlı grubundandır?|Hayvanlar|Bitkiler|Mantarlar|Bakteriler
1108|7|E|“Ezop’tur babası benim kahramanların” diyen fabl yazarı kimdir?|La Fontaine|Beydeba|Grimm Kardeşler|Andersen
1109|7|E|“Kim istemez mutlu olmayı / Ama mutsuzluğa da var mısın?” dizeleri kimindir?|Cemal Süreya|Tevfik Fikret|Behçet Necatigil|Cenap Şahabettin
1110|7|E|Hangisi yazar değil, roman kahramanıdır?|Dorian Gray|Oscar Wilde|James Joyce|Jonathan Swift
1111|7|H|Hangi adda bir hayvan vardır?|Kaşıkçı kuşu|Tabakçı kuşu|Çatalcı kuşu|Bıçakçı kuşu
1112|7|E|Dino Buzzati’nin ünlü romanı hangisidir?|Tatar Çölü|Gülün Adı|Simyacı|Uçurtma Avcısı
1113|7|F|“Cinnet”te Jack Nicholson’ın oynadığı karakter kimdir?|Jack Torrance|Norman Bates|Hannibal Lecter|Travis Bickle
1114|7|E|“Ay Vadisi” hangi yazarın romanıdır?|Jack London|Mark Twain|Victor Hugo|Charles Dickens
1115|7|E|Hangi roman Fransızca yazılmamıştır?|Simyacı|Madame Bovary|Goriot Baba|Sefiller
1116|7|C|Hangi göl Isparta’dadır?|Eğirdir|Sapanca|İznik|Manyas
1117|7|C|Hem Akdeniz’e hem Atlas Okyanusu’na kıyısı olan ülke hangisidir?|Fas|Cezayir|Tunus|Portekiz
1118|7|E|“Yozlaşmadan Uzlaşmak”ın yazarı olan tıp profesörü ve şair kimdir?|Hüsrev Hatemi|Cahit Zarifoğlu|Sezai Karakoç|Nuri Pakdil
1119|7|E|“Üzülmedim Diyemem” şiiri kimindir?|İbrahim Tenekeci|Cemal Süreya|Hüseyin Atlansoy|Ahmet Muhip Dıranas
1120|7|E|“Tercüman-ı Ahval Mukaddimesi”nin yazarı kimdir?|Şinasi|Ziya Paşa|Namık Kemal|Ahmet Mithat Efendi
1121|7|T|Hangi olay 20. yüzyıldadır?|Trablusgarp Savaşı|II. Viyana Kuşatması|Köprülüler Devri|Rodos’un Fethi
1122|7|E|“Altın Işık” kimin eseridir?|Ziya Gökalp|Ömer Seyfettin|Refik Halit Karay|Mehmet Emin Yurdakul
1123|7|E|Urla doğumlu, 1963 Nobel Edebiyat Ödüllü şair kimdir?|Yorgo Seferis|Odisseas Elitis|Konstantinos Kavafis|Yannis Ritsos
1124|7|E|“Araba Sevdası”nın baş kahramanı kimdir?|Bihruz Bey|Felâtun Bey|Zebercet|Adnan Bey
1125|7|S|Grand Slam finallerinde 9 kez karşılaşan kardeşler kimlerdir?|Venus ve Serena Williams|Karolina ve Kristyna Pliskova|Marat Safin ve Dinara Safina|Bob ve Mike Bryan
1126|7|E|“Ölü Canlar”ın yazarı kimdir?|Gogol|Çehov|Tolstoy|Turgenyev
1127|7|D|Gür ve sesli akan suya ne denir?|Horhor|Fırfır|Çarçar|Pırpır
1128|7|F|“Moonstruck” (Ay Çarpması) ile Oscar alan şarkıcı oyuncu kimdir?|Cher|Madonna|Barbra Streisand|Liza Minnelli
1129|7|E|“Ve kuşlar da kaderle uçar” dizesi hangi şairindir?|Cahit Zarifoğlu|Edip Cansever|Ahmet Haşim|Orhan Veli Kanık
1130|7|E|“Ramazan Sohbetleri” kimin eseridir?|Ahmet Rasim|Refik Halit Karay|Necip Fazıl Kısakürek|Yakup Kadri Karaosmanoğlu
1131|7|E|“Yürek Dede ile Padişah”ın yazarı kimdir?|Cahit Zarifoğlu|Kemalettin Tuğcu|Ömer Seyfettin|Yusuf Atılgan
1132|7|E|“Çok Yaşasın Sayılar” kimin kitabıdır?|İlhan Berk|Edip Cansever|Melih Cevdet Anday|Oktay Rifat
1133|7|F|“Yağmur Adam”da Dustin Hoffman’ın oynadığı karakter kimdir?|Raymond Babbitt|Marty McFly|Forrest Gump|Tyler Durden
1134|7|F|“Ekmek Teknesi”nde Nusret Baba’yı kim oynamıştır?|Savaş Dinçel|Şevket Altuğ|Erdal Özyağcılar|Kadir İnanır
1135|7|C|Narman’daki kırmızı peri bacaları hangi ilimizdedir?|Erzurum|Nevşehir|Kars|Sivas
1136|7|D|“Tek başına oturmak” anlamındaki deyimde hangi kuş geçer?|Guguk|Karga|Serçe|Leylek
1137|7|E|Ömer Seyfettin’in kahramanı Kezban olan hikâyesi hangisidir?|Yalnız Efe|Diyet|Kaşağı|Pembe İncili Kaftan
1138|7|C|İndira Gandhi Havalimanı hangi ülkededir?|Hindistan|Pakistan|Nepal|Sri Lanka
1139|7|F|“Doctor Who”daki zaman makinesinin adı nedir?|TARDIS|KITT|DeLorean|R2-D2
1140|7|C|Hangi ülkenin başkentinin ilk harfi “B” olunca “başkent” sözcüğü çıkar?|Özbekistan|Afganistan|Kırgızistan|Pakistan
1141|8|X|Türkiye’de askerlik için boyun en az kaç santimetre olması gerekir?|150|140|155|160
1142|8|X|İstanbul Boğazı’ndaki üç köprünün ana açıklıkları toplam kaç metredir?|3572|2572|4572|5572
1143|8|F|Francis Ford Coppola hangi oyuncunun amcasıdır?|Nicolas Cage|Johnny Depp|Keanu Reeves|Tom Hanks
1144|8|S|Aynı takımda hem oyuncu hem teknik direktör olarak üst üste dört kez şampiyon olan kimdir?|Okan Buruk|Fatih Terim|Şenol Güneş|Alex Ferguson
1145|8|H|Hangisinin kalbi de beyni de yoktur?|Denizanası|Deniz ineği|Denizatı|Ahtapot
1146|8|G|Beynin kuru ağırlığında en çok hangisi bulunur?|Yağ|Protein|Karbonhidrat|Mineral
1147|8|D|Hızla büyüyen yerleşim yerine ne denir?|Mantar kent|Göç kent|Gölge kent|Uydu ilçe
1148|8|D|Kaç ilimizin adında iki ünlü yan yana gelir?|4|1|2|6
1149|8|K|İsrail’in katılımı nedeniyle 2026 Eurovision’a katılmayan ülkelerden biri hangisidir?|İrlanda|İsveç|İtalya|Fransa
1150|8|X|Karısından uzaklaşıp hapse girmek için banka soyan Amerikalıya ne ceza verilmiştir?|Ev hapsi|Üç yıl hapis|Sürgün|Hiç ceza verilmemiştir
1151|8|C|Mısır, Rusya, Kazakistan ve Türkiye’nin ortak özelliği nedir?|İki kıtada toprağı olması|Bayrağında yıldız olması|Güney Yarım Küre’de olması|Okyanusa kıyısı olması
1152|8|H|Bir araştırmaya göre şehirdeki hangi hayvanlar kadınlardan daha çok kaçar?|Kuşlar|Kediler|Sincaplar|Köpekler
1153|8|S|Türkiye olimpiyatlarda güreşten sonra en çok hangi dalda altın almıştır?|Halterde|Boksta|Okçulukta|Judoda
1154|8|S|Hangi takım 2026 Dünya Kupası’na katılamamıştır?|İtalya|Curaçao|Fildişi Sahili|Yeşil Burun Adaları
1155|8|D|“Sirk” sözcüğünün kökeni ne anlama gelir?|Halka|Hayvan|Gizem|Oyun
1156|8|D|İl adlarımızın tamamında yalnızca bir kez geçen ünlü hangisidir?|Ö|Ü|U|O
1157|8|C|Uzun yaz günleri sayesinde dev sebzeler yetişen yer neresidir?|Alaska|Sahra|Antarktika|Karayipler
1158|8|X|Bir araştırmaya göre hangisi bir yıl sonra kadın çalışanların anne olma olasılığını artırır?|İş arkadaşının doğum yapması|Terfi almaları|Az izin kullanmaları|İş değiştirmeleri
1159|8|X|Türkiye’de acil çağrı numaraları hangi yıl 112’de birleşmiştir?|2021|2012|2016|2025
1160|8|X|Bir Nobel Ödülü en çok kaç kişi arasında paylaşılabilir?|3|2|4|5
1161|8|C|İstanbul’da yaşayan herkes İstanbul doğumlu olsaydı 2024’te nüfusu yaklaşık kaç milyon olurdu?|9|1|3|6
1162|8|G|Türkiye’de en yaygın kan grubu hangisidir?|A Rh+|0 Rh+|B Rh+|AB Rh+
1163|8|X|Ocak 2026’da yasak yerde sigara içmenin cezası kaç liraydı?|1764|764|3764|5764
1164|8|X|2026’da tekil gebelikte toplam analık izni kaç haftaydı?|24|12|16|20
1165|8|Y|Daday etli ekmeği hangi ilimize özgüdür?|Kastamonu|Konya|Sivas|Erzurum
1166|8|X|Princeton Üniversitesi 2026’da yapay zekâ nedeniyle neyi kaldırmıştır?|Gözetmensiz sınavı|Bitirme tezini|Ev ödevini|Yaz okulunu
1167|8|C|2025’te Silopi’de ölçülen Türkiye sıcaklık rekoru kaç derecedir?|50,5|46,5|48,5|54,5
1168|8|C|Türkiye nüfusunun yaklaşık yüzde kaçı İstanbul’da yaşar?|18|8|13|28
1169|8|D|“Yaygınlaşmış yanlış, doğrusundan yeğdir” anlamındaki söz hangisiyle başlar?|Galat-ı meşhur|Hüsn-ü talil|Mecaz-ı mürsel|Sehl-i mümteni
1170|8|E|“Bülbülü Öldürmek”teki Scout Finch kimdir?|Küçük bir kız|Bir bülbül|Yaşlı bir hâkim|Bir köpek
1171|8|X|Hangi ülkede erkekler genellikle maaşını eşine verip harçlık alır?|Japonya|Rusya|Meksika|Etiyopya
1172|9|D|Aşırı yüklenmiş taşıt için sözlükteki benzetme hangisidir?|Pazar kayığı gibi|Panayır kamyonu gibi|Çarşı kağnısı gibi|Bayram treni gibi
1173|9|C|Adı 45 harfli Chargoggagogg… Gölü hangi ülkededir?|ABD|Kenya|Moğolistan|Finlandiya
1174|9|D|En uzun ve en kısa il adlarımız arasında kaç harf fark vardır?|11|8|9|10
1175|9|N|Apollo 11’in bilgisayarının belleği yaklaşık kaçtı?|78 KB|78 MB|78 GB|7 MB
1176|9|N|Radyodaki “FM” neyin kısaltmasıdır?|Frekans modülasyonu|Fonetik mesaj|Fiziksel manyetizma|Frekans mesafesi
1177|9|H|43 yaşında ölen dünyanın en yaşlı örümceğini ne öldürmüştür?|Yaban arısı|Güneş|Bir kuş|Bir araba
1178|9|D|“Terziye dinlen demişler, …” atasözü nasıl biter?|ayağa kalkmış|uykuya dalmış|iğneyi atmış|eve gitmiş
1179|9|N|12’si yüzeyde yürüyen, Ay’a giden toplam kaç astronot vardır?|24|12|18|36
1180|9|C|Portekizceyi en az kişinin konuştuğu ülke hangisidir?|Portekiz|Brezilya|Angola|Mozambik
1181|9|X|Suudi Arabistan Avustralya’dan hangisini almaz?|Muz|Kum|Deve|Arpa
1182|9|T|V. Murad tahtta yaklaşık ne kadar kalmıştır?|3 ay|3 gün|3 hafta|1 yıl
1183|9|D|“İlkbahar”ın Azerbaycan Türkçesindeki karşılığı hangisidir?|Yaz|Güz|Kış|Yay
1184|9|N|Uzayda hangisini yapmak neredeyse imkânsızdır?|Geğirmek|Hapşırmak|Öksürmek|Esnemek
1185|9|G|Yalnızca ayakta duran bir yetişkin saatte yaklaşık kaç kalori yakar?|100|1|10|500
1186|9|T|Vahşi Batı’daki kovboyların yaklaşık yüzde kaçı Afro-Amerikalıydı?|25|1|5|60
1187|9|D|TDK’ye göre hangisi ötekilerden farklı anlamdadır?|Basma kahve|Süzme kahve|Damla kahve|Filtre kahve
1188|9|C|TÜİK’in 2025 verilerine göre nüfusu 1 milyonu geçen kaç ilçemiz vardır?|1|0|3|5
1189|9|D|“Gelin altın taht getirmiş, …” atasözü nasıl biter?|çıkmış kendisi oturmuş|kaynana beğenmemiş|komşular kıskanmış|damat satmış
1190|9|F|SüngerBob hangi hayvan şubesindendir?|Süngerler|Yumuşakçalar|Eklem bacaklılar|Derisidikenliler
1191|9|K|Yeşilçam şarkılarının sesi Belkıs Özener kimin kardeşidir?|Gönül Yazar|Türkan Şoray|Emel Sayın|Nükhet Duru
1192|9|X|1 Mayıs hangi ülkede resmî tatil değildir?|Kanada|Çin|Meksika|Güney Afrika
1193|9|Y|Yağsız sütten yapılan tel peynirin adı nedir?|Civil|Tulum|Mihaliç|Ezine
1194|9|D|“Şebnem” ile eş anlamlı olan hangisidir?|Jale|Lale|Hale|Şule
1195|9|X|2024’te OECD’de çalışan başına en az çalışılan ülke hangisidir?|Almanya|İtalya|Yunanistan|Fransa
1196|9|S|2004’te Almanya’daki turnuvada kaybolan Sri Lanka hentbol takımının sırrı neydi?|Böyle bir takım hiç yoktu|Oyuncular voleybolcuydu|Oyuncular kaçırılmıştı|Hepsi kardeşti
1197|9|H|En uzun kulaklı eşek rekorunu kıran Hope’un kulağı yaklaşık kaç cm’dir?|40|20|25|60
1198|9|C|Kaç ilimizin denize kıyısı yoktur?|53|28|43|60
1199|10|S|JamesOn Curry NBA kariyeri boyunca ne kadar oynamıştır?|3,9 saniye|39 saniye|3,9 dakika|39 dakika
1200|10|B|Hangisi soğanlı bitki değildir?|Yasemin|Nergis|Sümbül|Kardelen
1201|10|S|Vitomir Maričić 2025’te su altında nefesini yaklaşık kaç dakika tutmuştur?|29|9|19|39
1202|10|G|Göz çukurundaki ince, küçük kemiğin adı nedir?|Gözyaşı kemiği|Örs kemiği|Elmacık kemiği|Çekiç kemiği
1203|10|C|En çok mavi bayraklı plaj hangi ilimizdedir?|Antalya|Muğla|İzmir|Çanakkale
1204|10|B|Evrende hangisi en az bulunur?|Tahta|Elmas|Altın|Gümüş
1205|10|X|2002’de 115 bin dolara satılan saç tutamı kimindi?|Elvis Presley|Marilyn Monroe|Albert Einstein|John Lennon
1206|10|F|Kemal Sunal’la hiç film çevirmeyen oyuncu kimdir?|Filiz Akın|Fatma Girik|Hülya Koçyiğit|Oya Aydoğan
1207|10|C|Merkezinin rakımı en düşük olan hangisidir?|Iğdır|Ağrı|Afyonkarahisar|Konya
1208|10|F|“Ceza” filminde Kadir İnanır’ın karşısında Alev’i kim oynamıştır?|Hale Soygazi|Gülşen Bubikoğlu|Filiz Akın|Türkan Şoray
1209|10|C|Güneyinde Akdeniz, kuzeyinde okyanus iklimi görülen şehir hangisidir?|İstanbul|Paris|Londra|Atina
1210|10|X|Hangi üniversite ötekilerden önce kurulmuştur?|ODTÜ|Hacettepe|Marmara|Galatasaray
1211|11|D|“İki kardeş savaşmış, …” atasözü nasıl biter?|ebleh buna inanmış|düşman sevinmiş|anaları ağlamış|komşu ayırmış
1212|11|D|“Dirayet” ne demektir?|Zekâ, kavrayış|Sabır|Cömertlik|Sakinlik
1213|11|H|Avustralya’daki bir yaban arısı türünün adı hangisidir?|Aha ha|Hi hi|Ho ho|Ki ki
1214|11|C|Avustralya’da Prenses Kraliyet Limanı’na giriş kanalına kimin adı verilmiştir?|Atatürk’ün|Churchill’in|Kral Edward’ın|Kaptan Cook’un
1215|11|X|Birleşmiş Milletler “Turkey” yerine “Türkiye” adını hangi yıl kabul etmiştir?|2022|2016|2019|2024
1216|12|S|1910’da çıkan ilk Osmanlı spor gazetesinin adı nedir?|Futbol|Güreş|Tenis|Cirit
1217|6|D|“Bakımından” anlamındaki sözcüğün doğru yazımı hangisidir?|İtibarıyla|İtibariyle|İtibâriyle|İtibarı ile
1218|1|Y|Şekersiz Türk kahvesi isteyen ne der?|Sade olsun|Orta olsun|Çok şekerli olsun|Az şekerli olsun
1219|1|D|Birini çok övmek için onu nereye çıkarırız?|Göklere|Çatıya|Balkona|Sahneye
1220|1|D|Sorumluluk alan kişi neyini taşın altına koyar?|Elini|Gözünü|Burnunu|Çenesini
1221|1|D|Çok cesur kişinin gözü ne renktir?|Kara|Sarı|Pembe|Mor
1222|1|X|Çamaşır makinelerinin bir çeşidi hangisidir?|Kurutmalı|Kavurmalı|Haşlamalı|Kızartmalı
1223|1|D|“Umurumda değil” diyen kişi ne demek ister?|Beni ilgilendirmiyor|Çok merak ediyorum|Çok üzülüyorum|Çok önemsiyorum
1224|1|D|Neşeli kişi nasıldır?|Keyifli|Huysuz|Asabi|Sıkkın
1225|1|D|Kötü söz söyleyen çocuğun ağzına ne sürüleceği söylenir?|Biber|Bal|Reçel|Krema
1226|1|X|Dalgıç nerede çalışır?|Su altında|Dağ zirvesinde|Buz pistinde|Çöl ortasında
1227|1|D|Zamanın su gibi akması ne demektir?|Çabuk geçmesi|Yavaş geçmesi|Durması|Geri gitmesi
1228|1|X|Şehirler arası otobüs nereden kalkar?|Otogardan|Eczaneden|Kütüphaneden|Limandan
1229|1|D|“Sona kalan …” atasözü nasıl biter?|dona kalır|yola çıkar|öne geçer|eve döner
1230|1|X|Bir çocuğun ebeveyni kimlerdir?|Anne ve babası|Teyze ve dayısı|Hala ve amcası|Yenge ve eniştesi
1231|1|D|Çok âşık olan kişi nasıl âşıktır?|Sırılsıklam|Kupkuru|Yarım yamalak|Üstünkörü
1232|1|D|“Yüzdük yüzdük, … geldik” sözünde nereye gelinir?|kuyruğuna|kulağına|burnuna|sırtına
1233|1|N|Teleskopla ne gözlemlenir?|Yıldızlar|Bakteriler|Balıklar|Karıncalar
1234|1|Y|Ciğer kebabı ve şalgamıyla ünlü şehrimiz hangisidir?|Adana|Rize|Sinop|Edirne
1235|1|D|Kötü duruma düşen kişi neyi yutar?|Hapı|Sakızı|Lokmayı|Çekirdeği
1236|1|X|Kargodan hangi bilgilendirme mesajı gelir?|Siparişiniz yola çıktı|Siparişiniz uyudu|Siparişiniz acıktı|Siparişiniz küstü
1237|1|D|İyi niyetli kişinin nesi temizdir?|Kalbi|Dirseği|Topuğu|Dizi
1238|1|B|Besinlerin sindirimi nerede başlar?|Ağızda|Midede|Kalın bağırsakta|Karaciğerde
1239|1|D|“Çıt çıkmıyor” denen yer nasıldır?|Sessiz|Gürültülü|Kalabalık|Hareketli
1240|1|D|“Lafı ağzında geveleme” ne demektir?|Açıkça söyle|Hızlı ye|Sessiz ol|Sonra anlat
1241|1|X|Akşam karşılaşan kişiler birbirine ne der?|İyi akşamlar|Günaydın|İyi sabahlar|Tünaydın
1242|1|G|Hangisi bir kan grubudur?|0 Rh pozitif|C Rh pozitif|D Rh negatif|K Rh negatif
1243|1|X|Düğünde geline ve damada ne takılır?|Altın|Rozet|Madalya|Kravat iğnesi
1244|1|X|Ünlü birini gören hayranı genellikle ne ister?|Fotoğraf çektirmek|Kitap satmak|Araba yıkamak|Ders vermek
1245|1|X|Pazarda “Canlı canlı!” diye bağıran ne satar?|Balık|Perde|Tencere|Çorap
1246|1|Y|Menüde “soğuk” başlığıyla sunulan nedir?|Başlangıçlar|Çorbalar|Izgaralar|Kebaplar
1247|1|Y|Patatesin dondurulmuş hâlde satılan bir kesimi hangisidir?|Elma dilim|Kavun dilim|Üzüm dilim|Kiraz dilim
1248|1|D|Hiçbir şeyi dert etmeyen kişi gününü ne eder?|Gün|Ay|Yıl|Hafta
1249|1|D|Çok yiğit kişi nasıl yüreklidir?|Aslan|Tavşan|Kuzu|Tavuk
1250|1|X|Raylar üzerinde giden taşıt hangisidir?|Tren|Uçak|Vapur|Kamyon
1251|1|X|“Deniz manzaralı, önü kapanmaz” ilanında ne satılır?|Ev|Telefon|Bisiklet|Buzdolabı
1252|1|X|Her ayın ilk günü ayın kaçıdır?|1’i|2’si|3’ü|10’u
1253|1|X|Servis araçlarının arkasında ne yazar?|Hatalıysam ara|Açsam ara|Uykum varsa ara|Üşürsem ara
1254|1|Y|Ayran ya da şalgam en çok neyin yanında içilir?|Kebabın|Pastanın|Dondurmanın|Baklavanın
1255|1|D|“Hayran kaldım” ne demektir?|Çok beğendim|Çok kızdım|Utandım|Kararsız kaldım
1256|1|Y|Fırın sütlaç genellikle neyde pişirilir?|Güveçte|Sürahide|Bardakta|Tavada
1257|1|B|Kışın çoğu yaprağını döken nedir?|Ağaç|Bulut|Kaya|Yıldız
1258|1|D|Aynı işi yapan kişiler birbirinin nesidir?|Meslektaşı|Hemşehrisi|Akranı|Adaşı
1259|1|K|“Küçük kurbağa” şarkısında kurbağa nasıl ses çıkarır?|Kuvak vak vak|Miyav miyav|Gıdak gıdak|Hav hav
1260|1|X|İlkbahar ile sonbahar arasında hangi mevsim vardır?|Yaz|Kış|Güz|Bahar
1261|1|E|Masalların sonunda kahramanlar nasıl yaşar?|Mutlu|Küs|Dargın|Yalnız
1262|1|D|Atasözüne göre aklın yolu kaçtır?|Bir|İki|Beş|Bin
1263|1|Y|“Dürüme marul ve göbek koyayım mı?” diyen kimdir?|Çiğ köfteci|Kuyumcu|Berber|Eczacı
1264|1|D|“Seyrek” neyin tersidir?|Sıkın|Uzunun|Eskinin|Soğuğun
1265|1|X|Evlilik teklifinde genellikle ne verilir?|Yüzük|Şemsiye|Eldiven|Defter
1266|1|S|Basketbolda potadan ne geçirilir?|Top|Disk|Cirit|Raket
1267|1|Y|Çin restoranında hangisi bulunmaz?|Bici bici|Pekin ördeği|Çin böreği|Noodle
1268|1|X|Pastel boya en çok hangi derste kullanılır?|Görsel sanatlar|Matematik|Türkçe|Beden eğitimi
1269|1|X|Evlerde çerçevelenip duvara ne asılır?|Aile fotoğrafı|Fatura|Alışveriş fişi|Reçete
1270|1|X|Magazin haberleri kimler hakkındadır?|Ünlüler|Balıklar|Gezegenler|Köprüler
1271|1|D|“Hoş geldiniz” sözüne ne cevap verilir?|Hoş bulduk|Güle güle|Geçmiş olsun|Kolay gelsin
1272|1|D|Bir dili biraz bilen kişi o dilde neyini anlatabilir?|Derdini|Doktora tezini|Anayasayı|Felsefeyi
1273|1|X|Uçakta denize iniş için ne giyilir?|Can yeleği|Palto|Kravat|Önlük
1274|1|D|“Lafladık” diyen kişi ne yapmıştır?|Sohbet etmiştir|Yemek pişirmiştir|Uyumuştur|Koşmuştur
1275|1|X|Uçakta kabin basıncı düşünce ne açılır?|Oksijen maskeleri|Yemek servisi|Pencereler|Valizler
1276|1|Y|Markette maden suyu hangi reyondadır?|İçecek|Temizlik|Kırtasiye|Giyim
1277|1|X|Dün cumartesiyse bugün günlerden nedir?|Pazar|Pazartesi|Cuma|Salı
1278|1|D|“Dışa dönük” kişi nasıldır?|Sosyal|Çekingen|İçine kapanık|Yalnız
1279|1|X|“Memnun kalmazsanız …” sloganı nasıl biter?|paranız iade|canınız sağ olsun|yenisini alın|bize kızmayın
1280|1|X|Ameliyatı kim yapar?|Cerrah|Barista|Nikâh memuru|Mimar
1281|1|X|Hangi adda bir saat vardır?|Guguklu|Miyavlı|Kuzulu|Horozlu
1282|1|D|“Ferah” yer nasıldır?|Geniş ve havadar|Dar ve basık|Karanlık|Rutubetli
1283|1|X|Cam bardak ve porselen tabak nereden alınır?|Züccaciyeden|Kasaptan|Eczaneden|Fırından
1284|1|D|Çok saydığımız kişinin yeri neremizin üstündedir?|Başımızın|Dizimizin|Omzumuzun|Elimizin
1285|2|D|“İddialı” kişi nasıldır?|Kendine güvenir|Kendinden kuşkuludur|Sorumluluktan kaçar|Çekingendir
1286|2|X|Etikette üstü çarpılı ütü ne demektir?|Ütülemeyiniz|Yıkamayınız|Kurutmayınız|Sıkmayınız
1287|2|X|Saklambaçta arkadaşlarını arayan kişiye ne denir?|Ebe|Kaleci|Hakem|Kaptan
1288|2|X|Şoför aracı neyle yönlendirir?|Direksiyonla|Kornayla|Silecekle|Farla
1289|2|E|“Sıra sıra odalar, birbirini kovalar” sözü nedir?|Bilmece|Atasözü|Deyim|Ninni
1290|2|Y|Lahmacunun üstüne ne sıkılır?|Limon|Portakal|Nar|Elma
1291|2|X|“Bot” ne tür bir giyecektir?|Ayakkabı|Eldiven|Şapka|Atkı
1292|2|D|“How can I go to Taksim?” cümlesi hangi dildedir?|İngilizce|Fransızca|Almanca|İtalyanca
1293|2|S|“Kademe hatası” sözü nerede duyulur?|Futbol programında|Hava durumunda|Yemek programında|Çizgi filmde
1294|2|G|Yüz temizleme ürünü cilde nasıl uygulanmalıdır?|Nazikçe|Sertçe|Hoyratça|Bastırarak
1295|2|E|Baloda prens Külkedisi’ni neye davet eder?|Dansa|Yemek pişirmeye|Satranca|Balık tutmaya
1296|2|C|Ülkemiz kaç coğrafi bölgeye ayrılır?|7|5|9|11
1297|2|X|Şampuan hangisini yapacağını söylemez?|Saçı döker|Kepeği önler|Saçı onarır|Saçı nemlendirir
1298|2|X|Düğünde bekâr arkadaşların adları nereye yazılır?|Gelinin ayakkabısının altına|Damadın ceketine|Pastanın üstüne|Davetiyeye
1299|2|D|“Minnacık” ne demektir?|Çok küçük|Çok büyük|Çok eski|Çok yeni
1300|2|Y|Çayla ya da ayranla yenen sokak yiyeceği hangisidir?|Simit|Mercimek çorbası|Pilav üstü döner|Aşure
1301|2|D|“Tutuk” kişi nasıldır?|Durgun ve çekingen|Atik|Haşarı|Coşkulu
1302|2|G|Yetişkinlere günde 7-8 saat ne yapması önerilir?|Uyuması|Koşması|Yemesi|Okuması
1303|2|N|Pil ömrüne en çok hangisini alırken bakılır?|Cep telefonuna|Terliğe|Şemsiyeye|Tencereye
1304|2|M|Hangisi bir matematik konusudur?|Tam sayılar|Ses olayları|Yer şekilleri|Hâl ekleri
1305|2|D|“Onu dünyalara değişmem” ne demektir?|Çok seviyorum|Hiç sevmiyorum|Tanımıyorum|Unuttum
1306|2|H|Kümeste hangi hayvan beslenir?|Tavuk|Koyun|İnek|At
1307|2|X|Bileğe ne takılır?|Kol saati|Kolye|Küpe|Taç
1308|2|X|Klişeye göre hayallerdeki evin panjuru ne renktir?|Pembe|Siyah|Gri|Kahverengi
1309|2|D|“Minicik doğar, sütle doyar” bilmecesinin cevabı nedir?|Bebek|Tırtıl|Civciv|Balık
1310|2|D|Bir işte uzun süre kalamayan kişi ne tutturamamıştır?|Dikiş|Düğme|Maya|Nota
1311|2|D|“Kıdemli” kişi nasıldır?|Eski ve deneyimli|Yeni ve acemi|Genç ve hızlı|Kararsız
1312|2|X|Turuncu, yeşil ve mor nedir?|Renk|Rakam|Mevsim|Meyve
1313|2|X|Kapalı otoparka genellikle hangi araçlar alınmaz?|LPG’li|Dizel|Beyaz|İki kapılı
1314|2|X|B sınıfı sürücü belgesi için kaç yaş doldurulmalıdır?|18|16|21|25
1315|2|S|Stadyumda en çok hangi karşılaşma yapılır?|Futbol|Satranç|Bilardo|Masa tenisi
1316|2|Y|Ayran, limonata ve gazoz menüde nerede yazar?|Soğuk içeceklerde|Tatlılarda|Çorbalarda|Salatalarda
1317|2|D|Dağılmadan yarılan bardak ne olmuştur?|Çatlamıştır|Erimiştir|Solmuştur|Paslanmıştır
1318|2|X|“WC” tabelası neyi gösterir?|Tuvaleti|Çıkışı|Asansörü|Otoparkı
1319|2|N|Daktilo nedir?|Yazı makinesi|Dikiş makinesi|Tıraş makinesi|Kahve makinesi
1320|2|S|Kazanması beklenen takıma ne denir?|Favori|Amatör|Yedek|Misafir
1321|2|D|Çok sıcak hava için hangisi söylenir?|Kavurucu|Dondurucu|Serinletici|Ayaz
1322|2|K|Keman, gitar ve davul nedir?|Müzik aleti|Element|Ülke|Mutfak eşyası
1323|2|K|Müziğe el çırparak eşlik eden ne tutar?|Tempo|Yas|Nöbet|Oruç
1324|2|Y|Kakaolu fındık kreması en çok neyin üstüne sürülür?|Ekmeğin|Salatanın|Pilavın|Köftenin
1325|2|Y|Yumurta kutusunda hangisi yazabilir?|Gezen tavuk|Uçan tavuk|Yüzen tavuk|Koşan tavuk
1326|2|D|Ucuz mal satan pazarcı “… malları bunlar” derken ne der?|Batan geminin|Kalkan trenin|Uçan balonun|Duran saatin
1327|2|T|Lidyalılar neyi icat etmiştir?|Parayı|Matbaayı|Barutu|Pusulayı
1328|2|K|“Yeni teklisini çıkardı” haberi kimle ilgilidir?|Şarkıcıyla|Aşçıyla|Hakemle|Mimarla
1329|2|Y|Tam buğday ve çavdar çeşitleri olan nedir?|Ekmek|Peynir|Zeytin|Bal
1330|2|X|Su altında giden taşıt hangisidir?|Denizaltı|Yelkenli|Sal|Kayık
1331|2|X|“Test mi, klasik mi?” sorusu ne hakkındadır?|Sınav|Yemek|Hava|Yol
1332|2|H|Karadul nedir?|Örümcek|Kuş|Balık|Kelebek
1333|2|D|Üzüntüyü artırmak anlamındaki deyimde ne ekilir?|Tuz biber|Şeker|Nane limon|Un
1334|2|X|“Önüm arkam sağım solum …” sözü nasıl biter?|sobe|kale|pas|durak
1335|2|D|“Ortama ayak uydurmak” ne demektir?|Uyum sağlamak|Dans etmek|Ayrılmak|Karşı çıkmak
1336|2|F|Mavi renkli çizgi film kahramanı hangisidir?|Şirin Baba|Garfield|Pembe Panter|Tweety
1337|2|X|Otobüste şoför yolculardan nereye ilerlemelerini ister?|Arka taraftaki boşluklara|Ön kapıya|Şoför koltuğuna|Tavana
1338|2|B|Su kaynayınca neye dönüşür?|Buhara|Buza|Kara|Doluya
1339|2|D|“Gözüme girdin” ne demektir?|Sevgimi kazandın|Beni kızdırdın|Beni kör ettin|Beni unuttun
1340|2|H|İp yumağıyla oynamayı seven evcil hayvan hangisidir?|Kedi|Balık|Kaplumbağa|Kanarya
1341|2|X|İnsanın nesi her yıl değişir?|Yaşı|Doğum yeri|Kan grubu|Göz rengi
1342|2|X|“Nereye koyduysan oradadır” sözü kime söylenir?|Eşyasını arayana|Yemek yiyene|Uyuyana|Şarkı söyleyene
1343|2|D|“Nasılsın?” sorusuna “Koşturuyoruz” diyen ne anlatır?|Çok meşgul olduğunu|Dinlendiğini|Tatilde olduğunu|Hasta olduğunu
1344|2|H|Kediler kışın en çok nerede uyur?|Kaloriferin üstünde|Buzdolabında|Balkonda|Avizede
1345|2|D|“Popüler” ne demektir?|Çok tanınan|Çok eski|Çok pahalı|Çok küçük
1346|2|E|“Komşu komşu” tekerlemesinde balta nereye düşer?|Suya|Kuyuya|Çukura|Çatıya
1347|2|D|İş ilanlarında adaylardan ne odaklı olmaları istenir?|Çözüm|Sorun|Bahane|Mazeret
1348|2|X|Karada giden taşıt hangisidir?|Metrobüs|Vapur|Tekne|Jet ski
1349|2|S|Pinpon topuyla ne oynanır?|Masa tenisi|Hentbol|Golf|Bilardo
1350|2|M|Hangi yıl 2030’lardadır?|2034|2024|2013|2043
1351|2|S|Hangi top şişirilmez?|Bilardo topu|Futbol topu|Voleybol topu|Basketbol topu
1352|3|X|Şezlong nedir?|Uzanılan taşınabilir koltuk|Üflemeli çalgı|Ölçü aleti|Aydınlatma aracı
1353|3|D|İştahla ve gürültülü yemek nasıl yenir?|Hapır hupur|Horul horul|Fokur fokur|Kıpır kıpır
1354|3|D|Hiç ses çıkarmayan kişi ne olmuştur?|Suspus|Tuzbuz|Kasvet|Hercümerç
1355|3|D|“Kır saçlı” sözündeki kır ne renktir?|Beyazla karışık siyah|Koyu kırmızı|Altın sarısı|Koyu kahve
1356|3|X|Smokin takımında hangisi bulunur?|Ceket|Şort|Terlik|Atlet
1357|3|D|30 Ağustos’ta doğan çocuklara sık verilen ad hangisidir?|Zafer|Bahar|Ramazan|Yılmaz
1358|3|Y|Cappuccino nedir?|Kahve|Çay|Şerbet|Meyve suyu
1359|3|D|Telleri ayrılmış kumaş ne olmuştur?|Tiftik tiftik|Akın akın|Cıvıl cıvıl|Zangır zangır
1360|3|D|Yenilgiyi kabul eden kişi ne der?|Pes|Aferin|Haydi|Buyur
1361|3|Y|Spagetti nedir?|Çubuk makarna|Pirinç pilavı|Peynirli börek|Sütlü tatlı
1362|3|X|Akşamdan gün ağarana kadar süren zamana ne denir?|Gece|Öğle|İkindi|Kuşluk
1363|3|X|Tırmığı en çok kim kullanır?|Bahçıvan|Berber|Terzi|Kuyumcu
1364|3|Y|Kastamonu’nun Taşköprü ilçesi neyiyle ünlüdür?|Sarımsağıyla|Kayısısıyla|Muzuyla|Fıstığıyla
1365|3|K|Rengin koyuluk ya da açıklık derecesine ne denir?|Ton|Gam|Kalıp|Desen
1366|3|X|Balyaj nereye yapılır?|Saça|Tırnağa|Kaşa|Dişe
1367|3|D|Pişmanlık bildiren ünlem hangisidir?|Tüh|Oley|Yaşasın|Bravo
1368|3|S|Polo hangi hayvanın üstünde oynanır?|Atın|Devenin|Filin|Eşeğin
1369|3|D|Bir işi bitirmek mecazen neyi koymaktır?|Noktayı|Virgülü|Ünlemi|Parantezi
1370|3|D|Güneşin altında yatmaya ne banyosu denir?|Güneş|Ay|Yıldız|Rüzgâr
1371|3|X|“Beyazdır kâğıt değil, havada gezer uçak değil” bilmecesinin cevabı nedir?|Bulut|Güneş|Kar küresi|Martı
1372|3|D|Büyüklük taslayan kişi ne gibi kabarır?|Hindi|Ördek|Serçe|Keklik
1373|3|G|Hangisi yaşam boyu değişmez?|Kan grubu|Boy|Ağırlık|Saç rengi
1374|3|F|Işık şefi ve boom operatörü nerede çalışır?|Film setinde|Fırında|Ameliyathanede|Tersanede
1375|3|E|Attila İlhan’ın şiiri hangisidir?|Ben Sana Mecburum|Otuz Beş Yaş|Kaldırımlar|Sessiz Gemi
1376|3|B|Hangisi gezegen değildir?|Güneş|Jüpiter|Merkür|Mars
1377|3|D|“Camekân” ne demektir?|Vitrin|Ayna|Sürahi|Gözlük
1378|3|S|Futbol hakemi maçta hangisini taşımaz?|Güneş gözlüğü|Düdük|Sarı kart|Kol saati
1379|3|F|Heidi, Şeker Kız Candy ve Ay Savaşçısı nedir?|Çizgi film|Belgesel|Yarışma|Müzik grubu
1380|3|C|Türkiye’de kaç il vardır?|81|67|77|91
1381|3|D|Hangisi “asla” anlamına gelmez?|Herhâlde|Katiyen|Zinhar|Hiçbir zaman
1382|3|C|Hangisinin nüfusu en azdır?|Tuzla|İstanbul|Marmara Bölgesi|Türkiye
1383|3|D|“Sen giderken ben …” sözü nasıl biter?|geliyordum|uyuyordum|gülüyordum|bekliyordum
1384|3|D|“Start vermek” ne demektir?|Başlatmak|Bitirmek|Ertelemek|Ara vermek
1385|3|D|Hafif ve sürekli kımıldamaya ne denir?|Kıpırtı|Fısıltı|Mırıltı|Cıvıltı
1386|3|X|Yatağın üstüne ne serilir?|Çarşaf|Korniş|Güğüm|Galoş
1387|3|D|“Yuvarlak taneler hâlinde” anlamındaki ikileme hangisidir?|Boncuk boncuk|Şıkır şıkır|Kıtır kıtır|Tıkır tıkır
1388|3|S|Berabere biten maçta takımlar neyi paylaşır?|Puanları|Topları|Formaları|Kupaları
1389|3|X|Oto çekicilerin arkasındaki esprili yazı hangisidir?|Gülümse, çekiyorum|Bekle, kesiyorum|Dur, yazıyorum|Sus, dinliyorum
1390|3|F|Jodie Foster ve Anthony Hopkins’in Oscarlı filmi hangisidir?|Kuzuların Sessizliği|Titanik|Yeşil Yol|Akıl Oyunları
1391|3|D|Kolay işten kaçana “… mi dökülür?” diye ne sorulur?|İncilerin|Saçların|Yaprakların|Dişlerin
1392|3|X|Hangisi pantolon paçası değildir?|Hâkim|İspanyol|Boru|Dar
1393|3|S|Topu ayakla sertçe kaleye göndermeye ne denir?|Şut|Smaç|Manşet|Blok
1394|3|G|Soluk borusu havayı nereye iletir?|Akciğere|Mideye|Böbreğe|Karaciğere
1395|3|Y|Hangisi peynir çeşididir?|Küflü|Paslı|Tozlu|Killi
1396|3|D|İşinden kendi isteğiyle ayrılan kişi ne etmiştir?|İstifa|Terfi|Tayin|Mesai
1397|3|G|Hangisi elde ya da ayakta bulunan bir kemiktir?|Tarak|Makas|Törpü|Ustura
1398|3|M|25, 5’in nesidir?|Karesi|Küpü|Yarısı|Karekökü
1399|3|Y|“Bitter” nedir?|Acı çikolata|Beyaz peynir|Sert kahve|Tuzlu bisküvi
1400|3|M|Hangisi geometri gereci değildir?|Cımbız|Pergel|İletki|Gönye
1401|3|Y|Yoğurt yapmak için süte maya koymaya ne denir?|Yoğurt çalmak|Yoğurt dökmek|Yoğurt örmek|Yoğurt sermek
1402|3|D|“Aşırı düşkünlük” anlamına gelen hangisidir?|Tutku|Sitem|Şüphe|Telaş
1403|3|M|20’li yaşlarına veda eden kişi kaçına girer?|30|40|50|29
1404|3|X|Süresi en kısa yükseköğretim programı hangisidir?|Ön lisans|Lisans|Lisans + yüksek lisans|Lisans + doktora
1405|3|C|Kızılırmak’ın çevresinden dolandığı esprisi hangi ilimiz için yapılır?|Yozgat|Muğla|Edirne|Rize
1406|3|Y|“Donut” nedir?|Halka biçiminde tatlı çörek|Acılı çorba|Balık salatası|Sebze yemeği
1407|3|G|Şekerli ve koyu kıvamlı sıvı ilaca ne denir?|Şurup|Draje|Merhem|Pastil
1408|3|X|İnce kabukları soymaya yarayan mutfak aletinin adı nedir?|Soyacak|Açacak|Sıkacak|Çırpacak
1409|3|X|Otogardan hangi taşıta binilir?|Otobüse|Uçağa|Gemiye|Trene
1410|3|N|Kablosuz, optik ve lazer çeşitleri olan nedir?|Bilgisayar faresi|Kol düğmesi|Ütü masası|Cetvel
1411|3|D|“Flu” ne demektir?|Net olmayan|Çok parlak|Çok renkli|Simsiyah
1412|3|D|Odun ve kömürün ortak adı nedir?|Yakacak|Giyecek|Yiyecek|İçecek
1413|3|D|“İmtihan” ne demektir?|Sınav|Okul|Ödev|Karne
1414|4|X|Üniversite sınavının sosyal bilimler testinde hangisi vardır?|Felsefe|Fizik|Kimya|Biyoloji
1415|4|D|TDK’ye göre “kişiliği oluşturan temel öge” anlamındaki zamir hangisidir?|Ben|Sen|O|Siz
1416|4|D|Kuşku ve kararsızlık anlamına gelen hangisidir?|İkircik|Tomurcuk|Kıvılcım|Kılçık
1417|4|M|İki basamaklı bir sayının rakamları toplamı en çok kaç olabilir?|18|19|20|99
1418|4|X|Paçaları diz üstünde olan pantolona ne denir?|Şort|Tayt|Şalvar|Potur
1419|4|D|“İnsan” anlamına gelen hangisidir?|Beşer|Dörder|Üçer|Birer
1420|4|D|Hangisi doğru yazılmıştır?|Şezlong|Şezdlong|Sezlong|Şeslong
1421|4|E|“Şair-i Azam” diye anılan kimdir?|Abdülhak Hamit Tarhan|Namık Kemal|Ziya Paşa|Tevfik Fikret
1422|4|T|Paleolitik ve neolitik neyin adıdır?|Tarih öncesi çağların|Üçgenlerin|İklimlerin|Söz sanatlarının
1423|4|C|Adı hangi harfle başlayan ilimiz yoktur?|C|D|G|V
1424|4|K|“Limon küfü” ne rengidir?|Yeşil tonu|Kırmızı tonu|Mor tonu|Beyaz tonu
1425|4|M|“Kerrat cetveli” nedir?|Çarpım tablosu|Takvim|Nüfus cüzdanı|Harita
1426|4|F|Üç kişinin birbirine silah doğrulttuğu film sahnesine ne denir?|Meksika açmazı|Rus ruleti|Çin işkencesi|Meksika dalgası
1427|4|D|“Gelecekteki” anlamındaki sözcüğün doğru yazımı hangisidir?|Müstakbel|Mustakbel|Müstakpel|Müstagbel
1428|4|M|Metrenin onda biri hangisidir?|Desimetre|Santimetre|Milimetre|Dekametre
1429|4|D|Delice tavırlı, ölçüsüz kişiye ne denir?|Zirzop|Mazbut|Ağırbaşlı|Münzevi
1430|4|D|“Fena değil” anlamında hangisi söylenir?|Eh|Tüh|Vah|Of
1431|4|K|Türküye göre “eşkıya dünyaya … olmaz”?|hükümdar|misafir|yolcu|çoban
1432|4|S|100 metre koşan sprinter hangi dalda yarışır?|Atletizm|Halter|Okçuluk|Güreş
1433|4|S|Federer ve Nadal hangi sporla ünlüdür?|Tenis|Basketbol|Yüzme|Golf
1434|4|H|Keçinin erkeğine ne denir?|Teke|Koç|Boğa|Aygır
1435|4|G|Erken doğan bebekler nereye konur?|Kuvöze|Otoklava|Santrifüje|Sediyeye
1436|4|N|Saatlerde kullanılan küçük yassı pile ne denir?|Düğme pil|İğne pil|İplik pil|Boncuk pil
1437|4|D|“Balayı” ile aynı anlamdaki söz hangisidir?|Cicim ayı|Hasat ayı|Bal mevsimi|Üç aylar
1438|4|C|Hangi millî park Bursa’dadır?|Uludağ|Nemrut Dağı|Köprülü Kanyon|Beyşehir Gölü
1439|4|D|Zor ve masraflı şeye ne denir?|Külfetli|Afili|Alımlı|Cicili bicili
1440|4|X|Parfüm kokuları için hangisi kullanılır?|Odunsu|Demirsi|Camsı|Taşsı
1441|4|K|“Hercai” ve “Ateşteyim” hangi sanatçının şarkılarıdır?|Çelik|Tarkan|Mustafa Sandal|Rafet El Roman
1442|4|D|Hangi köyde sabah geç olur?|Horozu çok olanda|Tavuğu az olanda|Yokuşu dik olanda|Deresi kuruyanda
1443|4|D|“Deneme niteliğinde” anlamında hangisi kullanılır?|Pilot|Kaptan|Hostes|Makinist
1444|4|D|“Değer vermek” anlamına gelen hangisidir?|Paye vermek|Fasıla vermek|Mola vermek|Sebat etmek
1445|4|T|Hangi millî bayram 30 gün çeken bir aydadır?|23 Nisan|19 Mayıs|30 Ağustos|29 Ekim
1446|4|D|İşine aşırı düşkün kişiye ne denir?|İşkolik|İşgüzar|İşportacı|İşveren
1447|4|S|Sekiz kişilik yarışta en iyi derece hangisidir?|3.lük|4.lük|7.lik|8.lik
1448|4|S|İki ve üç sayılık atışlar hangi sporda vardır?|Basketbolda|Voleybolda|Teniste|Hentbolda
1449|4|Y|“Cızbız” ne çeşididir?|Köfte|Helva|Turşu|Mantı
1450|4|D|Kötümser kişiye ne denir?|Pesimist|Optimist|Pragmatist|Realist
1451|4|S|Hakem beyaz noktayı gösterirse ne olur?|Penaltı|Korner|Taç|Ofsayt
1452|4|K|Gökhan Semiz’in solisti olduğu grup hangisidir?|Grup Vitamin|Grup Gündoğarken|Ezginin Günlüğü|Yeni Türkü
1453|4|T|“Yavuz” hangi padişahın lakabıdır?|I. Selim|I. Bayezid|II. Mehmed|I. Süleyman
1454|4|M|Metrenin binde biri hangisidir?|Milimetre|Santimetre|Desimetre|Mikrometre
1455|4|M|Hangi işlemin sonucu en küçüktür?|−1 × 0|1 × 1|−2 × −1|−6 × −5
1456|4|S|Hangi sporcular yarışırken kask takar?|Formula 1 pilotları|Yağlı güreşçiler|Satranççılar|Basketbolcular
1457|4|C|“Müller” hangi ülkede en yaygın soyadıdır?|Almanya|Fransa|İtalya|İspanya
1458|4|X|Bebek taşımaya yarayan çantanın adı nedir?|Portbebe|Portföy|Portmanto|Portatif
1459|4|S|“Körfez” diye anılan takım hangisidir?|Kocaelispor|Sivasspor|Konyaspor|Ankaragücü
1460|5|X|Hallacın öteki adı nedir?|Atımcı|Tutumcu|Kalaycı|Sepetçi
1461|5|M|Alanı 100 m² olan karenin kenarına eşit kenarlı eşkenar üçgenin çevresi kaç metredir?|30|40|60|75
1462|5|X|Geminin su altında kalan bölümüne ne denir?|Karina|Kasara|Pruva|Borda
1463|5|M|14.15’te başlayıp bir buçuk saat süren toplantı kaçta biter?|15.45|15.30|16.00|16.15
1464|5|D|Hangisiyle “kesilmek” deyimi kurulmaz?|Zebra|Aslan|Kuzu|Bülbül
1465|5|K|Erhan Güleryüz’ün kurucusu olduğu grup hangisidir?|Ayna|Laçin|Kartel|Mavi Sakal
1466|5|S|“Berlin Panteri” hangi kalecinin lakabıdır?|Turgay Şeren|Rüştü Reçber|Şenol Güneş|Zoran Simović
1467|5|F|Ormanda 10 kaplan gücünde olduğu söylenen kahraman kimdir?|Kızılmaske|Zagor|Teksas|Mandrake
1468|5|K|Kirli koyu sarı renge ne denir?|Tahin rengi|Kiremit rengi|Menekşe rengi|Duman rengi
1469|5|M|Sudokuda satırda 4, 9, 2, 5, 8 ve 1 varsa kalan üç sayı hangileridir?|3, 6, 7|3, 5, 7|4, 6, 7|1, 3, 6
1470|5|T|Tac Mahal ne tür bir yapıdır?|Anıt mezar|Saat kulesi|Opera binası|Kapalı çarşı
1471|5|D|Oyuncu ve sporcuların işlerini yürüten kişinin doğru yazımı hangisidir?|Menajer|Menejer|Manajer|Menecer
1472|5|D|“Uygun” anlamındaki sözcüğün doğru yazımı hangisidir?|Mutabık|Mütabık|Muttabık|Mutabik
1473|5|M|Bir düzine kitabından bir destesini, hiç kitabı olmayan arkadaşına verenin kitabı onunkinden kaç eksik olur?|8|2|4|10
1474|5|X|Mavi zeminde beyaz “H” levhası neyi gösterir?|Hastaneyi|Hız sınırını|Helikopter pistini|Hemzemin geçidi
1475|5|T|Mercidabık ve Ridaniye’de Memlüklerle hangi devlet savaşmıştır?|Osmanlı|Karahanlılar|Babürlüler|Anadolu Selçuklu
1476|5|C|Hangi adda bir ülke yoktur?|Güney Makedonya|Güney Afrika|Güney Kore|Güney Sudan
1477|5|Y|Hangisi turunçgil değildir?|Nar|Greyfurt|Limon|Portakal
1478|5|S|Satranç başlangıcında aynı renk şah ile vezir arasında kaç taş vardır?|0|1|2|3
1479|5|M|Hangi bölmenin sonucu 2’dir?|1 ÷ 0,5|1 ÷ 2|2 ÷ 1,5|2 ÷ 2
1480|5|C|Selçuklu hangi ilimizin ilçesidir?|Konya|Kayseri|Sivas|Erzurum
1481|5|D|Hoşnutsuzluk anlatan yüze ne denir?|Ekşi surat|Tuzlu surat|Tatlı surat|Acı surat
1482|5|X|Ticaret gemisi sahibine ne denir?|Armatör|Küratör|Şantör|Redaktör
1483|5|F|Shrek’in evlendiği kişi kimdir?|Prenses Fiona|Rapunzel|Pamuk Prenses|Prenses Jasmine
1484|5|N|Yazıcılarda inç başına nokta sayısını hangi kısaltma gösterir?|DPI|RGB|USB|PDF
1485|5|D|“Düzgün, düzenli” anlamına gelen hangisidir?|Muntazam|Muhtemel|Muhtelif|Muhteris
1486|5|D|“İnsan beşer, …” sözü nasıl biter?|kuldur şaşar|dağlar aşar|göçer gider|koşar düşer
1487|5|X|“Yıpranma payı” anlamına gelen hangisidir?|Amortisman|Ciro|Tahvil|Temettü
1488|5|D|“Karşılıklı âşık olma” anlamındaki sözcüğün doğru yazımı hangisidir?|Taaşşuk|Taaşuk|Taşşuk|Taşuk
1489|5|S|Hangisi voleybol mevkisidir?|Pasör çaprazı|Pivot|Stoper|Şutör gard
1490|5|H|Zürafa, geyik ve koyun hangi gruptandır?|Geviş getirenler|Kemirgenler|Sürüngenler|Etçiller
1491|5|D|Hangisinde soru eki doğru yazılmıştır?|O da mı gelmiş?|Odamı gelmiş?|O damı gelmiş?|Odam ı gelmiş?
1492|5|B|Uranyumun simgesi hangisidir?|U|Ur|Un|R
1493|5|D|“Tarz” anlamındaki sözcüğün doğru yazımı hangisidir?|Üslup|Uslup|Üslüp|Üslüb
1494|5|X|“Oditoryum” nedir?|Dinleme salonu|Hayvanat bahçesi|Otobüs terminali|Sağlık ocağı
1495|5|H|Hangi adda bir kuş yoktur?|İspirto|İbibik|İspinoz|İbis
1496|5|S|Tavlada oyuna hangi zarla başlayan, kendi evine tek hamlede kapı alabilir?|5-3|4-3|6-3|3-2
1497|5|S|Zehra Güneş ve Eda Erdem hangi dalda millî sporcudur?|Voleybol|Basketbol|Hentbol|Futbol
1498|5|X|Havlu ve çamaşır satan, gelinlik kiralayan kişiye ne denir?|Yağlıkçı|Mestçi|Bakırcı|Semerci
1499|5|D|Başka taşıtın çektiği motorsuz taşıtın doğru yazımı hangisidir?|Römork|Romork|Romörk|Römörk
1500|5|D|Çok satılan ürün nasıl gider?|Peynir ekmek gibi|Çorba kaşık gibi|Çay şeker gibi|Pilav ayran gibi
1501|6|C|Samsun’un Çarşamba’sından Ordu’nun Perşembe’sine giden kişi hangi bölgededir?|Karadeniz|Ege|Akdeniz|Marmara
1502|6|X|“Perakende satışımız yoktur” yazan yer kime satış yapmaz?|Son tüketiciye|Toptancıya|Bayiye|Mağaza zincirine
1503|6|C|Çin-Nepal sınırındaki en yüksek dağ hangisidir?|Everest|K2|Kilimanjaro|Fuji
1504|6|N|Q klavyede üzerinde kabartma bulunan iki harf hangisidir?|F ve J|A ve K|G ve H|D ve L
1505|6|G|Sindirim sistemini kamerayla görüntülemeye ne denir?|Endoskopi|Tomografi|Mamografi|Ekokardiyografi
1506|6|X|Öreke ve kirmen ne işe yarar?|Yün eğirmeye|Ekin biçmeye|Hamur açmaya|Toprak sürmeye
1507|6|H|Yataklarda deri döküntüsüyle beslenen küçük canlıya ne denir?|Akar|Kene|Çıyan|Güve
1508|6|F|Cilalı İbo’nun mesleği nedir?|Ayakkabı boyacılığı|Balıkçılık|Şoförlük|Macunculuk
1509|6|C|Bir limanın hizmet ettiği art bölgeye ne denir?|Hinterlant|Traverten|Delta|Plato
1510|6|F|Tarık Akan hangi filmde oynamıştır?|Bizim Aile|Kibar Feyzo|Tosun Paşa|Salak Milyoner
1511|6|B|Bor elementinin simgesi hangisidir?|B|Bo|Br|Ba
1512|6|C|Plaka kodu en büyük olan il hangisidir?|Ardahan|Aksaray|Aydın|Artvin
1513|6|M|Fethiye’de 2, Bodrum’da 3, Milas’ta 4 gün kalan kişi Muğla’da kaç gün kalmıştır?|9|3|5|7
1514|6|E|Hangisi bir “Harry Potter” kitabıdır?|Zümrüdüanka Yoldaşlığı|Yüzük Kardeşliği|Aslan, Cadı ve Dolap|Alaycı Kuş
1515|6|E|Mordor hangi eserde geçer?|Yüzüklerin Efendisi|Açlık Oyunları|Narnia Günlükleri|Harry Potter
1516|6|X|Alo 174 hattına ne ihbar edilir?|Gıda sorunları|Orman yangını|Su kesintisi|Trafik kazası
1517|6|C|Hangi dağlar Avrupa ile Asya arasındadır?|Kafkaslar|Andlar|Alpler|Kayalık Dağlar
1518|6|E|“Havada Bulut” kimin öykü kitabıdır?|Sait Faik Abasıyanık|Orhan Kemal|Haldun Taner|Memduh Şevket Esendal
1519|6|E|Nobel alan ilk kadın yazar Selma Lagerlöf’ün ilk romanı hangisidir?|Gösta Berling Efsanesi|Ağrıdağı Efsanesi|Binboğalar Efsanesi|Ruhlar Evi
1520|6|F|Kartal Tibet’in yönettiği 2006 yapımı film hangisidir?|Dünyayı Kurtaran Adamın Oğlu|Hababam Sınıfı Askerde|Neredesin Firuze|Vizontele Tuuba
1521|6|C|Bir bölümü Rize’de olan millî park hangisidir?|Kaçkar Dağları|Ilgaz Dağı|Botan Vadisi|Munzur Vadisi
1522|6|F|“Tosun Paşa”da Küçük Enişte Bekir’i kim oynamıştır?|Tuncay Gürel|Şener Şen|Halit Akçatepe|İlyas Salman
1523|6|Y|“Cartlak” ne çeşididir?|Kebap|Pilav|Çorba|Börek
1524|6|F|“Taçsız Kral”da “Ya ben ya Galatasaray” diyen kadına Metin Oktay ne cevap verir?|Galatasaray|Sen|İkiniz de|Hiçbiriniz
1525|6|D|“Çok yormak” anlamındaki deyimde ne çıkarılır?|Sucuk|Pastırma|Salam|Kavurma
1526|6|B|Saniyedeki titreşim sayısının birimi nedir?|Hertz|Newton|Volt|Kelvin
1527|6|E|“… yüzen al sancak / … tüten en son ocak” dizelerinde hangi kafiye vardır?|Zengin|Yarım|Tam|Cinaslı
1528|6|S|Futbolda ceza alanı çizgisi kale çizgisinden kaç metre uzaktadır?|16,5|5,5|9,15|11
1529|6|C|Kütahya, Manisa, Denizli ve Afyonkarahisar’a komşu ilimiz hangisidir?|Uşak|Burdur|Isparta|Aydın
1530|6|C|Bengalce hangi ülkenin resmî dilidir?|Bangladeş|Senegal|Kamboçya|Nepal
1531|6|F|Christopher Lee “Yüzüklerin Efendisi”nde kimi oynamıştır?|Saruman|Gandalf|Elrond|Aragorn
1532|6|M|Galatasaray, Beşiktaş ve Fenerbahçe’nin kuruluş yıllarındaki 12 rakamın toplamı kaçtır?|45|35|40|55
1533|6|F|Metin Oktay’ın hayatını anlatan film hangisidir?|Taçsız Kral|Gol Kralı|İnek Şaban|Dar Alanda Kısa Paslaşmalar
1534|6|F|“Terminatör”de robotun öldürmek istediği kadın kimdir?|Sarah Connor|Ellen Ripley|Lara Croft|Marion Ravenwood
1535|6|D|Hangisinin yazımı yanlıştır?|Duydumki|Mademki|Sanki|Öyle ki
1536|6|S|Satranç başlangıcında aynı renk iki kale arasında, aynı sırada kaç taş vardır?|6|4|7|8
1537|6|T|Hierapolis hangi ilimizdedir?|Denizli|Gaziantep|Çorum|Ankara
1538|6|C|Tire’den Tirebolu’ya giden kişi hangi bölgeye varır?|Karadeniz’e|Akdeniz’e|Marmara’ya|Ege’ye
1539|6|S|“Superclásico” hangi iki takımın maçıdır?|Boca Juniors - River Plate|Celtic - Rangers|Inter - Milan|Flamengo - Fluminense
1540|6|C|Nuri Demirağ Havalimanı hangi ilimizdedir?|Sivas|Erzincan|Malatya|Samsun
1541|6|C|Yangtze hangi kıtanın en uzun nehridir?|Asya|Afrika|Avrupa|Güney Amerika
1542|6|S|Formula 1’de “pole pozisyonu” kaçıncı sıradır?|1.|2.|3.|Son
1543|6|X|Genel Yetenek ve Genel Kültür testleri olan sınav hangisidir?|KPSS|ALES|YDS|TUS
1544|6|B|“Rasathane” nedir?|Gözlemevi|Darphane|Tersane|Laboratuvar
1545|6|D|“Nüans” ne demektir?|İnce ayrım|Büyük benzerlik|Karşıtlık|Eş anlam
1546|6|D|“Deneysel” anlamına gelen hangisidir?|Ampirik|Retorik|Alegorik|Teorik
1547|6|T|Hangisi kâşif değildir?|Johannes Gutenberg|Bartolomeu Dias|Ferdinand Macellan|Kristof Kolomb
1548|6|N|Uçağın burnunun aşağı yukarı hareketine ne denir?|Yunuslama|Yalpalama|Sapma|Süzülme
1549|6|S|Servis atışıyla başlayan turnuva hangisidir?|CEV Şampiyonlar Ligi|NFL|FIFA Dünya Kupası|EuroLeague
1550|6|E|“Düzyazı” anlamına gelen eski sözcük hangisidir?|Mensur|Manzum|Menkul|Mensup
1551|6|Y|Hangisi cevizli ve sarımsaklı bir tavuk yemeğidir?|Tavuk tarator|Tavuk göğsü|Tavuk suyu çorba|Tavuk şnitzel
1552|6|S|2700 Elo’ya ulaşan en genç satranççı kimdir?|Yağız Kaan Erdoğmuş|Magnus Carlsen|Fabiano Caruana|Hikaru Nakamura
1553|7|E|Ahmet Hamdi Tanpınar’ın yarım kalan romanı hangisidir?|Mahur Beste|Yaban|Küçük Ağa|Mor Salkımlı Ev
1554|7|E|“Çok Bilen Çok Yanılır” oyununun yazarı kimdir?|Recaizade Mahmut Ekrem|Şinasi|Ahmet Vefik Paşa|Musahipzade Celal
1555|7|E|Hangi kitabın özgün dili İngilizce değildir?|Gülün Adı|Hobbit|Açlık Oyunları|İki Şehrin Hikâyesi
1556|7|S|NBA kariyerinde yalnızca bir üçlük atan ünlü pivot kimdir?|Shaquille O’Neal|Kobe Bryant|LeBron James|Michael Jordan
1557|7|E|“Pal Sokağı Çocukları”nın yazarı kimdir?|Ferenc Molnár|Mark Twain|Charles Dickens|Erich Kästner
1558|7|B|Hangi birim adını bir bilim insanından almamıştır?|Metre|Amper|Newton|Watt
1559|7|E|Albert Camus’nün salgını anlatan romanı hangisidir?|Veba|Kolera Günlerinde Aşk|Körlük|Nemesis
1560|7|E|García Márquez’in hayran olduğu “Pedro Páramo”nun yazarı kimdir?|Juan Rulfo|Jorge Luis Borges|Carlos Fuentes|Octavio Paz
1561|7|B|Halk arasında “güneyik” diye anılan bitki hangisidir?|Hindiba|Isırgan|Ebegümeci|Kuzukulağı
1562|7|S|Galatasaray’ı ve Beşiktaş’ı şampiyon yapan Rumen teknik direktör kimdir?|Mircea Lucescu|Gheorghe Hagi|László Bölöni|Anghel Iordănescu
1563|7|C|Kula, Ula ve Urla’yı gezen kişi hangi ile uğramamıştır?|Isparta|Manisa|Muğla|İzmir
1564|7|F|Turşu suyu yüzünden kavga edilen Yeşilçam filmi hangisidir?|Neşeli Günler|Gülen Gözler|Bizim Aile|Mavi Boncuk
1565|7|C|Myanmar’ın eski adı nedir?|Burma|Seylan|Siyam|Habeşistan
1566|7|E|“Bir Avuç Saçma” kimin kitabıdır?|Refik Halit Karay|Yahya Kemal Beyatlı|Necip Fazıl Kısakürek|Ahmet Hamdi Tanpınar
1567|7|D|“Saymak” anlamındaki sözcüğün doğru yazımı hangisidir?|Addetmek|Adetmek|Ad etmek|Addet mek
1568|7|K|Hangisi besteci değil, bir operadır?|Don Giovanni|Antonio Vivaldi|Richard Wagner|Frédéric Chopin
1569|7|M|31 gün çeken aylar, 30 gün çekenlerden kaç fazladır?|3|1|2|4
1570|7|F|Hangi Ridley Scott filminde Russell Crowe oynamamıştır?|Cennetin Krallığı|Gladyatör|Robin Hood|Amerikan Gangsteri
1571|7|E|“Şişhane’ye Yağmur Yağıyordu” kimin öyküsüdür?|Haldun Taner|Hüseyin Rahmi Gürpınar|Sait Faik Abasıyanık|Orhan Kemal
1572|7|E|Hangi roman Jules Verne’in değildir?|Yüzyıllık Yalnızlık|Balonla Beş Hafta|Seksen Günde Devrialem|İki Yıl Okul Tatili
1573|7|C|Parke taşı yapılan koyu renkli volkanik kayaç hangisidir?|Bazalt|Traverten|Kalker|Mermer
1574|7|E|“Göllerde bu dem bir kamış olsam!” dizesi kimindir?|Ahmet Haşim|Sezai Karakoç|Edip Cansever|Ece Ayhan
1575|7|E|“Drina’da Son Gün” romanının yazarı kimdir?|Faik Baysal|Sabahattin Ali|Tarık Buğra|Kemal Tahir
1576|7|F|Michael J. Fox’un oynadığı ünlü karakter hangisidir?|Marty McFly|Luke Skywalker|Indiana Jones|Jack Sparrow
1577|7|E|14. yüzyılda “Garibname”yi kim yazmıştır?|Âşık Paşa|Âşık Veysel|Gülşehri|Kaygusuz Abdal
1578|7|E|Yakup Kadri Karaosmanoğlu’nun eseri hangisidir?|Hep O Şarkı|Mahur Beste|Ayaşlı ile Kiracıları|Şıpsevdi
1579|7|E|“Ateşten Gömlek”in yazarı kimdir?|Halide Edip Adıvar|Fatma Aliye Topuz|Reşat Nuri Güntekin|Halide Nusret Zorlutuna
1580|7|F|Ryan Gosling’in oynadığı, Andy Weir uyarlaması 2026 filmi hangisidir?|Kurtuluş Projesi|Marslı|Yıldızlararası|Yerçekimi
1581|7|K|Orta oyununun son büyük ustası sayılan sanatçı kimdir?|İsmail Hakkı Dümbüllü|Hulusi Kentmen|Muammer Karaca|Vasfi Rıza Zobu
1582|7|E|Jules Verne’in romanı hangisidir?|Kaptan Grant’in Çocukları|Gulliver’in Gezileri|Define Adası|Robinson Crusoe
1583|7|E|“Gora” romanının Nobelli yazarı kimdir?|Rabindranath Tagore|Rudyard Kipling|Knut Hamsun|Hermann Hesse
1584|7|S|Gullit, Rijkaard ve van Basten hangi takımda birlikte oynamıştır?|Milan|Bayern Münih|Real Madrid|Juventus
1585|7|E|“Taras Bulba”nın yazarı kimdir?|Nikolay Gogol|Aleksandr Puşkin|Lev Tolstoy|Maksim Gorki
1586|7|E|“Yılgın” şiirinin şairi kimdir?|Turgut Uyar|Edip Cansever|Sezai Karakoç|Cemal Süreya
1587|7|H|Lüferin boyuna göre aldığı adlardan biri hangisidir?|Sarıkanat|Karagöz|Palamut|Torik
1588|7|F|Kaptan Swing’in Kızılderili arkadaşı kimdir?|Gamlı Baykuş|Tonto|Kaplan Jack|Oturan Boğa
1589|7|E|Hangisi şair değil, şiir adıdır?|Mona Roza|Pablo Neruda|Arthur Rimbaud|Edgar Allan Poe
1590|7|F|1960 yapımı “Şoför Nebahat”i kim oynamıştır?|Sezer Sezin|Filiz Akın|Çolpan İlhan|Belgin Doruk
1591|7|S|Su topu maçında havuzda en çok kaç oyuncu bulunur?|14|10|18|22
1592|7|Y|Et, yeşil mercimek ve kurutla yapılan Van yemeği hangisidir?|Sengeser|Arabaşı|Keşkek|Mamalika
1593|7|E|José Saramago’nun romanı hangisidir?|Kopyalanmış Adam|Aylak Adam|Görünmez Adam|Zayıf Adam
1594|7|F|“Babam ve Oğlum”da Hüseyin Efendi’yi kim oynamıştır?|Çetin Tekindor|Cihan Ünal|Şevket Altuğ|Uğur Yücel
1595|7|F|Zeki Demirkubuz ve Reha Erdem’in mesleği nedir?|Yönetmenlik|Mimarlık|Ressamlık|Bestecilik
1596|7|F|Hangi iki karakter aynı film serisindedir?|Saruman ve Sauron|Hermione ve Gandalf|Sam ve Morpheus|Legolas ve Hagrid
1597|7|E|“Bu yüzden sevmezken seviyorum seni” dizesinin Şilili şairi kimdir?|Pablo Neruda|Charles Baudelaire|Octavio Paz|Louis Aragon
1598|7|E|Pinokyo’nun yazarı kimdir?|Carlo Collodi|Lewis Carroll|Gianni Rodari|Hans Christian Andersen
1599|8|T|Mart 2026’da BM’deki köle ticareti oylamasında ret oyu veren üç ülke hangileridir?|ABD, İsrail, Arjantin|Çin, Rusya, İran|Brezilya, Hindistan, Endonezya|Fas, Tunus, Cezayir
1600|8|D|Hangisi TDK Güncel Türkçe Sözlük’te yoktur?|Sallamasyon|Ajitasyon|Uydurmasyon|Komünikasyon
1601|8|M|“Müsellesin mesaha-i sathiyesi” neyi anlatır?|Üçgenin alanını|Dairenin çevresini|Karenin köşegenini|Kürenin hacmini
1602|8|T|Albert Einstein’ın ilkokulda matematiği nasıldı?|Sınıfın en iyisiydi|Dersten kalmıştı|Ortalamaydı|Bütünlemeye kalmıştı
1603|8|B|Hangi unvanın henüz sahibi yoktur?|Ay’da yürüyen ilk kadın|Uzaya çıkan ilk kadın|Ay’da yürüyen ilk insan|Uzaya çıkan ilk insan
1604|8|D|“Çapraz” sözcüğünün kökenindeki Farsça “çep” ve “rast” sırasıyla ne demektir?|Sol ve sağ|Alt ve üst|İç ve dış|Dar ve geniş
1605|8|T|Türk Kara Kuvvetleri’nin kuruluşu hangi yıl kabul edilir?|MÖ 209|1071|1363|1920
1606|8|E|Kurtuluş Savaşı yıllarında hangi yazar hayattaydı?|Mehmet Âkif Ersoy|Tevfik Fikret|Namık Kemal|Ahmet Mithat Efendi
1607|8|C|Şifaiye, Gök ve Buruciye Medreseleri hangi ilimizdedir?|Sivas|Konya|Erzurum|Kayseri
1608|8|B|Güneş Sistemi’nde ateş hangi gezegende yanmayı sürdürebilir?|Dünya|Venüs|Mars|Satürn
1609|8|G|İnsan vücudunda kütlece en çok bulunan mineral hangisidir?|Kalsiyum|Demir|Potasyum|Magnezyum
1610|8|X|Güney Kore’de adı hangi renkle yazmak uğursuz sayılır?|Kırmızı|Siyah|Mavi|Yeşil
1611|8|T|Himaye-i Etfal Cemiyeti kimler için kurulmuştur?|Çocuklar|Hastalar|Çiftçiler|Yaşlılar
1612|8|B|Güneş’in kütlesi Dünya’nınkinin yaklaşık kaç katıdır?|330.000|330|3.300|33.000
1613|8|X|2024’teki bir ankette 18-34 yaşındaki Britanyalıların yüzde kaçı aranmak yerine mesaj istemiştir?|61|41|81|91
1614|8|S|“Jordan’la ikimizin 70 sayı attığı gece” esprisini yapan Stacey King o maçta kaç sayı atmıştır?|1|9|21|35
1615|8|C|Eylül 2025’ten beri yabancılar için yoğun sezonda Everest tırmanış izni kaç dolardır?|15.000|1.500|5.000|50.000
1616|8|C|Fırat ve Dicle hangi ülkede birleşir?|Irak|Suriye|Türkiye|Kuveyt
1617|8|M|e × π yaklaşık kaçtır?|8,54|5,86|7,32|10,32
1618|8|B|TDK’de hangi adda bir bitki yoktur?|Yalancı ıspanak|Yalancı safran|Yalancı turp|Yalancı biber
1619|8|C|Ağrı Dağı’nın zirvesine kayıtlı ilk tırmanış hangi yıl yapılmıştır?|1829|1729|1896|1923
1620|8|C|Tarifeli uçuş yapılan iki uluslararası havalimanı olan il hangisidir?|Muğla|İzmir|Ankara|Trabzon
1621|8|D|“Koça … yük değil” atasözünde boşluğa ne gelir?|boynuzu|kuyruğu|yünü|çanı
1622|8|T|20 yıldan uzun süren Kandiye Kuşatması sonunda hangi ada alınmıştır?|Girit|Kıbrıs|Rodos|Malta
1623|8|B|Kloroflorokarbon gazları neye zarar verdiği için yasaklanmıştır?|Ozon tabakasına|Manyetik alana|Yer çekimine|Okyanus akıntılarına
1624|8|G|Mutlu olmaktan korkmaya ne denir?|Çerofobi|Hidrofobi|Akrofobi|Agorafobi
1625|8|C|Hem Ekvator’un hem Oğlak Dönencesi’nin geçtiği tek ülke hangisidir?|Brezilya|Ekvador|Endonezya|Avustralya
1626|8|X|İspanya, Belçika ve Hollanda tahtlarının veliahtlarının ortak yanı nedir?|Genç prensesler olmaları|İkiz olmaları|Olimpiyat sporcusu olmaları|Aynı gün doğmaları
1627|8|X|Hangi trafik levhası yoktur?|Kaykay giremez|At arabası giremez|El arabası giremez|Motorlu bisiklet giremez
1628|8|G|2023’teki bir araştırmaya göre hangisi kişiliği değiştiren olaylardan değildir?|Yabancı dil öğrenmek|İlk iş|Mezuniyet|Boşanma
1629|8|X|ÖSYM sınavına girişte hangi belge kabul edilmez?|Sürücü belgesi|Geçerli pasaport|Kimlik kartı|KKTC kimlik kartı
1630|8|T|1934’te Türkiye göklerinde günlerce savaştığı anlatılan kuşlar hangileridir?|Leylekler ve kartallar|Turnalar ve baykuşlar|Kargalar ve atmacalar|Martılar ve şahinler
1631|8|T|30 Ağustos 2026 Büyük Taarruz zaferinin kaçıncı yıl dönümüdür?|104.|102.|103.|106.
1632|8|E|“Bir namazlık saltanatın olacak” dizesi kimindir?|Cahit Sıtkı Tarancı|Ahmet Haşim|Necip Fazıl Kısakürek|Sezai Karakoç
1633|8|B|Lityum, sodyum ve potasyum hangi gruptandır?|Alkali metaller|Halojenler|Soy gazlar|Geçiş metalleri
1634|8|Y|Hangi baharat bitkinin yaprağından elde edilir?|Nane|Karabiber|Kimyon|Kırmızı biber
1635|8|C|Çay üretiminde ve tüketiminde birinci olan ülke hangisidir?|Çin|Türkiye|Hindistan|Sri Lanka
1636|8|D|Yazılışı aynı, anlamı farklı sözcüklere ne denir?|Homonim|Sinonim|Antonim|Akronim
1637|8|M|23 Nisan’dan kaç hafta sonra 29 Ekim gelir?|27|22|25|32
1638|8|X|Yerli Malı Haftası hangi ayda kutlanır?|Aralık|Nisan|Haziran|Ekim
1639|8|T|Osman Gazi’den II. Murad’a kadarki padişahların türbeleri hangi şehirdedir?|Bursa|İstanbul|Edirne|Bilecik
1640|8|T|II. Elizabeth kaç yaşında kraliçe olmuştur?|25|18|21|38
1641|9|F|Hangi iki Yeşilçam yıldızı aynı filmde oynamamıştır?|Kadir İnanır - Cüneyt Arkın|Filiz Akın - Türkan Şoray|Türkan Şoray - Hülya Koçyiğit|Fatma Girik - Türkan Şoray
1642|9|B|Atom numarası 80 olan element hangisidir?|Cıva|Uranyum|Gümüş|Kurşun
1643|9|X|Parklarda yürüye yürüye oluşan kestirme patikaya ne denir?|Arzu yolu|Gönül yolu|Umut yolu|Akıl yolu
1644|9|Y|Cağ kebabının az pişmiş, sulu hâline ne denir?|Tatari|Tartar|Büryan|Tandır
1645|9|Y|Kahramanmaraş’ın tirşik çorbası hangi adla da anılır?|Andırın doktoru|Elbistan hekimi|Afşin şifası|Göksun ilacı
1646|9|B|“Allium sativum” hangi bitkidir?|Sarımsak|Soğan|Pırasa|Tere
1647|9|C|Kemaliye’nin 2025’te coğrafi işaret alan ürünü hangisidir?|Kapı tokmağı|Bıçak|Semaver|Kilim
1648|9|S|Bir araştırmaya göre maç öncesi hangisini çok yapan dövüşçü daha çok kaybeder?|Gülümsemek|Esnemek|Bağırmak|Göz kırpmak
1649|9|G|Göz merceğinin kalınlığını hangi yapı değiştirir?|Kirpiksi cisim|Camsı cisim|Sarı leke|Kornea
1650|9|X|Araç ilk yardım çantasında hangisi zorunlu değildir?|Düdük|Makas|Çengelli iğne|El feneri
1651|9|T|Osmanlı’da ekmekçiye ne denirdi?|Habbaz|Attar|Sarraf|Hallaç
1652|9|X|Otomobilin standart ön plakası kaç santimetredir?|11 × 52|8 × 41|15 × 30|18 × 64
1653|9|X|Veblen, statü göstermek için yapılan alışverişe ne ad vermiştir?|Gösterişçi tüketim|Zorunlu tüketim|Kitle tüketimi|Dürtüsel alışveriş
1654|9|T|Osmanlı’da kurulan ilk anonim şirket hangisidir?|Şirket-i Hayriye|Osmanlı Bankası|Ziraat Bankası|Reji İdaresi
1655|9|F|1947’de başlayan “…, Fran ve Ollie” programındaki kuklanın adı nedir?|Kukla|Kermit|Pinokyo|Elmo
1656|9|S|Arda Güler Mart 2026’da Elche’ye yaklaşık kaç metreden gol atmıştır?|68|38|48|58
1657|9|D|Hangisi TDK sözlüklerinde yoktur?|Zibilyon|Katrilyon|Kentilyon|Trilyon
1658|9|T|Buçuktepe İsyanı hangi padişah döneminde çıkmıştır?|Fatih Sultan Mehmet|Yıldırım Bayezid|Yavuz Sultan Selim|Kanuni Sultan Süleyman
1659|9|D|“Şirket” ile eş anlamlı olan hangisidir?|Ortaklık|Kurum|Kuruluş|Dernek
1660|9|S|Taç atışından top doğrudan kendi kalesine girerse ne olur?|Köşe vuruşu|Gol|Taç tekrarlanır|Kale vuruşu
1661|9|T|Berlin, 1991’deki oylamada hangi şehri geçerek hükûmet merkezi seçilmiştir?|Bonn|Hamburg|Frankfurt|Münih
1662|9|T|Dede Korkut hangi Oğuz boyundandır?|Bayat|Kayı|Kınık|Avşar
1663|9|D|“Herkesin bir derdi var, …” atasözü nasıl biter?|değirmencininki su|fırıncınınki un|kasabınki et|çobanınki koyun
1664|9|C|Bir ülkeyi kuzeyden güneye geçip başkentine uğrayan ve onunla aynı adı taşıyan nehir hangisidir?|Paraguay|Kolombiya|Bolivya|Venezuela
1665|9|B|Süngerler hangi âlemdendir?|Hayvanlar|Bitkiler|Mantarlar|Protistler
1666|9|B|“Parazitoloji” nedir?|Asalak bilimi|Böcek bilimi|Yosun bilimi|Mantar bilimi
1667|9|D|“Nabekâr” ne demektir?|Yararsız|Evli|Meraklı|Cömert
1668|9|C|Zanzibar hangi ülkeye bağlıdır?|Tanzanya|Zambiya|Kenya|Madagaskar
1669|9|E|İlk baskısı en son yapılan roman hangisidir?|Kürk Mantolu Madonna|Araba Sevdası|Kiralık Konak|Dokuzuncu Hariciye Koğuşu
1670|9|C|2024’teki bir rapora göre Bangkok’tan sonra en çok ziyaret edilen şehir hangisidir?|İstanbul|Dubai|Londra|Paris
1671|9|X|Yüzükte taşın yerleştirildiği oyuk bölüme ne denir?|Yüzük kaşı|Yüzük gözü|Yüzük pınarı|Yüzük kirpiği
1672|10|S|Her katılımcı ülkenin kadın sporcu gönderdiği ilk Yaz Olimpiyatları hangisidir?|2012 Londra|1976 Montreal|1984 Los Angeles|2024 Paris
1673|10|X|Türkiye’de arka koltukta emniyet kemeri hangi yıldan beri zorunludur?|1995|1980|2003|2010
1674|10|S|Türkiye 1948 Olimpiyatları’nda güreş dışındaki madalyasını hangi dalda almıştır?|Üç adım atlama|Halter|Judo|400 metre engelli
1675|10|F|“Züğürt Ağa”da Kekeç Salman’ı kim oynamıştır?|Erdal Özyağcılar|Kemal Sunal|İlyas Salman|Halit Akçatepe
1676|10|D|“Gülü tarife ne hacet, …” sözü nasıl biter?|ne çiçektir biliriz|dikeninden bellidir|bülbüle sorarız|kokusu yeter
1677|10|C|Fransızca hangi ülkede resmî dil değildir?|Cezayir|Madagaskar|Senegal|İsviçre
1678|10|F|Şener Şen’li “Milyarder” filmi hangi ilimizde çekilmiştir?|Sakarya|Çanakkale|Muğla|Ordu
1679|10|G|“Anatidaefobi” hangi hayvanın bizi izlediği korkusudur?|Ördeğin|Yılanın|Karıncanın|Kedinin
1680|10|C|Gülşehir hangi ilimizin ilçesidir?|Nevşehir|Denizli|Isparta|Mardin
1681|10|S|1,98’lik Michael Jordan’ın annesi ve babası yaklaşık kaç santimetreydi?|165 ve 177|175 ve 197|185 ve 207|180 ve 190
1682|10|C|İstanbul’da kilometrekareye yaklaşık kaç kişi düşer?|2.943|943|12.943|23.943
1683|10|B|İnsan burnu hangi kokuya, köpek balığının kana duyarlılığından bile daha duyarlıdır?|Yağmur sonrası toprağa|Taze ekmeğe|Deniz suyuna|Çam ağacına
1684|10|S|Dünya Kupası’nı ev sahibiyken kazanan ülke hangisidir?|Arjantin|Brezilya|İspanya|İsveç
1685|10|T|Türkiye’de Cumhurbaşkanlığı Kabinesi’nde kaç bakanlık vardır?|17|13|15|21
1686|10|B|Dutgillerden, tropik bölgelerde yetişen ağaç hangisidir?|Ekmek ağacı|Simit ağacı|Peynir ağacı|Pasta ağacı
1687|11|C|İstanbul’un hangi ilçesinin Karadeniz’e kıyısı yoktur?|Büyükçekmece|Eyüpsultan|Beykoz|Şile
1688|11|C|Brazzaville hangi ülkenin başkentidir?|Kongo Cumhuriyeti|Kamerun|Gabon|Angola
1689|11|H|“Dikkuyruk” hangi hayvanın türüdür?|Ördek|Kertenkele|Akrep|Köpek
1690|11|T|Osmanlı’da padişahın önünde düşmana ilk saldıran atlı birlik hangisidir?|Cambaz|Ateşbaz|Humbaracı|Lağımcı
1691|12|S|A Millî Futbol Takımı’nda ilk kez bir maçta üç gol atan futbolcu kimdir?|Zeki Rıza Sporel|Metin Oktay|Lefter Küçükandonyadis|Hakkı Yeten
1692|3|D|Hangi söz gerçekten bir atasözüdür?|Görünen köy kılavuz istemez|Görünen köy uzakta değildir|Köyün yolu düzdür|Köy şehre benzemez
1693|5|D|“Sanatçı” anlamındaki sözcüğün doğru yazımı hangisidir?|Artist|Artiz|Artis|Ardist
1694|9|T|Hangi yenilik ötekilerden sonra gerçekleşmiştir?|Soyadı Kanunu|Harf Devrimi|Medeni Kanun|Şapka Kanunu
1695|1|D|Yanlışlıkla yapılan iş nasıl yapılmıştır?|Bilmeden|Kasten|Planlayarak|Hesaplayarak
1696|1|E|“Dolapta pekmez, …” tekerlemesi nasıl sürer?|yala yala bitmez|sakla sakla gitmez|dök dök bitmez|al al yetmez
1697|1|X|“A4” hangi ürünün boyudur?|Kâğıdın|Ayakkabının|Tencerenin|Halının
1698|1|G|Şeker depolayan organımız hangisidir?|Karaciğer|Kulak|Göz|Dil
1699|1|X|Islak saçı kurutan alet hangisidir?|Saç kurutma makinesi|Tost makinesi|Dikiş makinesi|Tıraş makinesi
1700|1|X|Zımba ve delgeç nereden alınır?|Kırtasiyeden|Manavdan|Kasaptan|Eczaneden
1701|1|X|Otobüste ayakta giden kişi ne yapmalıdır?|Tutunmalı|Koşmalı|Zıplamalı|Uyumalı
1702|1|X|“Ebeveyn banyosu” nerede bulunur?|Evde|Otobüste|Parkta|Okulda
1703|1|D|“Sakla samanı, …” atasözü nasıl biter?|gelir zamanı|yanar dumanı|geçer amanı|sür dümeni
1704|1|X|Fön nereye çekilir?|Saça|Kaşa|Tırnağa|Kirpiğe
1705|1|G|Reçeteyi kim yazar?|Hekim|Şoför|Hâkim|Öğretmen
1706|1|D|Yeni tanıştığımız kişiye ne deriz?|Memnun oldum|Geçmiş olsun|Başın sağ olsun|Eline sağlık
1707|1|D|Hoşa gidecek biçimde konuşan nasıl konuşur?|Tatlı tatlı|Acı acı|Ekşi ekşi|Tuzlu tuzlu
1708|1|D|Sevinçli haber alana “… aydın” derken ne deriz?|Gözün|Kaşın|Başın|Dişin
1709|1|D|Halk arasında “amca, babanın …” sözü nasıl biter?|yarısıdır|iki katıdır|karesidir|çeyreğidir
1710|1|E|“Evvel zaman içinde” diye başlayan nedir?|Masal|Haber|Makale|Dilekçe
1711|1|D|Bir kez öğrenilince unutulmayan iş neye benzetilir?|Bisiklete binmeye|Uçak uçurmaya|Dağa tırmanmaya|Denize dalmaya
1712|1|D|“Karizmatik” kişi nasıldır?|Etkileyici|Sıradan|Sönük|Sıkıcı
1713|1|Y|Olgunlaşmamışına “kelek” denen meyve hangisidir?|Kavun|Elma|Üzüm|Çilek
1714|1|D|“Sarışın” kişinin nesi sarıdır?|Saçı|Dişi|Tırnağı|Gözü
1715|1|D|“Çocuk mu avutuyorsun?” diyen kişi ne demek ister?|Sana inanmıyorum|Sana güveniyorum|Seni seviyorum|Seni özledim
1716|1|D|Çok beğenilen dizi için ne denir?|Sardı|Baydı|Sıktı|Uyuttu
1717|1|G|Acıkınca midemiz ne yapar?|Guruldar|Horlar|Gıdaklar|Kişner
1718|1|D|Atasözüne göre dost ne söyler?|Acı|Tatlı|Ekşi|Tuzlu
1719|1|D|Sert ve keskin bakan kişi ne bakışlıdır?|Şahin|Kuzu|Tavşan|Serçe
1720|1|X|“Baharın habercisi” denen olay hangisidir?|Cemre düşmesi|Yaprak dökümü|Kar yağması|Güneş tutulması
1721|1|D|İşten “kaytaran” kişi ne yapar?|İşten kaçar|Çok çalışır|İşe erken gelir|Terfi alır
1722|1|D|“Dakika bir, … bir” sözünde boşluğa ne gelir?|gol|top|maç|saat
1723|1|D|Güçlü ve boylu poslu kişi neye benzetilir?|Pehlivana|Bebeğe|Serçeye|Çiçeğe
1724|1|D|Savurgan olmayan kişiye ne denir?|Tutumlu|Dağınık|Gösterişli|Müsrif
1725|1|B|Hangisi bir bitkidir?|Biberiye|Bukalemun|Kirpi|Yengeç
1726|1|K|Notaları okunarak çalınan nedir?|Müzik parçası|Resim|Heykel|Film
1727|1|H|“Cıvıl cıvıl” öten hayvan hangisidir?|Kuş|Kurbağa|Aslan|İnek
1728|1|X|Ambalajların kenarında ne yazar?|Buradan açınız|Kapıyı çalınız|Sola dönünüz|Sessiz olunuz
1729|1|D|“Tertipli” kişi nasıldır?|Düzenli|Dağınık|Savruk|Unutkan
1730|1|X|Hangisi beyaz eşyadır?|Bulaşık makinesi|Halı|Avize|Kitaplık
1731|1|B|Güneş’e yakınlığına göre sıralanan nedir?|Gezegenler|Mevsimler|Kıtalar|Okyanuslar
1732|1|D|“Koskocaman” ne demektir?|Çok büyük|Çok ince|Çok dar|Çok küçük
1733|1|G|Sakal nerede çıkar?|Yanak ve çenede|Avuç içinde|Dizde|Topukta
1734|1|X|“Dolma” çeşidi olan kırtasiye ürünü hangisidir?|Kalem|Cetvel|Makas|Defter
1735|1|D|Televizyonun sesini azaltmaya ne denir?|Kısmak|Ovmak|Germek|Bükmek
1736|1|X|Evlilerin parmağına taktığı yüzüğe ne denir?|Alyans|Broş|Kolye|Bilezik
1737|1|D|Memnuniyetini anlatmak isteyen ne der?|Teşekkür ederim|Yazıklar olsun|Çok ayıp|Kınıyorum
1738|1|D|“Çok küçük” anlamında hangisi söylenir?|Bit kadar|Dağ kadar|Fil kadar|Deve kadar
1739|1|D|“İpucu” isteyen kişi ne ister?|Yardım|Yemek|Para|Uyku
1740|1|X|Yağmur başlayınca sokak satıcısı ne satar?|Şemsiye|Dondurma|Güneş gözlüğü|Deniz topu
1741|1|D|“Lüzumsuz” ne demektir?|Gereksiz|Önemli|Değerli|Yararlı
1742|1|Y|Bebeklerin tadınca yüzünü ekşittiği meyve hangisidir?|Limon|Muz|Şeftali|Karpuz
1743|1|D|“Çorak” toprak nasıldır?|Verimsiz|Bereketli|Sulak|Yemyeşil
1744|1|G|Hangisi yüzde değildir?|Omuz|Yanak|Alın|Burun
1745|1|D|Yenecek duruma gelen meyve ne olmuştur?|Olgunlaşmış|Yaşlanmış|Küçülmüş|Paslanmış
1746|1|D|İçine hava dolan balona ne olur?|Şişer|Söner|Kurur|Donar
1747|1|D|Uyurken uyandırılan kişinin nesi bölünür?|Uykusu|Ekmeği|Parası|Yolu
1748|1|K|Ressam paletinde neyi karıştırır?|Boyayı|Hamuru|Çimentoyu|Çayı
1749|1|X|En çok hangi manzaranın fotoğrafı çekilir?|Gün batımının|Çöp kutusunun|Boş duvarın|Asfaltın
1750|1|D|İpi kendi üstüne dolayıp boğum yapmaya ne denir?|Düğümlemek|Törpülemek|Damıtmak|Yontmak
1751|1|G|Küçük dil nerededir?|Ağızda|Kulakta|Dizde|Elde
1752|1|D|Susan kişiye “Dilini … mi yuttu?” derken hangi hayvan söylenir?|kedi|at|balık|kuş
1753|1|D|İstemeden konuşmayı duyan kişi kulak nesi olur?|Misafiri|Komşusu|Dostu|Müşterisi
1754|1|S|Atletizmde ne atılır?|Cirit|Raket|Halter|Mayo
1755|1|D|Soğukla sıcak arasındaki su nasıldır?|Ilık|Kaynar|Buz gibi|Donmuş
1756|1|D|“Çatlak” ses nasıldır?|Pürüzlü|Kadife gibi|Yumuşak|Tatlı
1757|1|D|Çok yemek yiyen kişi için ne denir?|Fil gibi yiyor|Bit gibi yiyor|Serçe gibi yiyor|Pire gibi yiyor
1758|1|D|Bugünden sonraki güne ne denir?|Yarın|Dün|Evvelsi gün|Geçen gün
1759|1|D|“Detaylı” ne demektir?|Ayrıntılı|Kısa|Yüzeysel|Hızlı
1760|1|Y|Biber dolmasının üstüne kapak olarak ne konur?|Domates|Muz|Çilek|Ceviz
1761|1|M|“Babanın yaşı kızının yaşının 3 katıdır” hangi dersin sorusudur?|Matematik|Coğrafya|Müzik|Tarih
1762|1|D|“Gamsız” kişi nasıldır?|Hiçbir şeyi dert etmez|Her şeye üzülür|Çok evhamlıdır|Çok alıngandır
1763|1|D|“Tam gaz” ne demektir?|Çok hızlı|Çok yavaş|Sessizce|Dikkatlice
1764|1|D|Tuhaf rüya anlatana takılmak için ne denir?|Üstün açık kalmış|Kapın açık kalmış|Işığın açık kalmış|Çantan açık kalmış
1765|1|D|“Ufak” ne demektir?|Küçük|İri|Geniş|Uzun
1766|1|X|Üzerine ne oturulur?|Tabure|Avize|Davlumbaz|Ayna
1767|1|H|Sokaklarımızda en çok hangi hayvan görülür?|Kedi|Kaplan|Penguen|Kanguru
1768|2|X|İngiliz anahtarı ne işe yarar?|Somun sıkmaya|Kapı kilitlemeye|Çay demlemeye|Hamur açmaya
1769|2|D|Kapısı çalınan ve müsait olan kişi ne der?|Gir|Dur|Kaç|Sus
1770|2|Y|İyi kızarmış patates için “dışı çıtır, içi …” derken ne denir?|yumuşak|sert|çiğ|donmuş
1771|2|D|“Realist ol” ne demektir?|Gerçekçi ol|Hayal kur|Sessiz ol|Cömert ol
1772|2|X|Danışanını koltuğa uzanmış dinleyen kimdir?|Psikolog|Marangoz|Kasiyer|Pilot
1773|2|F|Filmde başrolü paylaşan kişilerin mesleği nedir?|Oyunculuk|Şoförlük|Aşçılık|Avukatlık
1774|2|D|Toprağı hafifçe kazıp karıştırmaya ne denir?|Eşelemek|Örmek|Dikmek|Yoğurmak
1775|2|G|Bir yaşındaki bebek hangisini yapamaz?|Kitap yazmak|Uyumak|Emmek|Ağlamak
1776|2|X|Ehliyetini yeni alan kişi arabasına ne yazar?|Acemi sürücü|Usta sürücü|Hızlı sürücü|Yorgun sürücü
1777|2|H|Elektrik tellerine konan hayvan hangisidir?|Kuş|Kedi|Tavşan|Sincap
1778|2|F|Vizyona giren film nerede izlenir?|Sinemada|Hamamda|Kütüphanede|Lokantada
1779|2|X|Kartla ödeme hangi cihazla yapılır?|POS|GPS|USB|MR
1780|2|X|Ölçü alıp dolap yapan kişi kimdir?|Marangoz|Berber|Aktar|Kasap
1781|2|X|Ortopedik tabanlı ürün hangisidir?|Ayakkabı|Gömlek|Şapka|Gözlük
1782|2|X|Fermuarlı ve dik yakalı olan hangisidir?|Hırka|Çorap|Eldiven|Kemer
1783|2|Y|Sofrada hangi tuz kullanılır?|Sofra tuzu|Banyo tuzu|Buz tuzu|Yol tuzu
1784|2|F|“Açık Deniz” gibi gerilim filmlerinde en çok hangi hayvandan kaçılır?|Köpek balığından|Yunustan|Foktan|Martıdan
1785|2|X|Türbülansta yolculardan ne istenir?|Yerlerine oturmaları|Ayağa kalkmaları|Kapıyı açmaları|Koridorda yürümeleri
1786|2|X|Yabancı konuğun sözlerini Türkçeye çeviren kimdir?|Tercüman|Postacı|Jokey|Sunucu
1787|2|X|Anahtar neyi açar?|Kilidi|Musluğu|Şemsiyeyi|Zarfı
1788|2|S|Hangi spor kumda oynanır?|Plaj voleybolu|Masa tenisi|Buz hokeyi|Salon futbolu
1789|2|X|İskeleye yanaşan taşıt hangisidir?|Vapur|Tramvay|Kamyon|Uçak
1790|2|X|Yorgun kişi uyumak için neye uzanır?|Yatağa|Masaya|Tezgâha|Rafa
1791|2|S|Hangisi bir spor dalı değildir?|Parabol|Futbol|Hentbol|Basketbol
1792|2|K|Piyanonun tuşlarına neyle basılır?|Parmakla|Dirsekle|Dizle|Çeneyle
1793|2|X|Metroda neyin adı anons edilir?|Gelecek istasyonun|Şoförün|Yolcuların|Belediyenin
1794|2|X|Plajda yüzenleri kim gözetler?|Cankurtaran|Orkestra şefi|Bankacı|Diş hekimi
1795|2|D|Bebeğe yüzünü kapatıp açarken ne denir?|Ce|Alo|Pat|Tık
1796|2|X|Otobüste inmek isteyen “Kaptan, orta …” derken ne der?|kapı|koltuk|cam|direk
1797|2|M|Sekizden sonra hangi sayı gelir?|Dokuz|Yedi|On|Altı
1798|2|D|“Toy” kişi nasıldır?|Deneyimsiz|Usta|Kıdemli|Uzman
1799|2|Y|Doğrarken göz yaşartan sebze hangisidir?|Soğan|Salatalık|Marul|Kabak
1800|2|X|Eski hastane duvarlarındaki hemşire hangi işareti yapardı?|Sus|Gel|Dur|Zafer
1801|2|H|Fillerin nesi yoktur?|Yüzgeci|Hortumu|Kuyruğu|Kulağı
1802|2|Y|Hangisi bir meyvedir?|Yenidünya|Enginar|Pırasa|Kereviz
1803|2|D|“İdare eder” anlamında kimden hallice denir?|İç güveyisinden|Kayınçodan|Enişteden|Bacanaktan
1804|2|D|Kendini tanıtan kişi önce neyini söyler?|Adını|Ayakkabı numarasını|Kan grubunu|En sevdiği rengi
1805|2|X|Karikatürlerdeki ıssız adada hangi ağaç vardır?|Palmiye|Çam|Söğüt|Kavak
1806|2|S|Olimpiyatlarda yüzme nerede yapılır?|Havuzda|Gölette|Küvette|Barajda
1807|2|S|Jokeyler hangi hayvana biner?|Ata|Deveye|File|İneğe
1808|2|X|Alışveriş sitelerindeki kampanya hangisidir?|Sepette indirim|Tencerede indirim|Bavulda indirim|Kovada indirim
1809|2|E|“100 Temel Eser” nedir?|Kitap listesi|Tablo sergisi|Şarkı albümü|Film arşivi
1810|2|C|Türkiye’nin yer şekilleri hangi derste işlenir?|Coğrafya|Türkçe|Felsefe|Müzik
1811|2|G|Diş hekimine genellikle kaç ayda bir gidilmesi önerilir?|6|24|36|60
1812|2|S|Şampiyon olan takım neyi kaldırır?|Kupayı|Kaleyi|Fileyi|Bayrak direğini
1813|2|H|Dişi kanguru kesesinde ne taşır?|Yavrusunu|Yiyeceğini|Suyunu|Yumurtasını
1814|2|D|“Adamın biri gülmüş, saksıya koymuşlar” sözü nedir?|Soğuk espri|Atasözü|Ninni|Deyim
1815|2|X|“Temassız” sözü kasada ne için kullanılır?|Kartla ödeme|Paketleme|İade|Tartma
1816|2|D|“Biz bu saçları … ağartmadık” sözünde boşluğa ne gelir?|değirmende|çeşmede|fırında|hamamda
1817|2|C|Hangisi bir kıtadır?|Antarktika|Karadeniz|Everest|Sahra
1818|2|S|“Tecrübeli eldiven” hangi futbolcu için söylenir?|Kaleci|Santrfor|Stoper|Kanat
1819|2|S|Topu potadan geçiren basketbolcu ne yapmıştır?|Sayı|Faul|Ofsayt|Aut
1820|2|X|Mobilya reklamında hangi özellik övülür?|Ergonomik yapı|Bel ağrıtan yüzey|Sallanan ayak|Gıcırdayan kapak
1821|2|D|“Mola vermek” ne demektir?|Dinlenmek|Hızlanmak|Yarışmak|Taşınmak
1822|2|D|“Antika” eşya nasıldır?|Eski ve değerli|Yepyeni|Plastik|Kırık
1823|2|X|Berber ense tıraşını müşteriye neyle gösterir?|Aynayla|Teleskopla|Fenerle|Büyüteçle
1824|2|X|“Köprüler ve viyadükler yoldan önce …” levhası nasıl biter?|donar|kurur|ısınır|biter
1825|2|X|Terzide hangi makine bulunur?|Dikiş|Kıyma|Fotokopi|Tost
1826|2|X|Bizi hatta bekleten operatör ne der?|Teşekkür ederim|Hoşça kalın|Geçmiş olsun|Afiyet olsun
1827|2|D|Bir işi olduğundan zor gören onu nesinde büyütür?|Gözünde|Elinde|Cebinde|Dizinde
1828|2|X|Sınav kâğıdının üstüne önce ne yazılır?|Ad ve soyad|Telefon numarası|Boy ve kilo|Ev adresi
1829|2|X|Oyuncakla en çok hangi dönemde oynanır?|Çocuklukta|Yaşlılıkta|Orta yaşta|Emeklilikte
1830|2|T|Zırh ve miğfer giyen savaşçı kimdir?|Şövalye|Vezir|Kâhin|Rahip
1831|2|D|Tatlı dil yılanı nereden çıkarır?|Deliğinden|Suyundan|Ağacından|Evinden
1832|2|X|Şehir içi toplu taşıma aracı hangisidir?|Belediye otobüsü|Yolcu uçağı|Transatlantik|Tır
1833|2|X|Kütüphanede nasıl konuşulur?|Sessizce|Bağırarak|Şarkı söyleyerek|Mikrofonla
1834|2|F|“Yıldız Savaşları”nın ünlü silahı nedir?|Işın kılıcı|Ok ve yay|Mızrak|Kement
1835|2|G|Hangisi ağız bakım ürünüdür?|Diş fırçası|Saç tarağı|Tırnak makası|Pudra
1836|2|D|“… sivrisinek saz” atasözü nasıl başlar?|Anlayana|Dinlemeyene|Uyuyana|Kaçana
1837|2|X|Haber bültenine olay yerinden kim bağlanır?|Muhabir|Kuaför|Marangoz|Bestekâr
1838|2|D|Atasözüne göre keskin sirkenin zararı nereyedir?|Küpüne|Salataya|Şişeye|Masaya
1839|2|D|“Daimî müşteri” ne demektir?|Sürekli gelen|İlk kez gelen|Hiç gelmeyen|Kızgın olan
1840|3|F|Hangisi süper kahraman değildir?|Garfield|Batman|Superman|Örümcek Adam
1841|3|Y|“Parmak dilim” hangi yiyeceğin kesimidir?|Patatesin|Çorbanın|Pilavın|Dondurmanın
1842|3|X|“Tek mi, çift mi?” sorusu hangi oyunda sorulur?|Uzun eşekte|Körebede|Yakan topta|Seksekte
1843|3|D|“One, two, three” hangi dilde saymaktır?|İngilizce|Fransızca|Rusça|Japonca
1844|3|D|Türkçede hangi iki ünlü uyumu vardır?|Büyük ve küçük|Uzun ve kısa|Kolay ve zor|Eski ve yeni
1845|3|D|Geçici, büyük heyecana ne denir?|Coşku|Kaygı|Hüner|Vicdan
1846|3|D|“Safsata” ne demektir?|Boş, asılsız söz|Bilimsel veri|Güvenilir bilgi|Sağlam kanıt
1847|3|T|1048’de Pasinler Ovası’nda hangi savaş yapılmıştır?|Pasinler|Malazgirt|Dandanakan|Talas
1848|3|D|Hangisi sağlamlık anlatmaz?|Pamuk gibi|Taş gibi|Beton gibi|Demir gibi
1849|3|D|Uykusuzluktan sersemlemiş kişiye ne denir?|Zombi|Ejderha|Cin|Peri
1850|3|Y|Kuymağın içinde mısır unu, tereyağı ve ne vardır?|Peynir|Havuç|Zeytin|Turp
1851|3|H|Dilini hızla fırlatarak avlanan hayvan hangisidir?|Bukalemun|Penguen|Fil|Denizanası
1852|3|D|“Özensizce” anlamına gelmeyen hangisidir?|Tepeden tırnağa|Baştan savma|Gelişigüzel|Yalapşap
1853|3|D|“Mahcup” ne demektir?|Utanmış|Şüpheli|Alaycı|Umursamaz
1854|3|D|Özel adlar hangi harfle başlar?|Büyük|Küçük|Ünlü|Ünsüz
1855|3|H|Hangi hayvan iki ayaklıdır?|Tavuk|At|İnek|Köpek
1856|3|D|“Etçi” hangi mesleğin öteki adıdır?|Kasap|Manav|Aktar|Baytar
1857|3|K|Dalí’nin temsil ettiği akım hangisidir?|Gerçeküstücülük|Gerçekçilik|Klasisizm|Romantizm
1858|3|H|Tavuğun nesi yoktur?|Toynağı|Gagası|Kanadı|Kuyruğu
1859|3|D|Atasözüne göre iki dinleyip kaç söylemeliyiz?|Bir|Üç|Dört|Beş
1860|3|B|Maddenin en düzenli hâli hangisidir?|Katı|Sıvı|Gaz|Plazma
1861|3|E|Alice tavşan deliğinden nereye gider?|Harikalar Diyarı’na|Narnia’ya|Oz’a|Neverland’e
1862|3|D|Çağrılmadan gelen kişiye ne denir?|Davetsiz misafir|Telaş müdürü|Bostan korkuluğu|Soğuk nevale
1863|3|K|Harmandalı ne türüdür?|Zeybek|Horon|Bar|Hora
1864|3|D|Türkçede “yapım” ve “çekim” diye ayrılan nedir?|Ekler|Harfler|Heceler|Noktalar
1865|3|X|Kamyon arkası yazısında “çekemeyen … taksın” derken ne denir?|anten|kemer|gözlük|far
1866|3|X|Yeşilden hemen önce hangi iki ışık birlikte yanar?|Kırmızı ve sarı|Sarı ve yeşil|Kırmızı ve yeşil|Mavi ve sarı
1867|3|D|Cesaret vermek için “… gayret!” derken ne denir?|Ha|Vah|Öf|Tüh
1868|3|Y|Espresso hangi ülkenin kahvesidir?|İtalya|Brezilya|Japonya|İsveç
1869|3|M|Üç kenarı da eşit olan üçgen hangisidir?|Eşkenar|İkizkenar|Çeşitkenar|Dik
1870|3|C|Fuji, Elbrus ve Kilimanjaro nedir?|Dağ|Göl|Nehir|Ada
1871|3|K|“Mini mini bir kuş” nereye konmuştu?|Pencereye|Ağaca|Omza|Masaya
1872|3|D|“Üstünkörü” ne demektir?|Yarım yamalak|Doğru dürüst|Apaçık|Uzun uzun
1873|3|G|Sıvı çekmeye ya da itmeye yarayan alet hangisidir?|Şırınga|Termometre|Stetoskop|Neşter
1874|3|X|“Rötar yapan” uçak ne yapar?|Gecikir|Erken iner|Hızlanır|Alçalır
1875|3|D|“Çalışkan” anlamına gelen hangisidir?|Gayretkeş|Keşmekeş|Çilekeş|Cefakeş
1876|3|D|“Kısa süreli, üstünkörü” anlamındaki söz hangisidir?|Şöyle bir|Bin bir|Hepsi bir|Yekten bir
1877|3|N|24 saatlik dijital saatte hangisi görülemez?|33:33|11:11|22:22|00:00
1878|3|N|Yazıcıdan kâğıda dökülene ne denir?|Çıktı|Girdi|Yedek|Ekran
1879|3|N|“4K Ultra HD” hangi ürünün özelliğidir?|Televizyonun|Süpürgenin|Buzdolabının|Pantolonun
1880|3|D|Hazırlanmaya vakit bulamadan “palas …” çıkılır; boşluğa ne gelir?|pandıras|püften|zemberek|çarçabuk
1881|3|D|Önceden belirlenen süreyi tamamlamak hangisidir?|Günü dolmak|Günü doğmak|Gün görmek|Güne bakmak
1882|3|D|“Dr.” neyin kısaltmasıdır?|Doktor|Direktör|Doçent|Dernek
1883|3|D|“Uğraşı” anlamına gelen hangisidir?|Meşgale|Nevale|Nihale|Şelale
1884|3|E|Masallarda prensler nasıl anlatılır?|Yakışıklı|Pejmürde|Çelimsiz|Korkak
1885|3|Y|“Eritme” çeşidi olan hangisidir?|Peynir|Zeytin|İncir|Bulgur
1886|3|S|Haltercilerin rekorları için hangisi söylenir?|Dünyaları kaldırdı|Dünyaları gezdi|Dünyaları yedi|Dünyaları sattı
1887|3|D|Uzun uzun ve kara kara düşünen kişi neye benzetilir?|Arpacı kumrusuna|Çil yavrusuna|Deli danaya|Süt kuzusuna
1888|3|M|1 metre, 1 kilometrenin kaçta biridir?|Binde|Yüzde|Onda|Milyonda
1889|3|D|Hangisi doğru yazılmış bir sözcüktür?|Jeton|Jiton|Çeton|Cetton
1890|3|N|Cep telefonu hangisinin yerine de kullanılır?|El fenerinin|El havlusunun|El freninin|El arabasının
1891|3|N|Çalma listesinde ne bulunur?|Şarkılar|Yemek tarifleri|Maç sonuçları|Faturalar
1892|3|D|“Bir hayli” ne demektir?|Pek çok|Pek az|Hiç|Yalnız bir
1893|3|K|“Bahçesi var, bağı var” sözü hangi türküdedir?|Atabarı|Çayelinden Öteye|Sarı Gelin|Drama Köprüsü
1894|3|B|Hücreler neyle incelenir?|Mikroskopla|Teleskopla|Dürbünle|Periskopla
1895|3|D|Hangisi somut addır?|Kalem|Korku|Bilgi|Sevgi
1896|3|Y|“O da domatesten” diye sebze sayılmaya çalışılan nedir?|Ketçap|Mayonez|Hardal|Bal
1897|3|D|“Alelade” ne demektir?|Olağan, sıradan|Çok acele|Çok özel|Gizlice
1898|3|D|“Handikap” ne demektir?|Engel|Yarar|El işi|Ödül
1899|3|Y|Hangisi helva çeşididir?|Keten|Saten|Kadife|İpekli
1900|3|D|Birinin gönlünü incitecek davranmaya ne denir?|Horlamak|Kollamak|Okşamak|Övmek
1901|3|H|Hangisi büyük kedilerdendir?|Leopar|Bizon|Goril|Koala
1902|3|H|İnek, boğa ve öküz hangi hayvan türüdür?|Sığır|Manda|Deve|At
1903|3|S|“Top yuvarlaktır” sözü ne anlatır?|Her sonuç olabilir|Favori hep kazanır|Maç ertelenir|Top patlaktır
1904|3|X|Pazarda “Param olsa ben alsam!” diye kim bağırır?|Satıcı|Zabıta|Müşteri|Hamal
1905|3|D|“Kanaatkâr” kişi nasıldır?|Azla yetinir|Hep daha çok ister|Çok harcar|Gösteriş yapar
1906|3|X|Yanmaz, yapışmaz yüzeyli ürün hangisidir?|Tava|Avize|Battaniye|Duvar saati
1907|3|C|“Geçti …’un pazarı, sür eşeğini Niğde’ye” sözünde hangi ilçe vardır?|Bor|Mut|Kaş|Çat
1908|4|S|Voleybolda sahayı ortadan ikiye ayıran nedir?|File|Çit|Halat|Perde
1909|4|G|Ayakta duran insanda en aşağıda olan hangisidir?|Aşil tendonu|Kürek kemiği|Göğüs kafesi|Diz kapağı
1910|4|X|Reprezant hekimlere ne tanıtır?|İlaç|Araba|Sigorta|Mobilya
1911|4|D|“Nokta atışı” mecazen ne demektir?|Tam isabet|Yanlış hesap|Kötü şans|Boşa zaman
1912|4|Y|“Tulum” ne çeşididir?|Peynir|Zeytin|Domates|Ekmek
1913|4|X|Harman savurmakta kullanılan çatallı tahta alet hangisidir?|Yaba|Orak|Saban|Düven
1914|4|X|Kâbe’nin bulunduğu yöne ne denir?|Kıble|Mihrap|Minber|Kerahet
1915|4|M|Romen rakamlarında 1 nasıl yazılır?|I|V|X|L
1916|4|K|Taklitler yaparak hikâye anlatan eski halk sanatçısı kimdir?|Meddah|Muallim|Arzuhâlci|Hafiye
1917|4|D|“Sünger gibi” ne demektir?|Çok yumuşak|Çok sert|Çok ağır|Çok parlak
1918|4|S|Cazgırın tanıttığı sporcular ne giyer?|Kıspet|Krampon|Kask|Eldiven
1919|4|D|“Bedavadan geçinen” anlamındaki sözcük hangisidir?|Haybeci|Keşideci|Yevmiyeci|Rençper
1920|4|E|“Sana gitme demeyeceğim” dizesiyle bilinen “Lavinia” kimindir?|Özdemir Asaf|Ümit Yaşar Oğuzcan|Can Yücel|Orhan Veli Kanık
1921|4|D|Hangisi kurallı cümledir?|Onlar hâlden anlamaz|Anlamaz hâlden onlar|Hâlden anlamaz onlar|Anlamaz onlar hâlden
1922|4|T|Filmlerde gladyatörler ölmeden önce kimi selamlar?|Sezar’ı|İskender’i|Napolyon’u|Cengiz Han’ı
1923|4|D|Hangi deyimin eksik sözcüğü “kedi” değildir?|“… gelen yerden tavuk esirgenmez”|“Süt dökmüş … gibi”|“… ciğere bakar gibi”|“… olalı bir fare tuttu”
1924|4|D|“Karşılık olmak, yerini tutmak” anlamına gelen hangisidir?|Tekabül etmek|Temaşa etmek|Tesadüf etmek|Tahammül etmek
1925|4|M|Bölme işareti üst üste iki ne ile yazılır?|Nokta|Virgül|Tırnak|Ayraç
1926|4|D|“Tekinsiz” ne demektir?|Güvenilir olmayan|Sessiz|Kalabalık|Renksiz
1927|4|C|Afyon denince akla hangi ürün gelir?|Kaymak|Fıstık|Kayısı|Fındık
1928|4|D|“Ateş harladı” ne demektir?|Kuvvetlendi|Söndü|Azaldı|Dumanlandı
1929|4|Y|Kırılıp sıcak suda pişirilen yumurtaya ne denir?|Poşe|Rafadan|Omlet|Kaygana
1930|4|D|“Privet” hangi dilde selamdır?|Rusça|Almanca|İspanyolca|Japonca
1931|4|T|Demokrasi ve Millî Birlik Günü hangi ayın 15’idir?|Temmuz|Mart|Eylül|Ocak
1932|4|D|Hangi atasözü “iki” sayısıyla başlamaz?|“… başa bir göz yeter”|“… arslan bir posta sığmaz”|“… at bir kazığa bağlanmaz”|“… cambaz bir ipte oynamaz”
1933|4|S|“Kramponlarını asan” sporcu hangi sporu bırakmıştır?|Futbolu|Basketbolu|Tenisi|Yüzmeyi
1934|4|D|Hangi sözcüğün harf sayısı çifttir?|Milyoner|Kim|Olmak|İster
1935|4|E|Cemal Süreya, bir iddiada soyadından hangi harfi kaybetmiştir?|Y|E|A|R
1936|4|C|Çukurova ne tür bir ovadır?|Delta|Karstik|Buzul|Krater
1937|4|D|“Y. Müh.” kısaltmasındaki “Y.” nedir?|Yüksek|Yardımcı|Yabancı|Yedek
1938|4|M|1000 metrekare neye eşittir?|1 dönüm|1 hektar|1 ar|1 kilometrekare
1939|4|B|Hangisi bir cüce gezegendir?|Plüton|Merkür|Titan|Europa
1940|4|F|Maceraları su altında geçen kahraman hangisidir?|SüngerBob|Bugs Bunny|Winnie the Pooh|Red Kit
1941|4|E|Robinson Crusoe 28 yıl nerede yaşar?|Issız adada|Şatoda|Çölde|Gemide
1942|4|S|Rakip yarı sahada en az bulunan futbolcu hangisidir?|Kaleci|Santrfor|Sağ kanat|On numara
1943|4|M|Hangi sayı 3 ile 4 arasındadır?|32/9|14/5|28/7|45/11
1944|4|M|2026’dan 60 yıl sonrası 21. yüzyılın kaçıncı çeyreğidir?|Son|İlk|İkinci|Üçüncü
1945|4|K|“Dane dane benleri var yüzünde” türküsü kimindir?|Neşet Ertaş|Âşık Veysel|Âşık Mahzuni Şerif|Arif Sağ
1946|4|Y|Aynı zamanda ekmek çeşidi olan mobilya hangisidir?|Kanepe|Şifonyer|Zigon|Etajer
1947|4|F|Jeneriğe göre iyi çocuk olursak Şirinleri görmemiz nasıldır?|Belki|Mutlaka|Asla|Her gün
1948|4|K|“Tutuştu her yanım, … ha …” türküsünde ne denir?|yandı|dondu|eridi|soldu
1949|4|D|Hangisi doğru yazılmış geometri terimidir?|Çember|Çenber|Çenver|Çemver
1950|4|D|Dizeleri “Ellerin”, “Dünyam” ve “Aşkımız” ile başlayan akrostişte hangi ad çıkar?|Eda|Naz|Gül|Oya
1951|4|D|Konuya yeniden dönebilmek için ne açık bırakılır?|Kapı|Pencere|Perde|Baca
1952|4|D|“Ücra” yer nasıldır?|Uzak ve kıyıda köşede|Merkezî|Kalabalık|Aydınlık
1953|4|D|“Önsezi”ye kaçıncı his denir?|Altıncı|Üçüncü|Beşinci|Yedinci
1954|4|S|Botla hızlı akan ırmakta yapılan spor hangisidir?|Rafting|Karting|Jogging|Trekking
1955|4|D|Alfabetik sırada en sonda hangi ad gelir?|Nedret|İsmet|Fikret|Hasret
1956|4|D|Çok ıslanan kişi neye döner?|Sıçana|Kuşa|Tavşana|Kediye
1957|4|B|Eskiden “Merih” denen gezegen hangisidir?|Mars|Venüs|Jüpiter|Satürn
1958|4|D|Alfabemizin ilk üç harfi de hangi sözcükte vardır?|Baca|Kaba|Boya|Cadde
1959|4|D|“Altın bilezik” deyimde neyi anlatır?|Meslek|Evlilik|Yaş|Şans
1960|5|T|Samuraylar hangi ülkenin savaşçılarıydı?|Japonya|Çin|Kore|Moğolistan
1961|5|X|Kuzey Atlantik Antlaşması Teşkilatı’nın kısaltması hangisidir?|NATO|UNESCO|OPEC|OECD
1962|5|X|Tavlada “şeş cihar” hangi zarlardır?|6-4|6-5|6-3|5-4
1963|5|F|Çizgi filmdeki Pepe Le Pew hangi hayvandır?|Kokarca|Ördek|Kedi|Tavşan
1964|5|D|“Kibarca olmayan, bayağı” anlamına gelen hangisidir?|Amiyane|Naçizane|Şahane|Mestane
1965|5|Y|“Starking” hangi meyvenin çeşididir?|Elmanın|Üzümün|Armudun|Kirazın
1966|5|X|Gazetecilik bölümü hangi fakültededir?|İletişim|Tıp|Mühendislik|Eczacılık
1967|5|K|Küpe ve yaka yapılan oya türü hangisidir?|Mekik oyası|Çekiç oyası|Makas oyası|Cetvel oyası
1968|5|D|“İhtisas” ne demektir?|Uzmanlık|Ortaklık|Olasılık|Uygarlık
1969|5|Y|Ana malzemesi toprak altında yetişen yemek hangisidir?|Kumpir|Mercimek çorbası|Karnıyarık|Menemen
1970|5|C|Balkanlar hangi kıtadadır?|Avrupa|Asya|Afrika|Güney Amerika
1971|5|C|Benelüks ülkelerinden biri hangisidir?|Belçika|Bulgaristan|Portekiz|İrlanda
1972|5|C|Avusturya hangi kıtadadır?|Avrupa|Avustralya|Asya|Afrika
1973|5|B|Tür sayısı en az olan grup hangisidir?|Memeliler|Omurgalılar|Hayvanlar|Ökaryotlar
1974|5|S|Futbol sahasında hangisinden yalnız bir tane vardır?|Santra noktası|Penaltı noktası|Ceza sahası|Korner direği
1975|5|M|Hangisi doğrudur?|1 kg = 1000 g|1 ton = 100 kg|1 m = 1000 cm|1 L = 100 mL
1976|5|M|Ahmet İsmet’e 3, Mehmet Fikret’e 2 elma verince hepsi eşitleniyorsa başta en çok elma kimdeydi?|Ahmet|Mehmet|İsmet|Fikret
1977|5|B|Su hangi iki elementten oluşur?|Hidrojen ve oksijen|Azot ve oksijen|Karbon ve hidrojen|Helyum ve oksijen
1978|5|C|Viyana, Budapeşte ve Prag hangi turda gezilir?|Orta Avrupa|Balkan|İskandinavya|Benelüks
1979|5|Y|“Bornova misketi” nedir?|Üzüm|Peynir|Zeytin|İncir
1980|5|D|“Bilhassa” ne demektir?|Özellikle|Tersine|Sonradan|Bütün
1981|5|C|Anamur Çayı’nın öteki adı nedir?|Dragon Çayı|Göksu|Aksu|Dalaman Çayı
1982|5|G|“Uvula” neyin tıptaki adıdır?|Küçük dilin|Bademciğin|Gırtlağın|Azı dişinin
1983|5|N|Kocaeli’deki teknoloji bölgesinin adı nedir?|Bilişim Vadisi|Bilişim Adası|Bilişim Kenti|Bilişim Ovası
1984|5|Y|Maydanoz, bulgur ve limonla yapılan Orta Doğu salatası hangisidir?|Tabule|Humus|Fattuş|Babagannuş
1985|5|C|Hangisi Fransa’dadır?|Orsay Müzesi|Prado Müzesi|Pisa Kulesi|Uffizi Galerisi
1986|5|F|Yonca Evcimik’in oynadığı “… Bediş” dizisinin adı nedir?|Çılgın|Afacan|Uzaylı|Cimcime
1987|5|D|“Meyve özü” anlamına da gelen hangisidir?|Nektar|Kozak|Başak|Reçine
1988|5|X|20 liranın arkasında kimin portresi vardır?|Mimar Kemalettin|Cahit Arf|Itri|Fatma Aliye
1989|5|B|Ampermetre neyi ölçer?|Elektrik akımını|Sıcaklığı|Basıncı|Nemi
1990|5|E|Büyük eserlerin bölüm bölüm yayımlanan parçasına ne denir?|Fasikül|Almanak|Mecmua|Broşür
1991|5|X|Şifonyer nedir?|Çekmeceli dolap|Masa lambası|Nefesli çalgı|Yemek masası
1992|5|F|Hangi filmde erkekler fes takar?|Tosun Paşa|Gülen Gözler|Ah Nerede|Selvi Boylum Al Yazmalım
1993|5|S|İki futbolcunun hat-trick yaptığı ve başka gol olmayan maçta kaç gol atılmıştır?|6|4|8|10
1994|5|S|“Kuzey Londra derbisi” hangi takımlar arasındadır?|Arsenal - Tottenham|Chelsea - Fulham|Everton - Liverpool|West Ham - Millwall
1995|5|D|“Ne yazık!” anlamına gelen hangisidir?|Heyhat|Bilahare|Mamafih|Bilakis
1996|5|C|Fethiye’deki ünlü vadi hangisidir?|Kelebekler Vadisi|Ihlara Vadisi|Güvercinlik Vadisi|Munzur Vadisi
1997|5|C|Karayip Denizi’ne kıyısı olan ülke hangisidir?|Panama|Şili|Peru|Portekiz
1998|5|X|Hangisi kumaş değildir?|İskarpin|Gabardin|Saten|Poplin
1999|5|E|“Moby Dick”teki Pequod nedir?|Gemi|Balina|Ada|Liman
2000|5|B|İyotun simgesi hangisidir?|I|İ|Io|Y
2001|5|D|“Hükümsüz kılınmak” anlamındaki sözcüğün doğru yazımı hangisidir?|Lağvedilmek|Lavedilmek|Lağfedilmek|Lağv edilmek
2002|5|X|Topraktaki fazla suyu akıtmaya ne denir?|Drenaj|Sürmenaj|Arbitraj|Montaj
2003|5|X|“Kopça”nın öteki adı nedir?|Agraf|Yüksük|Gergef|Toka
2004|5|X|Hidrografi ve Oşinografi Dairesi hangi kuvvete bağlıdır?|Deniz|Hava|Kara|Jandarma
2005|5|M|Bir sayının yarısının yarısı, çeyreğinin kaç katıdır?|1|2|4|8
2006|5|C|Dalaman Havalimanı hangi ilimizdedir?|Muğla|Kayseri|Kocaeli|Isparta
2007|6|K|Mızrapla çalınan küçük saz hangisidir?|Cura|Ney|Kudüm|Zurna
2008|6|F|Kaptan Tsubasa’nın ünlü forma numarası kaçtır?|10|1|9|7
2009|6|X|“Mest” neyin çeşididir?|Ayakkabının|Şapkanın|Gömleğin|Pantolonun
2010|6|T|Hangisi 20. yüzyılda olmuştur?|Balkan Savaşları|Lale Devri|Bursa’nın Fethi|I. Viyana Kuşatması
2011|6|F|Safinaz’a hangi iki kahraman âşıktır?|Temel Reis ve Kabasakal|Tom ve Jerry|Rick ve Morty|Asteriks ve Oburiks
2012|6|C|Marmara Bölgesi’nin en yüksek dağı hangisidir?|Uludağ|Kaz Dağı|Samanlı Dağları|Yıldız Dağları
2013|6|S|Olimpiyat bayrak yarışında bir takımda kaç kişi koşar?|4|3|5|6
2014|6|S|Arsène Wenger ve Alex Ferguson hangi ülkede şampiyon olmuştur?|İngiltere|İspanya|Almanya|İtalya
2015|6|C|Ege’nin denizden uzak, dağlık doğu bölümüne ne denir?|İç Batı Anadolu|Yukarı Sakarya|Göller Yöresi|Teke Yöresi
2016|6|N|Telefon tuşlarında “JKL” hangi rakamdadır?|5|3|4|6
2017|6|S|“Serbest” ve “grekoromen” hangi sporun dallarıdır?|Güreşin|Eskrimin|Boksun|Judonun
2018|6|D|“Demagog”un öteki adı nedir?|Laf cambazı|Söz sahibi|Söz ustası|Dil bilgini
2019|6|D|Aslına bağlı, kelimesi kelimesine çeviriye ne denir?|Motamot|Simultane|Tabldot|Adaptasyon
2020|6|H|“Altıparmak” hangi balığın irisidir?|Palamudun|Hamsinin|Kefalin|Levreğin
2021|6|C|Viyana Türkiye’nin hangi yönündedir?|Kuzeybatı|Kuzeydoğu|Güneybatı|Güneydoğu
2022|6|S|Arjantin’in Batı Almanya’yı yenip kazandığı Dünya Kupası hangi yıldadır?|1986|1978|1994|1974
2023|6|Y|Hangisi hamur işidir?|Boşnak mantısı|Risotto|Karpaçyo|Şatobriyan
2024|6|X|Yapay dokuma ipliği hangisidir?|Orlon|Keten|İpek|Yün
2025|6|S|Satrançta şah ve kaleyle yapılan özel hamle hangisidir?|Rok|Gambit|Pat|Çatal
2026|6|B|Uzaya çıkan ilk kadın kimdir?|Valentina Tereşkova|Sally Ride|Svetlana Savitskaya|Mae Jemison
2027|6|T|Osmanlı hangi savaşta yoktu?|Dandanakan|Ankara|Kırım|Trablusgarp
2028|6|D|“Parçalar arasındaki uyum” anlamına gelen hangisidir?|İnsicam|İnisiyatif|İrtifa|İmtiyaz
2029|6|Y|“Arnavut” ne çeşididir?|Biber|Kabak|Fasulye|Patates
2030|6|Y|Kırkağaç kavunu hangi ilimizindir?|Manisa|Muğla|İzmir|Antalya
2031|6|K|Ennio Morricone ve Hans Zimmer ne yapar?|Beste|Heykel|Mimari proje|Roman
2032|6|H|Denizyıldızı hangi gruptandır?|Derisi dikenliler|Eklem bacaklılar|Yumuşakçalar|Balıklar
2033|6|B|Yalnız bir doğal uydusu olan gezegen hangisidir?|Dünya|Mars|Venüs|Jüpiter
2034|6|B|Havanın yaklaşık beşte dördü hangi gazdır?|Azot|Oksijen|Argon|Karbondioksit
2035|6|C|Adının ilk iki harfi ünsüz olan ilimiz hangi bölgededir?|Karadeniz|Ege|İç Anadolu|Akdeniz
2036|6|S|İki futbolcunun hat-trick yaptığı maç hangi skorla bitemez?|5-2|4-3|6-0|5-4
2037|6|F|“Kara Şimşek”teki konuşan otomobilin adı nedir?|KITT|Herbie|ALF|Bumblebee
2038|6|C|Nene Hatun Tarihî Millî Parkı hangi ilimizdedir?|Erzurum|Sivas|Gümüşhane|Kars
2039|6|C|Panama Kanalı Atlas Okyanusu’nu nereye bağlar?|Büyük Okyanus’a|Hint Okyanusu’na|Kızıldeniz’e|Akdeniz’e
2040|6|T|Halikarnassos bugün hangi ilimizdedir?|Muğla|İzmir|Aydın|Çanakkale
2041|6|H|Kobra nedir?|Yılan|Balık|Kuş|Kertenkele
2042|6|F|“İhtiyarlara Yer Yok”taki seri katili kim oynamıştır?|Javier Bardem|Josh Brolin|Tommy Lee Jones|Woody Harrelson
2043|6|Y|Rize’nin üzümle yapılan tatlısı hangisidir?|Pepeçura|Zerde|Laz böreği|Kabak tatlısı
2044|6|F|“Er Ryan’ı Kurtarmak” hangi savaşı anlatır?|II. Dünya Savaşı|I. Dünya Savaşı|Vietnam Savaşı|Kore Savaşı
2045|6|F|Richie Rich’in köpeğinin adı nedir?|Dolar|Pluto|Rin Tin Tin|Snoopy
2046|6|F|“Çiçek Abbas”ta “Âşıksan vur saza, şoförsen bas gaza” diyene ne cevap verilir?|Sevene can feda, sevmeyene elveda|Hatalıysam ara|Rampaların ustasıyım|Yollar benim, yolcu senin
2047|6|C|Pasinler, İspir ve Horasan hangi ilimizdedir?|Erzurum|Erzincan|Ağrı|Bayburt
2048|6|C|Denize kıyısı olan illerimizin en büyüğü hangisidir?|Antalya|Mersin|İzmir|Muğla
2049|6|T|Assos hangi ilimizdedir?|Çanakkale|Gaziantep|Antalya|Çorum
2050|6|F|“Tom ve Jerry”deki buldok kimdir?|Spike|Pluto|Astro|Droopy
2051|6|B|Güneş’e en uzak gezegen hangisidir?|Neptün|Uranüs|Satürn|Jüpiter
2052|6|D|“Bej” nasıl bir renktir?|Sarıya çalan açık kahve|Mora çalan kırmızı|Koyu yeşil|Açık mavi
2053|6|Y|“Karnıkara” hangi bakliyattır?|Börülce|Nohut|Mercimek|Bakla
2054|7|C|Aziz Sancar’ın adını taşıyan havalimanı hangi ilimizdedir?|Mardin|Kars|Hatay|Batman
2055|7|C|Yanardağ tepesindeki geniş, kazan biçimli çukur hangisidir?|Kaldera|Obruk|Tombolo|Polye
2056|7|X|+994 hangi ülkenin telefon kodudur?|Azerbaycan’ın|Gürcistan’ın|Ermenistan’ın|Kazakistan’ın
2057|7|C|İsfahan ve Kirman hangi ülkededir?|İran|Irak|Afganistan|Özbekistan
2058|7|E|İlk baskısı en eski olan roman hangisidir?|Don Kişot|Muhteşem Gatsby|Bülbülü Öldürmek|Yüzyıllık Yalnızlık
2059|7|T|1389’da I. Murad’ın Sırplarla yaptığı savaş hangisidir?|I. Kosova|II. Kosova|Niğbolu|Mohaç
2060|7|E|“Gidin gemiler, gidin” dizesinin şairi kimdir?|Turgut Uyar|Behçet Necatigil|Attila İlhan|Ece Ayhan
2061|7|E|“Duygusal Eğitim” ve “Salammbô”nun yazarı kimdir?|Gustave Flaubert|Émile Zola|Stendhal|Honoré de Balzac
2062|7|E|“Yol Ayrımı” romanının yazarı kimdir?|Kemal Tahir|Orhan Kemal|Yusuf Atılgan|Ahmet Hamdi Tanpınar
2063|7|C|Karpatlar hangi ülkede yoktur?|Estonya|Romanya|Polonya|Slovakya
2064|7|C|Hangi ülke en güneydedir?|Avustralya|Avusturya|İsviçre|İsveç
2065|7|S|Fenerbahçe’yi 2008’de Şampiyonlar Ligi çeyrek finaline taşıyan teknik direktör kimdir?|Zico|Christoph Daum|Luis Aragonés|Aykut Kocaman
2066|7|F|Adile Naşit ile Münir Özkul hangi filmde karı kocadır?|Neşeli Günler|Süt Kardeşler|Tosun Paşa|Mavi Boncuk
2067|7|E|Hangisi Franz Kafka’nındır?|Milena’ya Mektuplar|Sahilde Kafka|Goriot Baba|Bozkırkurdu
2068|7|E|İlk baskısı en yeni olan roman hangisidir?|Bayan Dalloway|Anna Karenina|Jane Eyre|Sefiller
2069|7|E|Anna Karenina’nın âşık olduğu Vronski’nin unvanı nedir?|Kont|Dük|Baron|Prens
2070|7|E|Cemal Süreya’nın “Aşk” şiiri “Şimdi sen kalkıp gidiyorsun” diye başlar; sonra ne der?|Git|Kal|Gitme|Dön
2071|7|F|TRT’nin “Çalıkuşu” dizisinde Feride’yi kim oynamıştır?|Aydan Şener|Müjde Ar|Perihan Savaş|Hülya Avşar
2072|7|K|“Stendhal sendromu” hangi şehrin adıyla da anılır?|Floransa|Viyana|Venedik|Barselona
2073|7|T|Halil İnalcık, Osmanlı’nın kuruluşunu hangi savaşla başlatır?|Koyunhisar|Malazgirt|Sırpsındığı|Niğbolu
2074|7|F|Tarık Akan ve Necla Nazır hangi filmde kendi adlarıyla oynar?|Ateş Böceği|Ah Nerede|Tatlı Dillim|Gülen Gözler
2075|7|S|Premier Lig logosunda hangi hayvan vardır?|Aslan|Kartal|At|Horoz
2076|7|E|Hangisi Kral Arthur’un şövalyesidir?|Lancelot|Robin Hood|William Tell|Ivanhoe
2077|7|E|Émile Zola’nın romanı hangisidir?|Germinal|Vadideki Zambak|Sefiller|Kırmızı ve Siyah
2078|7|S|“Sparta” ve “Slavia” hangi şehrin takımlarıdır?|Prag|Sofya|Varşova|Bükreş
2079|7|E|“Ateş ve Güneş”in yazarı kimdir?|Falih Rıfkı Atay|Refik Halit Karay|Ruşen Eşref Ünaydın|Yakup Kadri Karaosmanoğlu
2080|7|D|“Âlim unutmuş, … unutmamış” atasözünde boşluğa ne gelir?|kalem|kitap|kâğıt|zaman
2081|7|F|Peter Parker (Örümcek Adam) gazetede ne iş yapar?|Fotoğrafçılık|Köşe yazarlığı|Matbaacılık|Dağıtıcılık
2082|7|E|“Goriot Baba”nın yazarının öteki romanı hangisidir?|Vadideki Zambak|Anna Karenina|Germinal|Sefiller
2083|7|E|İzmarit Nuri ve Zilha hangi oyunun kişileridir?|Keşanlı Ali Destanı|Lüküs Hayat|Cibali Karakolu|Kanlı Nigâr
2084|7|C|Güney Amerika ile Antarktika arasındaki geçit hangisidir?|Drake Geçidi|Bering Boğazı|Bass Boğazı|Hudson Boğazı
2085|7|C|Türkçe adı “U” ile başlayan hiçbir ülke hangi kıtada değildir?|Kuzey Amerika’da|Afrika’da|Avrupa’da|Asya’da
2086|7|E|“Alacakaranlık” serisinin yazarı kimdir?|Stephenie Meyer|Suzanne Collins|J. K. Rowling|Veronica Roth
2087|7|T|II. Viyana Kuşatması hangi padişah dönemindedir?|IV. Mehmed|I. Süleyman|IV. Murad|III. Selim
2088|7|M|7’nin küpü kaçtır?|343|216|512|294
2089|7|E|“Sesinde ne var biliyor musun” dizesinin geçtiği “Sekiz On Vapuru” kimindir?|Cemal Süreya|Ahmet Haşim|Edip Cansever|Ziya Osman Saba
2090|7|F|“Umut Işığım” filminde Bradley Cooper’ın babasını kim oynamıştır?|Robert De Niro|Al Pacino|Sean Penn|Dustin Hoffman
2091|7|E|Goethe’nin eseri hangisidir?|Faust|Ana|Budala|Haydutlar
2092|7|D|Açlıktan midede duyulan ezikliğe ne denir?|Kıyıntı|Kırıntı|Kaşıntı|Sızıntı
2093|7|K|Lahey’deki Mauritshuis Müzesi’nde hangi tablo vardır?|İnci Küpeli Kız|Guernica|Mona Lisa|Çığlık
2094|7|C|Ho Chi Minh şehrinin eski adı nedir?|Saygon|Hanoi|Bangkok|Rangun
2095|7|K|Uffizi Galerisi’nde hangi tablo vardır?|Venüs’ün Doğuşu|Gece Devriyesi|Guernica|Yıldızlı Gece
2096|7|K|Pink Floyd ve Led Zeppelin hangi şehirde kurulmuştur?|Londra|Manchester|Liverpool|New York
2097|7|T|Mevlânâ’nın “Sultanü’l-Ulema” diye bilinen babası kimdir?|Bahaeddin Veled|Ahmed Yesevi|Şems-i Tebrizî|Sadreddin Konevî
2098|7|F|“Bir Zamanlar… Hollywood’da” filminde kim oynamamıştır?|Jennifer Aniston|Brad Pitt|Leonardo DiCaprio|Margot Robbie
2099|7|F|Ingrid Bergman ve Humphrey Bogart’ın 1942 yapımı filmi hangisidir?|Casablanca|Malta Şahini|Rüzgâr Gibi Geçti|Tiffany’de Kahvaltı
2100|7|M|İkizkenar dik üçgende iki açının toplamı hangisi olabilir?|135°|120°|150°|100°
2101|7|F|Kemal Sunal ile Şener Şen hangi filmde birlikte oynamamıştır?|Mavi Boncuk|Davaro|Tosun Paşa|Kibar Feyzo
2102|7|E|“Ve Günler Yürümeye Başladı”nın yazarı kimdir?|Eduardo Galeano|Italo Calvino|José Saramago|Mario Benedetti
2103|8|G|Aralık 2019’da ortaya çıkan salgın hastalığın resmî adı nedir?|COVID-19|SARS|COVID-20|MERS
2104|8|G|Yetişkin ağzında yaklaşık kaç bakteri bulunur?|Milyarlarca|Yüzlerce|Binlerce|Onlarca
2105|8|M|Hangi sayının karesi ile küpünde 0-9 arası bütün rakamlar birer kez geçer?|69|57|72|84
2106|8|X|Fransız Michel Lotito 1978-1980 arasında ne yemiştir?|Uçak|Tren|Otobüs|Tekne
2107|8|F|1967’de filmini yarım bırakıp giden ve gazete ilanıyla aranan yönetmen kimdir?|Metin Erksan|Atıf Yılmaz|Lütfi Akad|Halit Refiğ
2108|8|G|2019’daki bir araştırmada sivrisinekler en çok hangi kan grubunu seçmiştir?|0|A|B|AB
2109|8|F|Marlon Brando “Baba”yı çekerken kaç yaşındaydı?|47|57|62|67
2110|8|D|“Poğaça” sözcüğünün Latince kökeni ne demektir?|Ateş|Su|Toprak|Tahta
2111|8|E|Louis Aragon hangi eser için “dünyanın en güzel aşk hikâyesi” demiştir?|Cemile|Kürk Mantolu Madonna|Fatih-Harbiye|Huzur
2112|8|H|Dünyada yaklaşık kaç dev panda vardır?|2.000-3.000|200-300|20.000-30.000|100.000
2113|8|S|İlk Paralimpik Oyunları hangi yıl yapılmıştır?|1960|1936|1948|1984
2114|8|F|Halle Berry En İyi Kadın Oyuncu Oscar’ını hangi yıl almıştır?|2002|1992|1996|2010
2115|8|H|Hangisi böcek değildir?|Sümüklü böcek|Uğur böceği|Bok böceği|Ateş böceği
2116|8|X|Hangisi kıymetli maden sayılır?|Platin|Bakır|Kurşun|Çinko
2117|8|S|1997’de Fransa’daki bisiklet yarışında yarışçıların önünde hangi hayvan koşmuştur?|At|Köpek|İnek|Geyik
2118|8|C|Nerede her yön güneydir?|Kuzey Kutbu’nda|Güney Kutbu’nda|Ekvator’da|Everest’te
2119|8|H|Karada yaşayan en büyük etçil hangisidir?|Kutup ayısı|Bengal kaplanı|Afrika aslanı|Sırtlan
2120|8|F|“Çöpçüler Kralı”ndaki Abdi’nin soyadı nedir?|Şakrak|Şıkır|Şeker|Şipşak
2121|8|G|Bir çalışmaya göre 3 dakika göz göze bakan çiftlerde ne olmuştur?|Kalp atışları eşleşmiş|Uykuları gelmiş|Ateşleri çıkmış|Elleri titremiş
2122|8|N|Orville Wright’ın 1903’teki ilk uçuşu ne kadar sürmüştür?|12 saniye|59 saniye|12 dakika|3 dakika
2123|8|N|İnsansı bir robotun yürüdüğü rekor mesafe kaç kilometredir?|106|12|42|250
2124|8|X|2015’te Çin’de kaza geçiren bir adamı ziyarete gelen 17 kişi onun nesi çıkmıştır?|Sevgilisi|Alacaklısı|Kardeşi|Çocuğu
2125|8|G|En hızlı kasımız nerededir?|Gözde|Dilde|Kalpte|El bileğinde
2126|8|G|Hangi organın naklinde eskisi genellikle yerinde bırakılır?|Böbrek|Kalp|Karaciğer|Akciğer
2127|8|T|İlk Türk uçağını yapan pilot ve mühendis kimdir?|Vecihi Hürkuş|Sabiha Gökçen|Nuri Killigil|Hezarfen Ahmed Çelebi
2128|8|H|Okyanusun binlerce metre dibinde sürekli yaşayan üyesi olmayan grup hangisidir?|Balinalar|Ahtapotlar|Yengeçler|Balıklar
2129|8|D|TDK’ye göre “çift teker” nedir?|Bisiklet|Motosiklet|El arabası|Kağnı
2130|8|S|Basketbol potasının çemberi kaç santimetre çapındadır?|45|35|40|55
2131|8|X|TYT’ye 2025’te yaklaşık kaç kişi girmiştir?|2.350.000|850.000|1.350.000|4.650.000
2132|8|G|Köprücük kemiğinin ardındaki çukura ne denir?|Tuzluk|Yağlık|Suluk|Kaşıklık
2133|8|D|TDK’de “sağlık ocağı” ile eş anlamlı olan hangisidir?|Dispanser|Sanatoryum|Poliklinik|Revir
2134|8|X|ABD’de bir kadın neyi bırakmak için hapse girmek istemiştir?|Sigarayı|Kahveyi|Şekeri|Telefonu
2135|8|M|Türkçede ondalık kısım hangi işaretle ayrılır?|Virgül|Nokta|İki nokta|Noktalı virgül
2136|8|C|Türkiye’nin ilk millî parkı hangi ilimizdedir?|Yozgat|Bolu|Bursa|Ankara
2137|8|E|Hangi yazar çift, kedileri Güliver için gazeteye ölüm ilanı vermiştir?|Tomris ve Turgut Uyar|Sevim ve Edip Cansever|Zuhal ve Cemal Süreya|Güler ve Can Yücel
2138|8|X|Türk Medeni Kanunu’na göre nişanlanma ne ile olur?|Evlenme vaadiyle|Yüzük takmayla|Aile izniyle|Noter onayıyla
2139|8|G|Vücudumuzdaki hücrelerin yaklaşık yüzde kaçı bakteridir?|56|16|26|86
2140|8|S|Maraton kaç metredir?|42.195|32.195|40.195|45.195
2141|8|C|1946’da Türkiye’nin nüfusu yaklaşık kaç milyondu?|19|9|34|42
2142|8|X|Ölmüş bekârları birbiriyle “evlendirme” geleneği hangi ülkededir?|Çin|Meksika|Senegal|Yeni Zelanda
2143|8|T|1800’lerin sonunda ABD’de Kızılderilileri aç bırakmak için hangi hayvan kitleler hâlinde öldürülmüştür?|Bizon|Lama|Antilop|Geyik
2144|8|B|Hangisi lahana ailesinden değildir?|Kereviz|Karnabahar|Brokoli|Brüksel lahanası
2145|9|D|“Şahin küçüktür ama koca … havadan indirir” atasözünde hangi kuş vardır?|turnayı|kartalı|leyleği|kazı
2146|9|D|Hangi sözcük bir renk adıdır?|Patlıcani|Maydanozi|Soğani|Maruli
2147|9|C|Norveç’in hangi ülkeyle kara sınırı yoktur?|Danimarka|İsveç|Rusya|Finlandiya
2148|9|K|2011’de 9,8 milyon sterline satılan rekor çalgı hangisidir?|Keman|Piyano|Çello|Gitar
2149|9|C|1922’de dünya nüfusu yaklaşık kaç milyardı?|2|1|3|4
2150|9|F|Kemal Sunal hangi filmde “Kemal” adlı kişiyi oynamamıştır?|Gol Kralı|Sahte Kabadayı|Doktor Civanım|Garip
2151|9|B|Fosforun simgesi hangisidir?|P|F|Fo|S
2152|9|C|Çamlıyayla hangi ilimizin ilçesidir?|Mersin|Rize|Adana|Bursa
2153|9|F|“Esaretin Bedeli” kaç Oscar kazanmıştır?|0|1|5|7
2154|9|B|Hangisi bir elementin simgesi değildir?|M|I|V|Y
2155|9|D|Yunancada soru işareti yerine hangi işaret kullanılır?|Noktalı virgül|Ünlem|Üç nokta|İki nokta
2156|9|Y|Evliya Çelebi’nin hamsi pilakisinde hangisi yoktur?|Domates|Pırasa|Kereviz|Tarçın
2157|9|G|ABD’deki bir araştırmada Alzheimer’dan ölüm oranı en düşük meslek hangisidir?|Taksi şoförlüğü|Çevirmenlik|Marangozluk|Bakıcılık
2158|9|X|İşaret dilinde yumruğu göğse koymak ne demektir?|Üzgünüm|Teşekkürler|Hayır|Güveniyorum
2159|9|C|Karantina Adası hangi ilçededir?|Urla|Adalar|Kuşadası|Ayvalık
2160|9|X|Boru sökmekte kullanılan anahtar hangi hayvanın adını taşır?|Papağanın|Martının|Kaplumbağanın|Güvercinin
2161|9|S|UEFA Avrupa Ligi’ni en çok kazanan takım hangisidir?|Sevilla|Milan|Atlético Madrid|Liverpool
2162|9|X|ABD’li bir çift resmen evli olmadığını kaç yıl sonra öğrenmiştir?|48|12|24|36
2163|9|T|Piri Reis nerede doğmuştur?|Gelibolu|Bodrum|Alanya|Sinop
2164|9|T|Balkan Antantı, Sadabat Paktı ve Montrö’nün üçüne de taraf olan ülke hangisidir?|Türkiye|İran|Irak|Yunanistan
2165|9|D|TDK’deki “bal” maddesinde hangi meyvenin adı geçer?|İncir|Portakal|Üzüm|Elma
2166|9|K|“Yüreğinde yâr aşkı olmayan bu sazı çalarsa tıngırdatır” sözü kimindir?|Neşet Ertaş|Âşık Veysel|Âşık Mahzuni Şerif|Musa Eroğlu
2167|9|B|Hangisi kimyada bir bileşik grubu değildir?|Alkonlar|Alkanlar|Alkenler|Alkinler
2168|9|T|IV. Murad’ın annesi kimdir?|Kösem Sultan|Hürrem Sultan|Hafsa Sultan|Nurbanu Sultan
2169|9|D|“Maslak” ne demektir?|Sürekli su akan boru|Yol ayrımı|Yüksek tepe|Bostan kuyusu
2170|9|F|Ümit Besen’in hangi adda bir filmi yoktur?|Okul Yolunda|Islak Mendil|Nikâh Masası|Dostlar Sağ Olsun
2171|9|S|Sarı ve kırmızı kart ilk kez hangi Dünya Kupası’nda kullanılmıştır?|1970|1958|1966|1974
2172|9|N|TÜİK 2025 verilerinde kadınların yapay zekâyı erkeklerden çok kullandığı yaş grubu hangisidir?|16-24|25-34|35-44|45-54
2173|9|T|Türk Dil Kurumu 1932’de hangi adla kurulmuştur?|Türk Dili Tetkik Cemiyeti|Türk Lisanı Heyeti|Dil Encümeni|Türk Filoloji Enstitüsü
2174|9|H|Atın alnındaki beyaz lekeye ne denir?|Sakar|Doru|Yele|Yağız
2175|9|X|Kurban Bayramı hangi hicri aydadır?|Zilhicce|Zilkade|Muharrem|Şevval
2176|9|M|1 milyar saniye yaklaşık ne kadardır?|32 yıl|32 ay|32 hafta|320 yıl
2177|9|C|Gökçeada’nın eski adı nedir?|İmroz|Tenedos|Marmara|Truva
2178|10|G|2021-2024’te kumar bağımlılığı için Yeşilay’a başvuranların yaklaşık yüzde kaçı kadındır?|3|13|33|53
2179|10|C|Hangi ülkenin anayasasında resmî dil yazar?|Moğolistan|Arjantin|Meksika|Birleşik Krallık
2180|10|E|Mehmet Âkif’in “Safahat”ının adı ne demektir?|Evreler|Huzur|Berraklık|Hatıralar
2181|10|D|Atasözüne göre at nallanırken hangi hayvan ayak uzatmaz?|Horoz|Eşek|Kurbağa|Köpek
2182|10|T|Termessos hangi ilimizdedir?|Antalya|Aydın|Denizli|Burdur
2183|10|D|Kararsızlıkla gezinmek anlamındaki deyim hangisidir?|Üç aşağı beş yukarı dolaşmak|Bir sağa bir sola sapmak|İki ileri bir geri gitmek|Dört dönmek
2184|10|C|Denizaşırı topraklarıyla en çok saat dilimi olan ülke hangisidir?|Fransa|Rusya|ABD|Birleşik Krallık
2185|10|T|En son ölen hangisidir?|Charlie Chaplin|Elvis Presley|Pablo Picasso|Bruce Lee
2186|10|B|Ege’de “dalgan” neye denir?|Isırgan otuna|Ördeğe|Gül dikenine|Deniz yosununa
2187|10|D|“Şafaklamak” ile eş anlamlı olan hangisidir?|Sabahlamak|Uyumak|Özlemek|Erken yatmak
2188|10|H|2023 verilerine göre en çok evcil kedi hangi ülkededir?|Fransa|Türkiye|Hollanda|Belçika
2189|10|T|Gagarin uzaya çıktığında Sovyet lideri kimdi?|Nikita Kruşçev|Josef Stalin|Leonid Brejnev|Mihail Gorbaçov
2190|10|X|2025’te boşanmalarda velayetin yaklaşık yüzde kaçı anneye verilmiştir?|75|35|55|95
2191|10|E|Nizami ve Şeyhî’nin mesnevisinde Şirin kimi sever?|Hüsrev’i|Ferhat’ı|Rüstem’i|Kerem’i
2192|11|S|2030 Dünya Kupası’nın üç ana ev sahibi hangileridir?|İspanya, Portekiz, Fas|Brezilya, Arjantin, Uruguay|Mısır, Yunanistan, Suudi Arabistan|İngiltere, İrlanda, İskoçya
2193|11|B|Hangisi çiçekli bir bitkidir?|Cırcamuk|Cırdaval|Cırboğa|Cırlayık
2194|11|B|Kaju ağacının öteki adı nedir?|Birader ağacı|Kaynana ağacı|Ata ağacı|Elti ağacı
2195|11|S|Resmî maçta Barcelona’yı yenen ilk Türk futbol takımı hangisidir?|Trabzonspor|Galatasaray|Beşiktaş|Fenerbahçe
2196|12|T|23 Nisan 1920 hicri takvimde hangi aya denk gelir?|Şaban|Recep|Ramazan|Şevval
2197|1|K|Çalmak için hangisine üflenir?|Blokflüt|Piyano|Darbuka|Kemençe
2198|4|E|Hangi ad bir Rus yazarına değil, bir roman kişisine aittir?|Raskolnikov|Puşkin|Çehov|Gorki
2199|6|K|Orkestrada vurularak çalınan çalgı hangisidir?|Timpani|Fagot|Obua|Viyola
2200|1|K|“Bak postacı geliyor, … veriyor” şarkısında ne denir?|selam|çiçek|haber|şeker
2201|1|G|Hangisi iç organ değildir?|Burun|Kalp|Mide|Karaciğer
2202|1|X|Memnun kalan müşteri internete ne yazar?|Olumlu yorum|Şikâyet|Dilekçe|İhbar
2203|1|X|Yazılı sınavda en çok ne kullanılır?|Kalem|Tencere|Yastık|Çekiç
2204|1|X|İki kişide aynı olamayan bilgi hangisidir?|T.C. kimlik numarası|Ad|Soyad|Doğum tarihi
2205|1|X|Yatmadan önce birbirimize ne deriz?|İyi geceler|Günaydın|Tünaydın|İyi sabahlar
2206|1|K|Gitar neyle çalınır?|Elle|Dizle|Dirsekle|Ayakla
2207|1|D|İçeceği hiç durmadan içmeye ne denir?|Bir dikişte içmek|Bir ilmekte içmek|Bir düğümde içmek|Bir sökükte içmek
2208|1|X|Basamaklarına basılarak çıkılan nedir?|Merdiven|Lambader|Mangal|Şofben
2209|1|X|Güzellik yarışması birincisinin başına ne takılır?|Taç|Bere|Kask|Kasket
2210|1|Y|Hamburger ekmeğinin arasına ne konur?|Köfte|Baklava|Pilav|Aşure
2211|1|F|Filmlerde yaramazlık yapan çocuk nereye gönderilir?|Odasına|Sinemaya|Lunaparka|Pikniğe
2212|1|S|Futbolcular tekmeliği nereye takar?|Bacağa|Kola|Başa|Bele
2213|1|D|Uzun süre spor yapmayan kişi ne der?|Hamlamışım|Parlamışım|Sararmışım|Kaynamışım
2214|1|D|Bozuk eşyayı düzeltmeye ne denir?|Onarmak|Budamak|Yırtmak|Sarsmak
2215|1|Y|Sıra gecesinde ne yoğrulur?|Çiğ köfte|Ekmek|Mantı|Erişte
2216|1|D|“Tadımlık” ne demektir?|Çok az|Çok fazla|Çok acı|Çok eski
2217|1|X|Gömlek ve pantolon hangi mağazada satılır?|Giyim|Beyaz eşya|Mobilya|Oto yedek parça
2218|1|F|Yeni filmlerin fragmanı nasıl biter?|Çok yakında|Çoktan bitti|Geçen yıl|Hiçbir zaman
2219|1|N|Telefon alarmı çalınca hangi seçenek çıkar?|Ertele|Beğen|Paylaş|Kopyala
2220|1|D|“Hayat arkadaşı” kimdir?|Eş|Komşu|Müdür|Rakip
2221|1|H|Devenin sırtındaki çıkıntıya ne denir?|Hörgüç|Toynak|Yele|Boynuz
2222|1|X|Renkli camlı gözlük bizi neden korur?|Güneşten|Yağmurdan|Rüzgârdan|Gürültüden
2223|1|S|Dalgıç ayağına ne giyer?|Palet|Çizme|Terlik|Krampon
2224|1|X|Havasız odada ne açılır?|Pencere|Televizyon|Fırın|Musluk
2225|1|D|Boş boş bakan kişi neyin trene baktığı gibi bakar?|Öküzün|Kedinin|Kuşun|Balığın
2226|1|X|Sınavda hangisi kullanılabilir?|Numaralı gözlük|Cep telefonu|Kulaklık|Tablet
2227|1|D|“Takma kafana” ne demektir?|Üzülme|Şapkanı çıkar|Acele et|Uyan
2228|1|X|Kara tahtaya neyle yazılır?|Tebeşirle|Tükenmezle|Kibritle|Fırçayla
2229|1|Y|Ocaktan alınan yemek bir süre ne yapmaya bırakılır?|Dinlenmeye|Yürümeye|Konuşmaya|Büyümeye
2230|1|X|“Bazalı” ve “bazasız” olan eşya hangisidir?|Yatak|Buzdolabı|Avize|Ayna
2231|1|X|Bebek neden kucakta sallanır?|Uyusun diye|Acıksın diye|Ağlasın diye|Üşüsün diye
2232|1|Y|Külahı uzatıp geri çeken satıcı ne satar?|Maraş dondurması|Simit|Kestane|Pişmaniye
2233|1|X|Bijon anahtarı ne değiştirirken kullanılır?|Araba lastiği|Ampul|Perde|Musluk
2234|1|D|“Tereddüt” eden kişi nasıldır?|Kararsız|Neşeli|Öfkeli|Huzurlu
2235|1|X|Zinciri atan taşıt hangisidir?|Bisiklet|Vapur|Uçak|Kızak
2236|1|Y|Açılan süt buzdolabında ne kadar dayanır?|Birkaç gün|Birkaç ay|Birkaç yıl|Birkaç hafta
2237|1|X|Prizlerdeki güvenlik kilidi kimleri korur?|Çocukları|Şoförleri|Aşçıları|Sporcuları
2238|1|X|Veli toplantısına kim katılır?|Öğrencinin ebeveyni|Komşular|Müşteriler|Turistler
2239|1|D|Açık ve sıcak hava için “günlük …” derken ne denir?|güneşlik|gölgelik|yağmurluk|sislik
2240|1|S|Hangisi olimpik bir spordur?|Güreş|Uzun eşek|Çelik çomak|Saklambaç
2241|1|X|Apartman girişindeki yazı neyi kapatmamızı ister?|Kapıyı|Radyoyu|Defteri|Şemsiyeyi
2242|1|X|Motosiklet kaskı nereye takılır?|Başa|Ele|Bele|Dize
2243|1|D|Atasözüne göre çiviyi ne söker?|Çivi|Çekiç|Vida|Kerpeten
2244|1|X|Aşçının işi nedir?|Yemek pişirmek|Uçak kullanmak|Hasta bakmak|Film çekmek
2245|1|X|“Yakın mı, uzak mı?” sorusu kime sorulur?|Gözlük takana|Kravat takana|Şapka takana|Kemer takana
2246|1|Y|Hangi meyvenin kurutulmuşu Malatya’nın simgesidir?|Kayısı|Çilek|Muz|Kiraz
2247|1|X|Otobüs kartına para yükleme işlemine ne denir?|Dolum|Kesim|Çekim|Sayım
2248|1|X|Yeni araba alana “… taş değmesin” derken ne denir?|tekerine|camına|kornasına|farına
2249|1|D|“Şu yoğurdu sarımsaklasak da mı saklasak” sözü nedir?|Tekerleme|Şarkı|Atasözü|Fıkra
2250|1|D|Sıkıntıya katlanan kişi neyini sıkar?|Dişini|Saçını|Kulağını|Burnunu
2251|1|D|Atasözüne göre “huylu huyundan …”?|vazgeçmez|utanmaz|korkmaz|bıkmaz
2252|1|X|Dilekleri gerçekleştiren değnek nasıldır?|Sihirli|Kırık|Eğri|Islak
2253|1|D|Alfabemizdeki harfler ikiye nasıl ayrılır?|Ünlü ve ünsüz|Kısa ve uzun|Eski ve yeni|Kolay ve zor
2254|1|X|Tek yumurta ikizimiz neyimiz olur?|Kardeşimiz|Kuzenimiz|Yeğenimiz|Dayımız
2255|1|X|Emniyet kemeri nerede takılır?|Otomobilde|Halayda|Şezlongda|Yatakta
2256|1|D|“Kalbi boş” kişinin nesi yoktur?|Sevgilisi|Evi|Parası|Arabası
2257|1|N|Selfie nedir?|Kendi fotoğrafını çekmek|Şarkı söylemek|Yemek yapmak|Koşu yapmak
2258|1|X|Bulaşık makinesine hangisi konmaz?|Ayakkabı|Tabak|Kaşık|Bardak
2259|2|X|“8’li Vagon Bölgesi” yazısı nerede görülür?|Metroda|Havalimanında|İskelede|Otoparkta
2260|2|D|“Herkes gibisin” ne demektir?|Sıradansın|Çok özelsin|Eşsizsin|Bambaşkasın
2261|2|K|İlkokulda blokflütle ne öğretilir?|Nota|Harita|Sayı|Hücre
2262|2|X|Açılınca yatak olan eşya hangisidir?|Kanepe|Sehpa|Vestiyer|Gardırop
2263|2|X|Kötü şoföre “Kasaptan mı aldın?” derken ne kastedilir?|Ehliyet|Araba|Kask|Eldiven
2264|2|X|Taksi nedir?|Ücretli binilen otomobil|Kiralık bisiklet|Küçük vapur|Gece otobüsü
2265|2|X|Lunaparkta hangi araba vardır?|Çarpışan|Uçan|Yüzen|Konuşan
2266|5|C|Yüz ölçümü bakımından hangisi ötekileri de kapsar?|Dünya|Avrasya|Asya|Avrupa
2267|2|X|Hangi sayıdan tavşan resmi çizilir?|62|17|40|99
2268|2|F|1994 yapımı Oscarlı animasyon hangisidir?|Aslan Kral|Buz Devri|Shrek|Arabalar
2269|2|M|60 saniye kaç dakikadır?|1|2|6|10
2270|2|D|Öfkesi geçen kişiye ne olmuştur?|Yumuşamıştır|Sertleşmiştir|Kızarmıştır|Paslanmıştır
2271|2|X|Kareli ve çizgili çeşitleri olan hangisidir?|Defter|Silgi|Pergel|Kalemtıraş
2272|2|X|Burnu havuçtan yapılan adam hangisidir?|Kardan adam|Demir adam|Teneke adam|Tahta adam
2273|2|D|“Alıngan” kişi nasıldır?|Çabuk gücenir|Hiç aldırmaz|Çok konuşur|Çok güler
2274|2|X|Zamanı öğrenmek için neye bakılır?|Saate|Avizeye|Halıya|Sürahiye
2275|2|X|Hangi törende hem halay çekilir hem horon tepilir?|Düğünde|Mezuniyet sınavında|Mülakatta|Duruşmada
2276|2|X|Meyve neyle soyulur?|Bıçakla|Penseyle|Tornavidayla|Kaşıkla
2277|2|D|Hangisi samimi bir seslenmedir?|Kanka, ne haber?|Sayın müdürüm|Muhterem efendim|Değerli konuklar
2278|2|E|Kırmızı Başlıklı Kız büyükannesine nereden geçerek gider?|Ormandan|Çölden|Denizden|Köprüden
2279|2|G|Çocuklara nasılken soğuk su içmemeleri söylenir?|Terliyken|Uykuluyken|Açken|Neşeliyken
2280|2|X|“Çok yaşa” sözüne ne cevap verilir?|Sen de gör|Afiyet olsun|Güle güle|Kolay gelsin
2281|2|D|Abartana “Ufak at da … yesin” derken ne denir?|civcivler|kediler|balıklar|kuzular
2282|2|X|Yolcu taşıyan araç hangisidir?|Dolmuş|Kepçe|Vinç|Biçerdöver
2283|2|E|Dracula kurbanlarını nasıl vampire çevirir?|Isırarak|Üfleyerek|Dokunarak|Bakarak
2284|2|S|Ağırlık çalışması nerede yapılır?|Spor salonunda|Kuaförde|Kütüphanede|Sinemada
2285|2|X|Battaniye ne işe yarar?|Örtünmeye|Süpürmeye|Kesmeye|Yazmaya
2286|2|X|Debriyaj ve fren hangi taşıtta vardır?|Otomobilde|Kayıkta|Kızakta|Kaykayda
2287|2|X|Karşıya güvenle geçmek için ne kullanılır?|Yaya alt geçidi|Emniyet şeridi|Otoyol|Tünel havalandırması
2288|2|H|“Gak” diyen hayvanın nesi vardır?|Gagası|Toynağı|Hörgücü|Hortumu
2289|2|G|Hangisi takılıyken sert ve yapışkan yiyeceklerden kaçınılır?|Diş teli|Gözlük|Kolye|İşitme cihazı
2290|2|H|Köpeklere hangi komut verilir?|Pati ver|Miyavla|Gıdakla|Yumurtla
2291|2|X|Karikatürlerde uçan dairede kim oturur?|Uzaylı|Kovboy|Korsan|Şövalye
2292|2|H|Kışın kahve ve kitap fotoğraflarına en çok hangi hayvan eşlik eder?|Kedi|At|Keçi|Ördek
2293|2|X|Hangisi boyna takılmaz?|Kontakt lens|Kolye|Fular|Gerdanlık
2294|2|X|Korsan hazinesi genellikle neyin içindedir?|Tahta sandığın|Poşetin|Kovanın|Zarfın
2295|2|Y|Boza neyle servis edilir?|Tarçın ve leblebiyle|Hardalla|Sirkeyle|Zeytinle
2296|2|D|Konuşulacak şey bitmediyse ne denir?|Dahası var|Hepsi bu|O kadar|Bitti
2297|2|X|“Mavi tükenmez” nedir?|Kalem|Boya fırçası|Cetvel|Silgi
2298|2|X|Beyaz önlüklü ve deney tüplü çizilen kimdir?|Bilim insanı|Muhtar|Güreşçi|Orkestra şefi
2299|2|X|“Objektiflere yansıdı” sözü hangi programda duyulur?|Magazin|Hava durumu|Belgesel|Ekonomi
2300|2|X|Şampuan ne yıkamak içindir?|Saç|Bulaşık|Halı|Araba
2301|2|C|Kuzey, güney, doğu ve batı nedir?|Yön|Mevsim|Nota|Kıta
2302|2|Y|Kebabın yanında hangi pide gelir?|Tırnak pide|Parmak pide|Dirsek pide|Topuk pide
2303|2|X|Oto yıkamada ne yıkanır?|Araba|Saç|Halı|Bulaşık
2304|2|N|Telefonu prize ne ile takarız?|Şarj aletiyle|Kulaklıkla|Kumandayla|Fareyle
2305|2|G|Hangisi bir parmak adı değildir?|Vezir|Serçe|İşaret|Yüzük
2306|2|D|“Artist gibi” kişi nasıldır?|Yakışıklı ya da güzel|Ufak tefek|Yorgun|Sessiz
2307|2|X|“10 günde bir beden incel” başlığı neyle ilgilidir?|Diyetle|Dil kursuyla|Ev ilanıyla|Borsayla
2308|2|X|Beğenilen yarışma izleyiciyi nereye kilitler?|Ekran başına|Mutfağa|Balkona|Arabaya
2309|2|X|Akademik personel ve lisansüstü sınavının kısaltması nedir?|ALES|TUS|KPSS|LGS
2310|2|X|Bozuk para en kolay nerede bulunur?|Bakkalda|Kütüphanede|Ameliyathanede|Müzede
2311|2|D|“Sıcak” sözcüğünün karşıtı nedir?|Soğuk|Ilık|Kuru|Kaynar
2312|2|D|“Hoşgörülü” kişi nasıldır?|Anlayışlı|Asabi|Katı|Kıskanç
2313|2|X|“Üçüncü sıradasınız” sözü kimi ararken duyulur?|Çağrı merkezini|Komşuyu|Bakkalı|Dayıyı
2314|2|X|Pastanın mumlarını üflemeden önce ne yapılır?|Dilek tutulur|Yemin edilir|Dua okunur|Fal bakılır
2315|2|X|Kız isteme törenlerinde kime tuzlu kahve verilir?|Damat adayına|Kayınvalideye|Komşuya|Nikâh memuruna
2316|3|D|“Yön belirteci” neyin öteki adıdır?|Pusulanın|Terazinin|Sayacın|Termometrenin
2317|3|D|“Her yer” anlamında “köşe …” derken ne denir?|bucak|sokak|ilçe|kasaba
2318|3|X|Gazete künyesinde hangisi yazmaz?|Yazarın burcu|İmtiyaz sahibi|Yazı işleri müdürü|Yönetim yeri
2319|3|M|Metrenin yüzde biri hangisidir?|Santimetre|Milimetre|Desimetre|Kilometre
2320|3|M|Pazartesiden sayarsak cumartesi kaçıncı gündür?|6.|5.|7.|4.
2321|3|X|Çömlek neyden yapılır?|Topraktan|Camdan|Plastikten|Demirden
2322|3|D|“Birbirine çok aykırı” anlamında ne denir?|Taban tabana zıt|Göz göze zıt|Yan yana zıt|Baş başa zıt
2323|3|B|Dünya, Ay ve Güneş’ten en küçüğü hangisidir?|Ay|Dünya|Güneş|Hepsi eşit
2324|3|D|TDK’de hangi içecek “beş” sayısıyla geçer?|Beş çayı|Beş kahvesi|Beş ayranı|Beş bozası
2325|3|X|Oksijen maskesinin kullanımı hangi taşıtta anlatılır?|Uçakta|Trende|Takside|Vapurda
2326|3|X|Tek başına da oynanabilen oyun hangisidir?|İp atlama|Saklambaç|Körebe|Uzun eşek
2327|3|D|Boğuk ve anlaşılmaz sese ne denir?|Uğultu|Işıltı|Kıpırtı|Fokurtu
2328|3|X|Kara yoluyla aynı düzeydeki tren geçidine ne denir?|Hemzemin geçit|Alt geçit|Üst geçit|Yaya geçidi
2329|3|D|“Tamlayan” ve “tamlanan” hangi dersin konusudur?|Türkçe|Matematik|Biyoloji|Müzik
2330|3|F|Hangisi Şirinler’den biri değildir?|Kasrışirin|Aşçı Şirin|Şirine|Gözlüklü Şirin
2331|3|D|Kalın ve gür ses nasıldır?|Tok|Cırtlak|Kısık|Titrek
2332|3|D|“Abayı yakmak” ne demektir?|Âşık olmak|Kızmak|Üşümek|Yanlış yapmak
2333|3|S|“Gez, göz, arpacık” hangi alanda söylenir?|Atıcılıkta|Binicilikte|Dağcılıkta|Balıkçılıkta
2334|3|D|Geleceği önceden kestirebilen kişiye ne denir?|İleri görüşlü|Kısa görüşlü|İçten pazarlıklı|Laf ebesi
2335|3|D|“Küt diye” ne demektir?|Ansızın|Yavaşça|Planlı olarak|Dikkatle
2336|3|X|Kampta hangi yatak kullanılır?|Şişme|Bazalı|Ranza|Yaylı
2337|3|D|“Birine sevecen davranmak” anlamındaki deyim hangisidir?|Hoş tutmak|Boş tutmak|Uzak tutmak|Göz tutmak
2338|3|X|“Taş, makas …” oyununda üçüncü nesne nedir?|Kâğıt|Kalem|İp|Silgi
2339|3|D|“Ortalığı altüst etmek” neyi dumana katmaktır?|Tozu|Suyu|Kumu|Külü
2340|3|D|Çözüm yolu bulan kişi deyimde ne bulmuştur?|Formül|Vektör|Denklem|Kesir
2341|3|D|Atasözüne göre leyleğin ömrü neyle geçer?|Laklakla|Uçmakla|Uykuyla|Yemekle
2342|3|D|Belirsiz cevap veren kişi ne eder?|Hık mık|Şap şup|Pat küt|Tik tak
2343|3|D|Küçük otobüsün doğru yazımı hangisidir?|Minibüs|Minübüs|Münibüs|Minibus
2344|3|D|“Bilmezlikten”, “görmezlikten” sözleri hangi fiille deyim olur?|Gelmek|Gitmek|Kaçmak|Durmak
2345|3|E|Külkedisi’nin kimleri vardır?|Üvey kız kardeşleri|İkiz ağabeyleri|Yedi cücesi|Dört halası
2346|3|D|Kendini üstün gören kişi nereden bakar?|Yukarıdan|Yandan|Uzaktan|Aşağıdan
2347|3|D|“Organik” ürün nasıldır?|Doğal|Yapay|Kimyasal|Katkılı
2348|3|X|Eyer hangi hayvana vurulur?|Ata|Kediye|Koyuna|Tavuğa
2349|3|D|Çok zeki kişiye ne küpü denir?|Zekâ|Altın|Sabır|Un
2350|3|D|“Gafil avlanmak” ne demektir?|Hazırlıksız yakalanmak|Avda yorulmak|Planlı davranmak|Çok beklemek
2351|3|X|“Z kuşağı” kabaca hangi yıllardan sonra doğanlardır?|2000|1950|1970|1985
2352|3|X|Uçağın hava akımıyla sarsılmasına ne denir?|Türbülans|Rötar|Jet lag|Kalkış
2353|3|X|Hangisi makyaj malzemesidir?|Kaş kalemi|Kurşun kalem|Pastel boya|Fosforlu kalem
2354|3|D|“Gün görmüş” kişi nasıldır?|Deneyimli|Toy|Uykusuz|Bronzlaşmış
2355|3|D|Çok gevşek ve yorgun kişi ne gibidir?|Pelte|Baklava|Taş|Kaymak
2356|3|H|Piliç büyüyünce ne olur?|Tavuk ya da horoz|Kaz ya da ördek|Hindi|Bıldırcın
2357|3|D|Uzun süre ayakta bekleyen kişi ne olur?|Ağaç|Taş|Duvar|Direk
2358|3|S|İlk yarısı kesinlikle berabere biten maçın skoru hangisidir?|0-0|1-1|2-0|4-3
2359|3|D|“Geçilecek yer, yolüstü” anlamındaki sözcük hangisidir?|Güzergâh|İkametgâh|Tezgâh|Nişangâh
2360|3|K|“Bir dalda iki kiraz, biri al biri …” türküsünde ne denir?|beyaz|sarı|yeşil|mor
2361|3|E|İki inatçı keçi nerede karşılaşır?|Köprüde|Tünelde|Ahırda|Çeşmede
2362|3|H|Kediler için satılan tahta ne içindir?|Tırmalamak|Yüzmek|Uçmak|Kazmak
2363|3|F|“Susam Sokağı”nda Edi’nin arkadaşı kimdir?|Büdü|Kurabiye Canavarı|Kermit|Minik Kuş
2364|3|Y|Bergamot en çok hangi içecekte kullanılır?|Çayda|Ayranda|Kahvede|Şalgamda
2365|3|D|“Saat gibi” çalışan makine nasıldır?|Aksamadan işler|Sık sık bozulur|Yavaş çalışır|Gürültülüdür
2366|3|D|İştahla yapılan iş nasıl yapılır?|İstekle|Bıkkınlıkla|Oflayarak|Gönülsüzce
2367|3|X|Kilit, tel ve çivi nereden alınır?|Hırdavatçıdan|Manavdan|Aktardan|Kuyumcudan
2368|3|Y|Kahvaltıda yenen hamur işi hangisidir?|Krep|Menemen|Omlet|Çılbır
2369|3|D|Hangi söz deyim değildir?|Aralarına muhabbet kuşu girmek|Aralarından su sızmamak|Aralarındaki buzları eritmek|Aralarında dağlar kadar fark olmak
2370|3|D|Güzel dişler neye benzetilir?|İnciye|Kiraza|Bademe|Sırmaya
2371|4|D|Selin’in annesinin dört çocuğundan üçü Derin, Selen ve Deren’dir; dördüncüsü kimdir?|Selin|Eren|Pelin|Ceren
2372|4|E|İstiklal Marşı’nın ilk dizesinde hangi sözcük yoktur?|Çatma|Sancak|Şafak|Korkma
2373|4|D|“Fasılalı” ne demektir?|Aralıklı|Sürekli|Parlak|Renkli
2374|4|E|Attila İlhan “git başımdan” derken kime seslenir?|Aysel’e|Lavinia’ya|Mihriban’a|Piraye’ye
2375|4|D|“Tembele iş buyur, sana … öğretsin” atasözünde boşluğa ne gelir?|akıl|yol|oyun|dil
2376|4|M|3’ün küpü, 3’ün karesinden kaç fazladır?|18|9|15|27
2377|4|X|Hangisi meslek adı değildir?|Aspiratör|Aranjör|Antrenör|Animatör
2378|4|X|Kulplu su kabı hangisidir?|İbrik|İbrişim|İbre|İbraz
2379|4|T|Asya ile Avrupa arasındaki tarihî ticaret yolu hangisidir?|İpek Yolu|Kral Yolu|Bakır Yolu|Tuz Yolu
2380|4|M|Baştan 11., sondan 7. olan kişinin kuyruğunda kaç kişi vardır?|17|16|18|19
2381|4|F|Hangisi biyografi filmi değildir?|Hızlı ve Öfkeli|Frida|Amadeus|Lincoln
2382|4|D|Biçimsiz ve çirkin olan nasıldır?|Eciş bücüş|Kelli felli|Allı pullu|Alımlı çalımlı
2383|4|K|Hangi çalgının “perdesiz” türü vardır?|Gitarın|Piyanonun|Saksofonun|Flütün
2384|4|D|“Gizli bilgi” anlamındaki sözcüğün doğru yazımı hangisidir?|Tüyo|Tuyo|Tiyo|Tüyyo
2385|4|C|Hem küçük bir atın hem bir adanın adı olan hangisidir?|Midilli|Sakız|Rodos|Girit
2386|4|X|“Lostra” salonunda ne boyanır?|Ayakkabı|Saç|Otomobil|Duvar
2387|4|E|Bulmacada Nâzım Hikmet’in soyadı nasıl yazılır?|Ran|Can|Tan|Han
2388|4|H|Oğlağın babasına ne denir?|Teke|Koç|Aygır|Boğa
2389|4|E|Zehirli elmayı kim yer?|Pamuk Prenses|Rapunzel|Külkedisi|Uyuyan Güzel
2390|4|X|Babet ne çeşididir?|Ayakkabı|Etek|Ceket|Eldiven
2391|4|D|“Huy” ile eş anlamlı olan hangisidir?|Mizaç|Şuur|Jest|Mimik
2392|4|C|Mersin’in ilçesi hangisidir?|Toroslar|Kaçkarlar|Erciyes|Aladağlar
2393|4|K|Tanju Okan’ın şarkısında “dertli dertli” kim çalar?|Kemancı|Zurnacı|Davulcu|Piyanist
2394|4|M|567 × 678 kaçtır?|384.426|28.782|157.320|702.210
2395|4|G|Safrayı hangi organ salgılar?|Karaciğer|Mide|Pankreas|Dalak
2396|4|M|Hangi adda bir üçgen yoktur?|Tam açılı|Dar açılı|Dik açılı|Geniş açılı
2397|4|D|Atasözüne göre balık nereden kokar?|Baştan|Kuyruktan|Karnından|Yüzgeçten
2398|4|M|Romen rakamlarıyla 15 nasıl yazılır?|XV|VX|VVV|XIV
2399|4|D|“Rahatça yatmak” anlamına gelen hangisidir?|Serilip serpilmek|Dallanıp budaklanmak|Allanıp pullanmak|Gezip tozmak
2400|4|C|Karanın içine sokulan deniz parçasına ne denir?|Körfez|Höyük|Burun|Yarımada
2401|4|C|Girne ve Lefkoşa hangi adadadır?|Kıbrıs|Sicilya|Malta|Girit
2402|4|M|987.654.321 sayısında kaç sıfır vardır?|0|1|2|3
2403|4|D|Hangisi “zamanla kötüleşti” anlamında bir deyimdir?|Ne günlere kaldık|Ne yıllara kaldık|Ne aylara kaldık|Ne haftalara kaldık
2404|4|D|Sözcükler arasında “ulama” hangisinde yapılabilir?|Benim odam|Mavi boncuk|Kara tren|Sarı gül
2405|4|X|Kart limitinin bankadan sorgulanmasına ne denir?|Provizyon|Komisyon|Tahsilat|Havale
2406|4|D|Birini tanır gibi olan kişinin neresi ısırır?|Gözü|Kulağı|Burnu|Dili
2407|4|T|“Endüstri Devrimi”nin öteki adı nedir?|Sanayi Devrimi|Fransız Devrimi|Tarım Devrimi|Ekim Devrimi
2408|4|M|10 düzine kaç desteye eşittir?|12|10|8|20
2409|4|G|“Temporal lob” hangi organın bölümüdür?|Beynin|Akciğerin|Karaciğerin|Böbreğin
2410|4|E|Edip Cansever’in şiiri hangisidir?|Masa da Masaymış Ha|Kapı da Kapıymış Ha|Dolap da Dolapmış Ha|Koltuk da Koltukmuş Ha
2411|5|S|Basketbolda hangisi yoktur?|Korner atışı|Serbest atış|Hava atışı|Üç sayılık atış
2412|5|M|ATM’de 5’in sağındaki ve solundaki tuşlar sırasıyla hangi iki rakamdır?|6 ve 4|4 ve 6|8 ve 2|6 ve 5
2413|5|D|“Önem” anlamındaki sözcüğün doğru yazımı hangisidir?|Ehemmiyet|Ehemiyet|Ehemniyet|Ehemmiyyet
2414|5|D|“… baka baka kararır” atasözünde ne kararır?|Üzüm|Erik|İncir|Zeytin
2415|5|M|Sonucu metreyle ifade edilemeyen hangisidir?|Yamuğun alanı|Dairenin yarıçapı|Karenin kenarı|Üçgenin çevresi
2416|5|S|Amerikan futbolunun ünlü ligi hangisidir?|NFL|NBA|NHL|MLB
2417|5|D|Mecazen “gönül vermek” anlamına gelen hangisidir?|Meyletmek|Cezbetmek|Nüksetmek|Bahsetmek
2418|5|D|“Prosedür” ne demektir?|Yöntem|Ayrıntı|Zorunluluk|Fazlalık
2419|5|D|Hangi cümle olumludur?|Başka bir şey bu|Aşk değil bu|Bunu kimse bilmez|Yerin dolmaz
2420|5|D|Hangi sözcük tersten okununca “kalp” olur?|Plak|Kulp|Palto|Klips
2421|5|H|Hangi adda bir sinek vardır?|Sirke|Ayran|Boza|Şıra
2422|5|C|Bosna-Hersek’teki ünlü köprü hangisidir?|Mostar|Malabadi|Karl|Rialto
2423|5|H|“Bataklık çulluğu” nedir?|Kuş|Böcek|Kaplumbağa|Balık
2424|5|E|Hogwarts Ekspresi nedir?|Tren|Gemi|Otobüs|Uçak
2425|5|M|1’in karesi kaçtır?|1|2|0|11
2426|5|D|“Baytar” kimdir?|Veteriner|Avukat|Öğretmen|Kâtip
2427|5|T|I, V, X ve L işaretlerine ne denir?|Romen rakamları|Arap rakamları|Mısır rakamları|Rumen rakamları
2428|5|S|22 maçını yenilmeden bitirip 12’sinde berabere kalan takım kaç puan alır?|42|30|36|66
2429|5|H|Hangisinin sütünden yararlanılmaz?|Öküzün|İneğin|Keçinin|Mandanın
2430|5|M|22.45’te başlayıp 01.15’te biten program kaç dakikadır?|150|120|210|90
2431|5|B|Bitkilere yeşil rengini veren madde hangisidir?|Klorofil|Hemoglobin|Melanin|Keratin
2432|5|B|Kolay işlenip tel hâline getirilebilen element hangisidir?|Gümüş|Helyum|Argon|Kükürt
2433|5|T|Osmanlı’nın 1529 ve 1683’te kuşattığı şehir hangisidir?|Viyana|Berlin|Roma|Venedik
2434|5|D|“Nahiye” ne demektir?|Bucak|Vilayet|Eyalet|Başkent
2435|5|M|Yaşları toplamı 99 olan üç kardeşin yaş ortalaması kaçtır?|33|11|22|99
2436|5|F|Uğur Yücel ve Şebnem Bozoklu’nun oynadığı dizi hangisidir?|Canım Ailem|Ekmek Teknesi|Elveda Rumeli|Asmalı Konak
2437|5|M|29 Ekim’den kaç gün sonra 24 Kasım gelir?|26|16|24|36
2438|5|C|Greenwich hangi şehirdedir?|Londra|Paris|Dublin|Washington
2439|5|D|“Ayırıcı özellik” anlamındaki sözcüğün doğru yazımı hangisidir?|Alametifarika|Alametifarka|Alameti farika|Alamet-i Farika
2440|5|B|“Yediveren” ne için söylenir?|Bitki|Kumaş|Oyuncak|Kâğıt
2441|5|S|Usain Bolt hangi dalda rekortmendir?|Kısa mesafe koşusunda|Maratonda|Yüksek atlamada|Disk atmada
2442|5|D|“Zihinde canlandırmak” anlamına gelen hangisidir?|Tasavvur etmek|Tasnif etmek|Tenkit etmek|Tekerrür etmek
2443|5|D|“Münferit” ne demektir?|Tek başına olan|Toplu hâlde|Sorunsuz|Sürekli
2444|5|D|İki ucundan tutup bükmeye ne denir?|Burmak|Eprimek|Gütmek|Kırkmak
2445|5|D|“Küme küme” anlamına gelen hangisidir?|Üçer beşer|Birer birer|Teker teker|Tek tük
2446|5|M|0 (sıfır) nasıl bir sayıdır?|Tam sayı|Pozitif sayı|Negatif sayı|Asal sayı
2447|5|G|Hangisi olmak için tıp fakültesini bitirmek gerekir?|Psikiyatr|Psikolog|Eczacı|Diş hekimi
2448|6|D|1’den 10’a kadar sayı adlarında hangi harflerin tamamı geçer?|Ünlülerin|Ünsüzlerin|Sert ünsüzlerin|Yumuşak ünsüzlerin
2449|6|F|Calimero başında ne taşır?|Yumurta kabuğu|Bandana|Melon şapka|Ceviz kabuğu
2450|6|C|Kızılırmak hangi ovadan denize dökülür?|Bafra|Çarşamba|Silifke|Çukurova
2451|6|H|Ceylan en çok nesinin güzelliğiyle anılır?|Gözlerinin|Tüylerinin|Dişlerinin|Boynuzlarının
2452|6|B|Nergis nasıl bir süs bitkisidir?|Soğanlı|Sarmaşık|Dikenli|Yumrulu
2453|6|S|1956 ve 1960’ta olimpiyat şampiyonu olan güreşçimiz kimdir?|Mustafa Dağıstanlı|Naim Süleymanoğlu|Taha Akgül|Halil Mutlu
2454|6|M|Handan Aydan’ın kız kardeşi, Aydan da Vildan ile Candan’ın annesiyse Handan Candan’ın nesidir?|Teyzesi|Halası|Yengesi|Kuzeni
2455|6|E|Atı olan roman kahramanı hangisidir?|Don Kişot|Gregor Samsa|Selim Işık|Raskolnikov
2456|6|S|1988 ve 2007’de UEFA Kupası finali oynayan takım hangisidir?|Espanyol|Valencia|Villarreal|Atlético Madrid
2457|6|M|Karesinin karesi, 27 katına eşit olan pozitif sayı kaçtır?|3|6|9|27
2458|6|B|Kalkerin öteki adı nedir?|Kireç taşı|Oltu taşı|Kum taşı|Lüle taşı
2459|6|N|1 TB kaç GB’dir?|1024|100|512|10.240
2460|6|C|Çanakkale’nin ilçesi hangisidir?|Çan|Edremit|Bandırma|Keşan
2461|6|C|Dünyada “İran Körfezi” ya da “Arap Körfezi” denen yer hangisidir?|Basra Körfezi|Aden Körfezi|Umman Denizi|Kızıldeniz
2462|6|C|Hangi adda bir Nevşehir ilçesi yoktur?|Kapadokya|Ürgüp|Avanos|Derinkuyu
2463|6|S|Stamford Bridge hangi takımın stadıdır?|Chelsea’nin|Arsenal’in|Liverpool’un|Everton’un
2464|6|C|Kura Nehri’yle birleşen ve Doğu Anadolu’dan doğan nehir hangisidir?|Aras|Gediz|Meriç|Çoruh
2465|6|Y|Kurutulmuş erik, elma ya da armuda ne denir?|Kak|Pestil|Köme|Hoşaf
2466|6|D|“Karalama, taslak” anlamına gelen hangisidir?|Müsvedde|Müeyyide|Müzayede|Müşahede
2467|6|F|Kung Fu Panda ile aynı adı taşıyan Teletabi hangisidir?|Po|Dipsy|Laa-Laa|Tinky Winky
2468|6|T|Doğu Roma İmparatorluğu hangi yıl yıkılmıştır?|1453|476|1071|1204
2469|6|C|Kapıköy Sınır Kapısı hangi ülkeye açılır?|İran’a|Irak’a|Gürcistan’a|Suriye’ye
2470|6|M|1440 dakika önce çarşambaysa 2880 dakika sonra hangi gün olur?|Cumartesi|Cuma|Perşembe|Pazar
2471|6|S|Logosunda topun üstünde horoz olan takım hangisidir?|Tottenham|Arsenal|Lyon|Crystal Palace
2472|6|T|Hüdavendigâr Sancağı’nın merkezi neresiydi?|Bursa|Edirne|Amasya|Manisa
2473|6|T|Sedefkâr Mehmed Ağa’nın eseri hangisidir?|Sultanahmet Camii|Süleymaniye Camii|Selimiye Camii|Nuruosmaniye Camii
2474|6|E|Aşil’i topuğundan vuran Truva prensi kimdir?|Paris|Hektor|Priamos|Odysseus
2475|6|E|“Tariz” ne demektir?|Taşlama|Benzetme|Abartma|Hatırlatma
2476|6|H|Hangisi kabuklu bir eklem bacaklıdır?|Istakoz|Salyangoz|Midye|Vatoz
2477|6|C|Bulgaristan Türkiye’nin hangi yönündedir?|Kuzeybatı|Kuzeydoğu|Güneybatı|Güneydoğu
2478|6|H|Örümceklerin yaşamadığı kıta hangisidir?|Antarktika|Afrika|Avustralya|Avrupa
2479|6|X|Haritacılıkta alanı üçgenlere bölme işine ne denir?|Nirengi|Kadastro|İzohips|Aplikasyon
2480|6|B|Soğanla üretilen, keskin kokulu ve renkli çiçek hangisidir?|Sümbül|Gül|Sardunya|Nilüfer
2481|6|G|Hangisi hormon değildir?|Parafin|İnsülin|Adrenalin|Tiroksin
2482|6|F|“Kaputu açtınız, bari akü çalmayın!” repliği hangi filmdendir?|Vizontele|Düğün Dernek|G.O.R.A.|Eyyvah Eyvah
2483|6|S|Hangisi basketbol ligidir?|EuroLeague|Bundesliga|NFL|Serie A
2484|6|D|“Çığın kar üzerinde açtığı iz” anlamına da gelen hangisidir?|Çığır|Yamaç|Kulvar|Hendek
2485|6|T|Troya hangi çağdan beri yerleşim görmüştür?|Tunç Çağı|Orta Çağ|Yakın Çağ|Buzul Çağı
2486|6|F|“Evde Tek Başına”da Kevin’in annesini kim oynamıştır?|Catherine O’Hara|Meryl Streep|Goldie Hawn|Diane Keaton
2487|6|X|Logosunda arı olan üniversite hangisidir?|İTÜ|ODTÜ|Boğaziçi|Yıldız Teknik
2488|6|K|Hangisi Metallica üyesi değildir?|Jon Bon Jovi|James Hetfield|Kirk Hammett|Robert Trujillo
2489|7|E|“Teneke”nin yazarı kimdir?|Yaşar Kemal|Attila İlhan|Oğuz Atay|Tarık Buğra
2490|7|E|“Gün Olur Asra Bedel”in yazarı kimdir?|Cengiz Aytmatov|Orhan Kemal|Fakir Baykurt|Cengiz Dağcı
2491|7|F|“Rocky”de Adrian’ı kim oynamıştır?|Talia Shire|Diane Keaton|Susan Sarandon|Sigourney Weaver
2492|7|C|Hangi şelale Antalya’da değildir?|Tortum|Düden|Kurşunlu|Manavgat
2493|7|F|2023 yapımı “Barbie”de Barbie’yi kim oynamıştır?|Margot Robbie|Emma Stone|Scarlett Johansson|Natalie Portman
2494|7|T|Tanzimat Fermanı’nın öteki adı nedir?|Gülhane Hatt-ı Hümayunu|Sened-i İttifak|Kanun-i Esasi|Vaka-i Hayriye
2495|7|E|“Afrika dediğim bir garip kıta” dizesi kimindir?|Cemal Süreya|İlhan Berk|Turgut Uyar|Yahya Kemal Beyatlı
2496|7|E|“Bir Evlenme Teklifi” oyununun yazarı kimdir?|Anton Çehov|Molière|Samuel Beckett|Nikolay Gogol
2497|7|F|Anthony Hopkins ve Mads Mikkelsen hangi karakteri oynamıştır?|Hannibal Lecter|Vito Corleone|James Bond|Sherlock Holmes
2498|7|E|“Tuna Kıyıları” kimin gezi kitabıdır?|Falih Rıfkı Atay|Necip Fazıl Kısakürek|Sait Faik Abasıyanık|Orhan Seyfi Orhon
2499|7|T|Türkiye’nin 6. cumhurbaşkanı kimdir?|Fahri Korutürk|Cevdet Sunay|Cemal Gürsel|Kenan Evren
2500|7|E|Hüseyin Rahmi Gürpınar’ın 1912 tarihli romanı hangisidir?|Cadı|Vampir|Peri|Hortlak
2501|7|E|Hangisi Molière’in oyunu değildir?|Venedik Taciri|Cimri|Kibarlık Budalası|Hastalık Hastası
2502|7|E|“Kaldırımlar” şiirinin şairi kimdir?|Necip Fazıl Kısakürek|Yahya Kemal Beyatlı|Ahmet Hamdi Tanpınar|Cahit Sıtkı Tarancı
2503|7|E|“İki Yüzlü Adam” adıyla da yayımlanan Stevenson eseri hangisidir?|Dr. Jekyll ile Bay Hyde|Define Adası|Kara Ok|Kaçırılan Çocuk
2504|7|C|Cabo Verde’nin Türkçedeki öteki adı nedir?|Yeşil Burun|Fildişi Sahili|Yeni Gine|Altın Sahil
2505|7|C|Hangi ilin plakası 4 ile başlamaz?|Mersin|Mardin|Malatya|Manisa
2506|7|E|“Annemin bana öğrettiği ilk kelime / Allah” dizeleri kimindir?|Sezai Karakoç|Turgut Uyar|İlhan Berk|Melih Cevdet Anday
2507|7|C|Hangi ada ülkesi Büyük Okyanus’ta değildir?|Madagaskar|Vanuatu|Fiji|Kiribati
2508|7|B|Alexander Fleming’e Nobel getiren buluş hangisidir?|Penisilin|İnsülin|Aşı|Röntgen
2509|7|E|“Dostlukların Son Günü” kimin öykü kitabıdır?|Selim İleri|Ülkü Tamer|Füruzan|Bilge Karasu
2510|7|S|Shane Larkin ve Scottie Wilbekin hangi dalda millî takımımızda oynamıştır?|Basketbol|Futbol|Hentbol|Voleybol
2511|7|S|Hansi Flick ve Xavi hangi ligde Barcelona’yla şampiyon olmuştur?|La Liga|Premier Lig|Bundesliga|Serie A
2512|7|C|Hangi ülke en kuzeydedir?|İsveç|Avusturya|İsviçre|Avustralya
2513|7|E|Oz Büyücüsü hangi şehirde yaşar?|Zümrüt Şehir|Elmas Şehir|Yakut Şehir|Altın Şehir
2514|7|X|Üstünde Yunus Emre olan banknot kaç liradır?|200|10|50|100
2515|7|F|Belgin Doruk ve Ayhan Işık’ın filmi hangisidir?|Küçük Hanımefendi|Canım Kardeşim|Gülen Gözler|Vesikalı Yârim
2516|7|E|“Bülbül Düdük”ün yazarı kimdir?|Muzaffer İzgü|Kemalettin Tuğcu|Gülten Dayıoğlu|Rıfat Ilgaz
2517|7|E|“Yağmur Beklerken” romanının yazarı kimdir?|Tarık Buğra|Yusuf Atılgan|Samim Kocagöz|Necati Cumalı
2518|7|S|ABD dışında oynayan NBA takımı hangisidir?|Toronto Raptors|Chicago Bulls|Houston Rockets|Boston Celtics
2519|7|E|“Yalnızız”ın yazarı kimdir?|Peyami Safa|Ahmet Haşim|Sait Faik Abasıyanık|Ömer Seyfettin
2520|7|F|“Yıldız Savaşları”nın karakteri hangisidir?|Jabba the Hutt|Marty McFly|Legolas|Hagrid
2521|7|E|Gorki’nin “Ana” romanında Pelageya’nın oğlu kimdir?|Pavel|İvan|Rodion|Aleksey
2522|7|T|İstanbul’daki Valens Su Kemeri’nin öteki adı nedir?|Bozdoğan Kemeri|Mağlova Kemeri|Güzelce Kemer|Uzun Kemer
2523|7|E|“Her seven, sevilenin boy aynasıdır” dizesi kimindir?|Özdemir Asaf|Ahmet Haşim|Ziya Osman Saba|Ümit Yaşar Oğuzcan
2524|8|D|Dolunayda huyu değiştiği sanılan kişiye ne denir?|Aysar|Aybars|Aycan|Aydın
2525|8|T|Osmanlı’da Murad adlı kaç padişah vardır?|5|3|4|6
2526|8|G|Cambridge’in 2025 araştırmasına göre beynin ergenliği kaç yaşına kadar sürer?|32|18|21|25
2527|8|C|Hangi ülke adını bir insandan almamıştır?|Kamerun|Bolivya|Kolombiya|Mozambik
2528|8|X|Yeni ehliyet alan kişi kaç yıl “aday sürücü” sayılır?|2|1|3|5
2529|8|F|“Salak Milyoner”de tünel hangi maçın ortasına çıkar?|Galatasaray - Fenerbahçe|Beşiktaş - Fenerbahçe|Beşiktaş - Kayserispor|Galatasaray - Trabzonspor
2530|8|E|2025’te İngiltere’de “Gurur ve Önyargı”dan çok sattığı söylenen roman hangisidir?|Kürk Mantolu Madonna|Huzur|Anayurt Oteli|İnce Memed
2531|8|C|BM 2025 verilerine göre en kalabalık 10 şehirden kaçı Afrika’dadır?|1|2|3|5
2532|8|B|Güneş’te en çok hangi element vardır?|Hidrojen|Helyum|Oksijen|Demir
2533|8|D|“Haşiye” ne demektir?|Dipnot|Önsöz|Kapak|Kâbus
2534|8|S|Bir futbol sahasına yaklaşık kaç basketbol sahası sığar?|17|7|10|30
2535|8|K|“Çok sesli” anlamına gelen hangisidir?|Polifonik|Kakofonik|Monofonik|Senfonik
2536|8|X|“EFT” kısaltmasındaki “F” nedir?|Fon|Fatura|Finans|Form
2537|8|S|2032 Avrupa Şampiyonası’nı Türkiye hangi ülkeyle düzenleyecektir?|İtalya|Yunanistan|Almanya|Bulgaristan
2538|8|B|Atom numarası 1 olan element hangisidir?|Hidrojen|Helyum|Lityum|Oksijen
2539|8|S|Erkekler Dünya Kupası hangi kıtada hiç yapılmamıştır?|Avustralya|Asya|Afrika|Kuzey Amerika
2540|8|Y|Hangisi siyah etli balıktır?|Uskumru|Lüfer|Mercan|Mezgit
2541|8|B|“Bir astronomik birim” Dünya ile nerenin arasıdır?|Güneş|Ay|Mars|Venüs
2542|8|G|Yaşlıların sağlığıyla ilgilenen bilim dalı hangisidir?|Geriatri|Pediatri|Psikiyatri|Podiatri
2543|8|X|Hangisinin sayısı en fazladır?|Yılmaz soyadlılar|İzlanda nüfusu|Lüksemburg nüfusu|Türkiye’de bir yıldaki evlilikler
2544|8|C|Fincede “Ranska” denen ülke hangisidir?|Fransa|Romanya|Rusya|İtalya
2545|8|C|Norveç’in en uzun kara sınırı hangi ülkeyledir?|İsveç|Finlandiya|Rusya|Danimarka
2546|8|G|İnsan vücudunda yaklaşık ne kadar demir vardır?|3-4 gram|3-4 miligram|300-400 miligram|30-40 gram
2547|8|T|Fetret Devri’nde kimin oğulları taht için savaşmıştır?|Yıldırım Bayezid’in|I. Murad’ın|Fatih Sultan Mehmet’in|Yavuz Sultan Selim’in
2548|8|X|Kilit açmaya yarayan maymuncuk türü hangisidir?|Tavuk ayağı|Kedi dili|Fil dişi|Kaz boynu
2549|8|G|Büyük bölümü alınsa da kendini yenileyebilen organ hangisidir?|Karaciğer|Böbrek|Akciğer|Kalp
2550|8|D|Hayvanın iki yanına yüklenen yüklerden her birine ne denir?|Denk|Heybe|Semer|Küfe
2551|8|S|Galatasaray’da en çok gol atan yabancı futbolcu kimdir?|Mauro Icardi|Gheorghe Hagi|Milan Baroš|Bafétimbi Gomis
2552|8|H|Hangi hayvan zıplayamaz?|Fil|Zürafa|Deve|At
2553|8|X|2026’da Kurban Bayramı, Ramazan Bayramı’ndan kaç gün sonra başlamıştır?|68|58|78|88
2554|8|T|Biri Kosova’da, biri Bursa’da iki türbesi olan padişah kimdir?|I. Murad|Osman Gazi|Orhan Gazi|Yıldırım Bayezid
2555|8|G|Koltuk altından ölçülen normal vücut ısısı kaç derecedir?|36,5-37|34,5-35|35-35,5|38-38,5
2556|9|C|İsveççe hangi ülkede de resmî dildir?|Finlandiya’da|Norveç’te|Danimarka’da|İzlanda’da
2557|9|C|Hangi başkentin adı 6 harfli değildir?|Canberra|Madrid|Lizbon|Tahran
2558|9|F|“Davaro”da Şener Şen hangi ailedendir?|Hıyarolar|Davarolar|Züğürdolar|Camirolar
2559|9|F|“Bizimkiler”in yöneticisi Sabri Bey hangi işten emeklidir?|Bando başçavuşluğu|Öğretmenlik|Savcılık|Postacılık
2560|9|D|“Cilasun” ne demektir?|Yiğit|Parlak|Zengin|Kurnaz
2561|9|D|Anadolu’da “homurdanmak” anlamında ne denir?|Sokranmak|Tokranmak|Bokranmak|Çokranmak
2562|9|T|Hangisi en eskidir?|Oxford’da eğitimin başlaması|Aztek İmparatorluğu|Osmanlı Devleti|Yüz Yıl Savaşları
2563|9|F|“Korkusuz Korkak”ta Mülayim, Ayı Abbas’ın karşısında ne yer?|Limon|Armut|Ayva|Soğan
2564|9|F|“Susam Sokağı”nda hangi karakter vardı?|Açıkgöz|Kaba Burun|Ekşi Kulak|Sırma Saç
2565|9|C|Brezilya’da hangi adda bir şehir vardır?|Sinop|Mersin|Adana|Ordu
2566|9|X|En uzun gelin duvağı yaklaşık kaç metredir?|7.000|70|700|1.500
2567|9|H|Anadolu’da da yaşayan, örümceğe benzeyen eklem bacaklının adı hangisidir?|Bö|Uf|Peh|Iy
2568|9|T|Hâlâ kullanılan en eski köprü hangi şehirdedir?|İzmir|Roma|İskenderiye|Bağdat
2569|9|S|Galatasaray’ı 1989’da Avrupa yarı finaline taşıyan teknik direktör kimdir?|Mustafa Denizli|Fatih Terim|Jupp Derwall|Turgay Şeren
2570|9|H|İsviçre’de hangi hayvan tek başına beslenebilir?|Su kaplumbağası|Papağan|Kobay|Kanarya
2571|9|D|TDK’de “zanaat” tanımında hangi sözcük yoktur?|Bilgi|Beceri|Ustalık|Deneyim
2572|9|S|1937’de siste maçın bittiğini bilmeyen kaleci sahada kaç dakika daha beklemiştir?|15|5|45|90
2573|9|H|İlk sivrisineği Ekim 2025’te görülen ülke hangisidir?|İzlanda|Norveç|Finlandiya|Yeni Zelanda
2574|9|D|Türk kodlama sisteminde “J” hangi sözcükle söylenir?|Jandarma|Jale|Jilet|Jokey
2575|9|X|Oxford’un 2025’te yılın kelimesi seçtiği “rage bait” ne demektir?|Öfke tuzağı|Klavye mağduru|Sahte sosyallik|Beyin çürümesi
2576|9|X|Nahl Suresi’nin 90. ayetinde hangisi doğrudan emredilmez?|Alçak gönüllülük|Adalet|İyilik|Akrabaya yardım
2577|9|N|Sabit telefon abonesi en çok hangi yıldaydı?|2021|1988|1993|2015
2578|9|X|2014 Sevgililer Günü’nde bekârlar sinemanın tek numaralı koltuklarını nerede kapatmıştır?|Şanghay|Paris|Tokyo|Chicago
2579|9|X|En kısa boylu kadın Jyoti Amge yaklaşık kaç santimetredir?|63|43|53|83
2580|9|T|İki ayrı bilim dalında Nobel alan tek kadın kimdir?|Marie Curie|Irène Joliot-Curie|Selma Lagerlöf|Dorothy Hodgkin
2581|9|X|Avrupa’da kadınların erkeklerden çok kazandığı ülke hangisidir?|Lüksemburg|Hollanda|Almanya|İsviçre
2582|9|H|“Hatay sarısı” neyin türüdür?|İpek böceğinin|Limonun|Arının|Muzun
2583|10|X|Cumhuriyet altınında hangisi yazmaz?|Hakiki altındır|Türkiye Cumhuriyeti|Hâkimiyet milletindir|Ankara
2584|10|T|Kleopatra’nın doğumuna hangi olay daha uzaktır?|Keops Piramidi’nin yapımı|İstanbul’un Fethi|Ay’a ilk ayak basılması|Kavimler Göçü
2585|10|T|Rivayete göre Eshilos’un başına kartal ne düşürmüştür?|Kaplumbağa|Taş|Yılan|Ceviz
2586|10|T|Pakistan’ın kurucusu kimdir?|Muhammed Ali Cinnah|Muhammed İkbal|Zülfikar Ali Butto|Mahatma Gandhi
2587|10|E|Tolstoy hangi savaşta topçu subayıydı?|Kırım Savaşı|Balkan Savaşı|93 Harbi|I. Dünya Savaşı
2588|10|D|Birini düzenle işinden etmek için ayağının altına ne kabuğu konur?|Karpuz|Muz|Limon|Soğan
2589|10|C|Titanic’in enkazı yaklaşık hangi konumdadır?|41° K, 49° B|61° K, 9° B|51° K, 29° B|31° K, 69° B
2590|10|B|Dünya’nın kütlesinin yaklaşık yüzde kaçı sudur?|1’den azı|10|35|70
2591|10|T|“Hüdavendigâr” ne demektir?|Hükümdar|Hizmetkâr|Haberci|Fatih
2592|10|H|Kutup ayısı nerede yaşamaz?|Antarktika’da|Kanada’da|Grönland’da|Alaska’da
2593|10|C|Rakımı en yüksek başkent hangisidir?|Ankara|Bern|Madrid|Tiflis
2594|10|T|TBMM’nin ilk İcra Vekilleri Heyeti’nin başkanı kimdir?|Mustafa Kemal Atatürk|İsmet İnönü|Rauf Orbay|Kâzım Karabekir
2595|10|T|Dolandırıcı Victor Lustig hurdacılara neyi satmıştır?|Eyfel Kulesi’ni|Özgürlük Heykeli’ni|Big Ben’i|Brooklyn Köprüsü’nü
2596|10|D|TDK’de geçen atasözü hangisidir?|Gönül kocamaz|Yürek burulmaz|Kader eksilmez|Kısmet daralmaz
2597|10|D|“Bozayı” hecelerine nasıl ayrılır?|Bo-za-yı|Boz-a-yı|Boz-ay-ı|Bo-zay-ı
2598|11|H|İnsanlar saatte yaklaşık kaç köpek balığı öldürür?|11.000|11|110|1.100
2599|11|C|Hangi başkent Afrika’da değildir?|Paramaribo|Dakar|Kahire|Cezayir
2600|11|F|Dünyanın en eski uluslararası film festivali hangisidir?|Venedik|Cannes|Berlin|Antalya
2601|13|E|Yusuf Has Hacib’in “Kutadgu Bilig”i kaç beyittir?|6.645|5.545|4.445|7.745
2602|13|T|1896’daki İngiltere-Zanzibar Savaşı yaklaşık kaç dakika sürmüştür?|38|18|58|78
2603|13|C|Bayrağı dört köşeli olmayan tek ülke hangisidir?|Nepal|Butan|İsviçre|Vatikan
2604|13|T|İstiklal Marşı’nı 21 Şubat 1921’de yayımlayan “Açıksöz” gazetesi hangi ilde çıkıyordu?|Kastamonu|Erzurum|Sivas|Eskişehir
2605|13|C|Türkiye’nin en doğusu ile en batısı arasında kaç dakikalık yerel saat farkı vardır?|76|56|66|86
2606|13|B|Marie Curie iki Nobel Ödülü’nü hangi dallarda almıştır?|Fizik ve Kimya|Fizik ve Tıp|Kimya ve Tıp|Kimya ve Barış
2607|13|B|Ekseni yaklaşık 98 derece eğik olan, yan yatmış gibi dönen gezegen hangisidir?|Uranüs|Venüs|Neptün|Satürn
2608|13|C|Hangi ülkenin Hazar Denizi’ne kıyısı yoktur?|Özbekistan|Kazakistan|Azerbaycan|Türkmenistan
2609|13|T|İlk resmî Osmanlı gazetesi Takvim-i Vekayi hangi padişah döneminde çıkmıştır?|II. Mahmud|III. Selim|Abdülmecid|Abdülaziz
2610|13|G|En küçük kemiğimiz “stapes”in Türkçe adı nedir?|Üzengi|Çekiç|Örs|Salyangoz
2611|13|E|1958 Nobel Edebiyat Ödülü’nü Sovyet baskısıyla reddeden yazar kimdir?|Boris Pasternak|İvan Bunin|Aleksandr Soljenitsin|Mihail Şolohov
2612|13|F|Antalya Altın Portakal Film Festivali ilk kez hangi yıl düzenlenmiştir?|1964|1954|1974|1984
2613|13|C|Hangi monarşinin yalnızca bir kara komşusu vardır?|Monako|Andorra|Lihtenştayn|Lüksemburg
2614|13|X|Hangisi Birleşmiş Milletler’in resmî dillerinden değildir?|Almanca|Arapça|Çince|Rusça
2615|13|E|Shakespeare’in en uzun oyunu hangisidir?|Hamlet|Othello|Macbeth|Kral Lear
2616|13|T|Atatürk 1927’de Nutuk’u CHF’nin kaçıncı kurultayında okumuştur?|İkinci|Birinci|Üçüncü|Dördüncü
2617|13|B|Simgesi “W” olan element hangisidir?|Tungsten|Molibden|Vanadyum|Bizmut
2618|13|T|Anadolu’nun ilk yazılı belgeleri olan Kültepe tabletlerini hangi tüccarlar yazmıştır?|Asurlular|Lidyalılar|Frigler|Urartular
2619|13|S|Dünya Kupası’nı hem futbolcu hem teknik direktör olarak kazanan ilk kişi kimdir?|Mário Zagallo|Franz Beckenbauer|Didier Deschamps|Vittorio Pozzo
2620|13|C|Himalayalar hangi iki levhanın çarpışmasıyla oluşmuştur?|Avrasya ve Hint|Avrasya ve Afrika|Hint ve Pasifik|Avrasya ve Arap
2621|13|T|Mimar Sinan’ın “ustalık eserim” dediği cami hangi şehirdedir?|Edirne|İstanbul|Bursa|Konya
2622|13|S|Kadınlar modern Olimpiyatlara ilk kez hangi yıl katılmıştır?|1900|1896|1904|1912
2623|13|K|“Senfoninin babası” diye anılan besteci kimdir?|Joseph Haydn|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Antonio Vivaldi
2624|13|C|Kızılırmak yaklaşık kaç kilometredir?|1.355|955|1.155|1.555
2625|13|E|Anlatılana göre Victor Hugo, “Sefiller”in satışını yayıncısına hangi işaretle sormuştur?|?|!|…|&
2626|13|B|İlk Nobel Fizik Ödülü’nü kim almıştır?|Wilhelm Conrad Röntgen|Heinrich Hertz|Niels Bohr|Max Planck
2627|13|E|Yunan mitolojisindeki üç Gorgon’dan ölümlü olan hangisidir?|Medusa|Stheno|Euryale|Kirke
2628|13|T|VI. Mehmed Vahdeddin İstanbul’dan hangi gemiyle ayrılmıştır?|HMS Malaya|HMS Hood|HMS Victory|HMS Dreadnought
2629|13|T|Hammurabi Kanunları hangi uygarlığındır?|Babil|Sümer|Akad|Elam
2630|13|C|Hangi ülkenin hem Asya’da hem Avrupa’da toprağı olduğu kabul edilmez?|Ermenistan|Rusya|Kazakistan|Azerbaycan
2631|13|B|Mars’ın iki uydusu hangileridir?|Phobos ve Deimos|İo ve Europa|Titan ve Rhea|Miranda ve Ariel
2632|13|E|Hangisi “Beş Hececiler”den değildir?|Cahit Sıtkı Tarancı|Faruk Nafiz Çamlıbel|Enis Behiç Koryürek|Halit Fahri Ozansoy
2633|13|B|Kütlenin korunumu yasasını ortaya koyan Fransız bilim insanı kimdir?|Antoine Lavoisier|Robert Boyle|John Dalton|Dmitri Mendeleyev
2634|13|C|Hükûmet merkezi en yüksekte olan ülke hangisidir?|Bolivya|Peru|Ekvador|Kolombiya
2635|13|T|Büyük İskender ile III. Darius’un İssos Savaşı bugünkü hangi ilimizde yapılmıştır?|Hatay|Mersin|Şanlıurfa|Muğla
2636|13|G|Alyuvarlara rengini veren, demirli protein hangisidir?|Hemoglobin|Miyoglobin|Kolajen|İnsülin
2637|13|K|1920’de “Yamalar” oyunuyla sahneye çıkan ilk Müslüman Türk kadın oyuncu kimdir?|Afife Jale|Bedia Muvahhit|Neyyire Neyir|Yıldız Kenter
2638|13|N|Tesla’nın Edison’a karşı savunduğu akım türü hangisidir?|Alternatif akım|Doğru akım|Statik akım|Darbeli akım
2639|13|K|Michelangelo’nun “Davut” heykeli yaklaşık kaç metredir?|5,17|2,17|3,17|7,17
2640|13|T|Lale Devri hangi isyanla sona ermiştir?|Patrona Halil|Kabakçı Mustafa|Buçuktepe|Celali
2641|13|B|Ses neden boşlukta yayılamaz?|Maddesel ortam gerektiği için|Frekansı düşük olduğu için|Çok hızlı olduğu için|Dalga boyu sıfır olduğu için
2642|13|K|Dede Efendi’nin asıl adı nedir?|Hammamizade İsmail|Buhurizade Mustafa|Hacı Arif|Tanburi Cemil
2643|13|C|Büyük gemilerin çalıştığı dünyanın en yüksek gölü hangisidir?|Titicaca|Maracaibo|Poopó|Nahuel Huapi
2644|13|F|26 ödülle en çok Oscar kazanan kişi kimdir?|Walt Disney|Katharine Hepburn|John Ford|Edith Head
2645|13|E|Adı bilinen ilk Türk şairi sayılan Uygur şair kimdir?|Aprın Çor Tigin|Yolluğ Tigin|Edib Ahmed Yükneki|Ali Şir Nevai
2646|13|C|Volga Nehri’nin tarihî Türkçe adı nedir?|İtil|Ceyhun|Seyhun|Aras
2647|13|B|Işık boşlukta saniyede yaklaşık kaç kilometre yol alır?|300.000|150.000|450.000|600.000
2648|13|T|Osmanlı’da ilk modern nüfus sayımı hangi yıl yapılmıştır?|1831|1798|1856|1876
2649|13|E|Sabahattin Ali hangi yıl öldürülmüştür?|1948|1943|1953|1958
2650|14|C|Türkiye’nin en derin mağarası EGMA Düdeni’nin öteki adı nedir?|Peynirlikönü|Çukurpınar|Ballıca|İnsuyu
2651|14|T|Hollanda ile Scilly Adaları arasında kâğıt üstünde süren savaş kaç yılda bitmiştir?|335|116|225|412
2652|14|T|Kızılay 1868’de özellikle kimlere yardım için kurulmuştur?|Yaralı ve hasta askerlere|Göçmen ve yetimlere|Depremzedelere|Savaş esirlerine
2653|14|E|1964 Nobel Edebiyat Ödülü’nü kendi isteğiyle reddeden yazar kimdir?|Jean-Paul Sartre|Albert Camus|André Gide|Samuel Beckett
2654|14|T|1840’ta çıkan ilk Osmanlı kâğıt paralarının ilginç yanı neydi?|El yazısıyla hazırlanmaları|Üçgen olmaları|İpeğe basılmaları|Yalnız Fransızca olmaları
2655|14|T|1973 Nobel Barış Ödülü’nü reddeden Vietnamlı siyasetçi kimdir?|Le Duc Tho|Ho Chi Minh|Nguyen Van Thieu|Ngo Dinh Diem
2656|14|C|Büyük Ağrı Dağı kaç metredir?|5.137|5.037|5.237|5.337
2657|14|E|“Don Kişot”un birinci cildi hangi yıl yayımlanmıştır?|1605|1615|1625|1635
2658|14|T|1869’da çıkan, kadınlara yönelik ilk Osmanlı gazetesi hangisidir?|Terakki-i Muhadderat|Hanımlara Mahsus Gazete|Kadınlar Dünyası|Demet
2659|14|B|1903 Nobel Fizik Ödülü’nü Curie’lerle paylaşan bilim insanı kimdir?|Henri Becquerel|Ernest Rutherford|Wilhelm Röntgen|James Chadwick
2660|14|B|DNA’nın yapısını çözdüren “Fotoğraf 51” hangi bilim insanının çalışmasıdır?|Rosalind Franklin|Dorothy Hodgkin|Lise Meitner|Barbara McClintock
2661|14|T|En uzun süre tahtta kalan padişah Kanuni yaklaşık kaç yıl hüküm sürmüştür?|46|36|40|52
2662|14|T|İstiklal Madalyası alan ilk ilimiz hangisidir?|Kahramanmaraş|Gaziantep|Şanlıurfa|Kastamonu
2663|14|C|Bir eyaleti Okyanusya’da olan Kuzey Amerika ülkesi hangisidir?|ABD|Kanada|Meksika|Küba
2664|14|T|Dünyanın Yedi Harikası’ndan Artemis Tapınağı hangi kentteydi?|Efes|Milet|Bergama|Halikarnas
2665|14|B|Cıva oda sıcaklığında hangi hâldedir?|Sıvı|Katı|Gaz|Plazma
2666|14|E|İlk edebî romanımız sayılan “İntibah”ın yazarı kimdir?|Namık Kemal|Ahmet Mithat Efendi|Şemseddin Sami|Recaizade Mahmut Ekrem
2667|14|T|Batı Roma İmparatorluğu hangi yıl yıkılmıştır?|476|410|455|527
2668|14|S|2014’te Dünya Kupası’ndaki 16. golünü atıp Ronaldo’nun rekorunu kıran futbolcu kimdir?|Miroslav Klose|Gerd Müller|Jürgen Klinsmann|Thomas Müller
2669|14|B|Darwin’in evrim kuramına esin veren takımadalar hangisidir?|Galápagos|Falkland|Kanarya|Maldivler
2670|14|K|Sanayi-i Nefise Mektebi’ni kim kurmuştur?|Osman Hamdi Bey|Şeker Ahmet Paşa|Halil Paşa|İbrahim Çallı
2671|14|N|İlk yapay uydu Sputnik 1 hangi yıl fırlatılmıştır?|1957|1953|1955|1961
2672|14|B|Yüzeyi en sıcak gezegen hangisidir?|Venüs|Merkür|Mars|Jüpiter
2673|14|E|Tolstoy’un doğduğu malikânenin adı nedir?|Yasnaya Polyana|Arhangelskoye|Çaritsino|Peterhof
2674|14|T|Atatürk’ü Samsun’a götüren Bandırma Vapuru’nun kaptanı kimdir?|İsmail Hakkı Durusu|Rauf Orbay|Şükrü Okan|Hüseyin Cahit Yalçın
2675|14|K|Notaları bir ilahinin hecelerinden adlandıran İtalyan keşiş kimdir?|Guido d’Arezzo|Claudio Monteverdi|Boethius|Palestrina
2676|14|T|Hiyerogliflerin çözülmesini sağlayan yazıt hangisidir?|Rosetta Taşı|Palermo Taşı|Behistun Yazıtı|Kadeş Antlaşması
2677|14|G|Beyin, vücut ağırlığının yaklaşık yüzde kaçıdır?|2|5|8|12
2678|14|T|İlk kadın milletvekillerimiz Meclis’e hangi yılın seçiminde girmiştir?|1935|1931|1934|1939
2679|14|K|Beethoven’ın 9. Senfoni’si ilk kez hangi yıl seslendirilmiştir?|1824|1808|1814|1827
2680|14|C|Tuna Nehri kaç ülkeden geçer?|10|6|8|12
2681|14|T|İbrahim Müteferrika’nın bastığı ilk kitap hangisidir?|Vankulu Lügati|Cihannüma|Tuhfetü’l-Kibar|Naima Tarihi
2682|14|B|Beş Nobel Ödülü’yle en çok ödül alan aile hangisidir?|Curie|Bragg|Bohr|Kornberg
2683|14|G|1967’de ilk insan kalbi naklini yapan cerrah kimdir?|Christiaan Barnard|Norman Shumway|Denton Cooley|Michael DeBakey
2684|14|C|İstanbul’dan başka iki kıtada toprağı olan ilimiz hangisidir?|Çanakkale|Kocaeli|Edirne|Tekirdağ
2685|14|T|Guinness’e göre hâlâ açık olan en eski üniversite hangisidir?|Karaviyyin|El-Ezher|Bologna|Oxford
2686|14|K|Da Vinci’nin “Son Akşam Yemeği” hangi şehirdedir?|Milano|Floransa|Roma|Venedik
2687|14|K|Türkiye Eurovision’u hangi yıl ve kiminle kazanmıştır?|2003, Sertab Erener|2004, Athena|2008, Mor ve Ötesi|1997, Şebnem Paker
2688|14|C|Mariana Çukuru’nun en derin yeri yaklaşık kaç metredir?|10.900|7.900|8.900|12.900
2689|14|T|“Muallim-i Sani” diye anılan düşünür kimdir?|Farabi|İbn Sina|İbn Rüşd|Gazali
2690|14|T|ABD’deki içki yasağı Anayasa’nın kaçıncı değişikliğiyle başlamıştır?|18.|16.|19.|21.
2691|14|F|“Uzay Yolu”ndaki Mr. Spock hangi ırktandır?|Vulkan|Klingon|Romulan|Kardasyan
2692|14|N|1961’de Eskişehir’de üretilen ilk yerli otomobilin adı nedir?|Devrim|Anadol|Kartal|Murat
2693|14|N|1954’te şebekeye elektrik veren ilk nükleer santral hangi ülkede açılmıştır?|Sovyetler Birliği|ABD|Fransa|Birleşik Krallık
2694|14|B|“Herdem yeşil” bitki nasıldır?|Yıl boyu yapraklıdır|Suda yaşar|Çölde yetişir|Yalnız baharda açar
2695|14|E|1909’da Nobel Edebiyat Ödülü’nü kazanan ilk kadın yazar kimdir?|Selma Lagerlöf|Grazia Deledda|Sigrid Undset|Pearl S. Buck
2696|14|T|Hangisi Avrupa Birliği’nin altı kurucusundan değildir?|Birleşik Krallık|Belçika|Hollanda|İtalya
2697|14|T|Eski Türklerde kağanın başkanlık ettiği meclisin adı nedir?|Toy|Divan|Meşveret|Ayan
2698|14|B|Ay’ın neden hep aynı yüzünü görürüz?|Dönme ve dolanma süresi eşit olduğu için|Hiç dönmediği için|Yer çekimi olmadığı için|Güneş tek yüzünü aydınlattığı için
2699|14|B|Dünya’nın çevresini gölge açılarıyla hesaplayan bilgin kimdir?|Eratosthenes|Arşimet|Öklid|Hipparkos
2700|15|G|155 kez Nobel’e aday gösterilip hiç kazanamayan Fransız bilim insanı kimdir?|Gaston Ramon|Émile Roux|Louis Pasteur|Robert Koch
2701|15|T|2008 ve 2016’da İstiklal Madalyası alan iller sırasıyla hangileridir?|Gaziantep ve Şanlıurfa|Şanlıurfa ve Gaziantep|Samsun ve Trabzon|Erzurum ve Sivas
2702|15|D|“Dîvânu Lugâti’t-Türk”te yaklaşık kaç Türkçe sözcük vardır?|7.500|3.500|5.500|12.500
2703|15|S|Tanju Çolak 39 gollük lig rekorunu hangi sezonda kırmıştır?|1987-1988|1985-1986|1986-1987|1990-1991
2704|15|D|“Muvaffakiyetsizleştiricileştiriveremeyebileceklerimizdenmişsinizcesine” kaç harflidir?|70|64|68|74
2705|15|B|Kendi çevresindeki dönüşü, Güneş çevresindeki turundan uzun süren gezegen hangisidir?|Venüs|Merkür|Mars|Neptün
2706|15|D|Hiçbir harfi tekrarlanmayan İngilizce “uncopyrightable” kaç harflidir?|15|13|14|16
2707|15|B|Nobel Kimya Ödülü’nü iki kez alan ilk kişi kimdir?|Frederick Sanger|Barry Sharpless|Linus Pauling|Marie Curie
2708|15|B|Einstein’a Nobel’i hangi çalışması kazandırmıştır?|Fotoelektrik etki|Özel görelilik|Brown hareketi|E = mc²
2709|15|T|“Başvekil” unvanı 1838’de hangi padişah döneminde getirilmiştir?|II. Mahmud|III. Selim|Abdülmecid|II. Abdülhamid
2710|15|M|1999 Romen rakamlarıyla nasıl yazılır?|MCMXCIX|MIM|MDCCCCXCIX|MCMIC
2711|15|S|Farklı dallarda hem Yaz hem Kış Olimpiyatı şampiyonu olan ilk sporcu kimdir?|Eddie Eagan|Gillis Grafström|Clara Hughes|Jacob Tullin Thams
2712|15|B|“Sb” hangi elementin simgesidir?|Antimon|Stronsiyum|Selenyum|Tellür
2713|15|C|En küçük okyanus hangisidir?|Arktik|Hint|Atlas|Güney
2714|15|B|Nobel Fizik Ödülü’nü iki kez alan tek kişi kimdir?|John Bardeen|Enrico Fermi|Paul Dirac|Richard Feynman
2715|15|T|“Tarihin babası” Herodot’un doğduğu kent bugün hangi ilçemizdedir?|Bodrum|Fethiye|Kuşadası|Marmaris
2716|15|T|Türkiye’nin ilk kadın doktoru kimdir?|Safiye Ali|Remziye Hisar|Türkan Saylan|Müfide Küley
2717|15|D|Günümüzde Vatikan’dan başka hiçbir ülkede resmî dil olmayan dil hangisidir?|Latince|İtalyanca|Fransızca|Rumence
2718|15|E|İlk çeviri romanımız “Telemak”ın yazarı kimdir?|François Fénelon|Voltaire|Jean-Jacques Rousseau|Victor Hugo
2719|15|C|Dünyanın en yüksek şelalesi Angel yaklaşık kaç metredir?|979|679|879|1.179
2720|15|G|1543’teki eseriyle modern anatominin temelini atan hekim kimdir?|Andreas Vesalius|William Harvey|Paracelsus|Ambroise Paré
2721|15|S|1924’te Chamonix’de ilk kez hangi organizasyon yapılmıştır?|Kış Olimpiyatları|Dünya Kupası|Formula 1|Fransa Bisiklet Turu
2722|15|T|ABD’nin hem 22. hem 24. başkanı kimdir?|Grover Cleveland|Benjamin Harrison|Theodore Roosevelt|Woodrow Wilson
2723|15|B|Atom numarası 101 olan element kimin adını taşır?|Mendeleyev’in|Nobel’in|Lawrence’ın|Seaborg’un
2724|15|B|Marie Curie ikinci Nobel’ini hangi yıl almıştır?|1911|1907|1909|1913
2725|15|C|En büyük tatlı su gölümüz Beyşehir hangi iki ildedir?|Konya ve Isparta|Isparta ve Burdur|Antalya ve Burdur|Konya ve Afyonkarahisar
2726|15|T|Güney Kutbu’na Amundsen’den sonra varıp dönüşte ölen ekibin lideri kimdir?|Robert Falcon Scott|Ernest Shackleton|James Clark Ross|Douglas Mawson
2727|15|T|Kanun-i Esasi’nin hazırlanmasına öncülük eden devlet adamı kimdir?|Mithat Paşa|Mustafa Reşid Paşa|Âli Paşa|Fuad Paşa
2728|15|S|Maradona’nın “Tanrı’nın Eli” golünü geçerli sayan hakem kimdir?|Ali Bin Nasser|Said Belqola|Jamal Al-Sharif|Michel Vautrot
2729|15|B|Mutlak sıfır kaç derecedir?|−273,15 °C|−271,15 °C|−275,15 °C|−277,15 °C
2730|15|E|İlk köy romanımız sayılan “Karabibik” hangi ilimizde geçer?|Antalya|Muğla|Denizli|Burdur
2731|15|B|Neptün’ün varlığı neye bakılarak hesaplanmıştır?|Uranüs’ün yörüngesindeki sapmalara|Güneş tutulmasına|Radyo dalgalarına|Kuyruklu yıldızlara
2732|15|T|II. Ramses, Kadeş Antlaşması’nı hangi Hitit kralıyla yapmıştır?|III. Hattuşili|II. Muvatalli|IV. Tuthaliya|I. Şuppiluliuma
2733|15|N|Alan Turing, Enigma’yı çözmek için hangi gizli merkezde çalışmıştır?|Bletchley Park|Farnborough|Cavendish|Porton Down
2734|15|C|And Dağları kaç ülkeden geçer?|7|5|6|8
2735|15|B|Gezegenlerin elips yörüngede döndüğünü Kepler’in kaçıncı yasası söyler?|Birinci|İkinci|Üçüncü|Dördüncü
2736|15|T|Nizam-ı Cedid ordusu için kurulan hazinenin adı nedir?|İrad-ı Cedid|Beytülmal|Hazine-i Hassa|Ceb-i Hümayun
2737|15|B|Ünlü 1927 Solvay Konferansı hangi şehirde yapılmıştır?|Brüksel|Gent|Anvers|Brugge
2738|15|C|Rusya dışında, Avrupa’nın en uzun kara sınırı hangi iki ülke arasındadır?|Norveç ve İsveç|Fransa ve İspanya|Almanya ve Avusturya|Polonya ve Ukrayna
2739|15|T|Hz. Ömer döneminde kurulup devletin gelirlerini kaydeden kurum hangisidir?|Divan|Beytülhikme|Nizamiye|Darülfünun
2740|15|B|Newton’ın “Principia”sı hangi yıl yayımlanmıştır?|1687|1667|1707|1727
2741|15|N|ARPANET’ten 1969’da gönderilen ilk mesaj neydi?|LO|OK|HI|GO
2742|15|F|Berlin’de Altın Ayı kazanan ilk Türk filmi hangisidir?|Susuz Yaz|Umut|Sürü|Bal
2743|15|C|Endonezya’nın en kalabalık adası hangisidir?|Cava|Sumatra|Borneo|Sulawesi
2744|15|E|“Küçük Prens”in yazarı hangi savaşta uçağıyla kaybolmuştur?|II. Dünya Savaşı|I. Dünya Savaşı|İspanya İç Savaşı|Cezayir Savaşı
2745|15|N|Türkiye’nin ilk nükleer araştırma reaktörü nerede kurulmuştur?|Küçükçekmece|Tuzla|Silivri|Beykoz
2746|15|B|“Atom” düşüncesini savunan eski Yunan düşünürü kimdir?|Demokritos|Thales|Herakleitos|Anaksimandros
2747|15|C|Dünyanın en büyük adası Grönland hangi ülkeye bağlıdır?|Danimarka|Norveç|İzlanda|Kanada
2748|15|T|Osmanlı’da ilk telgraf hattı hangi savaş sırasında kurulmuştur?|Kırım Savaşı|93 Harbi|Trablusgarp Savaşı|Balkan Savaşı
2749|15|B|Evrende en bol bulunan element hangisidir?|Hidrojen|Helyum|Oksijen|Karbon
`;
