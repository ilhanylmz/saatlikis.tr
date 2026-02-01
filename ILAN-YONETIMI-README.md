# İlan Yönetimi Sistemi

Admin paneline eklenen kapsamlı iş ilanı yönetim sistemi.

## 🚀 Kurulum

### Otomatik Kurulum (Önerilen)

```bash
php setup-jobs.php
```

### Manuel Kurulum

```bash
# 1. Migration'ları çalıştır
php artisan migrate

# 2. Settings seeder'ı çalıştır
php artisan db:seed --class=JobSettingsSeeder
```

## 📋 Özellikler

### 1. İlan Yönetimi (`/admin/jobs`)
- ✅ İlanları listeleme, arama, filtreleme
- ✅ Durum yönetimi (aktif/pasif/beklemede)
- ✅ İlan oluşturma, düzenleme, silme
- ✅ İlan kopyalama
- ✅ Toplu işlemler
- ✅ İstatistik kartları
- ✅ Pagination

### 2. Veri Kaynağı Seçimi (`/admin/jobs/settings`)
- ✅ **Veritabanı**: Admin panelden oluşturulan ilanlar
- ✅ **Harici API**: Gerçek API'den veri çekme
- ✅ Otomatik senkronizasyon ayarları
- ✅ API bağlantı testi
- ✅ Senkronizasyon aralığı ayarı
- ✅ SSL sertifika bypass (development)

### 3. API Test Sayfası (`/admin/jobs/api-test`)
- ✅ API endpoint'ini test etme
- ✅ API yanıt yapısını analiz etme
- ✅ Veri alanlarını inceleme
- ✅ Örnek veri görüntüleme

### 4. İlan Editörü (`/admin/jobs/create` & `/admin/jobs/{id}/edit`)
- ✅ Sekmeli arayüz (Temel Bilgiler, Detaylar, Ayarlar)
- ✅ Şirket seçimi
- ✅ Lokasyon ve iş türü
- ✅ Maaş aralığı
- ✅ Gereksinimler ve yan haklar
- ✅ Öne çıkarılmış ilan
- ✅ Acil ilan işaretleme
- ✅ Son başvuru tarihi

## 🔧 Veritabanı Yapısı

### Yeni Eklenen Kolonlar

```sql
-- job_listings tablosuna eklenen kolonlar:
- status (varchar): active, inactive, pending
- type (varchar): full-time, part-time, contract, internship, remote
- location (varchar): Birleştirilmiş lokasyon
- salary_min (decimal): Minimum maaş
- salary_max (decimal): Maksimum maaş
- requirements (text): İş gereksinimleri
- is_featured (boolean): Öne çıkarılmış mı?
- expires_at (timestamp): Son başvuru tarihi
- external_id (varchar): API'den gelen ID

-- settings tablosu:
- id (bigint)
- key (varchar): Ayar anahtarı
- value (json): Ayar değeri
- description (varchar): Açıklama
- timestamps
```

## 🌐 API Entegrasyonu

### Endpoint
```
https://panel.saatlikis.tr/api/jobs
```

### Veri Akışı

1. **Veritabanı Modu** (Varsayılan)
   - Admin panelden oluşturulan ilanlar kullanılır
   - Gerçek zamanlı değişiklikler
   - Tam kontrol

2. **API Modu**
   - Gerçek API'den veri çekilir
   - 10 dakika cache'lenir
   - Otomatik senkronizasyon (opsiyonel)
   - Hata durumunda mock data'ya fallback

### API Yanıt Formatı

API'nin döndürmesi beklenen format:

```json
{
  "data": [
    {
      "id": 1,
      "title": "İş İlanı Başlığı",
      "description": "İş açıklaması",
      "hourly_rate": 250,
      "category": "warehouse",
      "city_name": "İstanbul",
      "district_name": "Kadıköy",
      "employer_name": "Şirket Adı",
      "employer_photo_url": "https://...",
      "work_date": "2024-01-30",
      "start_time": "09:00",
      "end_time": "17:00",
      "created_at": "2024-01-30T10:00:00Z",
      "employer_rating": 4.5,
      "employer_reviews_count": 150,
      "latitude": 40.9902,
      "longitude": 29.0205
    }
  ]
}
```

## 🔄 Otomatik Senkronizasyon

### Scheduler Kurulumu

Laravel scheduler'ı aktif etmek için cron job ekleyin:

```bash
* * * * * cd /path-to-your-project && php artisan schedule:run >> /dev/null 2>&1
```

### Senkronizasyon Ayarları

- **Aralık**: 5 dakika (varsayılan)
- **Çalışma Koşulu**: API modu aktif ve auto_sync açık
- **Duplicate Kontrolü**: external_id ile
- **Hata Yönetimi**: Log'lanır ve devam eder

## 📱 Ana Sayfa Entegrasyonu

### Öne Çıkan Fırsatlar

Ana sayfadaki "Öne Çıkan Fırsatlar" bölümü seçilen veri kaynağına göre dinamik olarak değişir:

- **Veritabanı**: Admin panelden oluşturulan ilanlar gösterilir
- **Harici API**: Gerçek API'den gelen ilanlar gösterilir

### İlanlar Sayfası

`/ilanlar` sayfası da aynı veri kaynağını kullanır:

- Filtreleme ve arama
- Kategori bazlı listeleme
- Lokasyon bazlı filtreleme
- Maaş aralığı filtreleme

## 🎯 Kullanım Senaryoları

### Senaryo 1: Veritabanı Modu (Önerilen)

```bash
1. Veritabanı modunda kalın (varsayılan)
2. Admin panelden ilanları oluşturun
3. Frontend'de görünümü kontrol edin
4. Örnek ilanlar için: php artisan db:seed --class=SampleJobsSeeder
```

### Senaryo 2: Canlı Ortam

```bash
1. /admin/jobs/api-test sayfasından API'yi test edin
2. /admin/jobs/settings sayfasından API moduna geçin
3. API endpoint ve key'i girin
4. Otomatik senkronizasyonu aktif edin
5. İlanlar otomatik olarak çekilir
```

### Senaryo 3: Örnek İlanlar Oluşturma

```bash
# Örnek şirketler ve ilanlar oluştur
php artisan db:seed --class=SampleJobsSeeder

# Cache'i temizle
php artisan cache:clear
```

## 🛠️ Sorun Giderme

### Migration Hataları

```bash
# Migration'ları sıfırla ve tekrar çalıştır
php artisan migrate:fresh --seed
```

### Settings Tablosu Bulunamadı

```bash
# Settings migration'ını çalıştır
php artisan migrate --path=database/migrations/2026_01_30_000002_create_settings_table.php
```

### API Bağlantı Hatası

1. `/admin/jobs/api-test` sayfasından API'yi test edin
2. Endpoint URL'ini kontrol edin
3. API key'in doğru olduğundan emin olun
4. Firewall/CORS ayarlarını kontrol edin

### Cache Temizleme

```bash
# Tüm cache'i temizle
php artisan cache:clear

# Sadece API cache'ini temizle
php artisan cache:forget api_jobs_data_*
```

## 📊 İstatistikler

Admin dashboard'da gösterilen istatistikler:

- Toplam ilan sayısı
- Aktif ilan sayısı
- Pasif ilan sayısı
- Bekleyen ilan sayısı

## 🔐 Güvenlik

- Admin paneline erişim kontrolü
- CSRF koruması
- SQL injection koruması
- XSS koruması
- Rate limiting (API istekleri için)

## 📝 Notlar

- Migration'lar çalıştırılmadan sistem mock data ile çalışır
- API hatası durumunda otomatik olarak mock data'ya geçer
- Tüm hatalar log'lanır (`storage/logs/laravel.log`)
- Cache süresi ayarlanabilir (varsayılan: 10 dakika)
- Varsayılan veri kaynağı: **Veritabanı**
- Örnek ilanlar için `SampleJobsSeeder` kullanılabilir

---

**Versiyon**: 1.1.0  
**Son Güncelleme**: 31 Ocak 2026  
**Durum**: ✅ Tamamlandı ve Test Edildi
