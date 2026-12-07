# Derintaş Mermer, Granit, İnşaat

Karabağlar, İzmir’deki Derintaş Mermer, Granit, İnşaat atölyesinin tek sayfalık, derleme adımı gerektirmeyen statik web sitesi.

## Dosyalar

- `index.html` — Ana sayfa (4 bölüm: 01 Atölye, 02 Malzemeler, 03 Teklif ve iletişim, 04 Atölyenin yeri), satır içi SVG taş dokuları ve tezgâh krokisi.
- `assets/css/site.css` — Tasarım belirteçleri (`:root`), duyarlı düzen, `prefers-color-scheme: dark` koyu tema ve `@media print` yazdırma stili.
- `assets/js/site.js` — İsteğe bağlı kademeli iyileştirmeler: “Adresi kopyala” düğmesi, üst menüde `aria-current`, `< 36em` sabit alt çubuk ve görünür olunca bir kez çizilen tezgâh krokisi. Sayfa JavaScript kapalıyken de eksiksiz çalışır.
- `assets/img/favicon.svg` — Derintaş mavisinde “D” monogramı.
- `404.html` — Aynı görünümde Türkçe 404 sayfası.
- `ASSETS.md` — Görsel ve yazı tipi kaynak/lisans kaydı.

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
- `index.html` içinde `og:image` için bir `TODO` notu bırakılmıştır; paylaşım görseli hazırlandığında eklenebilir.
