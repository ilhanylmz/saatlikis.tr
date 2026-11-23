# Saatlik İş Platform

**Türkiye'nin en büyük saatlik ve part-time iş platformu**

![Laravel](https://img.shields.io/badge/Laravel-11.x-red)
![React](https://img.shields.io/badge/React-18.x-blue)
![Inertia.js](https://img.shields.io/badge/Inertia.js-1.x-purple)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-cyan)

---

## 📋 İçindekiler

- [Özellikler](#özellikler)
- [Teknoloji Stack](#teknoloji-stack)
- [Kurulum](#kurulum)
- [Yapılandırma](#yapılandırma)
- [Geliştirme](#geliştirme)
- [Deployment](#deployment)
- [API Dokümantasyonu](#api-dokümantasyonu)
- [Güvenlik](#güvenlik)
- [Katkıda Bulunma](#katkıda-bulunma)

---

## ✨ Özellikler

### Kullanıcı Özellikleri
- 🔍 Gelişmiş iş arama ve filtreleme
- 📱 Tam responsive tasarım
- 🎨 Modern, premium UI/UX
- 📊 Detaylı iş ilanları
- 💼 Profil yönetimi
- 📝 Kolay başvuru sistemi
- 🔔 Bildirim sistemi (yakında)

### İşveren Özellikleri
- ✍️ Hızlı ilan oluşturma
- 📈 Başvuru yönetimi
- 👥 Aday havuzu
- 📊 İstatistikler ve raporlar

### Admin Özellikleri
- 🔒 Güvenli admin paneli
- 🎨 Hero section editörü
- 📊 Dashboard
- 🛠️ İlan yönetimi

---

## 🛠️ Teknoloji Stack

### Backend
- **Laravel 11.x** - PHP Framework
- **MySQL** - Veritabanı
- **Redis** - Cache & Session (Production)

### Frontend
- **React 18.x** - UI Library
- **Inertia.js** - SPA Framework
- **TailwindCSS** - Styling
- **Framer Motion** - Animasyonlar
- **Lucide React** - İkonlar

### Tool & Libraries
- **Vite** - Build Tool
- **Laravel Breeze** - Authentication
- **Lenis** - Smooth Scroll

---

## 🚀 Kurulum

### Gereksinimler

- PHP >= 8.2
- Composer
- Node.js >= 18.x
- MySQL >= 8.0
- Redis (Opsiyonel, production için önerilir)

### Adımlar

1. **Projeyi klonlayın**
```bash
git clone https://github.com/your-repo/saatlikis.git
cd saatlikis
```

2. **Backend bağımlılıklarını yükleyin**
```bash
composer install
```

3. **Frontend bağımlılıklarını yükleyin**
```bash
npm install
```

4. **Environment dosyasını oluşturun**
```bash
cp .env.example .env
```

5. **Uygulama anahtarını oluşturun**
```bash
php artisan key:generate
```

6. **Veritabanını yapılandırın**
`.env` dosyasında veritabanı bilgilerinizi güncelleyin:
```env
DB_DATABASE=saatlikis_tr
DB_USERNAME=root
DB_PASSWORD=your_password
```

7. **Veritabanını migrate edin**
```bash
php artisan migrate --seed
```

8. **Admin şifresini hashleyin ve .env'e ekleyin**
```bash
php -r "echo password_hash('your_secure_password', PASSWORD_BCRYPT);"
```

`.env` dosyasına ekleyin:
```env
ADMIN_USERNAME=admin@saatlikis.tr
ADMIN_PASSWORD_HASH=your_generated_hash
```

9. **Development sunucusunu başlatın**

Terminal 1:
```bash
php artisan serve
```

Terminal 2:
```bash
npm run dev
```

10. **Tarayıcıda açın**
```
http://localhost:8000
```

---

## ⚙️ Yapılandırma

### Production Ayarları

1. `.env` dosyasını production için yapılandırın:
```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://saatlikis.tr

# Cache
CACHE_STORE=redis

# Session
SESSION_DRIVER=database
SESSION_SECURE_COOKIE=true

# Mail
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
```

2. **Cache'leri optimize edin**
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

3. **Frontend build**
```bash
npm run build
```

---

## 🔧 Geliştirme

### Kod Standartları

- **PSR-12** PHP kod standardı
- **ESLint** JavaScript linting
- **Prettier** Code formatting

### Testing

```bash
# PHP Unit Tests
php artisan test

# Frontend Tests (Jest)
npm run test
```

### Code Quality

```bash
# PHP
composer run-script phpstan
composer run-script pint

# JavaScript
npm run lint
npm run format
```

---

## 📦 Deployment

### Manual Deployment

1. Server'a SSH ile bağlanın
2. Kodu çekin: `git pull origin main`
3. Dependencies'i güncelleyin: `composer install --no-dev`
4. Frontend build: `npm run build`
5. Cache'leri temizleyin: `php artisan optimize:clear`
6. Cache'leri oluşturun: `php artisan optimize`
7. Migration'ları çalıştırın: `php artisan migrate --force`

### Automated Deployment (CI/CD)

GitHub Actions, GitLab CI veya benzeri araçlarla otomatik deployment yapılandırılabilir.

---

## 📚 API Dokümantasyonu

### Endpoints

#### Jobs

```
GET     /api/jobs           - Tüm ilanları listele
GET     /api/jobs/{id}      - İlan detayı
POST    /api/jobs           - Yeni ilan oluştur (auth)
PUT     /api/jobs/{id}      - İlan güncelle (auth)
DELETE  /api/jobs/{id}      - İlan sil (auth)
```

#### Blog

```
GET     /blog               - Blog listeleme
GET     /blog/{slug}        - Blog detay
```

Detaylı API dokümantasyonu için: `/docs/api.md`

---

## 🔒 Güvenlik

### Implemented Security Features

✅ CSRF Protection (Laravel default)
✅ Rate Limiting (Login, API)
✅ Password Hashing (Bcrypt)
✅ SQL Injection Protection (Eloquent ORM)
✅ XSS Protection
✅ Secure Session Configuration
✅ Environment Variables (.env)

### Security Best Practices

- Asla `.env` dosyasını commit etmeyin
- Production'da `APP_DEBUG=false` olmalı
- Güçlü şifreler kullanın
- HTTPS zorunlu kılın
- Düzenli güvenlik güncellemeleri yapın

### Reporting Security Issues

Güvenlik açığı bulursanız: security@saatlikis.tr

---

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

---

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

## 📞 İletişim

- Website: https://saatlikis.tr
- Email: info@saatlikis.tr
- Support: destek@saatlikis.tr

---

## 🙏 Teşekkürler

- [Laravel](https://laravel.com)
- [React](https://react.dev)
- [Inertia.js](https://inertiajs.com)
- [TailwindCSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)

---

**Made with ❤️ in Turkey**
