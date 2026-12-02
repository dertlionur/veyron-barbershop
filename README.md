# Veyron — Erkek Kuaförü Demo Sitesi

Üç ana Türkçe HTML sayfası ve altı işlem detay sayfası. HTML/CSS/JavaScript; derleme veya npm kurulumu gerekmez.

## Açılış ve yayınlama
ZIP'i çıkartın. `index.html` ile `styles.css`, `config.js`, `app.js`, diğer HTML dosyaları ve `assets` aynı kök dizinde olmalıdır. `index.html` açılabilir. Tam özellikleri yerelde denemek için bu dizinde `python -m http.server 8000` çalıştırıp `http://localhost:8000` adresine gidin.

GitHub'a bu dizinin içeriğini yükleyin. Vercel Framework Preset: Other; Root Directory: `./` (index.html'in bulunduğu dizin); Build Command, Install Command ve Output Directory override kapalı. Bir alt klasör yüklediyseniz Root Directory olarak o klasörü seçin.

## Müşteri için düzenleme
1. `config.js` içinde marka adı, alt başlık, telefon, WhatsApp (ülke koduyla, + ve boşluk olmadan), adres, mapQuery, Instagram ve saatleri değiştirin. Gerçek numara ve adres doğrulandıktan sonra `demo: false` yapın. Numara girilmeden gerçek bir kişiye mesaj gönderilmez.
2. Görseller örnek stok görsel bağlantılarıdır. Harici kaynaklar test ortamından erişilemediği için yerel SVG yer tutucular da vardır. Yayına almadan önce fotoğrafların içeriğini/lisansını kontrol edin, gerçek işlerin fotoğraflarıyla değiştirin. Yerel WebP için HTML'deki ilgili img src değerini değiştirin ve data-photo özelliğini kaldırın. `assets/logo.svg` favicon olarak kullanılır; başlık monogramı config.js üzerinden marka baş harfine uyarlanır. SEO açıklamaları, sabit marka damgası ve metinler de müşteriye göre düzenlenebilir.
3. Harita demo olarak Kadirli ilçesini gösterir, gerçek bir salon konumu değildir. Kullanıcı haritayı yüklediğinde Google Maps açılır. Google Maps ve WhatsApp için internet gerekir.
4. Form WhatsApp'a önceden doldurulmuş mesajla gider; rezervasyon takvimi veya gerçek zamanlı müsaitlik kontrolü yoktur. İşletme onaylamadan randevu kesinleşmez. Demo modunda form yerel mesaj önizlemesi verir. Sunucuya kişisel veri kaydı yapılmaz.
5. Animasyon: Mo.js 1.7.1, CDN üzerinden yüklenir: https://cdn.jsdelivr.net/npm/@mojs/core@1.7.1. Ağ engeli olursa Web Animations API yedeği devreye girer. Tarayıcı konsolunda `document.documentElement.dataset.animationEngine` ile etkin motor görülebilir. Hareket azaltma tercihine uyulur. Google Fonts çevrimdışı durumda sistem fontlarına düşer.

## Portfolyo güncellemesi
Ana sayfa ve İşlerimiz kartlarında hover ile bilgi katmanı ve Detaylar bağlantısı açılır. Dokunmatik cihazlarda bilgi katmanı sürekli görünür. + düğmesi mevcut görsel büyütmeyi açar. `detay-*.html` sayfalarında işlem açıklamaları ve ilgili randevu bağlantısı bulunur. Gerçek müşteri uygulamalarına geçerken detay sayfalarının metin ve görsellerini de güncelleyin.

## Animasyon profili
Yumuşak yükselme, imleç konumunda Mo.js patlaması ve 330 ms sürede kaybolan gölgeli imleç izi. Açık temada bronz, koyu temada şampanya altını tonları.

## Temsili stok fotoğraf kaynakları
Fotoğraflar Pexels üzerinden yüklenir; gerçek müşteri uygulamaları değildir.
- Saç Kesimi: https://www.pexels.com/photo/3105409/
- Fade & Geçişli Kesim: https://www.pexels.com/photo/19050581/
- Saç Bakımı: https://www.pexels.com/photo/4625618/
- Sakal Tasarımı: https://www.pexels.com/photo/4625615/
- Klasik Tıraş: https://www.pexels.com/photo/8614329/
- Cilt & Yüz Bakımı: https://www.pexels.com/photo/12302331/
- Açılış: https://www.pexels.com/photo/9992818/
- Salon: https://www.pexels.com/photo/4969835/

## Veyron — yeni yerleşim
Tam genişlikte fotoğraf üstü manşet, numaralı hizmet listesi, asimetrik galeri, yeniden düzenlenen iletişim ve dikdörtgen detay görselleri. Animasyon motoru ve config.js eski Veyron sürümüyle aynı. Harici fotoğraflar ve Mo.js için internet gerekir; erişilemediğinde yerel görsel/animasyon yedeği devreye girer.
