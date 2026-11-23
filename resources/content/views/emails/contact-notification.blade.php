<!DOCTYPE html>
<html lang="tr">
<head><meta charset="UTF-8"></head>
<body style="font-family: sans-serif; padding: 20px; color: #333;">
    <h2 style="color: #EA580C;">Yeni İletişim Mesajı</h2>
    <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px; font-weight: bold;">Ad Soyad:</td><td style="padding: 8px;">{{ $message->full_name }}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">E-posta:</td><td style="padding: 8px;">{{ $message->email }}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Telefon:</td><td style="padding: 8px;">{{ $message->phone ?? '-' }}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Tarih:</td><td style="padding: 8px;">{{ $message->created_at->format('d.m.Y H:i') }}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">IP:</td><td style="padding: 8px;">{{ $message->ip_address }}</td></tr>
    </table>
    <div style="margin-top: 16px; padding: 16px; background: #f8f9fa; border-radius: 8px;">
        <strong>Mesaj:</strong><br>
        {{ $message->message }}
    </div>
    <p style="margin-top: 20px; font-size: 12px; color: #999;">
        <a href="{{ url('/admin/contact/' . $message->id) }}">Admin panelinde görüntüle</a>
    </p>
</body>
</html>
