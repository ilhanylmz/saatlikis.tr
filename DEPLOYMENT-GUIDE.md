# 🚀 Deployment Guide - Saatlik İş

## 📋 Windows'tan GitHub'a Push

### 1. Git Durumunu Kontrol Et
```bash
git status
```

### 2. Tüm Değişiklikleri Ekle
```bash
git add .
```

### 3. Commit Yap
```bash
git commit -m "feat: Add backup system, PDF/Excel export, legal pages, footer editor, dynamic FAQ, advanced analytics"
```

### 4. GitHub'a Push Et
```bash
git push origin main
```

---

## 🐧 Linux Sunucuda Yapılacaklar

### 1. Sunucuya Bağlan
```bash
ssh kullanici@sunucu-ip
cd /var/www/saatlikis
```

### 2. Yeni Değişiklikleri Çek
```bash
git pull origin main
```

### 3. Composer Dependencies Güncelle
```bash
composer install --no-dev --optimize-autoloader
```

### 4. NPM Dependencies Güncelle ve Build
```bash
npm install
npm run build
```

### 5. Migration'ları Çalıştır
```bash
php artisan migrate --force
```

### 6. Cache Temizle
```bash
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear
php artisan optimize
```

### 7. Storage ve Cache İzinlerini Ayarla
```bash
chmod -R 775 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
```

### 8. Backup Klasörü Oluştur
```bash
mkdir -p storage/app/backups
chmod 775 storage/app/backups
chown www-data:www-data storage/app/backups
```

### 9. Yeni Dosyaların İzinlerini Ayarla
```bash
chmod -R 755 public/images
chown -R www-data:www-data public/images
```

---

## ✅ Kontrol Listesi

### Windows'ta Yapılacaklar:
- [ ] `.env` dosyasının commit edilmediğinden emin ol
- [ ] `node_modules` ve `vendor` klasörlerinin `.gitignore`'da olduğunu kontrol et
- [ ] Git commit ve push yap

### Linux Sunucuda Yapılacaklar:
- [ ] Git pull
- [ ] Composer install
- [ ] NPM install & build
- [ ] Migration çalıştır
- [ ] Cache temizle
- [ ] İzinleri ayarla
- [ ] Backup klasörü oluştur

### Sunucuda Ekstra Gereksinimler:
- [ ] **mysqldump** kurulu olmalı (backup için)
  ```bash
  # Kontrol et
  which mysqldump
  
  # Yoksa kur
  sudo apt-get install mysql-client
  ```

- [ ] **ZipArchive** PHP extension kurulu olmalı
  ```bash
  # Kontrol et
  php -m | grep zip
  
  # Yoksa kur
  sudo apt-get install php-zip
  sudo systemctl restart php8.3-fpm  # veya php-fpm
  ```

- [ ] **Storage izinleri** doğru olmalı
  ```bash
  sudo chown -R www-data:www-data /var/www/saatlikis/storage
  sudo chmod -R 775 /var/www/saatlikis/storage
  ```

---

## 🔧 Yeni Özellikler

### 1. **Backup Sistemi** (`/admin/backup`)
- Veritabanı yedeği
- Tam sistem yedeği
- İndirme ve silme özellikleri

### 2. **PDF & Excel Export** (`/admin/analytics/advanced`)
- Dashboard raporlarını PDF olarak kaydet
- Excel/CSV formatında export

### 3. **Footer Editör** (`/admin/footer`)
- Dinamik footer ayarları
- İletişim bilgileri
- Sosyal medya linkleri

### 4. **Dinamik FAQ** (`/sss`)
- Admin panelden yönetilebilir
- Kategori desteği

### 5. **Yasal Sayfalar**
- Mesafeli Satış Sözleşmesi
- Teslimat ve İade Şartları
- SSL Sertifikası
- Ödeme logoları

### 6. **Gelişmiş Analitik** (`/admin/analytics/advanced`)
- Detaylı istatistikler
- Cihaz dağılımı
- Saatlik aktivite
- Popüler aramalar

---

## 🐛 Sorun Giderme

### Problem: Backup çalışmıyor
```bash
# mysqldump kontrol
which mysqldump

# İzinleri kontrol
ls -la storage/app/backups
```

### Problem: PDF export çalışmıyor
- Tarayıcıda yeni sekmede açılmalı
- Ctrl+P veya "PDF Olarak Kaydet" butonu ile PDF'e çevir

### Problem: Migration hatası
```bash
# Migration durumunu kontrol et
php artisan migrate:status

# Tekrar dene
php artisan migrate --force
```

### Problem: İzin hatası
```bash
# Tüm izinleri düzelt
sudo chown -R www-data:www-data /var/www/saatlikis
sudo chmod -R 755 /var/www/saatlikis
sudo chmod -R 775 /var/www/saatlikis/storage
sudo chmod -R 775 /var/www/saatlikis/bootstrap/cache
```

---

## 📝 Notlar

1. **`.env` dosyası** sunucuda ayrı olmalı (commit edilmemeli)
2. **Database credentials** sunucuda farklı olabilir
3. **APP_ENV=production** olmalı
4. **APP_DEBUG=false** olmalı
5. **Backup klasörü** düzenli temizlenmeli (disk dolmasın)

---

## 🎯 Test Adımları

Deployment sonrası test et:

1. ✅ Ana sayfa açılıyor mu?
2. ✅ Admin panele giriş yapılıyor mu?
3. ✅ Backup sistemi çalışıyor mu?
4. ✅ PDF export çalışıyor mu?
5. ✅ Excel export çalışıyor mu?
6. ✅ Footer editör çalışıyor mu?
7. ✅ FAQ sayfası dinamik mi?
8. ✅ Yasal sayfalar açılıyor mu?
9. ✅ Gelişmiş analitik çalışıyor mu?

---

## 📞 Destek

Sorun yaşarsan:
1. Laravel log'larını kontrol et: `storage/logs/laravel.log`
2. Nginx/Apache error log'larını kontrol et
3. Browser console'u kontrol et (F12)
