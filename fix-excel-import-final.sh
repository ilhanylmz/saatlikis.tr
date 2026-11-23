#!/bin/bash

echo "🔧 WhatsApp Excel Import - Final Fix"
echo "====================================="
echo ""

# SimpleXLSX kütüphanesini yükle (GD gerektirmez!)
echo "📦 SimpleXLSX kütüphanesi yükleniyor..."
composer require shuchkin/simplexlsx

if [ $? -eq 0 ]; then
    echo "✅ SimpleXLSX başarıyla yüklendi!"
else
    echo "❌ SimpleXLSX yüklenemedi!"
    exit 1
fi

# Cache temizle
echo ""
echo "🧹 Cache temizleniyor..."
php artisan config:clear
php artisan cache:clear
php artisan view:clear

echo ""
echo "✅ WhatsApp Excel Import hazır!"
echo ""
echo "📋 Desteklenen Formatlar:"
echo "   ✅ .xlsx (Excel 2007+)"
echo "   ✅ .xls (Excel 97-2003)"
echo "   ✅ .csv (Virgülle ayrılmış)"
echo "   ✅ .txt (Tab ile ayrılmış)"
echo ""
echo "📝 Kullanım:"
echo "1. Admin > WhatsApp > Kişiler"
echo "2. 'Excel/CSV İçe Aktar' butonuna tıklayın"
echo "3. Excel dosyanızı seçin"
echo "4. İçe Aktar!"
echo ""
echo "💡 Excel Format:"
echo "   Telefon          | İsim              | Etiketler    | Notlar"
echo "   +905465284414    | Cengiz Umut       | MÜŞTERİ      | ÖNEMLİ"
echo ""
