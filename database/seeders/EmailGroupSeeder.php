<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\EmailGroup;

class EmailGroupSeeder extends Seeder
{
    public function run(): void
    {
        $groups = [
            [
                'name' => 'VIP Müşteriler',
                'color' => '#fbbf24',
                'description' => 'Özel kampanyalar için VIP müşteri listesi',
            ],
            [
                'name' => 'Yeni Kayıtlar',
                'color' => '#3b82f6',
                'description' => 'Son 30 günde kayıt olan kullanıcılar',
            ],
            [
                'name' => 'Aktif Kullanıcılar',
                'color' => '#10b981',
                'description' => 'Düzenli olarak platform kullanan kullanıcılar',
            ],
            [
                'name' => 'İşverenler',
                'color' => '#8b5cf6',
                'description' => 'İlan veren işveren hesapları',
            ],
            [
                'name' => 'İş Arayanlar',
                'color' => '#ec4899',
                'description' => 'İş arayan kullanıcılar',
            ],
        ];

        foreach ($groups as $group) {
            EmailGroup::updateOrCreate(
                ['name' => $group['name']],
                $group
            );
        }
    }
}
