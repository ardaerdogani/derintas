# Derintaş Mermer, Granit, İnşaat

Karabağlar, İzmir’deki Derintaş Mermer, Granit, İnşaat atölyesinin tek sayfalık, derleme adımı gerektirmeyen statik web sitesi.

## Canlı adres ve yayınlama

- **Adres:** `https://derintasmermer.com/`
- **Yayınlama:** Site, Render üzerinde statik site olarak barındırılır. `main` dalına yapılan her push otomatik olarak yeni bir yayın başlatır (derleme komutu boş, yayın dizini `.`).

## Dosyalar

- `index.html` — Ana sayfa (6 bölüm: 01 Atölye, 02 Malzemeler, 03 Uygulamalar, 04 Referanslar, 05 Teklif, 06 Atölyenin yeri); `assets/img/` içindeki üretilmiş taş görselleri ve satır içi SVG tezgâh krokisi.
- `assets/css/site.css` — Tasarım belirteçleri (`:root`), duyarlı düzen, `prefers-color-scheme: dark` koyu tema ve `@media print` yazdırma stili.
- `assets/js/site.js` — İsteğe bağlı kademeli iyileştirmeler: “Adresi kopyala” düğmesi, üst menüde `aria-current`, `< 36em` sabit alt çubuk ve görünür olunca bir kez çizilen tezgâh krokisi. Sayfa JavaScript kapalıyken de eksiksiz çalışır.
- `assets/img/favicon.svg` — Derintaş mavisinde “D” monogramı.
- `404.html` — Aynı görünümde Türkçe 404 sayfası.
- `robots.txt` ve `sitemap.xml` — Arama motorları için tarama ve site haritası dosyaları.
- `google0f17736539b2a173.html`, `google312119a0a827b89b.html` ve `google926784dadfe1e1ec.html` — Google Search Console doğrulama dosyaları.
- `ASSETS.md` — Görsel ve yazı tipi kaynak/lisans kaydı.
- `AGENTS.md` (ve onu gösteren `CLAUDE.md`, `GEMINI.md`) — AI asistanları için çalışma kuralları.

## Yerelde görüntüleme

Derleme aracı veya paket kurulumu gerekmez:

- `index.html` dosyasını doğrudan tarayıcıda açın, veya
- Proje klasöründe yerel bir sunucu başlatın:
  ```powershell
  python -m http.server 8000
  ```
  ardından `http://localhost:8000` adresine gidin.

## Notlar

- Harici istek (CDN, Google Fonts, analitik, gömülü harita) yoktur. Tek dış bağlantılar `tel:`, `wa.me` ve Google Haritalar yol tarifidir.
