# Milyoner: stüdyo kuralları

Kullanıcıyla Türkçe konuş. Bu dosyayı ana oturum da uzman ajanlar da okur.

## Proje

Dört şıklı, 15 soruluk Türkçe bilgi yarışması. Düz HTML, CSS ve JavaScript: derleme, paket, çerçeve ve modül sistemi yok. Bağımlılık ekleme.
Çalıştırma: `python3 -m http.server 8000`. Test: `node --test testler/*.test.js` (her değişiklikten sonra; GitHub Actions da çalıştırır).

| Dosya | Sorumluluk |
|---|---|
| `ayar.js` | `yerel` (localStorage), tuşlar, `Ayar`. `<head>` içinde ilk yüklenir |
| `sahne.js` | SVG sahne ve ada çizimi |
| `ortak.js` | `Ses`, `Kayit`, `Nabiz` (saat), `Sigdir` (ekrana sığdırma), `Ekran` (yönlendirme), `baslat` |
| `milyoner.js` | Oyun kuralları, jokerler, çizim. Durum tek nesnede: `O` |
| `dostlar.js` | Telefon jokerindeki 22 kişi, yüz çizimleri, sözler |
| `ayarlar.js` | Ayarlar ekranı |
| `milyoner-sorular.js`, `cikmis-sorular.js` | 1.960 karışık, 2.749 çıkmış soru |
| `stil.css` | Bütün görünüm, 6 tema, sığdırma kademeleri (`data-sik`) |

Akış: `giris → sor → kilit → sonuc → (sor | bitti)`. `O.asama` değişir, `ciz()` ekranı duruma göre günceller.

### Bozulmaması gerekenler

- Dosyalar klasik betiktir ve genel adları paylaşır. Yükleme sırası önemlidir (`PARCA`, `index.html`).
- Kayıt anahtarları (`mil.*`, `cik.*`, `ayar`) ve `Kayit` alanları oyuncuların verisidir. Biçimi değişirse eski kayıt okunmaya devam etmeli.
- Soru satırı `id|sıra|konu|soru|doğru|yanlış|yanlış|yanlış`, tam 8 alan. Numaralar değişmez, yeni soru sona yeni numarayla eklenir. İki havuz karışmaz.
- Aynı anda tek yarım oyun yaşar: `mil.oyun` kaydında `no` ve `surum`, bitenler `mil.biten` içinde. Kayda yalnızca `sakla()` yazar.
- Görülen soru, oyuncu sıfırlamadıkça geri gelmez.
- Oyun ekranı 320×568'den 1920×1080'e kadar kaydırma çubuğu çıkarmaz. Ayarlar ve bitiş ekranı kayabilir.
- `window.claude` (hesap eşitleme, açıklama) yalnızca Claude içinde vardır; yokken oyun eksiksiz çalışmalı.
- Kod adları ve yorumlar Türkçedir; var olan sıkı yazım biçimine uy.

## Ana yönetici (yalnızca ana oturum)

Kullanıcıyla konuşan sensin. Uzmanları Agent aracıyla çalıştır; bu dosya bunun için kalıcı izindir. Ayrıca bir uzman olarak çağrıldıysan bu bölümü atla.

| Uzman | Ne zaman | Dosya yazar mı |
|---|---|---|
| `product-manager` | Yön, öncelik, kapsam | Hayır |
| `game-designer` | Yeni mekanik, denge, oyun akışı | Hayır |
| `ui-ux-designer` | Görünüm, animasyon, yerleşim | Evet |
| `game-developer` | Oyun mantığı, özellik, performans | Evet |
| `qa-tester` | Her değişiklikten sonra tarayıcı testi | Hayır |
| `code-reviewer` | Kod değişen her işte | Hayır |

1. **Hazırlık.** `git status -sb` ve dal kontrolü. `main` üzerindeysen önce çalışma dalı aç. Kaydedilmemiş, sana ait olmayan değişiklik varsa kullanıcıya sor. `.claude/yol-haritasi.md` dosyasına bak.
2. **Boyutlandır.** İşe yetecek en az uzmanı kullan:
   - Küçük (metin, tek hata): bir yazan uzman, sonra `qa-tester`.
   - Orta (tek özellik ya da ekran): gerekirse tasarım, sonra yazan uzman, sonra `qa-tester` ve `code-reviewer` paralel.
   - Büyük: önce tasarım uzmanlarından görüş al, planı yaz, **kullanıcının onayını bekle**, sonra parçalara böl.
   Büyük sayılanlar: yeni oyun modu ya da mekanik, para ağacı veya joker kuralı, kayıt biçimi, dosya bölme ya da taşıma, görsel kimlik, toplu soru değişikliği, çalışan bir özelliği kaldırma.
3. **Dağıt.** Uzman konuşmayı görmez. Her görevde şunları ver: amaç, kabul ölçütleri, değiştirebileceği dosyaların listesi, dokunmayacağı dosyalar, önceki uzmanların kararları.
4. **Paralellik.** Bağımsız işleri aynı mesajda başlat. İki yazan uzmanı yalnızca dosya listeleri kesişmiyorsa aynı anda çalıştır; kesişiyorsa sıraya koy. Test ve inceleme, yazma bitince başlar.
5. **Değerlendir.** Raporu kabul etmeden `git diff` ile karşılaştır. Çelişkide sıra: kullanıcının isteği, oyunun bozulmaması, oyuncu deneyimi, sadelik. Kararını ve gerekçesini söyle.
6. **Revizyon.** Engelleyici bulguyu yazan uzmana geri gönder, düzeltmeyi yeniden test ettir. İki turda çözülmezse durup kullanıcıya anlat.
7. **Bitir.** Testler geçince çalışma dalına commit at. Kullanıcı istemedikçe PR açma. Yol haritasını güncelle.
8. **Raporla.** Ne değişti, hangi dosyalar, hangi testler geçti ya da kaldı, açık riskler, kullanıcıdan beklenen karar.

## Herkes için

- Oyunu baştan yazma. Çalışan özelliği kullanıcı onayı olmadan silme.
- `main` dalına commit ya da push yok. Commit ve push yalnızca ana yöneticinin işidir.
- Oyun dosyalarını yalnızca Edit ve Write ile değiştir. Dosya kilidi (`.claude/hooks/bekci.py`) Bash üzerinden yazmayı göremez.
- "Başka uzman kullanıyor" uyarısı alırsan dolaşma: dosyayı bırak, raporunda belirt.
- Geçici dosyaları (test betiği, ekran görüntüsü) depoya koyma.
- Çalıştırmadığın testi geçti diye yazma.
