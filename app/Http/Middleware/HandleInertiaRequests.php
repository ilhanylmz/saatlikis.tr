<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'auth' => [
                'user' => $request->user(),
                'is_admin' => fn () => $request->session()->get('is_admin', false),
                'admin_name' => fn () => $request->session()->get('admin_name'),
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'analysis' => fn () => $request->session()->get('analysis'),
            ],
            // Sektör kodu => sayfa adresi (yiyecek-ve-icecek); filtre bağlantıları için.
            'categoryUrls' => function () {
                try {
                    return app(\App\Services\SectorService::class)->urlMap();
                } catch (\Throwable $e) {
                    return [];
                }
            },
            // Sektör kodu => görünen ad (panelden).
            'categoryNames' => function () {
                try {
                    return collect(app(\App\Services\SectorService::class)->all())->map(fn ($s) => $s['name'])->all();
                } catch (\Throwable $e) {
                    return [];
                }
            },
            'settings' => function () {
                try {
                    return \Illuminate\Support\Facades\Cache::remember('site_settings', 600, function () {
                        return \App\Models\SiteSetting::all()->pluck('value', 'key');
                    });
                } catch (\Exception $e) {
                    return [];
                }
            }
        ]);
    }
}
