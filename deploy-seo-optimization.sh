#!/bin/bash
# ============================================
# SEO Optimizasyonu Deploy Script
# Dosyaları sunucuya aktardıktan sonra
# sunucuda bu scripti çalıştır:
#   bash deploy-seo-optimization.sh
# ============================================

set -e

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo ""
echo "🚀 SEO Optimizasyonu Deploy Başlıyor..."
echo "========================================="

# ============================================
# 1. NPM Build
# ============================================
echo -e "\n${GREEN}[1/5]${NC} Frontend build yapılıyor..."
npm run build 2>&1 | tail -5
echo -e "${GREEN}      ✓ Build tamamlandı${NC}"

# ============================================
# 2. Bozuk Cache Dosyalarını Sil
# ============================================
echo -e "\n${GREEN}[2/5]${NC} Bozuk cache dosyaları siliniyor..."
rm -f bootstrap/cache/config.php
rm -f bootstrap/cache/routes-v7.php
rm -f bootstrap/cache/events.php
rm -f bootstrap/cache/packages.php
rm -f bootstrap/cache/services.php
echo -e "${GREEN}      ✓ Bozuk cache dosyaları silindi${NC}"

# ============================================
# 3. Laravel Cache Temizle
# ============================================
echo -e "\n${GREEN}[3/5]${NC} Laravel cache temizleniyor..."
php artisan cache:clear 2>/dev/null || echo "      (cache:clear atlandı)"
php artisan view:clear
echo -e "${GREEN}      ✓ Cache temizlendi${NC}"

# ============================================
# 4. Laravel Cache Yeniden Oluştur
# ============================================
echo -e "\n${GREEN}[4/5]${NC} Laravel cache yeniden oluşturuluyor..."
php artisan config:cache
php artisan route:cache
php artisan view:cache
echo -e "${GREEN}      ✓ Cache oluşturuldu${NC}"

# ============================================
# 5. Servisleri Reload Et
# ============================================
echo -e "\n${GREEN}[5/6]${NC} Servisler reload ediliyor..."

# PHP-FPM
if systemctl is-active --quiet php8.3-fpm 2>/dev/null; then
    systemctl reload php8.3-fpm && echo "      php8.3-fpm reloaded"
elif systemctl is-active --quiet php8.2-fpm 2>/dev/null; then
    systemctl reload php8.2-fpm && echo "      php8.2-fpm reloaded"
elif systemctl is-active --quiet php8.1-fpm 2>/dev/null; then
    systemctl reload php8.1-fpm && echo "      php8.1-fpm reloaded"
else
    echo -e "${YELLOW}      ⚠ PHP-FPM bulunamadı, manual restart gerekebilir${NC}"
fi

# Nginx
if systemctl is-active --quiet nginx 2>/dev/null; then
    nginx -t 2>/dev/null && systemctl reload nginx && echo "      nginx reloaded"
fi

# Apache
if systemctl is-active --quiet apache2 2>/dev/null; then
    systemctl reload apache2 && echo "      apache2 reloaded"
elif systemctl is-active --quiet httpd 2>/dev/null; then
    systemctl reload httpd && echo "      httpd reloaded"
fi

echo -e "${GREEN}      ✓ Servisler reload edildi${NC}"

# ============================================
# 6. Doğrulama
# ============================================
echo -e "\n${GREEN}[6/6]${NC} Doğrulama yapılıyor..."

check_url() {
    local url=$1
    local label=$2
    local code=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 "$url" 2>/dev/null)
    if [ "$code" = "200" ]; then
        echo -e "      ${GREEN}✓${NC} $label: $code"
    else
        echo -e "      ${YELLOW}⚠${NC} $label: $code"
    fi
}

check_url "https://saatlikis.tr/" "Ana sayfa"
check_url "https://saatlikis.tr/ilanlar" "İlanlar"
check_url "https://saatlikis.tr/sitemap.xml" "Sitemap"
check_url "https://saatlikis.tr/robots.txt" "Robots.txt"
check_url "https://saatlikis.tr/istanbul-is-ilanlari" "İstanbul SEO"

# Robots.txt crawl-delay kontrolü
if curl -s --max-time 5 "https://saatlikis.tr/robots.txt" 2>/dev/null | grep -q "Crawl-delay"; then
    echo -e "      ${GREEN}✓${NC} Crawl-delay aktif"
fi

echo ""
echo "========================================="
echo -e "${GREEN}🎉 SEO Deploy Tamamlandı!${NC}"
echo "========================================="
echo ""
