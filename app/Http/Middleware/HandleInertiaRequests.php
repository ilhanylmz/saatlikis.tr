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
