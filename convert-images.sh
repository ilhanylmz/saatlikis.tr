#!/bin/bash
# Büyük resimleri WebP'ye dönüştür ve optimize et

cd /var/www/saatlikis/public

echo "WebP dönüşümü başlıyor..."

# cwebp yüklü değilse kur
if ! command -v cwebp &> /dev/null; then
    apt-get install -y webp 2>/dev/null || yum install -y libwebp-tools 2>/dev/null
fi

# Telefon resimleri (en büyük sorun) - boyutu da küçült
if [ -f "assets/footer/telefon3.png" ]; then
    cwebp -q 80 -resize 420 0 assets/footer/telefon3.png -o assets/footer/telefon3.webp
    echo "✓ telefon3.webp: $(du -sh assets/footer/telefon3.webp | cut -f1) (was $(du -sh assets/footer/telefon3.png | cut -f1))"
fi

if [ -f "assets/footer/telefon39.png" ]; then
    cwebp -q 80 -resize 320 0 assets/footer/telefon39.png -o assets/footer/telefon39.webp
    echo "✓ telefon39.webp: $(du -sh assets/footer/telefon39.webp | cut -f1) (was $(du -sh assets/footer/telefon39.png | cut -f1))"
fi

# Hero grup resmi - 2.2MB!
if [ -f "assets/hero/Grup 1.png" ]; then
    cwebp -q 82 -resize 600 0 "assets/hero/Grup 1.png" -o "assets/hero/Grup1.webp"
    echo "✓ Grup1.webp: $(du -sh 'assets/hero/Grup1.webp' | cut -f1) (was $(du -sh 'assets/hero/Grup 1.png' | cut -f1))"
fi

# Logo optimize
if [ -f "images/logo.png" ]; then
    cwebp -q 90 images/logo.png -o images/logo.webp
    echo "✓ logo.webp: $(du -sh images/logo.webp | cut -f1)"
fi

# Marka logoları - hepsi WebP'ye
for f in assets/hero/markalar/*.png; do
    base="${f%.png}"
    cwebp -q 85 -resize 280 0 "$f" -o "${base}.webp" 2>/dev/null
done
echo "✓ Marka logoları dönüştürüldü"

echo ""
echo "=== Toplam tasarruf ==="
echo "Önce: $(du -sh assets/footer/telefon3.png assets/footer/telefon39.png 'assets/hero/Grup 1.png' 2>/dev/null | awk '{sum += $1} END {print sum}')KB"
echo "Sonra: $(du -sh assets/footer/telefon3.webp assets/footer/telefon39.webp assets/hero/Grup1.webp 2>/dev/null | awk '{sum += $1} END {print sum}')KB"
