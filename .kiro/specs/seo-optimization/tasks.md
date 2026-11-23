# Uygulama Planı: SEO Optimizasyonu

## Genel Bakış

Mevcut Laravel + Inertia.js + React mimarisine uyumlu şekilde, InjectSEOMeta middleware'ine JobPosting schema ve süresi dolmuş ilan desteği eklenir, SitemapController güncellenir, frontend bileşenleri oluşturulur ve dahili bağlantı stratejisi uygulanır.

## Görevler

- [ ] 1. JobPosting JSON-LD yapılandırılmış veri desteği ekle
  - [ ] 1.1 InjectSEOMeta middleware'ine `buildJobPostingSchema()` metodu ekle
    - API'den gelen iş verisini Schema.org JobPosting JSON-LD formatına dönüştür
    - Zorunlu alanlar: title, description, datePosted, hiringOrganization, jobLocation, employmentType, identifier
    - Saatlik ücret varsa baseSalary (currency: TRY, unitText: HOUR) ekle
    - Son başvuru tarihi varsa validThrough ekle
    - `buildMetaTags()` metodunda jobPosting schema'yı HTML'e enjekte et
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_
  - [ ] 1.2 `resolveMeta()` metodunda ilan detay sayfaları için jobPosting verisi oluştur
    - `/ilanlar/{brandSlug}/{titleSlug}` rotası için API'den ilan verisini al
    - Meta dizisine `jobPosting` anahtarı ile schema verisini ekle
    - _Requirements: 2.1, 2.2_
  - [ ] 1.3 JobPosting schema için property test yaz

    - **Property 4: JobPosting şeması zorunlu alanları içerir**
    - **Property 5: Saatlik ücretli ilanlar baseSalary içerir**
    - **Property 6: Son başvuru tarihli ilanlar validThrough içerir**
    - **Validates: Requirements 2.2, 2.3, 2.4, 2.5**

- [ ] 2. Süresi dolmuş ilan yönetimi
  - [ ] 2.1 InjectSEOMeta middleware'ine `isJobExpired()` metodu ekle
    - expires_at tarihi geçmişte ise veya status expired/inactive ise true döndür
    - Süresi dolmuş ilanlar için meta'ya `noindex,follow` robots etiketi ekle
    - Süresi dolmuş ilanlar için JobPosting schema'da validThrough'u geçmiş tarih olarak ayarla
    - _Requirements: 1.2, 1.5_
  - [ ] 2.2 JobController'da süresi dolmuş ilan desteği ekle
    - `showBySlug()` ve `index()` metodlarında ilan süresi kontrolü yap
    - Süresi dolmuş ilan için Inertia props'a `isExpired`, `expiredMessage`, `similarJobs` ekle
    - Benzer ilanları aynı şehir/kategoriden filtrele (max 6 adet)
    - HTTP 200 durum kodu döndür (404 değil)
    - _Requirements: 1.1, 1.3, 1.4_
  - [ ] 2.3 ExpiredJobBanner React bileşeni oluştur
    - `resources/js/Components/ExpiredJobBanner.jsx` dosyasını oluştur
    - "Bu ilanın süresi dolmuştur" uyarı mesajı göster
    - Benzer aktif ilanlara yönlendirme bağlantıları ekle
    - İlan içeriğini soluk/gri tonlarında göster
    - _Requirements: 1.1, 1.4_
  - [ ] 2.4 Listings.jsx sayfasında süresi dolmuş ilan desteğini entegre et
    - `isExpired` prop'unu kontrol et ve ExpiredJobBanner bileşenini göster
    - Benzer ilanlar bölümünü render et
    - _Requirements: 1.1, 1.4_
  - [ ] 2.5 Süresi dolmuş ilan için property test yaz

    - **Property 1: Süresi dolmuş ilanlar noindex alır**
    - **Property 2: Süresi dolmuş ilan içeriği korunur**
    - **Property 3: Süresi dolmuş ilan validThrough alanı**
    - **Validates: Requirements 1.1, 1.2, 1.3, 1.5**

- [ ] 3. Checkpoint - JobPosting ve expired ilan testleri
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 4. Dinamik sitemap güncelleme
  - [ ] 4.1 SitemapController sitemapJobs() metodunu güncelle
    - API'den gelen ilanlarda expires_at ve status kontrolü ekle
    - Yalnızca aktif ilanları (expires_at gelecekte veya null, status active) sitemap'e ekle
    - lastmod tarihini ilanın created_at veya updated_at değerinden al
    - _Requirements: 3.1, 3.2, 3.5_
  - [ ] 4.2 SitemapController sitemap lastmod tarihlerini iyileştir
    - Her sitemap girişinde doğru ISO 8601 lastmod tarihi kullan
    - Statik sayfalar için sabit tarih yerine gerçek güncelleme tarihini kullan
    - _Requirements: 3.5_
  - [ ]* 4.3 Sitemap için property test yaz
    - **Property 7: Sitemap yalnızca aktif ilanları içerir**
    - **Property 9: Sitemap lastmod tarihleri geçerlidir**
    - **Validates: Requirements 3.1, 3.2, 3.5**

- [ ] 5. Meta etiketleri ve canonical URL iyileştirmeleri
  - [ ] 5.1 Title ve description uzunluk kontrolü ekle
    - `truncateTitle()` metodu: title'ı 70 karakterle sınırla (kelime sınırında kes)
    - `truncateDescription()` metodu: description'ı 170 karakterle sınırla
    - `buildMetaTags()` metodunda truncation uygula
    - _Requirements: 4.6_
  - [ ] 5.2 Canonical URL tutarlılığını sağla
    - Tüm canonical URL'lerde trailing slash olmadan tutarlılık sağla
    - Sayfalama parametresi (page > 1) için canonical'a page ekle
    - _Requirements: 5.4, 5.5_
  - [ ] 5.3 Pagination prev/next etiketlerini ekle
    - `buildPaginationLinks()` metodu oluştur
    - page > 1 için `<link rel="prev">` etiketi ekle
    - page < lastPage için `<link rel="next">` etiketi ekle
    - `buildMetaTags()` metodunda pagination bilgisini kullan
    - _Requirements: 7.4_
  - [ ]* 5.4 Meta ve canonical için property test yaz
    - **Property 10: Her sayfa için meta etiketleri tamdır**
    - **Property 11: Sosyal medya meta etiketleri tamdır**
    - **Property 14: Title ve description uzunluk limitleri**
    - **Property 15: Her sayfada tek canonical URL**
    - **Property 16: İlan canonical URL'si SEO-friendly formatta**
    - **Property 17: Şehir canonical URL'si slug formatında**
    - **Property 19: Sayfalama prev/next etiketleri**
    - **Validates: Requirements 4.1, 4.2, 4.3, 4.6, 5.1, 5.2, 5.3, 5.4, 5.5, 7.4**

- [ ] 6. Checkpoint - Meta ve sitemap testleri
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 7. Breadcrumb ve dahili bağlantı bileşenleri
  - [ ] 7.1 Breadcrumb React bileşeni oluştur
    - `resources/js/Components/Breadcrumb.jsx` dosyasını oluştur
    - items prop'u ile breadcrumb yolunu render et
    - Schema.org BreadcrumbList uyumlu HTML yapısı
    - Erişilebilirlik için aria-label ve nav etiketi kullan
    - _Requirements: 6.2, 6.3, 6.4_
  - [ ] 7.2 İlan detay sayfasına breadcrumb ekle
    - InjectSEOMeta'da ilan detay sayfaları için breadcrumb verisi oluştur
    - "Ana Sayfa > İş İlanları > {Şehir} İş İlanları > {İlan Başlığı}" yolu
    - Listings.jsx'te Breadcrumb bileşenini render et
    - _Requirements: 6.1, 6.3_
  - [ ] 7.3 DistrictLinksSection React bileşeni oluştur
    - `resources/js/Components/DistrictLinksSection.jsx` dosyasını oluştur
    - Şehir sayfalarında ilçelere SEO-friendly bağlantılar göster
    - /{citySlug}-is-ilanlari/{districtSlug}-ilcesi formatında linkler
    - _Requirements: 9.2_
  - [ ] 7.4 RelatedJobsSection React bileşeni oluştur
    - `resources/js/Components/RelatedJobsSection.jsx` dosyasını oluştur
    - Aynı şehir/kategorideki aktif ilanları listele
    - SEO-friendly bağlantılar ile ilan kartları göster
    - _Requirements: 9.1_
  - [ ] 7.5 Listings.jsx'e dahili bağlantı bileşenlerini entegre et
    - Şehir sayfalarında DistrictLinksSection'ı göster
    - İlan detay görünümünde RelatedJobsSection'ı göster
    - _Requirements: 9.1, 9.2_
  - [ ]* 7.6 Breadcrumb JSON-LD için property test yaz
    - **Property 18: Breadcrumb JSON-LD geçerliliği**
    - **Validates: Requirements 6.1**

- [ ] 8. Robots.txt ve teknik SEO iyileştirmeleri
  - [ ] 8.1 Robots.txt'yi güncelle
    - Crawl-delay direktifi ekle (Googlebot hariç, diğer botlar için)
    - Clean-param direktifi ekle (gereksiz query parametreleri için)
    - Mevcut Disallow kurallarını koru
    - _Requirements: 7.1, 7.2, 7.5_
  - [ ] 8.2 Footer'a popüler şehir ve kategori bağlantıları ekle
    - PremiumFooter.jsx'te popüler şehir sayfalarına bağlantılar ekle
    - Popüler kategori sayfalarına bağlantılar ekle
    - SEO-friendly URL formatında linkler kullan
    - _Requirements: 9.4_

- [ ] 9. Final checkpoint - Tüm testleri çalıştır
  - Ensure all tests pass, ask the user if questions arise.

## Notlar

- `*` ile işaretli görevler opsiyoneldir ve hızlı MVP için atlanabilir
- Her görev belirli gereksinimlere referans verir
- Checkpoint'ler artımlı doğrulama sağlar
- Property testleri evrensel doğruluk özelliklerini doğrular
- Unit testler belirli örnekleri ve kenar durumları doğrular
