# Gereksinimler Dokümanı

## Giriş

Bu doküman, saatlikis.tr iş ilanı platformunun kapsamlı SEO iyileştirmelerini tanımlar. Süresi dolmuş ilanların yönetimi, yapılandırılmış veri (JSON-LD), dinamik sitemap, meta etiketleri, Open Graph, canonical URL'ler, breadcrumb navigasyonu, robots.txt optimizasyonu ve şehir/ilçe bazlı sayfa indeksleme gibi tüm SEO gereksinimlerini kapsar.

## Sözlük

- **Platform**: saatlikis.tr web uygulaması (Laravel + Inertia.js + React)
- **İlan**: İş ilanı kaydı (JobListing modeli veya API'den gelen iş verisi)
- **Aktif_İlan**: Süresi dolmamış ve durumu "active" olan iş ilanı
- **Süresi_Dolmuş_İlan**: expires_at tarihi geçmiş veya durumu "inactive/expired" olan iş ilanı
- **SEO_Middleware**: Server-side meta etiketlerini HTML'e enjekte eden InjectSEOMeta middleware'i
- **Sitemap_Controller**: XML sitemap dosyalarını oluşturan SitemapController
- **JobPosting_Schema**: Schema.org JobPosting yapılandırılmış veri formatı
- **Canonical_URL**: Bir sayfanın tercih edilen (birincil) URL'si
- **Breadcrumb**: Sayfa hiyerarşisini gösteren navigasyon yolu
- **OG_Tags**: Open Graph protokolü meta etiketleri (Facebook, LinkedIn vb. için)
- **Robots_Meta**: Arama motoru botlarına indeksleme talimatı veren meta etiketi

## Gereksinimler

### Gereksinim 1: Süresi Dolmuş İlanların Yönetimi

**Kullanıcı Hikayesi:** Bir kullanıcı olarak, süresi dolmuş bir ilanın sayfasına gittiğimde ilanın içeriğini görebilmek ve süresinin dolduğunu anlayabilmek istiyorum, böylece bilgiye erişimim kesilmez.

#### Kabul Kriterleri

1. WHEN bir kullanıcı süresi dolmuş bir ilanın URL'sine eriştiğinde, THE Platform SHALL ilanın orijinal içeriğini "Bu ilanın süresi dolmuştur" uyarı mesajıyla birlikte gösterecektir
2. WHEN bir ilan süresi dolduğunda, THE SEO_Middleware SHALL o ilanın sayfasına `<meta name="robots" content="noindex,follow">` etiketi ekleyecektir
3. WHEN bir ilan süresi dolduğunda, THE Platform SHALL HTTP 200 durum kodu döndürecektir (404 değil)
4. WHEN süresi dolmuş bir ilan sayfası görüntülendiğinde, THE Platform SHALL kullanıcıyı benzer aktif ilanlara yönlendiren bağlantılar gösterecektir
5. WHEN bir ilan süresi dolduğunda, THE Platform SHALL o ilanın JobPosting yapılandırılmış verisine `"validThrough"` alanını geçmiş tarih olarak ekleyecektir

### Gereksinim 2: Aktif İlanlar İçin JobPosting Yapılandırılmış Veri

**Kullanıcı Hikayesi:** Bir site yöneticisi olarak, tüm aktif iş ilanlarının Google for Jobs'ta görünmesini istiyorum, böylece organik trafik artar.

#### Kabul Kriterleri

1. WHEN aktif bir ilanın detay sayfası yüklendiğinde, THE SEO_Middleware SHALL Schema.org JobPosting JSON-LD yapılandırılmış verisini HTML head bölümüne ekleyecektir
2. THE JobPosting_Schema SHALL şu zorunlu alanları içerecektir: title, description, datePosted, hiringOrganization (name, sameAs), jobLocation (addressLocality, addressRegion, addressCountry), employmentType
3. WHEN ilan saatlik ücret bilgisi içerdiğinde, THE JobPosting_Schema SHALL baseSalary alanını currency "TRY" ve unitText "HOUR" olarak ekleyecektir
4. WHEN ilan son başvuru tarihi içerdiğinde, THE JobPosting_Schema SHALL validThrough alanını ekleyecektir
5. THE JobPosting_Schema SHALL her ilan için benzersiz bir identifier alanı içerecektir

### Gereksinim 3: Dinamik Sitemap Yönetimi

**Kullanıcı Hikayesi:** Bir site yöneticisi olarak, sitemap'in yalnızca aktif ilanları içermesini ve süresi dolmuş ilanları otomatik olarak çıkarmasını istiyorum, böylece arama motorları güncel içeriği verimli şekilde tarar.

#### Kabul Kriterleri

1. THE Sitemap_Controller SHALL sitemap-jobs.xml dosyasında yalnızca aktif ilanları listeleyecektir
2. WHEN bir ilanın süresi dolduğunda, THE Sitemap_Controller SHALL o ilanı bir sonraki sitemap oluşturma işleminde sitemap-jobs.xml'den çıkaracaktır
3. THE Sitemap_Controller SHALL sitemap-districts.xml dosyasında tüm şehir+ilçe kombinasyonlarını listeleyecektir
4. THE Sitemap_Controller SHALL sitemap-pages.xml dosyasında şehir+kategori kombinasyonlarını listeleyecektir
5. THE Sitemap_Controller SHALL her sitemap dosyasında lastmod tarihini doğru şekilde belirleyecektir
6. THE Sitemap_Controller SHALL sitemap index dosyasında tüm alt sitemap'lere referans verecektir

### Gereksinim 4: Meta Etiketleri ve Open Graph Optimizasyonu

**Kullanıcı Hikayesi:** Bir site yöneticisi olarak, her sayfanın doğru ve optimize edilmiş meta etiketlerine sahip olmasını istiyorum, böylece arama sonuçlarında ve sosyal medya paylaşımlarında doğru bilgiler görünür.

#### Kabul Kriterleri

1. THE SEO_Middleware SHALL her sayfa için benzersiz title, description ve canonical URL meta etiketleri oluşturacaktır
2. THE SEO_Middleware SHALL her sayfa için og:title, og:description, og:url, og:image ve og:type Open Graph etiketlerini oluşturacaktır
3. THE SEO_Middleware SHALL her sayfa için twitter:card, twitter:title, twitter:description ve twitter:image etiketlerini oluşturacaktır
4. WHEN bir ilan detay sayfası yüklendiğinde, THE SEO_Middleware SHALL ilan başlığını, şehrini ve firma adını title etiketinde kullanacaktır
5. WHEN bir şehir+ilçe sayfası yüklendiğinde, THE SEO_Middleware SHALL ilçe ve şehir adını title ve description etiketlerinde kullanacaktır
6. THE SEO_Middleware SHALL title etiketini 60 karakter, description etiketini 160 karakter ile sınırlayacaktır

### Gereksinim 5: Canonical URL Yönetimi

**Kullanıcı Hikayesi:** Bir site yöneticisi olarak, her sayfanın tek bir canonical URL'ye sahip olmasını istiyorum, böylece arama motorları duplicate content sorunuyla karşılaşmaz.

#### Kabul Kriterleri

1. THE SEO_Middleware SHALL her sayfa için tek bir canonical URL belirleyecektir
2. WHEN bir ilan hem /ilanlar?selected=ID hem de /ilanlar/{brand}/{slug}-ID URL'leriyle erişilebilir olduğunda, THE SEO_Middleware SHALL canonical URL'yi /ilanlar/{brand}/{slug}-ID formatında belirleyecektir
3. WHEN bir şehir sayfasına /ilanlar?city=İstanbul ile erişildiğinde, THE SEO_Middleware SHALL canonical URL'yi /istanbul-is-ilanlari formatında belirleyecektir
4. WHEN sayfalama parametresi (page) kullanıldığında, THE SEO_Middleware SHALL canonical URL'ye page parametresini dahil edecektir
5. THE SEO_Middleware SHALL canonical URL'lerde trailing slash tutarlılığını sağlayacaktır

### Gereksinim 6: Breadcrumb Navigasyonu ve Yapılandırılmış Verisi

**Kullanıcı Hikayesi:** Bir kullanıcı olarak, sayfa hiyerarşisini breadcrumb ile görmek istiyorum, böylece sitede kolayca gezinebilirim ve arama motorları sayfa yapısını anlar.

#### Kabul Kriterleri

1. THE SEO_Middleware SHALL şehir, ilçe, kategori ve ilan detay sayfaları için BreadcrumbList JSON-LD yapılandırılmış verisi oluşturacaktır
2. WHEN bir şehir+ilçe sayfası yüklendiğinde, THE Platform SHALL "Ana Sayfa > İş İlanları > {Şehir} İş İlanları > {İlçe} İş İlanları" breadcrumb yolunu gösterecektir
3. WHEN bir ilan detay sayfası yüklendiğinde, THE Platform SHALL "Ana Sayfa > İş İlanları > {Şehir} İş İlanları > {İlan Başlığı}" breadcrumb yolunu gösterecektir
4. THE Platform SHALL breadcrumb'ları hem görsel olarak sayfada hem de JSON-LD yapılandırılmış veri olarak sunacaktır

### Gereksinim 7: Robots.txt ve İndeksleme Kontrolü

**Kullanıcı Hikayesi:** Bir site yöneticisi olarak, arama motorlarının yalnızca değerli sayfaları indekslemesini ve crawl bütçesinin verimli kullanılmasını istiyorum.

#### Kabul Kriterleri

1. THE Sitemap_Controller SHALL robots.txt dosyasında sitemap URL'sine referans verecektir
2. THE Sitemap_Controller SHALL robots.txt dosyasında admin, API, auth ve yasal sayfaları Disallow olarak belirleyecektir
3. WHEN bir sayfa noindex olarak işaretlendiğinde, THE SEO_Middleware SHALL `<meta name="robots" content="noindex,nofollow">` etiketi ekleyecektir
4. THE SEO_Middleware SHALL sayfalama sayfaları (page > 1) için `<link rel="prev">` ve `<link rel="next">` etiketlerini ekleyecektir
5. THE Sitemap_Controller SHALL robots.txt dosyasında Crawl-delay direktifi ile bot trafiğini kontrol edecektir

### Gereksinim 8: Şehir ve İlçe Bazlı Sayfa İndeksleme

**Kullanıcı Hikayesi:** Bir kullanıcı olarak, şehir ve ilçe bazlı iş ilanı sayfalarını arama motorlarında bulabilmek istiyorum, böylece konumuma yakın iş fırsatlarına kolayca ulaşabilirim.

#### Kabul Kriterleri

1. WHEN bir şehir sayfası yüklendiğinde, THE SEO_Middleware SHALL "{Şehir} İş İlanları | Saatlik & Part-Time İş Fırsatları" formatında title etiketi oluşturacaktır
2. WHEN bir şehir+ilçe sayfası yüklendiğinde, THE SEO_Middleware SHALL "{İlçe}, {Şehir} İş İlanları | Saatlik & Part-Time İş Fırsatları" formatında title etiketi oluşturacaktır
3. THE Sitemap_Controller SHALL tüm 81 il için şehir sayfalarını sitemap'e ekleyecektir
4. THE Sitemap_Controller SHALL her şehrin tüm ilçeleri için şehir+ilçe sayfalarını sitemap-districts.xml'e ekleyecektir
5. WHEN bir şehir+ilçe sayfasında aktif ilan bulunmadığında, THE Platform SHALL "Bu bölgede şu an aktif ilan bulunmamaktadır" mesajını ve yakın bölgelerdeki ilanları gösterecektir

### Gereksinim 9: Dahili Bağlantı (Internal Linking) Stratejisi

**Kullanıcı Hikayesi:** Bir site yöneticisi olarak, sayfalar arası güçlü dahili bağlantılar oluşturmak istiyorum, böylece arama motorları site yapısını daha iyi anlar ve sayfa otoritesi dağılır.

#### Kabul Kriterleri

1. WHEN bir ilan detay sayfası görüntülendiğinde, THE Platform SHALL aynı şehirdeki diğer aktif ilanları "Benzer İlanlar" bölümünde listeleyecektir
2. WHEN bir şehir sayfası görüntülendiğinde, THE Platform SHALL o şehrin ilçelerini bağlantılı liste olarak gösterecektir
3. WHEN bir kategori sayfası görüntülendiğinde, THE Platform SHALL popüler şehirlerdeki aynı kategorideki ilanlara bağlantı verecektir
4. THE Platform SHALL footer bölümünde popüler şehir ve kategori sayfalarına bağlantılar içerecektir

### Gereksinim 10: Sayfa Performansı ve Teknik SEO

**Kullanıcı Hikayesi:** Bir site yöneticisi olarak, sayfaların hızlı yüklenmesini ve teknik SEO standartlarına uygun olmasını istiyorum, böylece arama motoru sıralamaları iyileşir.

#### Kabul Kriterleri

1. THE SEO_Middleware SHALL API verilerini cache'leyerek tekrarlayan isteklerde yanıt süresini azaltacaktır
2. THE Platform SHALL resimler için lazy loading ve uygun alt etiketleri kullanacaktır
3. THE Platform SHALL hreflang etiketi ile dil bilgisini belirtecektir
4. THE Platform SHALL her sayfada tek bir h1 etiketi kullanacaktır
5. IF bir sayfa 404 hatası döndürürse, THEN THE Platform SHALL özel 404 sayfası gösterecek ve kullanıcıyı ana sayfaya veya ilanlar sayfasına yönlendirecektir
