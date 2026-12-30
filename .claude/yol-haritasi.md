# Yol haritası

Öneridir; aşamalar kullanıcı onayıyla başlar. İş bitince ana yönetici günceller. Boyut: K küçük, O orta, B büyük (önce plan ve onay).

## 1. Sağlam zemin

Oyunu etkileyen hatalar (ilk test ve inceleme turunda bulundu):
- [ ] K: Klavyede yanlış şık seçip yarı yarıyaya basınca silinen şık seçili kalıyor ve son karar olabiliyor (`joker`, `onayla`)
- [ ] O: Biten oyun ikinci sekmede sürdürülebiliyor, eski sekme yeni yarım oyunun kaydını silebiliyor (`sakla`)
- [ ] K: "Sonraki soru"ya çift tıklama, aynı yerde beliren Seyirci jokerini harcıyor
- [ ] K: Duraklat tuşu Enter yapılınca oyun duraklamıyor
- [ ] K: Havuz oyun ortasında biterse karışık oyun kilitleniyor (iki sekmeyle olur)
- [ ] K: 320×568'de 15. sorunun ödülünü "Süresiz" kutusu örtüyor
- [ ] K: Bozuk `mil.oyun` kaydında telefon jokeri boş açılıyor; iki sekmede ayarlar birbirini eziyor; Sakin temada telefon rehberi yazısı 4,38:1

Diğer işler:
- [ ] K: Claude dışında bitiş ekranında hep "Açıklama şu an alınamıyor" ve işe yaramayan "yeniden iste" düğmesi çıkıyor; `window.claude` yoksa bu bölüm gizlensin
- [ ] K: "Baştan başla" sorusuz sualsiz süren oyunu siliyor; onay sorulsun
- [ ] K: Sekme başlığı hâlâ "Oyunların Oyunu"; oyunun adıyla değişsin, site simgesi eklensin
- [ ] O: Tekrarlanabilir otomatik test (tam oyun, ekran boyutları, soru dosyası denetimi) ve GitHub Actions
- [ ] O: Eski oyunlardan kalan kullanılmayan kod temizlensin (`#oyunlar`, `#say`, `.h` kutuları; `ari`, `petek`, `CICEK`, `cali`, `minik`, `kaya`)

## 2. Oynanış ve erişilebilirlik
- [ ] O: Ekran okuyucu: yeni soru duyurulsun, telefon ve duraklatma pencereleri tam erişilebilir olsun
- [ ] O: Süre bitince çekilmiş kadar para kalıyor, bu yüzden süre baskısı zayıf; kural değişikliği kullanıcı kararı
- [ ] O: Çift cevap joker anı, baraj geçişi ve final için daha güçlü anlar (görsel ve ses)
- [ ] O: İki havuzda aynı metinle bulunan 12 soru ve çıkmış havuzda 12. sıradaki 14 soru gözden geçirilsin

## 3. Geri dönme nedeni
- [ ] B: Oyuncu istatistikleri: konu başarısı, oyun geçmişi, seri
- [ ] B: Günün oyunu: herkese aynı 15 soru, paylaşılabilir sonuç
- [ ] O: Kaynağıyla yazılmış yerel açıklamalar, önce zor sorular için

## 4. Büyüme
- [ ] O: Çevrimdışı çalışma ve ana ekrana ekleme; yazı tipi depoda dursun
- [ ] B: Aynı cihazda iki kişilik oyun
- [ ] B: Konu seçmeli antrenman modu
