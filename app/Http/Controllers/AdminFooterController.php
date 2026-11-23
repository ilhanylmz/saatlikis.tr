<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

class AdminFooterController extends Controller
{
    public function index()
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $footerSettings = [
            'footer_description' => Setting::get('footer_description', 'İş arayanlar ve işverenler için yeni nesil platform. Hızlı, güvenli ve kolay iş bulma deneyimi.'),
            'footer_copyright' => Setting::get('footer_copyright', '© ' . date('Y') . ' Saatlik İş. Tüm hakları saklıdır.'),
            'contact_phone' => Setting::get('contact_phone', '0216 706 05 60'),
            'contact_email' => Setting::get('contact_email', 'bilgi@saatlikis.tr'),
            'contact_address' => Setting::get('contact_address', 'Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul'),
            'social_instagram' => Setting::get('social_instagram', 'https://www.instagram.com/saatlikis.tr/'),
            'social_youtube' => Setting::get('social_youtube', 'https://www.youtube.com/@saatlikis'),
            'social_twitter' => Setting::get('social_twitter', '#'),
            'social_facebook' => Setting::get('social_facebook', '#'),
            'social_linkedin' => Setting::get('social_linkedin', '#'),
            'company_name' => Setting::get('company_name', 'İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ'),
            'company_mersis' => Setting::get('company_mersis', ''),
            'iskur_permit_number' => Setting::get('iskur_permit_number', '1902'),
            'iskur_permit_date' => Setting::get('iskur_permit_date', '16.09.2025'),
            'app_store_url' => Setting::get('app_store_url', 'https://apps.apple.com/tr/app/saatlik-i-s/id6759008431?l=tr'),
            'play_store_url' => Setting::get('play_store_url', 'https://play.google.com/store/apps/details?id=com.saatlikis.tr'),
        ];

        return Inertia::render('Admin/Settings/Footer', [
            'settings' => $footerSettings
        ]);
    }

    public function update(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $validated = $request->validate([
            'footer_description' => 'nullable|string|max:500',
            'footer_copyright' => 'nullable|string|max:200',
            'contact_phone' => 'nullable|string|max:50',
            'contact_email' => 'nullable|email|max:100',
            'contact_address' => 'nullable|string|max:500',
            'social_instagram' => 'nullable|url|max:200',
            'social_youtube' => 'nullable|url|max:200',
            'social_twitter' => 'nullable|url|max:200',
            'social_facebook' => 'nullable|url|max:200',
            'social_linkedin' => 'nullable|url|max:200',
            'company_name' => 'nullable|string|max:200',
            'company_mersis' => 'nullable|string|max:50',
            'iskur_permit_number' => 'nullable|string|max:50',
            'iskur_permit_date' => 'nullable|string|max:50',
            'app_store_url' => 'nullable|url|max:300',
            'play_store_url' => 'nullable|url|max:300',
        ]);

        foreach ($validated as $key => $value) {
            Setting::set($key, $value);
        }

        return Redirect::back()->with('success', 'Footer ayarları başarıyla güncellendi!');
    }
}
