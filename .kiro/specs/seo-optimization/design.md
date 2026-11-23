# Tasarım Dokümanı: SEO Optimizasyonu

## Genel Bakış

Bu tasarım, saatlikis.tr platformunun kapsamlı SEO iyileştirmelerini tanımlar. Mevcut Laravel + Inertia.js + React mimarisine uyumlu şekilde, server-side SEO meta enjeksiyonu, JobPosting yapılandırılmış veri, dinamik sitemap yönetimi, süresi dolmuş ilan yönetimi ve dahili bağlantı stratejisi uygulanacaktır.

Mevcut `InjectSEOMeta` middleware'i zaten güçlü bir temel sunmaktadır. Bu tasarım, eksik olan JobPosting schema, süresi dolmuş ilan yönetimi, pagination SEO etiketleri ve dahili bağlantı iyileştirmelerini ekleyecektir.

## Mimari

Mevcut mimari korunacak ve genişletilecektir:

```mermaid
graph TD
    A[HTTP İstek] --> B[InjectSEOMeta Middleware]
    B --> C{Sayfa Türü?}
    C -->|İlan Detay| D[JobPosting Schema + Meta]
    C -->|Şehir/İlçe| E[Listing Meta + Breadcrumb]
    C -->|Süresi Dolmuş İlan| F[noindex Meta + Expired Banner]
    C -->|Diğer| G[Standart Meta]
    
    D --> H[HTML Head Enjeksiyonu]
    E --> H
    F --> H
    G --> H
    
    I[SitemapController] --> J[sitemap-jobs.xml - Sadece Aktif]
    I --> K[sitemap-districts.xml - Şehir+İlçe]
    I --> L[sitemap-pages.xml - Statik+Şehir+Kategori]
    I --> M[sitemap-blog.xml - Blog Yazıları]
    
    N[JobController] --> O{İlan Durumu?}
    O -->|Aktif| P[Normal Görüntüleme]
    O -->|Süresi Dolmuş| Q[Expired Banner + Benzer İlanlar]
```

### Tasarım Kararları

1. **Server-side meta enjeksiyonu**: Inertia.js client-side render yaptığı için, SEO meta etiketleri middleware seviyesinde server-side enjekte edilmeye devam edecek. Bu, Google'ın JS render etmeden meta bilgileri görmesini sağlar.

2. **API veri cache'leme**: Mevcut `Cache::remember('sitemap_jobs', 3600, ...)` yapısı korunacak. İlan durumu kontrolü cache'lenmiş veri üzerinden yapılacak.

3. **Süresi dolmuş ilan stratejisi**: HTTP 200 + noindex yaklaşımı tercih edildi. 410 Gone yerine 200 döndürülmesi, kullanıcı deneyimini korurken noindex ile arama motorlarından kademeli çıkışı sağlar.

4. **Sitemap bölümleme**: Mevcut sitemap index yapısı (sitemap-pages, sitemap-jobs, sitemap-districts, sitemap-blog) korunacak. Sadece sitemap-jobs.xml'de aktif ilan filtresi eklenecek.

## Bileşenler ve Arayüzler

### 1. InjectSEOMeta Middleware (Güncelleme)

**Dosya:** `app/Http/Middleware/InjectSEOMeta.php`

Mevcut middleware'e eklenecek özellikler:

```php
// Yeni: İlan detay sayfaları için JobPosting schema oluşturma
private function buildJobPostingSchema(array $job): string
// Parametre: API'den gelen iş verisi dizisi
// Dönüş: JSON-LD script etiketi string'i

// Yeni: Süresi dolmuş ilan kontrolü
private function isJobExpired(array $job): bool
// Parametre: API'den gelen iş verisi dizisi
// Dönüş: İlanın süresinin dolup dolmadığı

// Yeni: Pagination SEO etiketleri
private function buildPaginationLinks(Request $request, int $currentPage, int $lastPage): string
// Parametre: HTTP istek, mevcut sayfa, son sayfa
// Dönüş: prev/next link etiketleri string'i

// Güncelleme: Title ve description uzunluk kontrolü
private function truncateTitle(string $title, int $maxLength = 60): string
private function truncateDescription(string $desc, int $maxLength = 160): string
```

### 2. SitemapController (Güncelleme)

**Dosya:** `app/Http/Controllers/SitemapController.php`

```php
// Güncelleme: sitemapJobs() - Sadece aktif ilanları listele
public function sitemapJobs(): Response
// Mevcut: Tüm API ilanlarını listeler
// Yeni: expires_at kontrolü ile sadece aktif ilanları listeler

// Güncelleme: robots() - Crawl-delay ve iyileştirmeler
public function robots(): Response
// Mevcut: Temel allow/disallow kuralları
// Yeni: Crawl-delay, clean-param direktifleri eklenir
```

### 3. JobController (Güncelleme)

**Dosya:** `app/Http/Controllers/JobController.php`

```php
// Güncelleme: showBySlug() - Süresi dolmuş ilan desteği
public function showBySlug(Request $request, string $brandSlug, string $titleSlug)
// Mevcut: İlan ID'sini çıkarıp index()'e yönlendirir
// Yeni: İlan süresi dolmuşsa expired flag'i ile birlikte render eder

// Güncelleme: index() - Süresi dolmuş ilan ve benzer ilan desteği
public function index(Request $request)
// Mevcut: İlanları listeler
// Yeni: Seçili ilan süresi dolmuşsa expired bilgisi ve benzer ilanlar ekler
```

### 4. ExpiredJobBanner React Bileşeni (Yeni)

**Dosya:** `resources/js/Components/ExpiredJobBanner.jsx`

```jsx
// Süresi dolmuş ilan uyarı banner'ı
function ExpiredJobBanner({ job, similarJobs }) {
  // "Bu ilanın süresi dolmuştur" mesajı
  // Benzer aktif ilanlara yönlendirme bağlantıları
  // İlanın orijinal içeriği soluk/gri tonlarında gösterilir
}
```

### 5. Breadcrumb React Bileşeni (Yeni)

**Dosya:** `resources/js/Components/Breadcrumb.jsx`

```jsx
// Görsel breadcrumb navigasyonu
function Breadcrumb({ items }) {
  // items: [{ name: string, url: string }]
  // Schema.org BreadcrumbList ile uyumlu HTML çıktısı
}
```

### 6. RelatedJobsSection React Bileşeni (Yeni)

**Dosya:** `resources/js/Components/RelatedJobsSection.jsx`

```jsx
// Benzer ilanlar bölümü (dahili bağlantı stratejisi)
function RelatedJobsSection({ jobs, title }) {
  // Aynı şehir/kategori'deki aktif ilanları listeler
  // SEO-friendly bağlantılar ile
}
```

### 7. DistrictLinksSection React Bileşeni (Yeni)

**Dosya:** `resources/js/Components/DistrictLinksSection.jsx`

```jsx
// Şehir sayfalarında ilçe bağlantıları
function DistrictLinksSection({ citySlug, districts }) {
  // İlçelere SEO-friendly bağlantılar
  // /{citySlug}-is-ilanlari/{districtSlug}-ilcesi formatında
}
```

## Veri Modelleri

### JobPosting JSON-LD Schema

İlan detay sayfalarında oluşturulacak yapılandırılmış veri:

```json
{
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": "Garson",
  "description": "İlan açıklaması...",
  "identifier": {
    "@type": "PropertyValue",
    "name": "Saatlik İş",
    "value": "job-12345"
  },
  "datePosted": "2025-01-15",
  "validThrough": "2025-02-15",
  "employmentType": "PART_TIME",
  "hiringOrganization": {
    "@type": "Organization",
    "name": "Firma Adı",
    "sameAs": "https://saatlikis.tr"
  },
  "jobLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Kadıköy",
      "addressRegion": "İstanbul",
      "addressCountry": "TR"
    }
  },
  "baseSalary": {
    "@type": "MonetaryAmount",
    "currency": "TRY",
    "value": {
      "@type": "QuantitativeValue",
      "value": 250,
      "unitText": "HOUR"
    }
  }
}
```

### Süresi Dolmuş İlan Veri Yapısı

Controller'dan frontend'e gönderilecek ek veri:

```php
// Inertia props'a eklenecek
[
  'isExpired' => true,                    // boolean
  'expiredMessage' => 'Bu ilanın süresi dolmuştur',
  'expiredAt' => '2025-01-15T00:00:00',  // ISO 8601
  'similarJobs' => [...],                 // Aynı şehir/kategorideki aktif ilanlar (max 6)
]
```

### Meta Veri Yapısı (Mevcut - Genişletilmiş)

```php
// resolveMeta() dönüş dizisine eklenen yeni alanlar
[
  // Mevcut alanlar korunur: title, description, canonical, keywords, og_type, breadcrumbs, ...
  
  // Yeni alanlar:
  'jobPosting' => [...],      // JobPosting schema verisi (ilan detay sayfaları için)
  'isExpired' => false,       // İlan süresi dolmuş mu
  'pagination' => [           // Sayfalama bilgisi
    'current' => 1,
    'last' => 10,
    'prevUrl' => null,
    'nextUrl' => '...',
  ],
]
```

### Breadcrumb Veri Yapısı (Mevcut - Korunuyor)

```php
// Mevcut breadcrumb yapısı korunur, ilan detay sayfası için genişletilir
'breadcrumbs' => [
  ['name' => 'Ana Sayfa', 'url' => '/'],
  ['name' => 'İş İlanları', 'url' => '/ilanlar'],
  ['name' => 'İstanbul İş İlanları', 'url' => '/istanbul-is-ilanlari'],
  ['name' => 'Kadıköy İş İlanları', 'url' => '/istanbul-is-ilanlari/kadikoy-ilcesi'],
  ['name' => 'Garson - Firma Adı', 'url' => '/ilanlar/firma-adi/garson-12345'],
]
```


## Doğruluk Özellikleri (Correctness Properties)

*Bir özellik (property), bir sistemin tüm geçerli yürütmelerinde doğru olması gereken bir davranış veya karakteristiktir. Özellikler, insan tarafından okunabilir spesifikasyonlar ile makine tarafından doğrulanabilir doğruluk garantileri arasında köprü görevi görür.*

### Property 1: Süresi dolmuş ilanlar noindex alır

*For any* iş ilanı verisi, eğer ilanın expires_at tarihi geçmişte ise veya durumu expired/inactive ise, oluşturulan meta verisi noindex robots etiketi içermelidir ve HTTP durum kodu 200 olmalıdır.

**Validates: Requirements 1.2, 1.3, 7.3**

### Property 2: Süresi dolmuş ilan içeriği korunur

*For any* süresi dolmuş iş ilanı, platform ilanın orijinal başlık ve açıklama bilgilerini döndürmelidir ve yanıtta isExpired=true flag'i bulunmalıdır.

**Validates: Requirements 1.1**

### Property 3: Süresi dolmuş ilan validThrough alanı

*For any* süresi dolmuş iş ilanı, oluşturulan JobPosting JSON-LD şemasında validThrough alanı bulunmalı ve bu tarih geçmişte olmalıdır.

**Validates: Requirements 1.5**

### Property 4: JobPosting şeması zorunlu alanları içerir

*For any* aktif iş ilanı verisi, oluşturulan JobPosting JSON-LD şeması title, description, datePosted, hiringOrganization (name içeren), jobLocation (addressCountry içeren), employmentType ve identifier alanlarını içermelidir.

**Validates: Requirements 2.2, 2.5**

### Property 5: Saatlik ücretli ilanlar baseSalary içerir

*For any* saatlik ücret bilgisi (hourly_rate > 0) içeren iş ilanı, oluşturulan JobPosting şemasında baseSalary alanı bulunmalı, currency "TRY" ve unitText "HOUR" olmalıdır.

**Validates: Requirements 2.3**

### Property 6: Son başvuru tarihli ilanlar validThrough içerir

*For any* son başvuru tarihi (expires_at) içeren aktif iş ilanı, oluşturulan JobPosting şemasında validThrough alanı bulunmalıdır.

**Validates: Requirements 2.4**

### Property 7: Sitemap yalnızca aktif ilanları içerir

*For any* iş ilanı kümesi (aktif ve süresi dolmuş karışık), sitemap-jobs.xml çıktısı yalnızca aktif ilanların URL'lerini içermelidir. Süresi dolmuş hiçbir ilanın URL'si sitemap'te bulunmamalıdır.

**Validates: Requirements 3.1, 3.2**

### Property 8: İlçe sitemap'i tüm şehir+ilçe kombinasyonlarını içerir

*For any* şehir ve o şehrin ilçe listesi, sitemap-districts.xml çıktısı /{citySlug}-is-ilanlari/{districtSlug}-ilcesi formatında tüm kombinasyonları içermelidir.

**Validates: Requirements 3.3, 8.4**

### Property 9: Sitemap lastmod tarihleri geçerlidir

*For any* sitemap XML çıktısındaki URL girişi, lastmod alanı geçerli bir ISO 8601 tarih formatında olmalıdır.

**Validates: Requirements 3.5**

### Property 10: Her sayfa için meta etiketleri tamdır

*For any* geçerli sayfa yolu ve meta verisi, buildMetaTags çıktısı title, description ve canonical link etiketlerini içermelidir.

**Validates: Requirements 4.1**

### Property 11: Sosyal medya meta etiketleri tamdır

*For any* meta verisi, buildMetaTags çıktısı og:title, og:description, og:url, og:image, og:type Open Graph etiketlerini ve twitter:title, twitter:description, twitter:image Twitter etiketlerini içermelidir.

**Validates: Requirements 4.2, 4.3**

### Property 12: İlan detay title'ı ilan bilgilerini içerir

*For any* iş ilanı verisi (title, city_name, employer_name alanları dolu), oluşturulan meta title ilanın başlığını ve şehrini içermelidir.

**Validates: Requirements 4.4**

### Property 13: Şehir+ilçe meta'sı konum bilgilerini içerir

*For any* geçerli şehir slug'ı ve ilçe slug'ı kombinasyonu, oluşturulan meta title ve description hem şehir adını hem ilçe adını içermelidir.

**Validates: Requirements 4.5, 8.2**

### Property 14: Title ve description uzunluk limitleri

*For any* oluşturulan meta verisi, title 70 karakteri ve description 170 karakteri aşmamalıdır.

**Validates: Requirements 4.6**

### Property 15: Her sayfada tek canonical URL

*For any* meta verisi, buildMetaTags çıktısı tam olarak bir adet `<link rel="canonical"` etiketi içermelidir.

**Validates: Requirements 5.1**

### Property 16: İlan canonical URL'si SEO-friendly formatta

*For any* iş ilanı ID'si ve firma/başlık bilgisi, ilan detay sayfasının canonical URL'si /ilanlar/{brandSlug}/{titleSlug}-{id} formatında olmalıdır.

**Validates: Requirements 5.2**

### Property 17: Şehir canonical URL'si slug formatında

*For any* CITY_SLUGS mapping'indeki şehir, /ilanlar?city={şehirAdı} ile erişildiğinde canonical URL /{citySlug}-is-ilanlari formatında olmalıdır.

**Validates: Requirements 5.3**

### Property 18: Breadcrumb JSON-LD geçerliliği

*For any* breadcrumb dizisi, oluşturulan JSON-LD BreadcrumbList şeması @context, @type ve doğru sıralı itemListElement alanlarını içermelidir. Her ListItem position, name ve item alanlarına sahip olmalıdır.

**Validates: Requirements 6.1**

### Property 19: Sayfalama prev/next etiketleri

*For any* sayfalama durumu (currentPage, lastPage), eğer currentPage > 1 ise çıktıda `<link rel="prev"` etiketi bulunmalı, eğer currentPage < lastPage ise `<link rel="next"` etiketi bulunmalıdır.

**Validates: Requirements 7.4**

## Hata Yönetimi

### API Hataları
- API'den veri alınamazsa, SEO middleware sessizce devam eder (mevcut davranış korunur)
- Sitemap oluşturma sırasında API hatası olursa, cache'lenmiş veri kullanılır
- Cache'te veri yoksa, sitemap boş URL listesi döndürür

### Geçersiz URL'ler
- Geçersiz şehir slug'ı → 404 sayfası (mevcut davranış)
- Geçersiz ilan ID'si → 404 sayfası (mevcut davranış)
- Geçersiz kategori slug'ı → 404 sayfası (mevcut davranış)

### Süresi Dolmuş İlan Hataları
- İlan verisi API'den alınamazsa → standart 404 sayfası
- İlan süresi dolmuş ama veri mevcutsa → expired banner + orijinal içerik

### Meta Oluşturma Hataları
- Meta oluşturma sırasında exception → try-catch ile yakalanır, sayfa normal render edilir
- Eksik veri alanları → varsayılan değerler kullanılır (mevcut davranış)

## Test Stratejisi

### Birim Testleri (Unit Tests)

Birim testleri belirli örnekler, kenar durumlar ve hata koşullarını doğrular:

- `buildJobPostingSchema()` fonksiyonu için belirli ilan verileriyle çıktı doğrulama
- `isJobExpired()` fonksiyonu için kenar durumlar (bugün sona eren, dün sona eren, gelecekte sona eren)
- `resolveMeta()` fonksiyonu için her sayfa türünde doğru meta çıktısı
- `truncateTitle()` ve `truncateDescription()` fonksiyonları için sınır değerler
- Sitemap XML çıktısının geçerli XML formatında olması
- robots.txt çıktısının beklenen direktifleri içermesi
- Canonical URL çözümleme mantığı için her URL formatı

### Özellik Tabanlı Testler (Property-Based Tests)

Özellik testleri evrensel özellikleri rastgele girdilerle doğrular. Her özellik testi minimum 100 iterasyon çalıştırılmalıdır.

**Kütüphane:** PHPUnit ile birlikte `spatie/phpunit-snapshot-assertions` veya özel property test helper'ları kullanılacaktır. Alternatif olarak PHP için `eris/eris` property-based testing kütüphanesi kullanılabilir.

**Test Etiketleme Formatı:** Her test, tasarım dokümanındaki özellik numarasına referans verecektir:
`Feature: seo-optimization, Property {N}: {property_text}`

### Test Kapsamı

| Özellik | Test Türü | Kapsam |
|---------|-----------|--------|
| P1-P3: Süresi dolmuş ilan | Property + Unit | Expired detection, noindex, validThrough |
| P4-P6: JobPosting schema | Property + Unit | Required fields, baseSalary, validThrough |
| P7: Sitemap aktif filtre | Property | Active-only filtering |
| P8-P9: Sitemap yapısı | Property + Unit | District completeness, lastmod validity |
| P10-P11: Meta etiketleri | Property | Title/desc/canonical, OG/Twitter tags |
| P12-P13: Sayfa-özel meta | Property | Job detail title, city+district meta |
| P14: Uzunluk limitleri | Property | Title/description truncation |
| P15-P17: Canonical URL | Property | Single canonical, URL format resolution |
| P18: Breadcrumb | Property | JSON-LD structure validity |
| P19: Pagination | Property | Prev/next link tags |
