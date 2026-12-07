# Görsel ve yazı tipi kaydı (ASSETS)

Bu sitedeki tüm görseller doğrudan bu site için çizilmiştir; dışarıdan indirilen fotoğraf ya da harici kaynak kullanılmaz. Hiçbir görsel atölyeyi, çalışanları, stoğu veya tamamlanmış bir işi göstermez.

## Bu site için çizilen görseller

| Görsel | Konum | Kaynak | Lisans | Notlar ve düzenlemeler |
|---|---|---|---|---|
| `assets/img/favicon.svg` | Sekme simgesi | Bu site için çizildi | Siteyle aynı (özgün çizim) | Derintaş mavisi (`#1a2f55`) zemin üzerinde krem (`#f5f2eb`) “D” monogramı. |
| Açılış görseli (`1.1`) | `index.html` (satır içi SVG) | Bu site için çizildi | Siteyle aynı (özgün çizim) | Yan ışıkta mermer levha ve koyu granit blok; ortak `#tex-marble-bold` ve `#tex-granite` SVG filtreleriyle üretildi. |
| Mermer dokuları (`2.1`, `2.2`) | `index.html` (satır içi SVG) | Bu site için çizildi | Siteyle aynı (özgün çizim) | `feTurbulence`, `feColorMatrix`, `feComponentTransfer` ve `feBlend` kullanan `#tex-marble-bold` ve `#tex-marble-fine` filtreleriyle çizildi. |
| Granit dokuları (`2.3`, `2.4`) | `index.html` (satır içi SVG) | Bu site için çizildi | Siteyle aynı (özgün çizim) | Ortak `userSpaceOnUse` `#tex-granite` filtresi; `2.4`, `2.3`’te çerçeveyle işaretli alanın yakınlaştırılmış `viewBox` görünümüdür. |
| Mutfak tezgâhı krokisi (`3.1`) | `index.html` (satır içi SVG) | Önceki siteden devralındı (bu site için çizildi) | Siteyle aynı (özgün çizim) | L tipi tezgâh krokisi; kâğıt, çizgi ve ölçü renkleri CSS tasarım belirteçlerine bağlandı. |

## Yazı tipleri

- Harici yazı tipi dosyası ya da CDN kullanılmaz.
- `assets/css/site.css` içinde `--serif` ve `--sans` sistem yazı tipi yığınlarıyla tanımlıdır (başlıklar, adres ve logo için kitap serifi; metin ve denetimler için yalın grotesk). İleride kendi sunucumuzda barındırılacak Newsreader ve Schibsted Grotesk WOFF2 dosyaları eklendiğinde yalnızca bu iki belirteç güncellenir.

## Bilinçli olarak eklenmeyenler

- **Sosyal paylaşım görseli (`og:image`):** Henüz hazırlanmadığı için `index.html` içinde çıkarıldı ve `TODO` yorumu bırakıldı.
- **Atölye / iş galerisi fotoğrafları:** Müşteri onaylı gerçek iş fotoğrafları hazır olana kadar yer almıyor.
