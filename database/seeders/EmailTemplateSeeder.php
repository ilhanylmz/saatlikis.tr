<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\EmailTemplate;

class EmailTemplateSeeder extends Seeder
{
    public function run(): void
    {
        $templates = [
            [
                'name' => 'Hoş Geldiniz - Modern',
                'subject' => 'Saatlik İş\'e Hoş Geldiniz! 🎉',
                'category' => 'general',
                'html_content' => $this->getWelcomeTemplate(),
            ],
            [
                'name' => 'Yeni İş İlanları - Haftalık',
                'subject' => 'Bu Hafta Sizin İçin {count} Yeni İlan! 💼',
                'category' => 'marketing',
                'html_content' => $this->getJobsTemplate(),
            ],
            [
                'name' => 'Özel Kampanya',
                'subject' => 'Sadece Sizin İçin Özel Fırsat! 🎁',
                'category' => 'marketing',
                'html_content' => $this->getCampaignTemplate(),
            ],
        ];

        foreach ($templates as $template) {
            EmailTemplate::updateOrCreate(
                ['name' => $template['name']],
                $template
            );
        }
    }

    private function getWelcomeTemplate()
    {
        return <<<'HTML'
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hoş Geldiniz</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); padding: 40px; text-align: center;">
                            <h1 style="color: #ffffff; font-size: 32px; margin: 0; font-weight: bold;">Saatlik İş</h1>
                            <p style="color: #ffffff; font-size: 18px; margin: 10px 0 0 0;">Türkiye'nin İş Platformu</p>
                        </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                        <td style="padding: 40px;">
                            <h2 style="color: #1f2937; font-size: 28px; margin: 0 0 20px 0;">Hoş Geldiniz! 🎉</h2>
                            <p style="color: #4b5563; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                                Saatlik İş ailesine katıldığınız için çok mutluyuz! Binlerce iş ilanı arasından size en uygun olanları bulmak için buradayız.
                            </p>
                            
                            <div style="background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 20px; margin: 30px 0; border-radius: 8px;">
                                <p style="color: #92400e; font-size: 16px; margin: 0; font-weight: bold;">💡 İpucu</p>
                                <p style="color: #92400e; font-size: 14px; margin: 10px 0 0 0;">
                                    Profilinizi tamamlayarak size özel iş önerilerimizden faydalanabilirsiniz!
                                </p>
                            </div>
                            
                            <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                                <tr>
                                    <td align="center">
                                        <a href="https://saatlikis.tr/ilanlar" style="display: inline-block; background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-size: 18px; font-weight: bold;">
                                            İş İlanlarını Keşfet
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
                            <p style="color: #6b7280; font-size: 14px; margin: 0 0 10px 0;">
                                © 2026 Saatlik İş. Tüm hakları saklıdır.
                            </p>
                            <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                                <a href="{unsubscribe_url}" style="color: #9ca3af; text-decoration: underline;">Abonelikten Çık</a>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
HTML;
    }

    private function getJobsTemplate()
    {
        return <<<'HTML'
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <tr>
                        <td style="background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); padding: 40px; text-align: center;">
                            <h1 style="color: #ffffff; font-size: 32px; margin: 0;">💼 Yeni İş İlanları</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 40px;">
                            <h2 style="color: #1f2937; font-size: 24px; margin: 0 0 20px 0;">Bu Hafta Sizin İçin Seçtiklerimiz</h2>
                            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
                                Profilinize uygun {count} yeni iş ilanı bulundu! Hemen başvurun, fırsatları kaçırmayın.
                            </p>
                            
                            <!-- Job Card -->
                            <div style="border: 2px solid #e5e7eb; border-radius: 12px; padding: 20px; margin: 20px 0;">
                                <h3 style="color: #1f2937; font-size: 20px; margin: 0 0 10px 0;">Örnek İş İlanı</h3>
                                <p style="color: #6b7280; font-size: 14px; margin: 0 0 10px 0;">Şirket Adı • İstanbul</p>
                                <p style="color: #4b5563; font-size: 14px; line-height: 1.5; margin: 0 0 15px 0;">
                                    İş tanımı buraya gelecek...
                                </p>
                                <a href="https://saatlikis.tr/ilanlar" style="display: inline-block; background-color: #3b82f6; color: #ffffff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-size: 14px;">
                                    Detayları Gör
                                </a>
                            </div>
                            
                            <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                                <tr>
                                    <td align="center">
                                        <a href="https://saatlikis.tr/ilanlar" style="display: inline-block; background: linear-gradient(135deg, #f97316 0%, #ea580c 100%); color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 8px; font-size: 18px; font-weight: bold;">
                                            Tüm İlanları Gör
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
                            <p style="color: #6b7280; font-size: 14px; margin: 0 0 10px 0;">© 2026 Saatlik İş</p>
                            <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                                <a href="{unsubscribe_url}" style="color: #9ca3af;">Abonelikten Çık</a>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
HTML;
    }

    private function getCampaignTemplate()
    {
        return <<<'HTML'
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 0;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <tr>
                        <td style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 50px; text-align: center;">
                            <h1 style="color: #ffffff; font-size: 36px; margin: 0;">🎁 Özel Fırsat!</h1>
                            <p style="color: #ffffff; font-size: 20px; margin: 10px 0 0 0;">Sadece Sizin İçin</p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 40px;">
                            <h2 style="color: #1f2937; font-size: 28px; margin: 0 0 20px 0; text-align: center;">Sınırlı Süreli Kampanya</h2>
                            <p style="color: #4b5563; font-size: 16px; line-height: 1.6; text-align: center;">
                                Bu özel fırsatı kaçırmayın! Hemen şimdi başvurun ve avantajlardan yararlanın.
                            </p>
                            
                            <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); border-radius: 12px; padding: 30px; margin: 30px 0; text-align: center;">
                                <p style="color: #92400e; font-size: 48px; font-weight: bold; margin: 0;">%50</p>
                                <p style="color: #92400e; font-size: 24px; margin: 10px 0 0 0;">İNDİRİM</p>
                            </div>
                            
                            <table width="100%" cellpadding="0" cellspacing="0" style="margin: 30px 0;">
                                <tr>
                                    <td align="center">
                                        <a href="https://saatlikis.tr" style="display: inline-block; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #ffffff; text-decoration: none; padding: 20px 50px; border-radius: 8px; font-size: 20px; font-weight: bold;">
                                            Hemen Başvur
                                        </a>
                                    </td>
                                </tr>
                            </table>
                            
                            <p style="color: #9ca3af; font-size: 14px; text-align: center; margin: 20px 0 0 0;">
                                ⏰ Kampanya 7 gün geçerlidir
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td style="background-color: #f9fafb; padding: 30px; text-align: center; border-top: 1px solid #e5e7eb;">
                            <p style="color: #6b7280; font-size: 14px; margin: 0 0 10px 0;">© 2026 Saatlik İş</p>
                            <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                                <a href="{unsubscribe_url}" style="color: #9ca3af;">Abonelikten Çık</a>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
HTML;
    }
}
