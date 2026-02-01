# 🚀 QUICK REFERENCE - Saatlikİş

## 📋 HIZLI KONTROL LİSTESİ

### ✅ TAMAMLANDI
- [x] Contact form validation
- [x] SEO component güçlendirildi
- [x] PWA manifest.json
- [x] PWA service worker
- [x] Harita tasarımı
- [x] Konum algılama
- [x] Admin panel (zaten mükemmel)

### ⏳ YAPILACAK
- [ ] PWA icon dosyaları (8 adet)
- [ ] PWA screenshot dosyaları (2 adet)
- [ ] Contact backend endpoint
- [ ] Facebook Pixel ID ekle

---

## 🎨 PWA ICON OLUŞTURMA

### Online Tool (En Kolay):
1. https://realfavicongenerator.net/ aç
2. Logo'yu yükle (PNG, 512x512)
3. "Generate" tıkla
4. İndir ve `public/images/icons/` klasörüne koy

### Manuel (ImageMagick):
```bash
cd public/images
convert logo.png -resize 72x72 icons/icon-72x72.png
convert logo.png -resize 96x96 icons/icon-96x96.png
convert logo.png -resize 128x128 icons/icon-128x128.png
convert logo.png -resize 144x144 icons/icon-144x144.png
convert logo.png -resize 152x152 icons/icon-152x152.png
convert logo.png -resize 192x192 icons/icon-192x192.png
convert logo.png -resize 384x384 icons/icon-384x384.png
convert logo.png -resize 512x512 icons/icon-512x512.png
```

---

## 📸 SCREENSHOT OLUŞTURMA

### Chrome DevTools:
1. F12 → Toggle device toolbar (Ctrl+Shift+M)
2. iPhone 12 Pro seç (390x844)
3. Ana sayfa aç
4. Screenshot al (Ctrl+Shift+P → "Capture screenshot")
5. 540x720'ye crop et
6. `public/images/screenshots/screenshot1.png` olarak kaydet
7. İlanlar sayfası için tekrarla (screenshot2.png)

---

## 🔧 BACKEND ENDPOINT

### Contact Controller:
```php
// app/Http/Controllers/ContactController.php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\ContactMail;

class ContactController extends Controller
{
    public function submit(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'message' => 'required|string|max:5000',
        ]);
        
        // Send email
        Mail::to(config('mail.admin_email', 'info@saatlikis.tr'))
            ->send(new ContactMail($validated));
        
        return back()->with('success', 'Mesajınız başarıyla gönderildi!');
    }
}
```

### Route:
```php
// routes/web.php
Route::post('/contact/submit', [ContactController::class, 'submit'])->name('contact.submit');
```

### Mail Class:
```php
// app/Mail/ContactMail.php
<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ContactMail extends Mailable
{
    use Queueable, SerializesModels;

    public $data;

    public function __construct($data)
    {
        $this->data = $data;
    }

    public function build()
    {
        return $this->subject('Yeni İletişim Formu Mesajı')
                    ->view('emails.contact')
                    ->with('data', $this->data);
    }
}
```

### Email Template:
```blade
<!-- resources/views/emails/contact.blade.php -->
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>İletişim Formu</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f9fa; border-radius: 10px;">
        <h2 style="color: #FF5A3C; border-bottom: 2px solid #FF5A3C; padding-bottom: 10px;">
            Yeni İletişim Formu Mesajı
        </h2>
        
        <div style="background: white; padding: 20px; border-radius: 5px; margin-top: 20px;">
            <p><strong>Ad Soyad:</strong> {{ $data['first_name'] }} {{ $data['last_name'] }}</p>
            <p><strong>E-posta:</strong> {{ $data['email'] }}</p>
            <p><strong>Mesaj:</strong></p>
            <div style="background: #f8f9fa; padding: 15px; border-left: 4px solid #FF5A3C; margin-top: 10px;">
                {{ $data['message'] }}
            </div>
        </div>
        
        <p style="margin-top: 20px; font-size: 12px; color: #666;">
            Bu mesaj Saatlikİş iletişim formundan gönderilmiştir.
        </p>
    </div>
</body>
</html>
```

---

## 🧪 TEST KOMUTLARI

### Lighthouse:
```bash
# CLI
npm install -g lighthouse
lighthouse https://saatlikis.tr --view

# Specific audits
lighthouse https://saatlikis.tr --only-categories=seo,pwa,performance --view
```

### Schema Validation:
```bash
# Online
https://validator.schema.org/
https://search.google.com/test/rich-results

# Paste sitemap URL
https://saatlikis.tr/sitemap.xml
```

### PWA Test:
```bash
# Chrome DevTools
F12 → Application → Manifest
F12 → Application → Service Workers
F12 → Lighthouse → PWA

# Online
https://www.pwabuilder.com/
```

### Cache Clear:
```bash
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
```

---

## 📊 BEKLENEN SKORLAR

### Lighthouse:
- **Performance**: 85+ (mobil), 95+ (desktop)
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 95+
- **PWA**: 90+ (icon dosyaları sonrası)

### Core Web Vitals:
- **LCP**: <2.5s (Good)
- **FID**: <100ms (Good)
- **CLS**: <0.1 (Good)

---

## 🔍 SEO HIZLI KULLANIM

### Basit Sayfa:
```jsx
<SEOHead
    title="Sayfa Başlığı"
    description="Sayfa açıklaması"
    canonical="/sayfa-url"
/>
```

### Blog Yazısı:
```jsx
<SEOHead
    title={post.title}
    description={post.excerpt}
    canonical={`/blog/${post.slug}`}
    article={post}
    publishedTime={post.published_at}
    modifiedTime={post.updated_at}
/>
```

### İş İlanı:
```jsx
<SEOHead
    title={job.title}
    description={job.description}
    canonical={`/ilanlar/${job.id}`}
    jobPosting={job}
/>
```

---

## 🚨 SORUN GİDERME

### Service Worker Çalışmıyor:
```javascript
// Console'da kontrol et
navigator.serviceWorker.getRegistrations().then(registrations => {
    console.log('Registered SWs:', registrations);
});

// Unregister
navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(reg => reg.unregister());
});
```

### Manifest Hatası:
```javascript
// Console'da kontrol et
fetch('/manifest.json')
    .then(r => r.json())
    .then(data => console.log('Manifest:', data))
    .catch(err => console.error('Manifest error:', err));
```

### Cache Temizleme:
```javascript
// Console'da çalıştır
caches.keys().then(names => {
    names.forEach(name => caches.delete(name));
});
```

---

## 📞 DESTEK

### Dosyalar:
- `SEO-PWA-IMPROVEMENTS.md` - Detaylı dokümantasyon
- `COMPLETED-IMPROVEMENTS.md` - Tamamlanan işler
- `QUICK-REFERENCE.md` - Bu dosya

### İletişim:
- **Email**: info@saatlikis.tr
- **Telefon**: 0216 706 05 60

---

**Son Güncelleme**: 31 Ocak 2026
**Versiyon**: 1.0.0
