<?php

namespace App\Http\Controllers;

use App\Models\JobListing;
use App\Models\BlogPost;
use App\Models\Setting;
use App\Services\JobService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JobController extends Controller
{
    private JobService $jobService;

    public function __construct(JobService $jobService)
    {
        $this->jobService = $jobService;
    }

    // SEO slug → şehir adı mapping
    private const CITY_SLUGS = [
        'istanbul' => 'İstanbul', 'ankara' => 'Ankara', 'izmir' => 'İzmir',
        'bursa' => 'Bursa', 'antalya' => 'Antalya', 'adana' => 'Adana',
        'konya' => 'Konya', 'gaziantep' => 'Gaziantep', 'kocaeli' => 'Kocaeli',
        'mersin' => 'Mersin', 'diyarbakir' => 'Diyarbakır', 'eskisehir' => 'Eskişehir',
        'samsun' => 'Samsun', 'trabzon' => 'Trabzon', 'kayseri' => 'Kayseri',
        'denizli' => 'Denizli', 'sakarya' => 'Sakarya', 'manisa' => 'Manisa',
        'mugla' => 'Muğla', 'balikesir' => 'Balıkesir', 'hatay' => 'Hatay',
        'kahramanmaras' => 'Kahramanmaraş', 'van' => 'Van', 'malatya' => 'Malatya',
        'elazig' => 'Elazığ', 'sanliurfa' => 'Şanlıurfa', 'erzurum' => 'Erzurum',
        'tekirdag' => 'Tekirdağ', 'ordu' => 'Ordu', 'afyon' => 'Afyonkarahisar',
        'sivas' => 'Sivas', 'tokat' => 'Tokat', 'edirne' => 'Edirne',
        'isparta' => 'Isparta', 'bolu' => 'Bolu', 'duzce' => 'Düzce',
        'yalova' => 'Yalova', 'zonguldak' => 'Zonguldak', 'corum' => 'Çorum',
        'aksaray' => 'Aksaray', 'amasya' => 'Amasya', 'kirikkale' => 'Kırıkkale',
        'usak' => 'Uşak', 'kutahya' => 'Kütahya', 'rize' => 'Rize',
        'giresun' => 'Giresun', 'nevsehir' => 'Nevşehir', 'kastamonu' => 'Kastamonu',
        'batman' => 'Batman', 'mardin' => 'Mardin', 'siirt' => 'Siirt',
        'nigde' => 'Niğde', 'kirklareli' => 'Kırklareli', 'burdur' => 'Burdur',
        'karabuk' => 'Karabük', 'osmaniye' => 'Osmaniye', 'sinop' => 'Sinop',
        'adiyaman' => 'Adıyaman', 'bitlis' => 'Bitlis', 'mus' => 'Muş',
        'artvin' => 'Artvin', 'bilecik' => 'Bilecik', 'bartin' => 'Bartın',
        'agri' => 'Ağrı', 'kars' => 'Kars', 'igdir' => 'Iğdır',
        'ardahan' => 'Ardahan', 'hakkari' => 'Hakkari', 'sirnak' => 'Şırnak',
        'tunceli' => 'Tunceli', 'bayburt' => 'Bayburt', 'gumushane' => 'Gümüşhane',
        'kilis' => 'Kilis', 'bingol' => 'Bingöl', 'canakkale' => 'Çanakkale',
        'aydin' => 'Aydın', 'kirshehir' => 'Kırşehir', 'karaman' => 'Karaman',
        'cankiri' => 'Çankırı', 'yozgat' => 'Yozgat',
    ];

    // SEO slug → kategori mapping
    private const CATEGORY_SLUGS = [
        'restoran' => 'restaurant', 'depo-lojistik' => 'warehouse', 'kurye-dagitim' => 'delivery',
        'magaza-satis' => 'retail', 'etkinlik-fuar' => 'event', 'gida-mutfak' => 'food',
        'konaklama-turizm' => 'hospitality', 'ofis-yonetim' => 'office', 'temizlik' => 'cleaning',
        'insaat' => 'construction', 'egitim' => 'education', 'hizmet' => 'service',
        'teknoloji' => 'tech', 'saglik' => 'healthcare', 'pazarlama' => 'marketing',
    ];

    // Slug → Türkçe kategori label
    private const CATEGORY_LABELS = [
        'restoran' => 'Restoran & Cafe', 'depo-lojistik' => 'Depo & Lojistik',
        'kurye-dagitim' => 'Kurye & Dağıtım', 'magaza-satis' => 'Mağaza & Satış',
        'etkinlik-fuar' => 'Etkinlik & Fuar', 'gida-mutfak' => 'Gıda & Mutfak',
        'konaklama-turizm' => 'Konaklama & Turizm', 'ofis-yonetim' => 'Ofis & Yönetim',
        'temizlik' => 'Temizlik', 'insaat' => 'İnşaat', 'egitim' => 'Eğitim',
        'hizmet' => 'Hizmet', 'teknoloji' => 'Teknoloji', 'saglik' => 'Sağlık',
        'pazarlama' => 'Pazarlama',
    ];

    public static function getAllCitySlugs(): array
    {
        return self::CITY_SLUGS;
    }

    public function getDistrictsPublic(string $city): array
    {
        return $this->getDistrictsByCity($city);
    }

    public static function cityFromSlug(string $slug): ?string
    {
        return self::CITY_SLUGS[$slug] ?? null;
    }

    public static function cityToSlug(string $city): string
    {
        $flipped = array_flip(self::CITY_SLUGS);
        return $flipped[$city] ?? \Illuminate\Support\Str::slug($city);
    }

    public static function categoryFromSlug(string $slug): ?string
    {
        return self::CATEGORY_SLUGS[$slug] ?? null;
    }

    public static function categoryToSlug(string $category): ?string
    {
        $flipped = array_flip(self::CATEGORY_SLUGS);
        return $flipped[$category] ?? null;
    }

    public static function districtToSlug(string $district): string
    {
        return \Illuminate\Support\Str::slug($district);
    }

    public static function districtFromSlug(string $slug, string $city): ?string
    {
        $controller = app(self::class);
        $districts = $controller->getDistrictsByCity($city);
        foreach ($districts as $district) {
            if (\Illuminate\Support\Str::slug($district) === $slug) {
                return $district;
            }
        }
        return null;
    }

    public function indexByCity(Request $request, string $citySlug)
    {
        $city = self::cityFromSlug($citySlug);
        if (!$city) {
            abort(404);
        }
        $request->merge(['city' => $city]);
        return $this->index($request);
    }

    public function indexByCityAndDistrict(Request $request, string $citySlug, string $districtSlug)
    {
        $city = self::cityFromSlug($citySlug);
        if (!$city) {
            abort(404);
        }
        $district = self::districtFromSlug($districtSlug, $city);
        // Even if district not found in our list, still try to use it (API may have it)
        if (!$district) {
            $district = mb_convert_case(str_replace('-', ' ', $districtSlug), MB_CASE_TITLE, 'UTF-8');
        }
        $request->merge(['city' => $city, 'district' => $district]);
        return $this->index($request);
    }

    public function indexByCategory(Request $request, string $categorySlug)
    {
        $category = self::categoryFromSlug($categorySlug);
        if (!$category) {
            abort(404);
        }
        $request->merge(['category' => $category]);
        return $this->index($request);
    }

    public function indexByCityAndCategory(Request $request, string $citySlug, string $categorySlug)
    {
        $city = self::cityFromSlug($citySlug);
        $category = self::categoryFromSlug($categorySlug);
        if (!$city || !$category) {
            abort(404);
        }
        $request->merge(['city' => $city, 'category' => $category]);
        return $this->index($request);
    }

    public function indexByPosition(Request $request, string $positionSlug)
    {
        $position = str_replace('-', ' ', $positionSlug);
        $position = mb_convert_case($position, MB_CASE_TITLE, 'UTF-8');
        $request->merge(['search' => $position]);
        return $this->index($request);
    }

    /**
     * SEO-friendly ilan detay URL'si: /ilanlar/{brandSlug}/{titleSlug}
     * titleSlug sonundaki -ID kısmından job ID çıkarılır
     */
    public function showBySlug(Request $request, string $brandSlug, string $titleSlug)
    {
        // Slug'ın sonundaki -ID kısmını çıkar
        if (preg_match('/-(\d+)$/', $titleSlug, $matches)) {
            $jobId = $matches[1];

            // Süresi dolmuş ilan kontrolü
            try {
                $apiData = $this->getJobsData();
                if ($apiData && !empty($apiData['data'])) {
                    $allJobs = collect($apiData['data']);
                    $job = $allJobs->firstWhere('id', (int)$jobId);

                    if ($job) {
                        $isExpired = $this->isJobExpired($job);
                        if ($isExpired) {
                            $request->merge(['selected' => $jobId]);
                            // Benzer ilanları bul (aynı şehir veya kategori, max 6)
                            $similarJobs = $allJobs->filter(function ($j) use ($job) {
                                if (($j['id'] ?? 0) == ($job['id'] ?? 0)) return false;
                                if ($this->isJobExpired($j)) return false;
                                $sameCity = ($j['city_name'] ?? '') === ($job['city_name'] ?? '');
                                $sameCat = ($j['category'] ?? '') === ($job['category'] ?? '');
                                return $sameCity || $sameCat;
                            })->take(6)->map(fn($j) => $this->mapJobData($j))->values()->all();

                            // Normal index render + expired props
                            $response = $this->index($request);
                            if ($response instanceof \Inertia\Response) {
                                $response->with([
                                    'isExpired' => true,
                                    'expiredMessage' => 'Bu ilanın süresi dolmuştur. Aşağıdaki benzer ilanları inceleyebilirsiniz.',
                                    'similarJobs' => $similarJobs,
                                ]);
                            }
                            return $response;
                        }
                    }
                }
            } catch (\Exception $e) {
                // Hata durumunda normal akışa devam et
            }

            $request->merge(['selected' => $jobId]);
            return $this->index($request);
        }
        abort(404);
    }

    /**
     * İlanın süresi dolmuş mu kontrol et
     */
    private function isJobExpired(array $job): bool
    {
        $status = $job['status'] ?? null;
        if ($status && in_array(strtolower($status), ['expired', 'inactive', 'closed'])) {
            return true;
        }

        $expiresAt = $job['expires_at'] ?? null;
        if ($expiresAt) {
            try {
                return \Carbon\Carbon::parse($expiresAt)->isPast();
            } catch (\Exception $e) {
                return false;
            }
        }

        return false;
    }

    private function translateCategory($category)
    {
        return $this->jobService->translateCategory($category);
    }

    private function getJobsData()
    {
        return $this->jobService->getJobsData();
    }

    private function parseLocationFromAddress(&$job)
    {
        $this->jobService->parseLocationFromAddress($job);
    }

    private function mapJobData($job)
    {
        return $this->jobService->mapJobData($job);
    }

    private function getAllTurkeyCities(): array
    {
        return [
            "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara", "Antalya",
            "Ardahan", "Artvin", "Aydın", "Balıkesir", "Bartın", "Batman", "Bayburt", "Bilecik",
            "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa", "Çanakkale", "Çankırı", "Çorum",
            "Denizli", "Diyarbakır", "Düzce", "Edirne", "Elazığ", "Erzincan", "Erzurum", "Eskişehir",
            "Gaziantep", "Giresun", "Gümüşhane", "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul",
            "İzmir", "Kahramanmaraş", "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kırıkkale",
            "Kırklareli", "Kırşehir", "Kilis", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa",
            "Mardin", "Mersin", "Muğla", "Muş", "Nevşehir", "Niğde", "Ordu", "Osmaniye",
            "Rize", "Sakarya", "Samsun", "Siirt", "Sinop", "Sivas", "Şanlıurfa", "Şırnak",
            "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat", "Zonguldak"
        ];
    }

    /**
     * Türkçe karakterleri ASCII'ye normalize eder (karşılaştırma için)
     */
    private function normalizeTurkish(string $str): string
    {
        $str = mb_strtolower(trim($str), 'UTF-8');
        $map = [
            'ı' => 'i', 'İ' => 'i', 'ş' => 's', 'Ş' => 's',
            'ç' => 'c', 'Ç' => 'c', 'ğ' => 'g', 'Ğ' => 'g',
            'ü' => 'u', 'Ü' => 'u', 'ö' => 'o', 'Ö' => 'o',
            'â' => 'a', 'î' => 'i', 'û' => 'u',
        ];
        return strtr($str, $map);
    }

    /**
     * API'den gelen şehir adını doğru Türkçe karşılığına eşleştirir.
     * Örn: "Izmir" → "İzmir", "Istanbul" → "İstanbul"
     */
    private function matchCityName(string $apiCity): ?string
    {
        $normalizedApi = $this->normalizeTurkish($apiCity);
        foreach ($this->getAllTurkeyCities() as $city) {
            if ($this->normalizeTurkish($city) === $normalizedApi) {
                return $city;
            }
        }
        return null;
    }

    /**
     * API'den gelen ilçe adını doğru Türkçe karşılığına eşleştirir.
     */
    private function matchDistrictName(string $apiDistrict, string $city): ?string
    {
        $normalizedApi = $this->normalizeTurkish($apiDistrict);
        foreach ($this->getDistrictsByCity($city) as $district) {
            if ($this->normalizeTurkish($district) === $normalizedApi) {
                return $district;
            }
        }
        return null;
    }

    /**
     * Bir şehre yakın şehirleri döndür (coğrafi yakınlık)
     */
    private function getNearbyCities(string $city): array
    {
        $nearbyMap = [
            'İstanbul' => ['Kocaeli', 'Tekirdağ', 'Yalova', 'Bursa'],
            'Ankara' => ['Kırıkkale', 'Çankırı', 'Kırşehir', 'Aksaray', 'Konya'],
            'İzmir' => ['Manisa', 'Aydın', 'Balıkesir', 'Denizli'],
            'Bursa' => ['İstanbul', 'Kocaeli', 'Balıkesir', 'Bilecik'],
            'Antalya' => ['Isparta', 'Burdur', 'Muğla'],
            'Adana' => ['Mersin', 'Osmaniye', 'Hatay'],
            'Konya' => ['Ankara', 'Karaman', 'Aksaray'],
            'Gaziantep' => ['Şanlıurfa', 'Kilis', 'Adıyaman'],
            'Kocaeli' => ['İstanbul', 'Sakarya', 'Bursa'],
            'Mersin' => ['Adana', 'Konya', 'Karaman'],
        ];

        return $nearbyMap[$city] ?? [];
    }

    private function getDistrictsByCity(string $city): array
    {
        $districts = [
            "İstanbul" => ["Adalar","Arnavutköy","Ataşehir","Avcılar","Bağcılar","Bahçelievler","Bakırköy","Başakşehir","Bayrampaşa","Beşiktaş","Beykoz","Beylikdüzü","Beyoğlu","Büyükçekmece","Çatalca","Çekmeköy","Esenler","Esenyurt","Eyüpsultan","Fatih","Gaziosmanpaşa","Güngören","Kadıköy","Kağıthane","Kartal","Küçükçekmece","Maltepe","Pendik","Sancaktepe","Sarıyer","Silivri","Sultanbeyli","Sultangazi","Şile","Şişli","Tuzla","Ümraniye","Üsküdar","Zeytinburnu"],
            "Ankara" => ["Akyurt","Altındağ","Ayaş","Bala","Beypazarı","Çamlıdere","Çankaya","Çubuk","Elmadağ","Etimesgut","Evren","Gölbaşı","Güdül","Haymana","Kalecik","Kazan","Keçiören","Kızılcahamam","Mamak","Nallıhan","Polatlı","Pursaklar","Sincan","Şereflikoçhisar","Yenimahalle"],
            "İzmir" => ["Aliağa","Balçova","Bayındır","Bayraklı","Bergama","Beydağ","Bornova","Buca","Çeşme","Çiğli","Dikili","Foça","Gaziemir","Güzelbahçe","Karabağlar","Karaburun","Karşıyaka","Kemalpaşa","Kınık","Kiraz","Konak","Menderes","Menemen","Narlıdere","Ödemiş","Seferihisar","Selçuk","Tire","Torbalı","Urla"],
            "Bursa" => ["Büyükorhan","Gemlik","Gürsu","Harmancık","İnegöl","İznik","Karacabey","Keles","Kestel","Mudanya","Mustafakemalpaşa","Nilüfer","Orhaneli","Orhangazi","Osmangazi","Yenişehir","Yıldırım"],
            "Antalya" => ["Akseki","Aksu","Alanya","Demre","Döşemealtı","Elmalı","Finike","Gazipaşa","Gündoğmuş","İbradı","Kaş","Kemer","Kepez","Konyaaltı","Korkuteli","Kumluca","Manavgat","Muratpaşa","Serik"],
            "Adana" => ["Aladağ","Ceyhan","Çukurova","Feke","İmamoğlu","Karaisalı","Karataş","Kozan","Pozantı","Saimbeyli","Sarıçam","Seyhan","Tufanbeyli","Yumurtalık","Yüreğir"],
            "Konya" => ["Ahırlı","Akören","Akşehir","Altınekin","Beyşehir","Bozkır","Cihanbeyli","Çeltik","Çumra","Derbent","Derebucak","Doğanhisar","Emirgazi","Ereğli","Güneysınır","Hadim","Halkapınar","Hüyük","Ilgın","Kadınhanı","Karapınar","Karatay","Kulu","Meram","Sarayönü","Selçuklu","Seydişehir","Taşkent","Tuzlukçu","Yalıhüyük","Yunak"],
            "Gaziantep" => ["Araban","İslahiye","Karkamış","Nizip","Nurdağı","Oğuzeli","Şahinbey","Şehitkamil","Yavuzeli"],
            "Kocaeli" => ["Başiskele","Çayırova","Darıca","Derince","Dilovası","Gebze","Gölcük","İzmit","Kandıra","Karamürsel","Kartepe","Körfez"],
            "Mersin" => ["Akdeniz","Anamur","Aydıncık","Bozyazı","Çamlıyayla","Erdemli","Gülnar","Mezitli","Mut","Silifke","Tarsus","Toroslar","Yenişehir"],
            "Diyarbakır" => ["Bağlar","Bismil","Çermik","Çınar","Çüngüş","Dicle","Eğil","Ergani","Hani","Hazro","Kayapınar","Kocaköy","Kulp","Lice","Silvan","Sur","Yenişehir"],
            "Eskişehir" => ["Alpu","Beylikova","Çifteler","Günyüzü","Han","İnönü","Mahmudiye","Mihalgazi","Mihalıççık","Odunpazarı","Sarıcakaya","Seyitgazi","Sivrihisar","Tepebaşı"],
            "Samsun" => ["Alaçam","Asarcık","Atakum","Ayvacık","Bafra","Canik","Çarşamba","Havza","İlkadım","Kavak","Ladik","Salıpazarı","Tekkeköy","Terme","Vezirköprü","Yakakent"],
            "Trabzon" => ["Akçaabat","Araklı","Arsin","Beşikdüzü","Çarşıbaşı","Çaykara","Dernekpazarı","Düzköy","Hayrat","Köprübaşı","Maçka","Of","Ortahisar","Sürmene","Şalpazarı","Tonya","Vakfıkebir","Yomra"],
            "Kayseri" => ["Akkışla","Bünyan","Develi","Felahiye","Hacılar","İncesu","Kocasinan","Melikgazi","Özvatan","Pınarbaşı","Sarıoğlan","Sarız","Talas","Tomarza","Yahyalı","Yeşilhisar"],
            "Denizli" => ["Acıpayam","Babadağ","Baklan","Bekilli","Beyağaç","Bozkurt","Buldan","Çal","Çameli","Çardak","Çivril","Güney","Honaz","Kale","Merkezefendi","Pamukkale","Sarayköy","Serinhisar","Tavas"],
            "Sakarya" => ["Adapazarı","Akyazı","Arifiye","Erenler","Ferizli","Geyve","Hendek","Karapürçek","Karasu","Kaynarca","Kocaali","Pamukova","Sapanca","Serdivan","Söğütlü","Taraklı"],
            "Manisa" => ["Ahmetli","Akhisar","Alaşehir","Demirci","Gölmarmara","Gördes","Kırkağaç","Köprübaşı","Kula","Salihli","Sarıgöl","Saruhanlı","Selendi","Soma","Şehzadeler","Turgutlu","Yunusemre"],
            "Muğla" => ["Bodrum","Dalaman","Datça","Fethiye","Kavaklıdere","Köyceğiz","Marmaris","Menteşe","Milas","Ortaca","Seydikemer","Ula","Yatağan"],
            "Balıkesir" => ["Altıeylül","Ayvalık","Balya","Bandırma","Bigadiç","Burhaniye","Dursunbey","Edremit","Erdek","Gömeç","Gönen","Havran","İvrindi","Karesi","Kepsut","Manyas","Marmara","Savaştepe","Sındırgı","Susurluk"],
            "Hatay" => ["Altınözü","Antakya","Arsuz","Belen","Defne","Dörtyol","Erzin","Hassa","İskenderun","Kırıkhan","Kumlu","Payas","Reyhanlı","Samandağ","Yayladağı"],
            "Tekirdağ" => ["Çerkezköy","Çorlu","Ergene","Hayrabolu","Kapaklı","Malkara","Marmaraereğlisi","Muratlı","Saray","Süleymanpaşa","Şarköy"],
            "Aydın" => ["Bozdoğan","Buharkent","Çine","Didim","Efeler","Germencik","İncirliova","Karacasu","Karpuzlu","Koçarlı","Köşk","Kuşadası","Kuyucak","Nazilli","Söke","Sultanhisar","Yenipazar"],
            "Kahramanmaraş" => ["Afşin","Andırın","Çağlayancerit","Dulkadiroğlu","Ekinözü","Elbistan","Göksun","Nurhak","Onikişubat","Pazarcık","Türkoğlu"],
            "Şanlıurfa" => ["Akçakale","Birecik","Bozova","Ceylanpınar","Eyyübiye","Halfeti","Haliliye","Harran","Hilvan","Karaköprü","Siverek","Suruç","Viranşehir"],
            "Van" => ["Bahçesaray","Başkale","Çaldıran","Çatak","Edremit","Erciş","Gevaş","Gürpınar","İpekyolu","Muradiye","Özalp","Saray","Tuşba"],
            "Malatya" => ["Akçadağ","Arapgir","Arguvan","Battalgazi","Darende","Doğanşehir","Doğanyol","Hekimhan","Kale","Kuluncak","Pütürge","Yazıhan","Yeşilyurt"],
            "Elazığ" => ["Ağın","Alacakaya","Arıcak","Baskil","Karakoçan","Keban","Kovancılar","Maden","Palu","Sivrice","Merkez"],
        ];
        return $districts[$city] ?? [];
    }

    public function home()
    {
        $apiData = $this->getJobsData();
        $featuredJobs = collect([]);
        $categories = collect([]);

        \Illuminate\Support\Facades\Log::info('Home - Total jobs from API', ['count' => isset($apiData['data']) ? count($apiData['data']) : 0]);

        if ($apiData && !empty($apiData['data'])) {
            $allJobs = collect($apiData['data']);
            $featuredJobs = $allJobs->sortByDesc('created_at')->take(100)->map(fn($job) => $this->mapJobData($job));
            
            \Illuminate\Support\Facades\Log::info('Home - Featured jobs after processing', ['count' => $featuredJobs->count()]);
            
            $categories = $allJobs->groupBy('category')->map(function ($jobs, $name) {
                return [
                    'original_name' => $name,
                    'name' => $this->translateCategory($name),
                    'count' => number_format($jobs->count()),
                    'value' => $name,
                ];
            })->values();
        }

        $homeStaticData = \Illuminate\Support\Facades\Cache::remember('home_static_data', 300, function () {
            $defaultHero = [
                'title' => 'Acil <span class="text-[#FF5A3C]">personel</span> mi lazım?<br/>Yeni işverenlere özel <span class="text-[#FF5A3C]">ilk ilan</span> ücretsiz',
                'subtitle' => 'İhtiyacın olan gün ve saat için ilan oluştur, yakın adaylardan başvuru al.',
                'button_primary' => 'Hemen İş Bul',
                'button_secondary' => 'İlan Ver',
                'stats' => [
                    ['label' => 'Aktif İlan', 'value' => '2.500+'],
                    ['label' => 'Kayıtlı Aday', 'value' => '10.000+']
                ]
            ];
            $defaultCta = [
                'title' => 'İşletmenizi Büyütmeye Hazır mısınız?',
                'subtitle' => 'En iyi adaylara saniyeler içinde ulaşın.',
                'button_text' => 'Ücretsiz İlan Ver'
            ];

            $homeData = ['hero' => $defaultHero, 'cta' => $defaultCta];
            try {
                $pageContents = \App\Models\PageContent::where('page_key', 'home')->get()->keyBy('section_key');
                if (isset($pageContents['hero']) && $pageContents['hero']->content) {
                    $homeData['hero'] = $pageContents['hero']->content;
                }
                if (isset($pageContents['cta']) && $pageContents['cta']->content) {
                    $homeData['cta'] = $pageContents['cta']->content;
                }
            } catch (\Exception $e) {
                // page_contents tablosu yoksa default değerleri kullan
            }

            $latestPosts = [];
            $faqs = [];
            try {
                $latestPosts = BlogPost::published()->latest('published_at')->take(3)->get();
            } catch (\Exception $e) {}
            try {
                $faqs = \App\Models\Faq::active()->ordered()->get();
            } catch (\Exception $e) {}
            return compact('homeData', 'latestPosts', 'faqs');
        });

        return Inertia::render('Welcome', [
            'pageData' => $homeStaticData['homeData'],
            'featuredJobs' => $featuredJobs->values()->all(),
            'categories' => $categories->all(),
            'latestPosts' => $homeStaticData['latestPosts'],
            'faqs' => $homeStaticData['faqs'],
            'canLogin' => \Illuminate\Support\Facades\Route::has('login'),
            'canRegister' => \Illuminate\Support\Facades\Route::has('register'),
        ]);
    }

    public function index(Request $request)
    {
        // Eski ?selected=ID URL'lerini yeni SEO-friendly URL'ye 301 redirect et
        if ($request->has('selected') && !$request->header('X-Inertia') && $request->isMethod('GET')) {
            $selectedId = $request->query('selected');
            if ($selectedId && is_numeric($selectedId)) {
                try {
                    $apiData = $this->getJobsData();
                    if ($apiData && !empty($apiData['data'])) {
                        $job = collect($apiData['data'])->firstWhere('id', (int)$selectedId);
                        if ($job) {
                            $brandSlug = \Illuminate\Support\Str::slug($job['employer_brand_name'] ?? $job['employer_name'] ?? 'firma') ?: 'firma';
                            $titleSlug = \Illuminate\Support\Str::slug($job['title'] ?? 'ilan') ?: 'ilan';
                            return redirect("/ilanlar/{$brandSlug}/{$titleSlug}-{$selectedId}", 301);
                        }
                    }
                } catch (\Exception $e) {}
            }
        }

        try {
            $apiData = $this->getJobsData();
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('index getJobsData error: ' . $e->getMessage());
            $apiData = ['data' => []];
        }

        \Illuminate\Support\Facades\Log::info('Index - Total jobs from API', ['count' => isset($apiData['data']) ? count($apiData['data']) : 0]);

        $jobsData = collect([]);
        $availableCategories = [];
        $availableCities = [];
        $availableDistricts = [];
        
        if ($apiData && !empty($apiData['data'])) {
            $jobsData = collect($apiData['data']);
            
            $availableCategories = $jobsData->pluck('category')->unique()->filter()->values()->map(function($cat) {
                return [
                    'label' => $this->translateCategory($cat),
                    'value' => $cat
                ];
            })->all();
            
            $citiesFromApi = $jobsData->pluck('city_name')->unique()->filter()->values()->all();
            // API'den gelen şehir adlarını normalize ederek doğru Türkçe karşılıklarına eşleştir
            $citiesWithJobs = [];
            foreach ($citiesFromApi as $apiCity) {
                $matched = $this->matchCityName($apiCity);
                if ($matched) {
                    $citiesWithJobs[] = $matched;
                } else {
                    $citiesWithJobs[] = $apiCity; // Eşleşme yoksa orijinali kullan
                }
            }
            $citiesWithJobs = array_unique($citiesWithJobs);
            
            $allCities = $this->getAllTurkeyCities();
            $availableCities = collect($allCities)->map(function($city) use ($citiesWithJobs) {
                return [
                    'label' => $city,
                    'value' => $city,
                    'hasJobs' => in_array($city, $citiesWithJobs),
                    'disabled' => !in_array($city, $citiesWithJobs)
                ];
            })->sortByDesc('hasJobs')->values()->all();

            $cityParam = $request->input('city') ?: $request->input('loc');
            if ($cityParam && $cityParam !== 'null' && $cityParam !== 'undefined') {
                $districtsFromApi = $jobsData->filter(function($job) use ($cityParam) {
                    // Şehir karşılaştırmasını normalize ederek yap
                    return $this->normalizeTurkish($job['city_name'] ?? '') === $this->normalizeTurkish($cityParam);
                })->pluck('district_name')->unique()->filter()->values()->all();
                
                // API'den gelen ilçe adlarını normalize ederek doğru Türkçe karşılıklarına eşleştir
                $districtsWithJobs = [];
                foreach ($districtsFromApi as $apiDistrict) {
                    $matched = $this->matchDistrictName($apiDistrict, $cityParam);
                    if ($matched) {
                        $districtsWithJobs[] = $matched;
                    } else {
                        $districtsWithJobs[] = $apiDistrict;
                    }
                }
                $districtsWithJobs = array_unique($districtsWithJobs);
                
                $allDistricts = $this->getDistrictsByCity($cityParam);
                
                // Eğer ilçe listemizde bu şehir yoksa, API'den gelen ilçeleri doğrudan kullan
                if (empty($allDistricts) && !empty($districtsWithJobs)) {
                    $availableDistricts = collect($districtsWithJobs)->sort()->map(function($district) {
                        return [
                            'label' => $district,
                            'value' => $district,
                            'hasJobs' => true,
                            'disabled' => false
                        ];
                    })->values()->all();
                } else {
                    $availableDistricts = collect($allDistricts)->map(function($district) use ($districtsWithJobs) {
                        return [
                            'label' => $district,
                            'value' => $district,
                            'hasJobs' => in_array($district, $districtsWithJobs),
                            'disabled' => !in_array($district, $districtsWithJobs)
                        ];
                    })->sortByDesc('hasJobs')->values()->all();
                    
                    // API'de olup listemizde olmayan ilçeleri de ekle
                    $knownDistricts = collect($allDistricts)->map(fn($d) => $this->normalizeTurkish($d))->all();
                    foreach ($districtsWithJobs as $apiDistrict) {
                        if (!in_array($this->normalizeTurkish($apiDistrict), $knownDistricts)) {
                            $availableDistricts[] = [
                                'label' => $apiDistrict,
                                'value' => $apiDistrict,
                                'hasJobs' => true,
                                'disabled' => false
                            ];
                        }
                    }
                }
            }

            $searchTerm = $request->input('search') ?: $request->input('q');
            if ($searchTerm === 'null' || $searchTerm === 'undefined') $searchTerm = null;
            if ($searchTerm) {
                $search = $this->normalizeTurkish($searchTerm);
                $jobsData = $jobsData->filter(function($job) use ($search) {
                    return str_contains($this->normalizeTurkish($job['title'] ?? ''), $search) || str_contains($this->normalizeTurkish($job['employer_name'] ?? ''), $search);
                });
            }
            
            $cityParam = $request->input('city') ?: $request->input('loc');
            if ($cityParam === 'null' || $cityParam === 'undefined') $cityParam = null;
            if ($cityParam) {
                $normalizedCityParam = $this->normalizeTurkish($cityParam);
                $jobsData = $jobsData->filter(fn($job) => $this->normalizeTurkish($job['city_name'] ?? '') === $normalizedCityParam);
            }

            if ($request->filled('district') && $request->district !== 'null') {
                $district = $request->district;
                $normalizedDistrict = $this->normalizeTurkish($district);
                $jobsData = $jobsData->filter(fn($job) => $this->normalizeTurkish($job['district_name'] ?? '') === $normalizedDistrict);
            }

            if ($request->filled('category') && $request->category !== 'null') {
                $category = $request->category;
                $jobsData = $jobsData->filter(fn($job) => ($job['category'] ?? '') == $category);
            }

            if ($request->filled('urgent')) {
                $jobsData = $jobsData->filter(fn($job) => ($job['id'] ?? 0) % 5 === 0);
            }

            if ($request->filled('wage')) {
                $minWage = (int)$request->wage;
                $jobsData = $jobsData->filter(fn($job) => ($job['hourly_rate'] ?? 0) >= $minWage);
            }

            $jobsData = $jobsData->map(function($job) {
                try {
                    return $this->mapJobData($job);
                } catch (\Exception $e) {
                    \Illuminate\Support\Facades\Log::error('mapJobData error: ' . $e->getMessage(), ['job_id' => $job['id'] ?? 'unknown']);
                    return null;
                }
            })->filter()->values();

            $sort = $request->input('sort', 'latest');
            switch ($sort) {
                case 'oldest':
                    $jobsData = $jobsData->sortBy('created_at');
                    break;
                case 'wage_desc':
                    $jobsData = $jobsData->sortByDesc('hourly_wage');
                    break;
                case 'wage_asc':
                    $jobsData = $jobsData->sortBy('hourly_wage');
                    break;
                case 'latest':
                default:
                    $jobsData = $jobsData->sortByDesc('created_at');
                    break;
            }
        }

        $perPage = 30;
        $currentPage = (int)$request->input('page', 1);
        $selectedJobId = $request->input('selected');
        
        if ($selectedJobId && $apiData && !empty($apiData['data'])) {
            $allJobs = collect($apiData['data']);
            $selectedJobData = $allJobs->firstWhere('id', (int)$selectedJobId);
            if ($selectedJobData) {
                try {
                    $selectedJob = $this->mapJobData($selectedJobData);
                    $isInResults = $jobsData->contains('id', (int)$selectedJobId);
                    if (!$isInResults) {
                        $jobsData = collect([$selectedJob])->merge($jobsData);
                    }
                } catch (\Exception $e) {}
            }
        }
        
        $total = $jobsData->count();
        $lastPage = max(1, (int)ceil($total / $perPage));
        $currentPage = max(1, min($currentPage, $lastPage));
        $pagedData = $jobsData->values()->slice(($currentPage - 1) * $perPage, $perPage)->values()->all();

        $links = [];
        $links[] = [
            'url' => $currentPage > 1 ? route('jobs.index', array_merge($request->query(), ['page' => $currentPage - 1])) : null,
            'label' => '&laquo; Önceki',
            'active' => false
        ];

        for ($i = 1; $i <= $lastPage; $i++) {
            if ($lastPage > 7) {
                if ($i == 1 || $i == $lastPage || ($i >= $currentPage - 1 && $i <= $currentPage + 1)) {
                    $links[] = [
                        'url' => route('jobs.index', array_merge($request->query(), ['page' => $i])),
                        'label' => (string)$i,
                        'active' => $currentPage === $i
                    ];
                } elseif ($i == 2 && $currentPage > 3) {
                    $links[] = ['url' => null, 'label' => '...', 'active' => false];
                } elseif ($i == $lastPage - 1 && $currentPage < $lastPage - 2) {
                    $links[] = ['url' => null, 'label' => '...', 'active' => false];
                }
            } else {
                $links[] = [
                    'url' => route('jobs.index', array_merge($request->query(), ['page' => $i])),
                    'label' => (string)$i,
                    'active' => $currentPage === $i
                ];
            }
        }

        $links[] = [
            'url' => $currentPage < $lastPage ? route('jobs.index', array_merge($request->query(), ['page' => $currentPage + 1])) : null,
            'label' => 'Sonraki &raquo;',
            'active' => false
        ];

        $listingsData = ['hero' => [
            'title' => 'Size En Uygun İşi Keşfedin',
            'subtitle' => 'Binlerce saatlik ve part-time iş ilanı arasından filtrelerinizi kullanın.'
        ]];
        try {
            $pageContents = \App\Models\PageContent::where('page_key', 'listings')->get()->keyBy('section_key');
            if (isset($pageContents['hero']) && $pageContents['hero']->content) {
                $listingsData['hero'] = $pageContents['hero']->content;
            }
        } catch (\Exception $e) {}

        return Inertia::render('Listings', [
            'pageData' => $listingsData,
            'jobs' => [
                'data' => $pagedData,
                'total' => $total,
                'current_page' => $currentPage,
                'last_page' => $lastPage,
                'links' => $links,
            ],
            'filters' => collect($request->only(['search', 'city', 'district', 'category', 'wage', 'urgent', 'sort', 'selected']))
                ->filter(fn($v) => $v !== null && $v !== '' && $v !== 'null' && $v !== 'undefined')
                ->all(),
            'availableCategories' => $availableCategories,
            'availableCities' => $availableCities,
            'availableDistricts' => $availableDistricts,
        ]);

        return Inertia::render('Listings', [
            'pageData' => $listingsData,
            'jobs' => [
                'data' => $pagedData,
                'total' => $total,
                'current_page' => $currentPage,
                'last_page' => $lastPage,
                'links' => $links,
            ],
            'filters' => collect($request->only(['search', 'city', 'district', 'category', 'wage', 'urgent', 'sort', 'selected']))
                ->filter(fn($v) => $v !== null && $v !== '' && $v !== 'null' && $v !== 'undefined')
                ->all(),
            'availableCategories' => $availableCategories,
            'availableCities' => $availableCities,
            'availableDistricts' => $availableDistricts,
        ]);
    }

    public function legalPage($slug)
    {
        $pageKey = $slug; 
        $content = \App\Models\PageContent::where('page_key', $pageKey)->where('section_key', 'content')->first();
        
        $defaults = [
            'legal-terms' => [
                'title' => 'Kullanım Koşulları',
                'body' => "Platformumuzu kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız..."
            ],
            'privacy-policy' => [
                'title' => 'Gizlilik Politikası',
                'body' => "Verilerinizin güvenliği bizim için önemlidir..."
            ]
        ];

        $pageData = $content ? $content->content : ($defaults[$pageKey] ?? ['title' => 'Sayfa Bulunamadı', 'body' => 'İçerik henüz eklenmemiş.']);

        return Inertia::render('LegalPage', [
            'pageData' => $pageData
        ]);
    }
}
