# 🔧 Site Denetim Düzeltme Planı — saatlikis.tr

**Mevcut Puan:** 62/100
**Hedef Puan:** 95+/100
**Toplam Değişiklik:** ~25 dosya

---

## 🔴 KRİTİK — Güvenlik (5 → 9)

### 1. SSL Doğrulama Açığı Kapatılacak
- **Dosya:** `app/Jobs/SyncJobsFromApi.php`, `app/Http/Controllers/JobController.php`
- **Sorun:** `withoutVerifying()` ile SSL sertifika doğrulaması devre dışı bırakılmış. MITM saldırısına açık.
- **Çözüm:** `withoutVerifying()` kaldırılacak. Eğer self-signed sertifika sorunu varsa, sunucu tarafında düzeltilmeli.

### 2. XSS Koruması — Blog İçerik Sanitasyonu
- **Dosya:** `resources/js/Pages/Blog/Show.jsx`
- **Sorun:** `dangerouslySetInnerHTML={{ __html: post.content }}` — Sanitize edilmemiş HTML render ediliyor.
- **Çözüm:** `dompurify` paketi eklenecek, blog içeriği render öncesi sanitize edilecek.

### 3. trackEvent Rate Limiting
- **Dosya:** `routes/web.php`, `app/Providers/AppServiceProvider.php`
- **Sorun:** `/api/track` endpoint'ine sınırsız istek atılabiliyor. DB şişirme riski.
- **Çözüm:** `throttle:track` rate limiter tanımlanacak (30 istek/dk per IP), route'a eklenecek.

### 4. trackEvent Input Whitelist
- **Dosya:** `app/Http/Controllers/AdminController.php`
- **Sorun:** `event_type` alanı herhangi bir değer kabul ediyor.
- **Çözüm:** `event_type` için `in:page_view,click,search,scroll,js_error` whitelist validation eklenecek.

### 5. Session Encryption
- **Dosya:** `config/session.php`
- **Sorun:** `encrypt: false` — Session verileri şifresiz.
- **Çözüm:** `encrypt: true` yapılacak.

### 6. Newsletter Email Validation
- **Dosya:** `app/Http/Controllers/NewsletterController.php`
- **Sorun:** Email'de `max` kuralı yok.
- **Çözüm:** `max:255` eklenecek.

---

## 🟠 YÜKSEK — Performans & Veritabanı (5-6 → 8-9)

### 7. Eksik Veritabanı Index'leri
- **Yeni Dosya:** `database/migrations/2026_03_01_000001_add_performance_indexes.php`
- **Eklenecek index'ler:**
  - `blog_posts.slug` (unique)
  - `blog_posts.is_published + published_at` (composite)
  - `newsletter_subscribers.email` (unique)
  - `job_listings.external_id` (index)
  - `job_listings.status` (index)
  - `analytics_events.event_type + created_at` (composite)
  - `contact_messages.is_read` (index)

### 8. Blog View Count Optimizasyonu
- **Dosya:** `app/Models/BlogPost.php`
- **Sorun:** Her görüntülemede direkt DB write.
- **Çözüm:** Cache-based throttled increment — aynı IP 1 saat içinde tekrar sayılmayacak. `BlogController::show()` da güncellenecek.

### 9. BlogController N+1 Sorgu Düzeltmesi
- **Dosya:** `app/Http/Controllers/BlogController.php`
- **Sorun:** Kategoriler ve tag'ler için 3 ayrı sorgu.
- **Çözüm:** Tek sorgudan categories ve tags çıkarılacak, ekstra sorgular kaldırılacak.

### 10. Dashboard Sorgu Optimizasyonu
- **Dosya:** `app/Http/Controllers/AdminController.php`
- **Sorun:** 10 ayrı COUNT sorgusu.
- **Çözüm:** Mümkün olanlar tek raw query ile birleştirilecek.

### 11. Home Page Cache
- **Dosya:** `app/Http/Controllers/JobController.php`
- **Sorun:** `PageContent`, `BlogPost`, `Faq` her istekte sorgulanıyor.
- **Çözüm:** Home page verileri 5 dk cache'lenecek.

---

## 🟡 ORTA — Kod Kalitesi & Mimari (6 → 8)

### 12. JobService Oluşturulacak
- **Yeni Dosya:** `app/Services/JobService.php`
- **Sorun:** JobController 700+ satır, God Controller.
- **Çözüm:** `getJobsData()`, `getApiJobs()`, `mapJobData()`, `translateCategory()`, `parseLocationFromAddress()` metodları `JobService`'e taşınacak. Controller sadece request/response ile ilgilenecek.

### 13. Dead Code Temizliği
- **Dosya:** `app/Http/Controllers/JobController.php`
- **Sorun:** `getMockJobs()` ve `getDatabaseJobs()` hiçbir yerden çağrılmıyor.
- **Çözüm:** Silinecek.

### 14. Mobil Redirect Middleware'e Taşınacak
- **Dosya:** `app/Http/Controllers/JobController.php`
- **Sorun:** `index()` içinde User-Agent kontrolü ile mobil redirect yapılıyor.
- **Çözüm:** Bu kontrol kaldırılacak veya ayrı bir middleware'e taşınacak. (Not: Mobil kullanıcıları ilanlardan engellemek SEO'ya zararlı — Googlebot mobile agent kullanıyor. Bu redirect tamamen kaldırılmalı.)

---

## 🟡 ORTA — Hata Yönetimi (7 → 9)

### 15. SyncJobsFromApi Retry Mekanizması
- **Dosya:** `app/Jobs/SyncJobsFromApi.php`
- **Sorun:** Hata durumunda retry yok.
- **Çözüm:** `$tries = 3`, `$backoff = [60, 300]`, `failed()` metodu eklenecek.

### 16. SendCampaignJob Race Condition & Hata Takibi
- **Dosya:** `app/Jobs/SendCampaignJob.php`
- **Sorun:** `increment('total_sent')` race condition'a açık. Failed count tutulmuyor.
- **Çözüm:** Atomik increment kullanılacak (`DB::raw`), `total_failed` sayacı eklenecek, campaign status hata durumunda `failed` olarak güncellenecek.

### 17. Contact Form Admin Bildirimi
- **Dosya:** `app/Http/Controllers/ContactController.php`
- **Sorun:** Admin email bildirimi TODO olarak bırakılmış.
- **Çözüm:** Basit bir `Notification` veya `Mail` ile admin'e bildirim gönderilecek.

---

## 🟢 DÜŞÜK — Frontend İyileştirmeleri (7 → 9)

### 18. Sosyal Paylaşım Butonları Düzeltmesi
- **Dosya:** `resources/js/Pages/Blog/Show.jsx`
- **Sorun:** Butonlar gerçek share URL'leri oluşturmuyor, `aria-label` eksik.
- **Çözüm:** Facebook, Twitter, Instagram share URL'leri eklenecek. Tüm butonlara `aria-label` eklenecek.

### 19. Native Alert Kaldırılacak
- **Dosya:** `resources/js/Pages/Blog/Show.jsx`
- **Sorun:** `alert('Link kopyalandı!')` kullanılmış.
- **Çözüm:** Mevcut toast sistemi veya inline feedback ile değiştirilecek.

### 20. Sidebar Search Label
- **Dosya:** `resources/js/Pages/Blog/Show.jsx`
- **Sorun:** Search input'unda `<label>` yok.
- **Çözüm:** Visually hidden label eklenecek.

---

## 🟢 DÜŞÜK — Soft Delete & Veri Güvenliği

### 21. Kritik Modellere Soft Delete
- **Dosyalar:** `app/Models/BlogPost.php`, `app/Models/JobListing.php`, `app/Models/Campaign.php`
- **Yeni Migration:** `2026_03_01_000002_add_soft_deletes.php`
- **Sorun:** Yanlışlıkla silinen veri geri getirilemez.
- **Çözüm:** `SoftDeletes` trait'i ve `deleted_at` kolonu eklenecek.

---

## 📋 ÖZET

| # | Değişiklik | Öncelik | Etki |
|---|---|---|---|
| 1 | SSL withoutVerifying kaldır | 🔴 Kritik | Güvenlik |
| 2 | DOMPurify ile XSS koruması | 🔴 Kritik | Güvenlik |
| 3 | trackEvent rate limiting | 🔴 Kritik | Güvenlik |
| 4 | trackEvent input whitelist | 🔴 Kritik | Güvenlik |
| 5 | Session encryption aç | 🔴 Kritik | Güvenlik |
| 6 | Newsletter email max:255 | 🔴 Kritik | Güvenlik |
| 7 | DB index'leri ekle | 🟠 Yüksek | Performans |
| 8 | Blog view count optimize | 🟠 Yüksek | Performans |
| 9 | BlogController N+1 düzelt | 🟠 Yüksek | Performans |
| 10 | Dashboard sorgu birleştir | 🟠 Yüksek | Performans |
| 11 | Home page cache | 🟠 Yüksek | Performans |
| 12 | JobService oluştur | 🟡 Orta | Mimari |
| 13 | Dead code temizle | 🟡 Orta | Mimari |
| 14 | Mobil redirect kaldır | 🟡 Orta | SEO + Mimari |
| 15 | SyncJobs retry ekle | 🟡 Orta | Güvenilirlik |
| 16 | Campaign race condition | 🟡 Orta | Veri Bütünlüğü |
| 17 | Contact admin bildirimi | 🟡 Orta | Fonksiyon |
| 18 | Sosyal paylaşım düzelt | 🟢 Düşük | UX + A11Y |
| 19 | Alert → Toast | 🟢 Düşük | UX |
| 20 | Search label ekle | 🟢 Düşük | A11Y |
| 21 | Soft delete ekle | 🟢 Düşük | Veri Güvenliği |

---

**Onaylarsan hepsini sırayla uygulayacağım. İstersen belirli maddeleri çıkar/ekle.**
