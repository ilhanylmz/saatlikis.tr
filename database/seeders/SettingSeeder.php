<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $settings = [
            // General
            ['key' => 'site_name', 'value' => 'Saatlik İş', 'group' => 'general', 'type' => 'text'],
            ['key' => 'site_title', 'value' => 'Türkiye\'nin Saatlik İş Platformu', 'group' => 'general', 'type' => 'text'],
            ['key' => 'site_description', 'value' => 'Saatlik ve günlük iş ilanlarını tek platformda buluşturan yeni nesil sistem.', 'group' => 'general', 'type' => 'textarea'],
            
            // Contact
            ['key' => 'contact_email', 'value' => 'bilgi@saatlikis.tr', 'group' => 'contact', 'type' => 'text'],
            ['key' => 'contact_phone', 'value' => '0216 706 05 60', 'group' => 'contact', 'type' => 'text'],
            ['key' => 'contact_address', 'value' => 'Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul', 'group' => 'contact', 'type' => 'textarea'],
            
            // Social Media
            ['key' => 'social_facebook', 'value' => 'https://facebook.com/saatlikis', 'group' => 'social', 'type' => 'text'],
            ['key' => 'social_instagram', 'value' => 'https://instagram.com/saatlikis', 'group' => 'social', 'type' => 'text'],
            ['key' => 'social_twitter', 'value' => 'https://twitter.com/saatlikis', 'group' => 'social', 'type' => 'text'],
            
            // SEO
            ['key' => 'google_analytics_id', 'value' => 'UA-XXXXX-Y', 'group' => 'seo', 'type' => 'text'],
        ];

        foreach ($settings as $setting) {
            \App\Models\SiteSetting::updateOrCreate(['key' => $setting['key']], $setting);
        }
    }
}
