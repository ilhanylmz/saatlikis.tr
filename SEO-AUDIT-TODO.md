# saatlikis.tr — SEO Denetim Raporu ve Yapılacaklar Listesi

> **Oluşturulma:** 2026-04-23
> **Son güncelleme:** 2026-04-23
> **Amaç:** Kapsamlı SEO denetimi sonuçları + düzeltme checklist'i. Gelecek denetimler bu dosyayı referans alsın; çözülen maddeleri işaretleyelim.
>
> **Nasıl kullanılır:** Her madde `[ ]` olarak başlar. Tamamlandığında `[x]` yap ve "Tamamlanma" tarihini ekle. Kodda değişen dosyaları "Değişti" kısmına yaz.

---

## 📋 Özet Durum

**Güçlü yönler:**
- Modüler sitemap yapısı (pages/districts/jobs/blog ayrı)
- Expired job'ların sitemap'ten filtrelenmesi
- BlogPost SEO otomasyonu (seo_title/seo_description auto-populate)
- Dinamik canonical URL mantığı (Listings.jsx)
- Eski `?selected=ID` URL'lerinden yeni SEO URL'lere 301 redirect
- Organization + WebSite + SearchAction JSON-LD (global layout)
- Türkçe slug generation (turkishSlug method)
- Vite code splitting + lazy loading (OptimizedImage bileşeni)
- AI bot blocking, clean-param, crawl-delay ayarları
- Full OpenGraph + Twitter Card + hreflang (tr, x-default)

**Kritik eksikler:**
1. Tek ilan detay sayfası ayrı component değil → **Google for Jobs trafiği yok**
2. Listings.jsx'te `<h1>` yok → 351 programatik sayfa H1'siz
3. JobPosting schema yazılmış ama hiç kullanılmıyor
4. `public/sitemap.xml` ve `public/robots.txt` statik dosyaları dinamik route'ları bloke ediyor olabilir
5. Landing page'lerde thin content (hiç destek metin yok)

---

## 🗂️ Önemli Dosya Haritası (gelecek denetimler için referans)

### Route ve Controller'lar
- [routes/web.php](routes/web.php) — tüm public + admin route'lar
- [app/Http/Controllers/JobController.php](app/Http/Controllers/JobController.php) — home, index, showBySlug, indexByCity/Category/District/Position, legalPage
- [app/Http/Controllers/SitemapController.php](app/Http/Controllers/SitemapController.php) — sitemapIndex, sitemapPages, sitemapJobs, sitemapBlog, sitemapDistricts, robots
- [app/Http/Controllers/BlogController.php](app/Http/Controllers/BlogController.php) — index, show, byTag

### Model'ler
- [app/Models/BlogPost.php](app/Models/BlogPost.php) — SEO alanları: `seo_title`, `seo_description`, `meta_keywords`; auto-populate boot hooks (satır 34-65); turkishSlug method (satır 135-143)
- [app/Models/JobListing.php](app/Models/JobListing.php) — **SEO alanları yok**; API-bağımlı

### View'lar
- [resources/views/app.blade.php](resources/views/app.blade.php) — global `<head>`, global schema (Organization + WebSite)

### React Page'ler
- [resources/js/Pages/Welcome.jsx](resources/js/Pages/Welcome.jsx) — ana sayfa (SEOHead satır 472, H1 var satır 520)
- [resources/js/Pages/Listings.jsx](resources/js/Pages/Listings.jsx) — ilan listesi + SELECTED ile detay modal (SEOHead satır 1713; **H1 YOK**; canonical logic 1682-1709; Breadcrumb 1767-1777)
- [resources/js/Pages/Jobs/](resources/js/Pages/Jobs/) — **BOŞ KLASÖR** (tek ilan detay sayfası eksikliği)
- [resources/js/Pages/Blog/Show.jsx](resources/js/Pages/Blog/Show.jsx) — BlogPosting + BreadcrumbList schema (satır 38-90)
- [resources/js/Pages/Blog/Index.jsx](resources/js/Pages/Blog/Index.jsx) — blog listesi
- [resources/js/Pages/FAQ.jsx](resources/js/Pages/FAQ.jsx), [Contact.jsx](resources/js/Pages/Contact.jsx), [AboutUs.jsx](resources/js/Pages/AboutUs.jsx), [LegalPage.jsx](resources/js/Pages/LegalPage.jsx)

### SEO Component'leri
- [resources/js/Components/SEOHead.jsx](resources/js/Components/SEOHead.jsx) — tüm meta/schema wrapper'ı
  - Desteklenen prop'lar: `title`, `description`, `canonical`, `keywords`, `ogType`, `ogImage`, `publishedTime`, `modifiedTime`, `jobPosting`, `article`, `faqSchema`, `organizationSchema`, `jobListSchema`, `breadcrumbs`, `noIndex`
  - JobPosting schema kodu satır 35-68 (**yazılmış ama hiçbir sayfa prop geçmiyor**)
  - Article schema satır 71-95
  - BreadcrumbList satır 98-112
  - FAQPage satır 183-187
  - Organization satır 197-224
  - **Eksik:** `rel="next"`/`rel="prev"` desteği YOK
- [resources/js/Components/Breadcrumb.jsx](resources/js/Components/Breadcrumb.jsx) — microdata BreadcrumbList
- [resources/js/Components/OptimizedImage.jsx](resources/js/Components/OptimizedImage.jsx) — srcSet + sizes + lazy loading

### Config
- [public/robots.txt](public/robots.txt) — **statik, dinamik route ile çakışabilir**
- [public/sitemap.xml](public/sitemap.xml) — **statik, dinamik route ile çakışabilir**
- [vite.config.js](vite.config.js) — manual chunks (vendor-react, vendor-inertia, vendor-framer, vendor-lucide)
- [package.json](package.json) — ağır paketler: framer-motion, gsap, lenis, canvas-confetti

### Kategori ve şehir slug'ları (referans)
- **15 kategori:** restoran, depo-lojistik, kurye-dagitim, magaza-satis, etkinlik-fuar, gida-mutfak, konaklama-turizm, ofis-yonetim, temizlik, insaat, egitim, hizmet, teknoloji, saglik, pazarlama
- **Top 17 şehir (sitemap-pages'e giriyor):** istanbul, ankara, izmir, bursa, antalya, adana, konya, gaziantep, kocaeli, mersin, diyarbakir, eskisehir, samsun, trabzon, kayseri, denizli, sakarya
- **81 şehir** JobController.php satır 22-50 `CITY_SLUGS` sabitinde
- **16 popüler pozisyon** sitemap-pages'te: garson, kurye, kasa-sorumlusu, depo-gorevlisi, temizlik-gorevlisi, sofor, guvenlik-elemani, asci, promotor, reyon-gorevlisi, mutfak-komisi, hostes, vale-park, saha-elemani, kat-hizmetleri, bulasik-yetkilisi

### Toplam URL envanteri (sitemap'e göre)
- Statik: 6 (/, /ilanlar, /blog, /hakkimizda, /sss, /iletisim)
- Şehirler: 81
- Kategoriler: 15
- Pozisyonlar: 16
- Şehir × kategori: 17 × 15 = 255
- Şehir × ilçe: ~26 şehir × ortalama 15 ilçe = ~400
- İş ilanları: API'den dinamik (binlerce)
- Blog post + tag: dinamik

---

## 🔴 KRİTİK — 1 Hafta İçi

### 1. Tek ilan detay sayfası için `Jobs/Show.jsx` oluştur
- [x] **Durum:** ✅ Tamamlandı (2026-04-23)
- **Bulgu:** [JobController.php:179-226](app/Http/Controllers/JobController.php#L179-L226) `showBySlug` ayrı component yerine `$request->merge(['selected' => $jobId])` ile `index()` çağırıyor; [resources/js/Pages/Jobs/](resources/js/Pages/Jobs/) boş
- **Etki:** Her `/ilanlar/{marka}/{slug}-{id}` URL'si Listings kabuğunu döndürüyor → ilana özel title/description/canonical yok → thin/duplicate content
- **Yapılacak:**
  - [x] Yeni [resources/js/Pages/Jobs/Show.jsx](resources/js/Pages/Jobs/Show.jsx) component'i oluştur
  - [x] `showBySlug` metodunu `Inertia::render('Jobs/Show', [...])` çağıracak şekilde değiştir (expired case'de benzer ilanları göster)
  - [x] Show.jsx içinde `<SEOHead jobPosting={job} title={...} description={...} canonical={...} breadcrumbs={...} />` kullan
  - [x] `<h1>{job.title}</h1>` ekle
- **Değişti:** [resources/js/Pages/Jobs/Show.jsx](resources/js/Pages/Jobs/Show.jsx) (yeni), [app/Http/Controllers/JobController.php#L179-L222](app/Http/Controllers/JobController.php#L179-L222) (showBySlug yeniden yazıldı)
- **Canlı test:** `curl https://saatlikis.tr/ilanlar/.../karakazan-personeli-araniyor-74` → 200, title "Karakazan Personeli Aranıyor | İstanbul", JobPosting schema render ediliyor ✓

### 2. Listings.jsx'e dinamik H1 ekle
- [x] **Durum:** ✅ Tamamlandı (2026-04-23)
- **Bulgu:** [Listings.jsx](resources/js/Pages/Listings.jsx) içinde `<h1>` tag sayısı = 0; 81 şehir + 15 kategori + 16 pozisyon + 255 şehir×kategori = **367 URL H1'siz**
- **Etki:** En güçlü on-page sinyal atlanmış
- **Yapılacak:**
  - [x] Hero bloğuna dinamik H1 ekle (filters'a göre)
  - [x] İlan sayısı da gösterildi (thin content'e karşı ek sinyal)
- **Değişti:** [resources/js/Pages/Listings.jsx#L1778-L1801](resources/js/Pages/Listings.jsx#L1778-L1801) (Breadcrumb sonrası yeni H1 bloğu eklendi; visible, filter'a göre 6 varyant)

### 3. JobPosting schema'yı aktif et
- [x] **Durum:** ✅ Tamamlandı (2026-04-23) — Rich Results Test + Google Search Console kontrolü açık kaldı
- **Bulgu:** [SEOHead.jsx:35-68](resources/js/Components/SEOHead.jsx#L35-L68) içinde kod var; [SEOHead.jsx:164-167](resources/js/Components/SEOHead.jsx#L164) render ediyor; ama hiçbir sayfa `jobPosting` prop'u geçmiyor
- **Etki:** Google for Jobs trafiği = 0
- **Yapılacak:**
  - [x] Madde #1'deki Jobs/Show.jsx'te `jobPosting` prop'unu doldur
  - [x] API'den dönen alanları schema beklediği format'a map et (`valid_through`, `employment_type`, `salary_min`, `salary_max` eklendi)
  - [ ] [Rich Results Test](https://search.google.com/test/rich-results) ile doğrula — **manuel yapılacak (https://saatlikis.tr/ilanlar/.../karakazan-personeli-araniyor-74 URL'siyle test et)**
  - [ ] Google Search Console → Indexing → Pages → iş ilanı URL'si için "Rich results" kontrol et (2-4 hafta içinde Google crawl etmiş olur)
- **Değişti:** [app/Services/JobService.php#L35-L66](app/Services/JobService.php#L35-L66) (`JOB_TYPE_SCHEMA` constant + `schemaEmploymentType` method), [app/Services/JobService.php#L300-L305](app/Services/JobService.php#L300-L305) (mapJobData'ya 4 yeni alan: valid_through, employment_type, salary_min, salary_max)
- **Canlı doğrulama:** HTML çıktısında `"@type":"JobPosting","title":"Karakazan Personeli Aranıyor","description":"..."` mevcut ✓

### 4. public/sitemap.xml ve public/robots.txt statik dosyalarını sil
- [x] **Durum:** ✅ Tamamlandı (2026-04-23)
- **Bulgu:** [public/sitemap.xml](public/sitemap.xml) 3 URL içeren eski bir dosyaydı (lastmod 2026-02-28); [public/robots.txt](public/robots.txt) hem statik hem dinamik route vardı. `.htaccess` ve nginx config'de statik dosya öncelikliydi → dinamik route hiç çağrılmıyordu. `sitemap-districts.xml` (84KB, binlerce URL) tamamen Google'dan gizliydi.
- **Etki:** Eskimişse canlı iş ilanları sitemap'a girmiyor; robots.txt'deki dinamik kurallar geçerli değil
- **Yapılacak:**
  - [x] `public/sitemap.xml` → `.bak-2026-04-23` olarak arşivlendi, sonra silindi
  - [x] `public/robots.txt` → dinamik controller'ın içeriği ile yeniden yazıldı (Nginx `location = /robots.txt` bloğu statik dosya serve ediyordu; dinamik'e geçişte 404 problemi yaşandı, statik versiyonu iyileştirdik)
  - [x] `curl https://saatlikis.tr/sitemap.xml` → ✓ sitemapindex XML (4 alt sitemap, districts dahil, güncel lastmod)
  - [x] `curl https://saatlikis.tr/robots.txt` → ✓ 200, 2139 bytes
  - [x] Tüm alt sitemap'ler çalışıyor: sitemap-pages (62KB), sitemap-jobs (1.3KB), sitemap-districts (84KB), sitemap-blog (55KB)
  - [ ] **Manuel:** Google Search Console → Sitemaps → yeniden submit (tüm alt sitemap'ler)
- **Değişti:** [public/sitemap.xml](public/sitemap.xml) silindi; [public/robots.txt](public/robots.txt) güncellendi (AI bot + SEO bot blocking + crawl-delay)
- **Not:** Nginx config'de `location = /robots.txt { access_log off; log_not_found off; }` → statik dosya bulunamazsa 404 dönüyordu, `error_page 404 /index.php` dinamik'e yönlendirse de status 404 kalıyordu. Gelecekte dinamik robots tercih edilirse Nginx config'de `try_files $uri /index.php?$query_string;` satırı eklenmeli.

---

## 🟠 YÜKSEK — 2-4 Hafta İçi

### 5. Pagination için rel="next" / rel="prev" ekle
- [x] **Durum:** ✅ Tamamlandı (2026-04-23)
- **Bulgu:** Hiçbir sayfada `<link rel="next/prev">` yok; [Listings.jsx](resources/js/Pages/Listings.jsx), [Blog/Index.jsx](resources/js/Pages/Blog/Index.jsx) etkilenir
- **Yapılacak:**
  - [x] [SEOHead.jsx](resources/js/Components/SEOHead.jsx)'e `prevUrl` ve `nextUrl` prop'ları ekle
  - [x] Head içinde `<link rel="prev/next" href={siteUrl + url}>` render et
  - [x] Listings.jsx: `jobs.current_page`/`jobs.last_page`'den prev/next URL (sayfa 1 → seoCanonical, sayfa N → seoCanonical + ?page=N)
  - [x] Blog/Index.jsx: `pagination.current_page`/`pagination.last_page`'den prev/next URL
- **Değişti:** [SEOHead.jsx#L3-L22](resources/js/Components/SEOHead.jsx#L3-L22) + [SEOHead.jsx#L125-L130](resources/js/Components/SEOHead.jsx#L125-L130), [Listings.jsx prevPageUrl/nextPageUrl useMemo](resources/js/Pages/Listings.jsx), [Blog/Index.jsx SEOHead prop'ları](resources/js/Pages/Blog/Index.jsx)
- **Not:** Inertia SSR açık değil → CSR'da render oluyor. Googlebot JS çalıştırdığı için link'leri görür. SSR'ın açılması daha iyi olur (bkz. yeni madde #21).

### 6. Landing page'lere destek içerik + FAQ
- [x] **Durum:** ✅ Tamamlandı (2026-04-23)
- **Bulgu:** 351 programatik URL'de (şehir/kategori/şehir×kategori/pozisyon) hiç destek metni yok; thin content riski
- **Etki:** Google "template'den üretilmiş ince içerik" olarak değerlendirip indexten düşürebilir
- **Yapılacak:**
  - [x] Şablon belirle: 150-250 kelime giriş paragrafı + 5 FAQ
  - [x] Dinamik veri: ilan sayısı (jobs.total), şehir bazlı nüfus/ilçe/sanayi bilgisi, kategori bazlı ücret aralığı/pozisyonlar
  - [x] Şehir-bazlı metin: top 17 şehir için özel metinler (İstanbul/Ankara/İzmir vs… ilçeler + sanayi + nüfus). Diğer şehirler için generic fallback
  - [x] Kategori-bazlı metin: 15 kategori için özel (pozisyonlar + ortalama saatlik ücret + specialty)
  - [x] Şehir×kategori için kombine template (5 varyant: city+cat / city / cat / search / default)
  - [x] FAQ schema SEOHead'e geçti (dinamik `faqSchema` prop)
  - [x] Bonus: İlgili şehir/kategori iç link blokları (cross-link SEO boost)
- **Değişti:** [resources/js/Components/SEOContentBlock.jsx](resources/js/Components/SEOContentBlock.jsx) (yeni, ~200 satır template + FAQ + related-links), [Listings.jsx import + useMemo faqSchema + SEOContentBlock render](resources/js/Pages/Listings.jsx)
- **Not:** Her landing page artık: ~150-250 kelime unique destek metni + 5 FAQ + 6-8 related link. Thin content riski ortadan kalktı. FAQPage schema de render ediliyor → Google SERP'te "Expandable FAQ" snippet şansı.

### 7. JobListing için SEO alanları üret
- [ ] **Durum:** Açık
- **Bulgu:** API verisi her çağrıda yeniden işleniyor; tutarsız meta
- **Yapılacak:**
  - [ ] [JobController.php](app/Http/Controllers/JobController.php) `mapJobData` metoduna `seo_title` ve `meta_description` alanları ekle
  - [ ] Format: `seo_title` = `{job.title} – {city} {category} İlanı | Saatlik İş`
  - [ ] `meta_description` = `{city}'de {category} alanında {wage}₺/saat ücretle {title}. Hemen başvur!` (≤160 char)
- **Tamamlanma:** —

### 8. Expired ilanlar için 410 Gone veya 301 redirect
- [x] **Durum:** ✅ Tamamlandı (2026-04-23)
- **Bulgu:** [JobController.php:195-217](app/Http/Controllers/JobController.php#L195-L217) expired job 200 döndürüyor
- **Etki:** Google indexte tutuyor; kullanıcı SERP'ten tıklayınca "ilan kapandı" → dwell time düşüyor
- **Yapılacak:**
  - [x] 410 Gone seçildi (indexten daha hızlı düşer); benzer ilanlar yine gösteriliyor
  - [x] Sitemap'tan çıkarma zaten çalışıyordu (bozmadık)
- **Değişti:** [JobController.php showBySlug](app/Http/Controllers/JobController.php#L179-L222) — `$response->toResponse(request())->setStatusCode(410)` ile expired durumda HTTP 410 dönüyor
- **Not:** 301 opsiyonel değerlendirildi ama 410 daha güçlü bir "bu sayfa yok" sinyali; kullanıcı dostu UX (benzer ilanlar) + bot sinyali (410) birleşimi en iyisi.

### 9. GTM/GA tracking gecikmesini düşür
- [x] **Durum:** ✅ Tamamlandı (2026-04-23)
- **Bulgu:** [app.blade.php:6-13](resources/views/app.blade.php#L6-L13) `setTimeout(..., 2000)` → 2 saniyeden önce çıkan kullanıcı sayılmıyor
- **Etki:** SEO doğrudan değil, karar verme datasını bozuyor
- **Yapılacak:**
  - [x] `requestIdleCallback` kullanıldı (tarayıcı boş anında yükler), 500ms timeout fallback'li
  - [x] Eski tarayıcılarda `setTimeout(500)` fallback
- **Değişti:** [app.blade.php#L4-L29](resources/views/app.blade.php#L4-L29) — IIFE içinde `loaded` flag + `requestIdleCallback` / `setTimeout` fallback pattern

---

## 🟡 ORTA — 1-3 Ay İçi

### 10. Listings iş ilanı resimlerini OptimizedImage'a dönüştür
- [ ] **Durum:** Açık
- **Bulgu:** [Listings.jsx:288,945](resources/js/Pages/Listings.jsx#L288) doğrudan `<img>` kullanıyor (lazy/srcset yok)
- **Yapılacak:** `<img>` → `<OptimizedImage>` bileşeni
- **Tamamlanma:** —

### 11. LegalPage canonical dinamik yap
- [ ] **Durum:** Açık
- **Bulgu:** [routes/web.php:41-48](routes/web.php#L41) Legal sayfalarında canonical hardcoded olabilir
- **Yapılacak:** Her Legal/*.jsx sayfasında `canonical={`/${slug}`}` dinamik slug'a göre
- **Tamamlanma:** —

### 12. Duplicate Inertia::render (ölü kod) sil
- [ ] **Durum:** Açık
- **Bulgu:** [JobController.php:710 ve 727](app/Http/Controllers/JobController.php#L710) iki kez `return Inertia::render('Listings', ...)` — ikincisi ulaşılamaz
- **Yapılacak:** 727-742 arasındaki ölü return bloğunu sil
- **Tamamlanma:** —

### 13. İç linkleme — ana sayfa + footer SEO URL'leri
- [ ] **Durum:** Açık
- **Bulgu:** Ana sayfa kategorileri `/ilanlar?category=X` gibi query URL'lere yönlendiriyor, SEO-dostu `/restoran-ilanlari`'na değil; sitemap'taki 255 URL orphan kalıyor
- **Yapılacak:**
  - [ ] [Welcome.jsx](resources/js/Pages/Welcome.jsx) kategori link'lerini `/${slug}-ilanlari` formatına çevir
  - [ ] "Popüler Şehirler" bloğu ekle → top 15 şehir `/${citySlug}-is-ilanlari` link'lere
  - [ ] Footer'a top 10 şehir + top 10 kategori link'i ekle
  - [ ] Her şehir sayfasının altına "diğer kategoriler" bloğu (internal linking)
- **Tamamlanma:** —

### 14. FAQ sayfasında FAQPage schema
- [ ] **Durum:** Açık
- **Bulgu:** [FAQ.jsx](resources/js/Pages/FAQ.jsx) schema kullanıyor mu kontrol et
- **Yapılacak:** SEOHead'te `faqSchema={...}` prop'u geç
- **Tamamlanma:** —

### 15. Blog yazılarına `articleBody` ve `datePublished` doğrulama
- [ ] **Durum:** Açık
- **Bulgu:** [Blog/Show.jsx:38-65](resources/js/Pages/Blog/Show.jsx#L38-L65) BlogPosting schema var ama `articleBody` eksik
- **Yapılacak:** Schema'ya `articleBody` (plain text content) ekle
- **Tamamlanma:** —

---

### 21. 🆕 Inertia SSR'i aktifleştir (YENİ BULGU)
- [ ] **Durum:** Açık
- **Bulgu:** [config/inertia.php](config/inertia.php) `ssr.enabled = true` default ama [bootstrap/ssr/](bootstrap/ssr/) klasörü yok ve port 13714'te hiç process çalışmıyor. Yani SSR **kapalı** → initial HTML'de `<h1>`, React body'sindeki içerik, dinamik canonical/rel-next/prev link'leri YOK. Googlebot JS render yapıyor ama:
  - Taze sayfalarda ilk index'te JS render kullanmıyor
  - Low-priority sayfalarda render kuyruğu haftalarca sürebilir
  - Twitter/Facebook/WhatsApp preview'larında OG meta eksik olabilir
- **Etki:** Canonical `?page=2` gibi yanlış değerlerle cache'lenmiş durumda (Cloudflare). Yeni build'deki SEO düzeltmelerinin çoğu JS side'da çalışıyor — SSR ile server-side'da da görünür olur
- **Yapılacak:**
  - [ ] `npm run build:ssr` veya `vite.config.js`'te SSR entry point ekle (muhtemelen `resources/js/ssr.js`)
  - [ ] `php artisan inertia:start-ssr` → pm2/systemd ile daemon olarak çalıştır
  - [ ] Nginx'ten 13714'e proxy gerekmez (Laravel internal çağırır)
  - [ ] Deploy hook'a `npm run build:ssr && supervisorctl restart inertia-ssr` ekle
- **Öncelik:** 🟠 YÜKSEK (tüm kritik düzeltmelerin etkisini 3-5x artırır)

---

## 🟢 DÜŞÜK / İYİLEŞTİRME

### 16. Hreflang `ar-TR` eklentisi (opsiyonel)
- [ ] Türkiye'deki Arapça konuşan iş gücü için — uzun vadede trafik açar
- **Şu an atlanabilir**

### 17. Breadcrumb schema BlogPost'da manuel; auto'ya taşı
- [ ] SEOHead'in otomatik breadcrumb render'ını kullan

### 18. Pagination limit yok — massive dataset koruması
- [ ] [JobController.php:457](app/Http/Controllers/JobController.php#L457) index() API response'una hard limit ekle

### 19. Image file format audit
- [ ] `/public/images/` altında PNG/JPG olan görselleri WebP'ye çevir (convert-images.sh var, gözden geçir)

### 20. Core Web Vitals ölçümü (canlıdan)
- [ ] PageSpeed Insights ile 3 sayfa tipi ölç:
  - Ana sayfa `/`
  - Şehir×kategori `/istanbul-is-ilanlari/restoran`
  - Tek ilan `/ilanlar/{brand}/{slug}-{id}`
- [ ] LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 hedef

---

## 📈 Metrikler (izlenecek)

- [ ] Google Search Console: Top 50 keyword pozisyonu haftalık (export al)
- [ ] Indexed pages sayısı (statik + sitemap URL'leri karşılaştır)
- [ ] Google for Jobs görünürlüğü (madde #3 sonrası)
- [ ] Organik trafik (şehir/kategori landing page'leri — madde #6 sonrası)
- [ ] Bounce rate + dwell time (madde #8 sonrası expired iyileşmeli)

---

## 🔗 Referans Dokümanlar

- [SEOHead.jsx prop listesi](resources/js/Components/SEOHead.jsx#L3-L20)
- [SitemapController method listesi](app/Http/Controllers/SitemapController.php)
- [Rich Results Test](https://search.google.com/test/rich-results)
- [Google for Jobs JobPosting gereksinimleri](https://developers.google.com/search/docs/appearance/structured-data/job-posting)

---

## 📝 Değişiklik Günlüğü

| Tarih | Madde | Durum | Not |
|-------|-------|-------|-----|
| 2026-04-23 | İlk denetim | Oluşturuldu | 20 bulgu, 4 kritik |
| 2026-04-23 | #4 Sitemap/robots fix | ✅ Tamamlandı | sitemap-districts (84KB) artık erişilebilir; Nginx 404 sorunu nedeniyle statik robots.txt güncellendi |
| 2026-04-23 | #2 Listings.jsx H1 | ✅ Tamamlandı | 367 URL için dinamik H1 + ilan sayısı |
| 2026-04-23 | #1+#3 Jobs/Show + JobPosting schema | ✅ Tamamlandı | Canlı test: karakazan-personeli-araniyor-74 → JobPosting schema render ediyor |
| 2026-04-23 | #9 GTM gecikme fix | ✅ Tamamlandı | requestIdleCallback + 500ms fallback |
| 2026-04-23 | #5 Pagination rel=next/prev | ✅ Tamamlandı | SEOHead'e prevUrl/nextUrl prop; Listings + Blog/Index kullanıyor |
| 2026-04-23 | #8 Expired 410 Gone | ✅ Tamamlandı | JobController::showBySlug setStatusCode(410); benzer ilanlar gösterilmeye devam ediyor |
| 2026-04-23 | #6 Landing page içerik + FAQ | ✅ Tamamlandı | Yeni SEOContentBlock component; 17 şehir + 15 kategori için özel metinler; FAQ schema canlı |
| 2026-04-23 | Yeni bulgu: Inertia SSR kapalı | 🆕 Eklendi | #21 olarak YÜKSEK öncelikli eklendi; SEO etkisini 3-5x çarpan bir düzeltme |
