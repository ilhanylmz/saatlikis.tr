<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SiteSettingsSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            // General
            [
                'key' => 'site_name',
                'value' => 'Saatlik İş',
                'group' => 'general',
                'type' => 'text'
            ],
            [
                'key' => 'site_title',
                'value' => 'Türkiye\'nin Saatlik İş Platformu',
                'group' => 'general',
                'type' => 'text'
            ],
            [
                'key' => 'site_description',
                'value' => 'Saatlik iş arayanlar ve işverenler için yeni nesil platform. Hızlı, güvenli ve kolay iş bulma deneyimi.',
                'group' => 'general',
                'type' => 'text'
            ],
            [
                'key' => 'footer_description',
                'value' => 'İş arayanlar ve işverenler için yeni nesil platform. Hızlı, güvenli ve kolay iş bulma deneyimi.',
                'group' => 'general',
                'type' => 'text'
            ],

            // Contact
            [
                'key' => 'contact_email',
                'value' => 'bilgi@saatlikis.tr',
                'group' => 'contact',
                'type' => 'text'
            ],
            [
                'key' => 'contact_phone',
                'value' => '0216 706 05 60',
                'group' => 'contact',
                'type' => 'text'
            ],
            [
                'key' => 'contact_address',
                'value' => 'Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul',
                'group' => 'contact',
                'type' => 'text'
            ],

            // Social
            [
                'key' => 'social_instagram',
                'value' => 'https://www.instagram.com/saatlikis.tr/',
                'group' => 'social',
                'type' => 'text'
            ],
            [
                'key' => 'social_twitter',
                'value' => 'https://twitter.com/saatlikis',
                'group' => 'social',
                'type' => 'text'
            ],
            [
                'key' => 'social_facebook',
                'value' => 'https://facebook.com/saatlikis',
                'group' => 'social',
                'type' => 'text'
            ],

            // SEO
            [
                'key' => 'google_analytics_id',
                'value' => '',
                'group' => 'seo',
                'type' => 'text'
            ],
        ];

        foreach ($settings as $setting) {
            SiteSetting::updateOrCreate(
                ['key' => $setting['key']],
                $setting
            );
        }
    }
}
