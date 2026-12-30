# Milyoner

Dört şıklı, 15 soruluk Türkçe bilgi yarışması. Düz HTML, CSS ve JavaScript; kurulum ya da derleme gerekmez.

## Çalıştırma

`index.html` dosyasını tarayıcıda aç ya da bu klasörde bir sunucu başlat:

    python3 -m http.server 8000

Sonra tarayıcıda http://localhost:8000 adresine git.

## Oyun

- 15 soru, 10 milyon TL'ye kadar; barajlar 5. ve 10. sorularda
- İki ayrı soru havuzu: karışık sorular ve çıkmış sorular
- Jokerler: yarı yarıya, telefon, seyirci ve 10. sorudan sonra çift cevap
- Görülen soru, oyuncu sıfırlamadıkça yeniden gelmez

## Dosyalar

| Dosya | İçinde ne var |
|---|---|
| `index.html`, `stil.css` | Sayfa ve görünüm |
| `milyoner.js` | Oyunun kuralları, jokerler, saat |
| `dostlar.js` | Telefon jokerindeki kişiler ve çizimleri |
| `milyoner-sorular.js` | Karışık sorular |
| `cikmis-sorular.js` | Çıkmış sorular; 13-15. sıralar özgün yazılmıştır |
| `ortak.js`, `ayar.js`, `ayarlar.js`, `sahne.js` | Ses, kayıt, ayarlar, arka plan |

Soru satırı: `id|sıra|konu|soru|doğru cevap|yanlış|yanlış|yanlış`

## Testler

Oyunun kendisi kurulum istemez; testler Node.js ve Playwright kullanır:

    npm install --no-save playwright && npx playwright install chromium
    node --test testler/*.test.js

## Notlar

- Kayıtlar tarayıcıda tutulur. Hesaplar arası eşitleme ve oyun sonundaki açıklama yalnızca Claude içinde çalışır.
- Yarışma programıyla resmî bir bağı yoktur.
