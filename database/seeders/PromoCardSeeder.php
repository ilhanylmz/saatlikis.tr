<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\PromoCard;

class PromoCardSeeder extends Seeder
{
    public function run(): void
    {
        $promoCards = [
            [
                'type' => 'custom',
                'title' => 'Uygulamayı Ücretsiz İndir',
                'description' => 'Konuma en yakın iş ilanları cebine gelsin.',
                'image_url' => '/assets/footer/t.webm',
                'button_text' => 'Hemen İndir',
                'button_url' => '#',
                'is_active' => true,
                'display_frequency' => 3,
                'order' => 0,
            ],
            [
                'type' => 'custom',
                'title' => 'Ücretsiz İlanını Ver',
                'description' => 'Sana özel işveren paneliyle kolayca yönet.',
                'image_url' => '/assets/footer/i.webm',
                'button_text' => 'İşveren Ol',
                'button_url' => 'https://panel.saatlikis.tr/register',
                'is_active' => true,
                'display_frequency' => 3,
                'order' => 1,
            ],
            [
                'type' => 'custom',
                'title' => 'Markanı Öne Çıkar',
                'description' => 'Bu alan reklam yerleşimi için idealdir.',
                'image_url' => '/assets/footer/rek.webm',
                'button_text' => 'Reklam Ver',
                'button_url' => '#',
                'is_active' => true,
                'display_frequency' => 4,
                'order' => 3,
            ],
            [
                'type' => 'custom',
                'title' => 'Güvenli Çalış, Güvenle Kazan',
                'description' => 'Tüm ödemeler Saatlik İş güvencesi altındadır.',
                'image_url' => '/assets/footer/g.webm',
                'button_text' => 'Detayları Gör',
                'button_url' => '#',
                'is_active' => true,
                'display_frequency' => 4,
                'order' => 4,
            ],
            [
                'type' => 'custom',
                'title' => 'İşverenler Ne Diyor?',
                'description' => '"Aradığım personeli Saatlik İş ile hızla buldum!"',
                'image_url' => '/assets/footer/r.webm',
                'button_text' => 'İzle',
                'button_url' => 'https://www.instagram.com/p/DT7MaH4EYA_/',
                'is_active' => true,
                'display_frequency' => 5,
                'order' => 5,
            ]
        ];

        foreach ($promoCards as $card) {
            PromoCard::updateOrCreate(
                ['title' => $card['title']],
                $card
            );
        }

        $this->command->info('Promo kartları başarıyla eklendi!');
    }
}
