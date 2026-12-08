# Görsel ve yazı tipi kaydı (ASSETS)

Bu sitedeki taş ve uygulama görselleri (1.1, sosyal paylaşım görseli, 2.1–2.6 ve 3.1–3.6) **yapay zekâyla üretilmiş** temsili görsellerdir; 4.1–4.8 ise mermerlerinin tamamı Derintaş tarafından tedarik edilen Saruhan Bey Camii’ne ait referans fotoğraflarıdır. Diğer görseller doğrudan bu site için çizilmiştir. Harici CDN ya da üçüncü taraf istek kullanılmaz. 1.1, 2.1–2.6 ve 3.1–3.6 atölyeyi, çalışanları, stoğu veya geçmişte tamamlanmış gerçek bir işi göstermez; 3.1–3.6 yalnızca atölyenin ölçünüze göre yapabileceği işlere örnektir.

## Yapay zekâyla üretilen görseller

Tüm kaynak dosyalar **Google Gemini** ile **2026-12-07** tarihinde üretilmiş, özgün hâlleri `assets/source/` klasörüne kopyalanmış ve site için yerel sürümleri Python Pillow (12.3.0) ile üretilmiştir. Hiçbir görsel büyütülmemiştir (upscale yapılmamıştır).

| Görsel (çıktılar) | Konum | Kaynak dosya ve boyut | Araç ve tarih | Lisans / durum | Düzenlemeler (kırpma, boyutlar, sıkıştırma) |
|---|---|---|---|---|---|
| `assets/img/mermer-granit-yan-isik-760.webp`<br>`assets/img/mermer-granit-yan-isik-1100.webp`<br>`assets/img/mermer-granit-yan-isik-1200.webp` | Açılış görseli `1.1` (≥ 36em) | `assets/source/hero-4x3.jpg` (`1200×896`) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili malzeme görseli) | Kırpılmadı. `760×567`, `1100×821` ve özgün `1200×896` boyutlarında WebP (kalite 80, `method=6`, Lanczos). `1365w` büyütme olacağı için üretilmedi. |
| `assets/img/mermer-granit-yan-isik-kare-600.webp`<br>`assets/img/mermer-granit-yan-isik-kare-1024.webp` | Açılış görseli `1.1` (< 36em, kare) | `assets/source/hero-1x1.jpg` (`1024×1024`) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili malzeme görseli) | Kırpılmadı. `600×600` ve özgün `1024×1024` boyutlarında WebP (kalite 80, `method=6`, Lanczos). |
| `assets/img/paylasim-mermer-granit.jpg` | Sosyal paylaşım önizlemesi (`og:image`) | `assets/source/hero-16x9.jpg` (`1376×768`) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili malzeme görseli) | Sol kenardaki pencere çerçevesi çıkarılarak `(176, 78, 1376, 708)` alanından ölçeklemesiz `1200×630` kırpıldı; aşamalı (progressive) optimize JPEG (kalite 84). |
| `assets/img/mermer-damar-yakin-640.webp`<br>`assets/img/mermer-damar-yakin-896.webp` | Mermer ana görsel `2.1` | `assets/source/mermer-damar.jpg` (`896×1200`, 3:4 dikey) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili malzeme görseli) | Kırpılmadı (3:4 dikey oran korundu). `640×857` ve özgün `896×1200` boyutlarında WebP (kalite 80, `method=6`, Lanczos). `1100w` ve `1700w` büyütme olacağı için üretilmedi. |
| `assets/img/mermer-damar-detay-450.webp`<br>`assets/img/mermer-damar-detay-896.webp` | Mermer detay `2.2` | `assets/source/mermer-detay.jpg` (`896×1200`, 3:4 dikey) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili malzeme görseli) | Kırpılmadı (3:4 dikey oran korundu). `450×603` ve özgün `896×1200` boyutlarında WebP (kalite 80, `method=6`, Lanczos). `900w` büyütme olacağı için üretilmedi. |
| `assets/img/granit-tane-yakin-600.webp`<br>`assets/img/granit-tane-yakin-1000.webp`<br>`assets/img/granit-tane-yakin-1024.webp` | Granit ana görsel `2.3` | `assets/source/granit-tane.jpg` (`1024×1024`) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili malzeme görseli) | Kırpılmadı. `600×600`, `1000×1000` ve özgün `1024×1024` boyutlarında WebP (kalite 80, `method=6`, Lanczos). `1500w` büyütme olacağı için üretilmedi. |
| `assets/img/granit-tane-detay-450.webp` | Granit detay `2.4` | `assets/source/granit-tane.jpg` (`1024×1024`) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili malzeme görseli) | İri mika pullarından uzak sol alt bölgeden `(112, 462, 562, 912)` koordinatlarıyla ölçeklemesiz `450×450` kırpıldı; WebP (kalite 80, `method=6`). `2.3` üzerindeki `.loupe` çerçevesi aynı alana (`left: 10.9375%; top: 45.1172%; width/height: 43.9453%`) yerleştirildi. |
| `assets/img/porselen-levha-640.webp`<br>`assets/img/porselen-levha-1100.webp`<br>`assets/img/porselen-levha-1700.webp` | Porselen ana görsel `2.5` | `assets/source/porselen-levha.jpg` (`1792×2400`, 3:4 dikey) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili malzeme görseli) | Kırpılmadı (3:4 dikey oran korundu). `640×857`, `1100×1473` ve `1700×2277` boyutlarında WebP (kalite 80, `method=6`, Lanczos). |
| `assets/img/porselen-kenar-450.webp`<br>`assets/img/porselen-kenar-900.webp` | Porselen detay `2.6` | `assets/source/porselen-kenar.jpg` (`1792×2400`, 3:4 dikey) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili malzeme görseli) | Kırpılmadı (3:4 dikey oran korundu). `450×603` ve `900×1205` boyutlarında WebP (kalite 80, `method=6`, Lanczos). |
| `assets/img/uygulama-mutfak-granit-480.webp`<br>`assets/img/uygulama-mutfak-granit-800.webp`<br>`assets/img/uygulama-mutfak-granit-1200.webp` | Uygulama `3.1` (istem #10) | `assets/source/uygulama-mutfak-granit.jpg` (`2400×1792`, 4:3) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili uygulama örneği) | Kırpılmadı. Web sürümlerinde su ısıtıcısı üzerindeki küçük logo (`x 2124–2158, y 1039–1080`) çelik dokuyla rötuşlandı ve üst raftaki baharat kavanozu etiketlerindeki yazılar temizlendi. `480×358`, `800×597` ve `1200×896` WebP (kalite 80, `method=6`, Lanczos). |
| `assets/img/uygulama-mutfak-porselen-480.webp`<br>`assets/img/uygulama-mutfak-porselen-800.webp`<br>`assets/img/uygulama-mutfak-porselen-1200.webp` | Uygulama `3.2` (istem #11) | `assets/source/uygulama-mutfak-porselen.jpg` (`2400×1792`, 4:3) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili uygulama örneği) | Kırpılmadı. `480×358`, `800×597` ve `1200×896` WebP (kalite 80, `method=6`, Lanczos). |
| `assets/img/uygulama-banyo-mermer-480.webp`<br>`assets/img/uygulama-banyo-mermer-800.webp`<br>`assets/img/uygulama-banyo-mermer-1200.webp` | Uygulama `3.3` (istem #12) | `assets/source/uygulama-banyo-mermer.jpg` (`1792×2400`, 3:4) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili uygulama örneği) | Kırpılmadı. Web sürümlerinde lavabo iç arka duvarındaki küçük oval marka amblemi (`x 734–786, y 1358–1382`) yatay doku kopyalamasıyla rötuşlandı. `480×643`, `800×1071` ve `1200×1607` WebP (kalite 80, `method=6`, Lanczos). |
| `assets/img/uygulama-merdiven-480.webp`<br>`assets/img/uygulama-merdiven-800.webp`<br>`assets/img/uygulama-merdiven-1200.webp` | Uygulama `3.4` (istem #13) | `assets/source/uygulama-merdiven.jpg` (`1792×2400`, 3:4) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili uygulama örneği) | Kırpılmadı. `480×643`, `800×1071` ve `1200×1607` WebP (kalite 80, `method=6`, Lanczos). |
| `assets/img/uygulama-duvar-porselen-480.webp`<br>`assets/img/uygulama-duvar-porselen-800.webp`<br>`assets/img/uygulama-duvar-porselen-1200.webp` | Uygulama `3.5` (istem #14) | `assets/source/uygulama-duvar-porselen.jpg` (`2400×1792`, 4:3) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili uygulama örneği) | Kırpılmadı. `480×358`, `800×597` ve `1200×896` WebP (kalite 80, `method=6`, Lanczos). |
| `assets/img/uygulama-pencere-mermer-480.webp`<br>`assets/img/uygulama-pencere-mermer-800.webp`<br>`assets/img/uygulama-pencere-mermer-1200.webp` | Uygulama `3.6` (istem #15) | `assets/source/uygulama-pencere-mermer.jpg` (`2400×1792`, 4:3) | Google Gemini, 2026-12-07 | Yapay zekâ çıktısı (temsili uygulama örneği) | Kırpılmadı. `480×358`, `800×597` ve `1200×896` WebP (kalite 80, `method=6`, Lanczos). |

### Kullanılan istemler (prompts)

Kaynak istemler (Google Gemini, 2026-12-07):

1. **`hero-4x3.jpg` (Açılış görseli, 4:3):**
   > Photorealistic studio still life of natural stone, 4:3 landscape. A large polished slab of white marble with soft, flowing grey veins stands upright at the back. In front of it, slightly to the right, sits a rough-cut rectangular block of dark granite with visible black, bluish-grey and cream crystals. Strong raking daylight from the left skims across both surfaces, showing the polish of the marble and the grain of the granite, with long soft shadows falling to the right. Plain warm off-white background and floor (around #f5f2eb). Calm, minimal, editorial product photography, 50mm lens, camera slightly above eye level. No people, no hands, no tools, no workshop interior, no text, no logos.

2. **`hero-1x1.jpg` (Açılış görseli, 1:1 kare):**
   > The same scene as a 1:1 square photograph: a polished white marble slab with soft grey veins standing upright at the back, a rough-cut dark granite block with black, bluish-grey and cream crystals in front of it, slightly right of centre. Raking daylight from the left, long soft shadows to the right, plain warm off-white background and floor (around #f5f2eb). Both stones fully inside the frame with some space around them. Photorealistic, minimal, editorial product photography. No people, no hands, no tools, no workshop interior, no text, no logos.

3. **`hero-16x9.jpg` (Sosyal paylaşım, 16:9):**
   > The same scene as a wide 16:9 photograph: a polished white marble slab with soft grey veins standing upright, a rough-cut dark granite block with black, bluish-grey and cream crystals in front of it. Place both stones in the middle third of the frame, with plain warm off-white background (around #f5f2eb) on both sides. Raking daylight from the left, long soft shadows to the right. Photorealistic, minimal, editorial product photography. No people, no tools, no workshop interior, no text, no logos.

4. **`mermer-damar.jpg` (Mermer yakın plan, 2.1):**
   > Photorealistic close-up of a polished white marble surface filling the entire 3:2 landscape frame, shot straight on. Thin, sharp dark-grey veins branch and join across a soft white and pale grey ground, with a few wider, softer grey clouds. Even, soft daylight with one gentle highlight on the polish; no reflections of objects. Very fine natural detail, colours true and very slightly warm. No slab edges, no objects, no text.

5. **`mermer-detay.jpg` (Mermer detay, 2.2):**
   > Photorealistic macro photograph of polished white marble, 2:3 portrait, shot straight on and filling the frame. Very fine, feathery light-grey veins drift and branch across a creamy white ground, with tiny crystalline sparkle visible in the stone. Soft, even daylight, true colours, very slightly warm. Very high detail. No slab edges, no objects, no text.

6. **`granit-tane.jpg` (Granit yakın plan, 2.3 ve 2.4 kırpımı):**
   > Photorealistic close-up of a polished dark granite surface filling the entire 1:1 square frame, shot straight on. Densely packed interlocking crystals: black, bluish-grey and cream-white grains of about 2 to 8 millimetres, with sharp edges and a few glints of mica. Soft, even daylight, no glare, true colours. Extremely sharp and detailed from corner to corner, so that a small area can be cropped and enlarged. No slab edges, no objects, no text.

7. **`porselen-levha.jpg` (Porselen levhalar, 2.5):**
   > Photorealistic studio still life, 3:4 portrait. Three large, thin porcelain slabs lean side by side against a plain warm off-white wall (around #f5f2eb), slightly fanned so that each slab's thin, straight edge (about 12 millimetres) is clearly visible. Front slab: matte warm grey with a fine concrete-like texture. Middle slab: white with soft, marble-like grey veins and a satin sheen. Back slab: warm beige with a quiet stone-like texture. Raking daylight from the left, soft shadows to the right, plain floor of the same off-white. Calm, minimal, editorial product photography, 50mm lens. No people, no hands, no tools, no workshop interior, no kitchen, no text, no logos.

8. **`porselen-kenar.jpg` (Porselen kenarı, 2.6):**
   > Photorealistic macro photograph, 3:4 portrait, of the corner of a single thin porcelain slab lying flat on a plain warm off-white surface (around #f5f2eb), seen from a low angle. The top face shows a white surface with soft grey marble-like veins; the cut edge, about 12 millimetres thick, is straight, crisp and slightly eased, showing a fine, even, uniform body. Soft daylight from the left, a gentle shadow under the slab, shallow depth of field. Very high detail, true colours. No people, no hands, no tools, no text, no logos.

9. **`uygulama-mutfak-granit.jpg` (Uygulama 3.1, `IMAGE-PROMPTS.md` #10):**
   > Photorealistic interior photograph, 4:3 landscape, of a modest modern kitchen in a Turkish apartment. A polished dark granite countertop with black, bluish-grey and cream grains runs along an L-shaped run of plain white cabinets, with an undermount stainless sink, a built-in hob and a matching granite upstand about 10 centimetres high. Clean straight front edge, about 3 centimetres thick, with a slightly eased profile. A few everyday things: a wooden chopping board, a bowl of lemons, a kettle. Soft daylight from a window on the left. No people, no text, no logos, no brand names.

10. **`uygulama-mutfak-porselen.jpg` (Uygulama 3.2, `IMAGE-PROMPTS.md` #11):**
    > Photorealistic interior photograph, 4:3 landscape, of a bright open-plan kitchen in a Turkish apartment. A kitchen island topped with a large white porcelain slab with soft grey marble-like veins; the veins continue unbroken down the waterfall end panel to the floor. The top is thin, about 12 millimetres, with a crisp mitred edge. Light oak cabinets, two simple stools, a glass vase with green branches. Soft daylight from large windows. No people, no text, no logos, no brand names.

11. **`uygulama-banyo-mermer.jpg` (Uygulama 3.3, `IMAGE-PROMPTS.md` #12):**
    > Photorealistic interior photograph, 3:4 portrait, of a small modern bathroom in a Turkish apartment. A white marble vanity top with fine grey veins sits on a wall-hung walnut cabinet, with a white undermount basin, a simple chrome wall tap and a round mirror above. The marble also forms a low upstand along the wall. Folded white towel, a small plant. Soft daylight from a frosted window. No people, no text, no logos, no brand names.

12. **`uygulama-merdiven.jpg` (Uygulama 3.4, `IMAGE-PROMPTS.md` #13):**
    > Photorealistic interior photograph, 3:4 portrait, of a staircase in a Turkish apartment building entrance, seen from the bottom step looking up. Each tread is a polished light grey granite slab with a clean, rounded front edge and a matching riser; the treads are evenly spaced and perfectly level. Plain off-white walls, a simple black metal handrail, daylight from a window on the landing. No people, no text, no logos, no door numbers.

13. **`uygulama-duvar-porselen.jpg` (Uygulama 3.5, `IMAGE-PROMPTS.md` #14):**
    > Photorealistic interior photograph, 4:3 landscape, of a calm living room in a Turkish apartment. One wall behind a low oak TV unit is clad floor to ceiling in large-format porcelain slabs with a warm grey stone-like texture, in a few large panels with very thin, straight joints. A simple sofa corner, a floor lamp and a rug in the foreground. Soft afternoon daylight from the side. No people, no television picture, no text, no logos, no brand names.

14. **`uygulama-pencere-mermer.jpg` (Uygulama 3.6, `IMAGE-PROMPTS.md` #15):**
    > Photorealistic interior photograph, 4:3 landscape, of a bright bedroom corner in a Turkish apartment. A deep white marble window sill with soft grey veins under a large window, and a matching marble threshold at the open balcony door, both with clean, slightly rounded front edges. Light sheer curtains, a potted plant on the sill, plain walls, daylight streaming in. The view outside is soft and out of focus. No people, no text, no logos.

## Referans fotoğrafları (Saruhan Bey Camii)

| Görsel (çıktılar) | Konum | Kaynak / sahiplik | Düzenlemeler |
|---|---|---|---|
| `assets/img/saruhan-dis-cephe-revak-640.webp`<br>`assets/img/saruhan-dis-cephe-revak-1000.webp`<br>`assets/img/saruhan-dis-cephe-revak-1376.webp` | Referans `4.1` (dış cephe revakları) | Derintaş’ın kendi fotoğrafı (`02`) | Gemini ile yapay zekâ rötuşu yapıldı; WebP olarak boyutlandırıldı. |
| `assets/img/saruhan-insaat-teslimat-560.webp`<br>`assets/img/saruhan-insaat-teslimat-860.webp`<br>`assets/img/saruhan-insaat-teslimat-1152.webp` | Referans `4.2` (şantiyeye mermer teslimatı) | Derintaş’ın kendi fotoğrafı (`01`) | Grok ile yapay zekâ rötuşu yapıldı; WebP olarak boyutlandırıldı. |
| `assets/img/saruhan-mukarnas-detay-640.webp`<br>`assets/img/saruhan-mukarnas-detay-1000.webp`<br>`assets/img/saruhan-mukarnas-detay-1376.webp` | Referans `4.3` (beyaz mermer mukarnas oyması) | Derintaş’ın kendi fotoğrafı (`04`) | Gemini ile yapay zekâ rötuşu yapıldı; WebP olarak boyutlandırıldı. |
| `assets/img/saruhan-tac-kapi-yapim-440.webp`<br>`assets/img/saruhan-tac-kapi-yapim-768.webp` | Referans `4.4` (montaj aşamasında taç kapı) | Derintaş’ın kendi fotoğrafı (`03`) | Gemini ile yapay zekâ rötuşu yapıldı; WebP olarak boyutlandırıldı. |
| `assets/img/saruhan-tac-kapi-440.webp`<br>`assets/img/saruhan-tac-kapi-720.webp` | Referans `4.5` (tamamlanan taç kapı) | Derintaş’ın kendi fotoğrafı (`05`) | Grok ile yapay zekâ rötuşu yapıldı; WebP olarak boyutlandırıldı. |
| `assets/img/saruhan-tac-kapi-basamak-480.webp`<br>`assets/img/saruhan-tac-kapi-basamak-864.webp` | Referans `4.6` (dışarıdan taç kapı ve yeşil mermer basamaklar) | Derintaş tarafından çekilmedi; izin bekleniyor. | — |
| `assets/img/saruhan-ic-mahfil-560.webp`<br>`assets/img/saruhan-ic-mahfil-860.webp`<br>`assets/img/saruhan-ic-mahfil-1152.webp` | Referans `4.7` (iç mekân, kadınlar mahfili ve hat panoları) | Derintaş’ın kendi fotoğrafı (`06`) | Grok ile yapay zekâ rötuşu yapıldı; WebP olarak boyutlandırıldı. |
| `assets/img/saruhan-ic-kubbe-560.webp`<br>`assets/img/saruhan-ic-kubbe-860.webp`<br>`assets/img/saruhan-ic-kubbe-1152.webp` | Referans `4.8` (iç mekân, tek kubbe ve avize) | Derintaş’ın kendi fotoğrafı (`07`) | Grok ile yapay zekâ rötuşu yapıldı; WebP olarak boyutlandırıldı. |

## Bu site için çizilen görseller

| Görsel | Konum | Kaynak | Lisans | Notlar ve düzenlemeler |
|---|---|---|---|---|
| `assets/img/favicon.svg` | Sekme simgesi (ana) | Bu site için çizildi | Siteyle aynı (özgün çizim) | Derintaş mavisi (`#1a2f55`) zemin üzerinde krem (`#f5f2eb`) “D” monogramı. |
| `assets/img/favicon-96.png` | Sekme ve arama simgesi (`96×96`) | `assets/img/favicon.svg`’den türetildi | Siteyle aynı (özgün çizim) | Python Pillow (12.3.0) ile 16× üst örnekleme ve Lanczos küçültmeyle `96×96` PNG olarak üretildi; yuvarlatılmış köşeler ve saydamlık korundu. |
| `assets/img/apple-touch-icon.png` | Apple ana ekran simgesi (`180×180`) | `assets/img/favicon.svg`’den türetildi | Siteyle aynı (özgün çizim) | Python Pillow (12.3.0) ile `180×180` opak PNG olarak üretildi; iOS köşe maskelemesine uyumlu olması için dış köşeler tam `#1a2f55` zeminle dolduruldu. |
| Mutfak tezgâhı krokisi (`5.1`) | `index.html` (satır içi SVG) | Önceki siteden devralındı (bu site için çizildi) | Siteyle aynı (özgün çizim) | L tipi tezgâh krokisi; kâğıt, çizgi ve ölçü renkleri CSS tasarım belirteçlerine bağlandı. |

## Yazı tipleri

- Harici yazı tipi dosyası ya da CDN kullanılmaz.
- `assets/css/site.css` içinde `--serif` ve `--sans` sistem yazı tipi yığınlarıyla tanımlıdır (başlıklar, adres ve logo için kitap serifi; metin ve denetimler için yalın grotesk). İleride kendi sunucumuzda barındırılacak Newsreader ve Schibsted Grotesk WOFF2 dosyaları eklendiğinde yalnızca bu iki belirteç güncellenir.

## Bilinçli olarak eklenmeyenler

- **Video (`mermer-isik-dongu.mp4`):** İsteğe bağlıydı ve üretilmedi; eklenmedi.
- **Diğer iş galerileri:** Saruhan Bey Camii dışındaki işler için onaylı fotoğraflar hazır olana kadar yer almıyor.
- **Alan adı tam URL’si (`og:image`):** `index.html` içinde göreli `assets/img/paylasim-mermer-granit.jpg` yolu eklendi ve alan adı belli olunca tam URL’ye çevrilmesi için `TODO` yorumu bırakıldı.
