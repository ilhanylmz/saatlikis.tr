<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

/**
 * Sektör listesi panelden (panel.saatlikis.tr/api/categories) okunur; sektörler
 * adminden yönetildiği için sitede sabit liste tutulmaz.
 *
 * - 1 saat önbellekte tutulur. Panel cevap vermezse son başarılı liste
 *   (süresiz saklanan kopya) kullanılır; o da yoksa eski sabit listeye düşer.
 * - Sayfa adresi sektör adından üretilir: "Yiyecek ve İçecek" → yiyecek-ve-icecek
 *   (/yiyecek-ve-icecek-ilanlari). Eski adresler LEGACY_URLS ile yeni sayfaya
 *   kalıcı yönlendirilir.
 */
class SectorService
{
    private const CACHE_KEY = 'panel_sectors';
    private const LAST_GOOD_KEY = 'panel_sectors_last_good';

    /** Eski site adresi => sektör kodu (null: karşılığı yok, genel listeye gider). */
    public const LEGACY_URLS = [
        'restoran' => 'restaurant', 'depo-lojistik' => 'warehouse', 'kurye-dagitim' => 'delivery',
        'magaza-satis' => 'retail', 'etkinlik-fuar' => 'event', 'gida-mutfak' => 'food_production',
        'konaklama-turizm' => 'hotel', 'ofis-yonetim' => 'office', 'temizlik' => 'cleaning',
        'insaat' => 'construction', 'egitim' => 'education', 'hizmet' => null,
        'teknoloji' => 'it', 'saglik' => 'health', 'pazarlama' => 'promotion',
    ];

    /** Panele hiç ulaşılamamış ilk açılış için yedek (eski adlar). */
    private const FALLBACK = [
        'restaurant' => 'Restoran & Cafe', 'cleaning' => 'Temizlik', 'delivery' => 'Kurye & Dağıtım',
        'event' => 'Etkinlik', 'construction' => 'İnşaat', 'retail' => 'Perakende',
        'warehouse' => 'Depo & Lojistik', 'hotel' => 'Otel & Konaklama', 'vehicle' => 'Araç & Operasyon',
        'promotion' => 'Fuar & Tanıtım', 'education' => 'Eğitim', 'pet' => 'Evcil Hayvan',
        'digital' => 'Dijital İşler', 'technical' => 'Teknik Destek', 'agriculture' => 'Tarım',
        'health' => 'Sağlık', 'other' => 'Diğer',
    ];

    /**
     * Aktif sektörler, sıralı: code => [code, name, icon, color, url].
     */
    public function all(): array
    {
        return Cache::remember(self::CACHE_KEY, 3600, function () {
            try {
                $response = Http::timeout(5)->acceptJson()->get(config('services.panel_api.categories_url'));
                $rows = $response->successful() ? ($response->json('data') ?? []) : [];
                if (!empty($rows)) {
                    $list = [];
                    foreach ($rows as $row) {
                        if (empty($row['slug']) || empty($row['name']) || ($row['is_active'] ?? true) === false) {
                            continue;
                        }
                        $list[$row['slug']] = [
                            'code' => $row['slug'],
                            'name' => $row['name'],
                            'icon' => $row['icon'] ?? null,
                            'color' => $row['color'] ?? null,
                            'url' => self::urlFromName($row['name']),
                        ];
                    }
                    Cache::forever(self::LAST_GOOD_KEY, $list);
                    return $list;
                }
                Log::warning('Sektör listesi alınamadı', ['status' => $response->status()]);
            } catch (\Throwable $e) {
                Log::warning('Sektör listesi alınamadı', ['error' => $e->getMessage()]);
            }

            return Cache::get(self::LAST_GOOD_KEY) ?? collect(self::FALLBACK)
                ->mapWithKeys(fn ($name, $code) => [$code => ['code' => $code, 'name' => $name, 'icon' => null, 'color' => null, 'url' => self::urlFromName($name)]])
                ->all();
        });
    }

    public static function urlFromName(string $name): string
    {
        return Str::slug(str_replace(['ı', 'İ'], ['i', 'I'], $name));
    }

    /** Sektör kodundan görünen ad (listede yoksa kodun kendisi, baş harfi büyük). */
    public function name(?string $code): string
    {
        $code = (string) $code;
        return $this->all()[$code]['name'] ?? self::FALLBACK[$code] ?? Str::ucfirst($code);
    }

    /** Sektör kodundan sayfa adresi parçası (yiyecek-ve-icecek). */
    public function urlSlug(?string $code): ?string
    {
        return $this->all()[(string) $code]['url'] ?? null;
    }

    /** Adres parçasından sektör kodu. Bilinmiyorsa null. */
    public function codeFromUrl(string $slug): ?string
    {
        foreach ($this->all() as $code => $sector) {
            if ($sector['url'] === $slug) {
                return $code;
            }
        }
        return null;
    }

    /** code => url, sayfadaki filtre bağlantıları için. */
    public function urlMap(): array
    {
        return collect($this->all())->mapWithKeys(fn ($s, $code) => [$code => $s['url']])->all();
    }
}
