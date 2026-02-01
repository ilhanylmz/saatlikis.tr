# 🔐 ADMIN GİRİŞ BİLGİLERİ

## ✅ Admin Kullanıcı Bilgileri

**E-posta**: `admin@saatlikis.tr`  
**Şifre**: `Tamzara097852`

## 🌐 Giriş URL'leri

- **Prod**: https://heyorbis.com/admin/login
- **Local**: http://localhost/admin/login

## 🔍 SORUN GİDERME

### Admin Paneline Giremiyorum

**1. Cache Temizle**:
```bash
C:\php83\php artisan view:clear
C:\php83\php artisan cache:clear
C:\php83\php artisan route:clear
C:\php83\php artisan config:clear
```

**2. Build Yenile**:
```bash
npm run build
```

**3. Session Kontrol**:
```bash
C:\php83\php artisan tinker --execute="dd(session()->all());"
```

**4. Admin Kullanıcı Kontrol**:
```bash
C:\php83\php artisan tinker --execute="dd(\App\Models\AdminUser::first());"
```

### Tarayıcı Console Hataları

**F12** tuşuna bas ve **Console** sekmesine bak:
- JavaScript hataları var mı?
- Network sekmesinde 500 hatası var mı?
- Admin/Login sayfası yükleniyor mu?

### Rate Limit Hatası

Çok fazla deneme yaptıysan:
```bash
C:\php83\php artisan cache:clear
```

## 🛠️ MANUEL TEST

### 1. Route Kontrolü
```bash
C:\php83\php artisan route:list --path=admin
```

### 2. Admin Login Sayfası Test
Tarayıcıda aç:
```
https://heyorbis.com/admin/login
```

Görmeli:
- Modern dark theme login formu
- E-posta ve şifre alanları
- "Giriş Yap" butonu

### 3. Giriş Yap
```
E-posta: admin@saatlikis.tr
Şifre: Tamzara097852
```

Başarılı olursa:
```
Redirect: /admin/dashboard
```

## 🔧 OLASI SORUNLAR

### 1. JavaScript Build Hatası
**Belirti**: Sayfa yükleniyor ama form çalışmıyor

**Çözüm**:
```bash
npm run build
```

### 2. Session Sorunu
**Belirti**: Giriş yapıyor ama dashboard'a gitmiyor

**Çözüm**:
```bash
C:\php83\php artisan session:table
C:\php83\php artisan migrate
```

### 3. CSRF Token Hatası
**Belirti**: 419 hatası

**Çözüm**:
```bash
C:\php83\php artisan config:clear
```

### 4. Rate Limit
**Belirti**: "Çok fazla deneme" hatası

**Çözüm**:
```bash
C:\php83\php artisan cache:clear
```

## 📝 NOTLAR

- Admin paneli session tabanlı çalışıyor
- Rate limit: 5 deneme / dakika
- Session timeout: 2 saat
- Şifre minimum 8 karakter

## 🚀 YENİ ADMIN KULLANICI OLUŞTURMA

```bash
C:\php83\php artisan tinker
```

```php
\App\Models\AdminUser::create([
    'name' => 'Yeni Admin',
    'email' => 'yeni@admin.com',
    'password' => bcrypt('şifre123'),
    'is_active' => true
]);
```

---

**ÖNEMLİ**: Bu dosyayı production'da silmeyi unutma!
