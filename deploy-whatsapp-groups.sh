#!/bin/bash

echo "🔧 WhatsApp Grup + Tarih Sistemi Deploy"
echo "========================================="

php artisan migrate --force
php artisan config:clear
php artisan cache:clear
php artisan view:clear
npm run build

echo ""
echo "✅ Tamamlandı!"
echo ""
echo "Yeni özellikler:"
echo "  - Tarihe göre kişi filtreleme (bugün, dün, vs.)"
echo "  - Otomatik günlük grup oluşturma"
echo "  - Hiç mesaj almamış kişileri filtreleme"
echo "  - Kampanyada grup seçimi"
echo "  - Aynı şablonu almış kişiler otomatik atlanır"
echo ""
