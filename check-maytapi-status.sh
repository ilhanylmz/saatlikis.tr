#!/bin/bash

echo "🔍 Maytapi Hesap Durumu Kontrolü"
echo "=================================="
echo ""

# .env dosyasından bilgileri al
PRODUCT_ID=$(grep MAYTAPI_PRODUCT_ID .env | cut -d '=' -f2)
PHONE_ID=$(grep MAYTAPI_PHONE_ID .env | cut -d '=' -f2)
API_TOKEN=$(grep MAYTAPI_API_TOKEN .env | cut -d '=' -f2)

echo "📋 Maytapi Bilgileri:"
echo "Product ID: $PRODUCT_ID"
echo "Phone ID: $PHONE_ID"
echo ""

# Telefon durumunu kontrol et
echo "📱 Telefon Durumu:"
curl -X GET "https://api.maytapi.com/api/$PRODUCT_ID/$PHONE_ID" \
  -H "x-maytapi-key: $API_TOKEN" | jq '.'

echo ""
echo ""

# Hesap limitlerini kontrol et
echo "📊 Hesap Limitleri:"
curl -X GET "https://api.maytapi.com/api/$PRODUCT_ID" \
  -H "x-maytapi-key: $API_TOKEN" | jq '.'

echo ""
echo ""

# Son mesajları kontrol et
echo "📨 Son Gönderilen Mesajlar:"
curl -X GET "https://api.maytapi.com/api/$PRODUCT_ID/$PHONE_ID/logs?limit=5" \
  -H "x-maytapi-key: $API_TOKEN" | jq '.'

echo ""
echo ""
echo "💡 Önemli Kontroller:"
echo "1. Phone Status: 'active' olmalı"
echo "2. Account Type: 'free' ise günlük limit var (100 mesaj)"
echo "3. WhatsApp Business onayı gerekebilir"
echo ""
echo "🔗 Detaylı bilgi için:"
echo "   https://console.maytapi.com/"
echo ""
