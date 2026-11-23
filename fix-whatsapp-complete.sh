#!/bin/bash

echo "🔧 WhatsApp Sistemi - Komple Fix"
echo "=================================="
echo ""

# 1. Problematik kişiyi sil
echo "1️⃣ Problematik kişi siliniyor..."
php artisan tinker --execute="
\App\Models\WhatsAppContact::where('phone', '+905465284414')->forceDelete();
echo 'Kişi silindi';
"

# 2. SimpleXLSX kütüphanesini yükle
echo ""
echo "2️⃣ Excel kütüphanesi yükleniyor..."
composer require shuchkin/simplexlsx --quiet

# 3. Cache temizle
echo ""
echo "3️⃣ Cache temizleniyor..."
php artisan config:clear
php artisan cache:clear
php artisan view:clear

echo ""
echo "✅ Tamamlandı!"
echo ""
echo "📋 Şimdi yapabilecekleriniz:"
echo "1. Excel dosyanızı import edin"
echo "2. Kampanya gönderin"
echo "3. Mesajlar gelecek!"
echo ""
