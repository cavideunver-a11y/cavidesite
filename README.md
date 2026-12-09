# İHO Bilişim Akademisi — 5. ve 6. Sınıf BTY Portalı

İmam Hatip Ortaokulu **5. ve 6. sınıf Bilişim Teknolojileri ve Yazılım** dersi için hazırlanmış; akıllı tahta, bilgisayar ve mobil cihazlarla tam uyumlu konu anlatımı ve eğitici oyun platformudur.

## Varsayılan Giriş Bilgileri
- **Öğretmen:** Kullanıcı Adı `ogretmen` · Şifre `bty2026`
- **Öğrenci:** Kullanıcı Adı `ogrenci` · Şifre `56bt`

Öğretmen hesabıyla giriş yaptıktan sonra üst araç çubuğundaki **Şifre & Ayarlar** bölümünden şifreleri değiştirebilirsiniz.

## GitHub Pages Üzerinde Yayınlama
1. Tüm proje dosyalarını GitHub deponuza (`main` dalına) yükleyin.
2. Depo ayarlarından **Settings → Pages → Build and deployment → Source** alanını **GitHub Actions** olarak seçin.
3. `.github/workflows/deploy.yml` iş akışı otomatik olarak `npm run build` çalıştırır ve `dist/index.html` çıktısını yayınlar.
