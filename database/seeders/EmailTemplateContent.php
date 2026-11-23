<?php
// This file contains email template HTML content
// Include this in PremiumEmailTemplates.php

trait EmailTemplateContent
{
    private function template1()
    {
        return <<<'HTML'
<!DOCTYPE html>
<html><head><meta charset="UTF-8"><style>body{margin:0;padding:0;font-family:Arial,sans-serif;background:#f5f5f5}.container{max-width:600px;margin:0 auto;background:#fff}.header{background:linear-gradient(135deg,#f97316,#ea580c);padding:50px 30px;text-align:center}.header h1{color:#fff;font-size:36px;margin:0}.content{padding:40px 30px}.content h2{color:#1f2937;font-size:28px;margin:0 0 20px}.content p{color:#4b5563;font-size:16px;line-height:1.6}.btn{display:inline-block;padding:16px 40px;background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;text-decoration:none;border-radius:8px;font-weight:bold;margin:20px 0}.footer{background:#f9fafb;padding:30px;text-align:center;color:#6b7280;font-size:14px}</style></head><body><div class="container"><div class="header"><h1>🎉 Hoş Geldiniz!</h1><p style="color:#fff;font-size:18px;margin:10px 0 0">Saatlik İş Ailesine</p></div><div class="content"><h2>Merhaba {{recipient_name}}!</h2><p>Saatlik İş platformuna hoş geldiniz! Türkiye'nin en büyük saatlik iş platformunda binlerce iş fırsatı sizi bekliyor.</p><p>Hemen profilinizi tamamlayın ve size özel iş önerilerimizden faydalanın!</p><a href="https://saatlikis.tr/ilanlar" class="btn">İş İlanlarını Keşfet</a></div><div class="footer"><p>© 2026 Saatlik İş. Tüm hakları saklıdır.</p><p><a href="{{unsubscribe_link}}" style="color:#9ca3af">Abonelikten Çık</a></p></div></div></body></html>
HTML;
    }

    private function template2()
    {
        return <<<'HTML'
<!DOCTYPE html>
<html><head><meta charset="UTF-8"><style>body{margin:0;padding:0;font-family:Arial,sans-serif;background:#f5f5f5}.container{max-width:600px;margin:0 auto;background:#fff}.header{background:linear-gradient(135deg,#3b82f6,#2563eb);padding:50px 30px;text-align:center}.header h1{color:#fff;font-size:36px;margin:0}.content{padding:40px 30px}.job-card{border:2px solid #e5e7eb;border-radius:12px;padding:20px;margin:20px 0}.job-card h3{color:#1f2937;font-size:20px;margin:0 0 10px}.btn{display:inline-block;padding:16px 40px;background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;text-decoration:none;border-radius:8px;font-weight:bold}.footer{background:#f9fafb;padding:30px;text-align:center;color:#6b7280;font-size:14px}</style></head><body><div class="container"><div class="header"><h1>💼 Yeni İş İlanları</h1><p style="color:#fff;font-size:18px;margin:10px 0 0">Bu Hafta Sizin İçin</p></div><div class="content"><h2 style="color:#1f2937;font-size:24px">Merhaba {{recipient_name}}!</h2><p style="color:#4b5563;font-size:16px">Profilinize uygun yeni iş ilanları bulundu! Hemen başvurun, fırsatları kaçırmayın.</p><div class="job-card"><h3>Restoran Garson</h3><p style="color:#6b7280;font-size:14px;margin:0 0 10px">Starbucks • İstanbul, Kadıköy</p><p style="color:#4b5563;font-size:14px">Saatlik 85 TL • Part-time</p><a href="https://saatlikis.tr/ilanlar" style="display:inline-block;background:#3b82f6;color:#fff;text-decoration:none;padding:10px 20px;border-radius:6px;font-size:14px;margin-top:10px">Detayları Gör</a></div><a href="https://saatlikis.tr/ilanlar" class="btn">Tüm İlanları Gör</a></div><div class="footer"><p>© 2026 Saatlik İş</p><p><a href="{{unsubscribe_link}}" style="color:#9ca3af">Abonelikten Çık</a></p></div></div></body></html>
HTML;
    }

    private function template3()
    {
        return <<<'HTML'
<!DOCTYPE html>
<html><head><meta charset="UTF-8"><style>body{margin:0;padding:0;font-family:Arial,sans-serif;background:#f5f5f5}.container{max-width:600px;margin:0 auto;background:#fff}.header{background:linear-gradient(135deg,#10b981,#059669);padding:60px 30px;text-align:center}.header h1{color:#fff;font-size:42px;margin:0}.content{padding:40px 30px;text-align:center}.discount{background:linear-gradient(135deg,#fef3c7,#fde68a);border-radius:12px;padding:40px;margin:30px 0}.discount p{color:#92400e;font-size:60px;font-weight:bold;margin:0}.btn{display:inline-block;padding:20px 50px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;text-decoration:none;border-radius:8px;font-size:20px;font-weight:bold}.footer{background:#f9fafb;padding:30px;text-align:center;color:#6b7280;font-size:14px}</style></head><body><div class="container"><div class="header"><h1>🎁 ÖZEL FIRSAT!</h1><p style="color:#fff;font-size:20px;margin:10px 0 0">Sadece Sizin İçin</p></div><div class="content"><h2 style="color:#1f2937;font-size:28px;margin:0 0 20px">Sınırlı Süreli Kampanya</h2><p style="color:#4b5563;font-size:16px">Bu özel fırsatı kaçırmayın! Hemen şimdi başvurun ve avantajlardan yararlanın.</p><div class="discount"><p>%50</p><p style="font-size:24px;margin:10px 0 0">İNDİRİM</p></div><a href="https://saatlikis.tr" class="btn">Hemen Başvur</a><p style="color:#9ca3af;font-size:14px;margin:20px 0 0">⏰ Kampanya 7 gün geçerlidir</p></div><div class="footer"><p>© 2026 Saatlik İş</p><p><a href="{{unsubscribe_link}}" style="color:#9ca3af">Abonelikten Çık</a></p></div></div></body></html>
HTML;
    }

    private function template4()
    {
        return <<<'HTML'
<!DOCTYPE html>
<html><head><meta charset="UTF-8"><style>body{margin:0;padding:0;font-family:Arial,sans-serif;background:#f5f5f5}.container{max-width:600px;margin:0 auto;background:#fff}.header{background:linear-gradient(135deg,#8b5cf6,#7c3aed);padding:40px 30px;text-align:center}.header h1{color:#fff;font-size:32px;margin:0}.content{padding:40px 30px}.section{border-left:4px solid #f97316;padding-left:20px;margin:30px 0}.section h3{color:#1f2937;font-size:20px;margin:0 0 10px}.btn{display:inline-block;padding:16px 40px;background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;text-decoration:none;border-radius:8px;font-weight:bold}.footer{background:#f9fafb;padding:30px;text-align:center;color:#6b7280;font-size:14px}</style></head><body><div class="container"><div class="header"><h1>📧 Haftalık Bülten</h1><p style="color:#fff;font-size:16px;margin:10px 0 0">İş Fırsatları Özeti</p></div><div class="content"><h2 style="color:#1f2937;font-size:24px;margin:0 0 20px">Merhaba {{recipient_name}}!</h2><p style="color:#4b5563;font-size:16px">Bu haftanın öne çıkan iş fırsatlarını sizin için derledik.</p><div class="section"><h3>🔥 En Çok Başvurulan İlanlar</h3><p style="color:#6b7280;font-size:14px">Restoran Garson, Kurye, Depo Elemanı</p></div><div class="section"><h3>💰 En Yüksek Ücretli İlanlar</h3><p style="color:#6b7280;font-size:14px">Yazılım Geliştirici, Proje Yöneticisi</p></div><div class="section"><h3>📍 Bölgenizdeki Yeni İlanlar</h3><p style="color:#6b7280;font-size:14px">İstanbul'da 150+ yeni ilan</p></div><a href="https://saatlikis.tr/ilanlar" class="btn">Tüm İlanları Gör</a></div><div class="footer"><p>© 2026 Saatlik İş</p><p><a href="{{unsubscribe_link}}" style="color:#9ca3af">Abonelikten Çık</a></p></div></div></body></html>
HTML;
    }

    private function template5()
    {
        return <<<'HTML'
<!DOCTYPE html>
<html><head><meta charset="UTF-8"><style>body{margin:0;padding:0;font-family:'Helvetica Neue',Arial,sans-serif;background:#fff}.container{max-width:560px;margin:40px auto;padding:0 20px}h1{font-size:32px;font-weight:700;color:#000;margin:0 0 24px}p{font-size:16px;line-height:1.8;color:#333;margin:0 0 16px}.divider{height:1px;background:#e5e5e5;margin:32px 0}.btn{display:inline-block;padding:14px 32px;background:#000;color:#fff;text-decoration:none;border-radius:6px;font-weight:600;margin:20px 0}.footer{font-size:14px;color:#999;margin-top:40px}</style></head><body><div class="container"><h1>🔔 Hatırlatma</h1><p>Merhaba {{recipient_name}},</p><p>Profilinizi henüz tamamlamadınız. Profilinizi tamamlayarak size özel iş önerilerimizden faydalanabilirsiniz.</p><a href="https://saatlikis.tr/profile" class="btn">Profili Tamamla</a><div class="divider"></div><div class="footer"><p>Saatlik İş - 2026</p><p><a href="{{unsubscribe_link}}" style="color:#999">Abonelikten çık</a></p></div></div></body></html>
HTML;
    }

    private function template6()
    {
        return <<<'HTML'
<!DOCTYPE html>
<html><head><meta charset="UTF-8"><style>body{margin:0;padding:0;font-family:Arial,sans-serif;background:#f5f5f5}.container{max-width:600px;margin:0 auto;background:#fff}.header{background:linear-gradient(135deg,#ec4899,#db2777);padding:50px 30px;text-align:center}.header h1{color:#fff;font-size:36px;margin:0}.content{padding:40px 30px}.quote{border-left:4px solid #ec4899;padding-left:20px;margin:30px 0;font-style:italic;color:#6b7280}.btn{display:inline-block;padding:16px 40px;background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;text-decoration:none;border-radius:8px;font-weight:bold}.footer{background:#f9fafb;padding:30px;text-align:center;color:#6b7280;font-size:14px}</style></head><body><div class="container"><div class="header"><h1>✨ Başarı Hikayesi</h1><p style="color:#fff;font-size:18px;margin:10px 0 0">İlham Veren Hikayeler</p></div><div class="content"><h2 style="color:#1f2937;font-size:24px;margin:0 0 20px">Merhaba {{recipient_name}}!</h2><p style="color:#4b5563;font-size:16px">Saatlik İş sayesinde hayallerindeki işi bulan Ahmet'in hikayesini sizinle paylaşmak istedik.</p><div class="quote"><p>"Saatlik İş platformu sayesinde sadece 2 gün içinde işe başladım. Artık hem okuyorum hem çalışıyorum!"</p><p style="margin-top:10px;font-weight:bold;font-style:normal">- Ahmet Y., Garson</p></div><p style="color:#4b5563;font-size:16px">Siz de başarı hikayenizi bizimle paylaşın!</p><a href="https://saatlikis.tr/ilanlar" class="btn">İş Bul</a></div><div class="footer"><p>© 2026 Saatlik İş</p><p><a href="{{unsubscribe_link}}" style="color:#9ca3af">Abonelikten Çık</a></p></div></div></body></html>
HTML;
    }
