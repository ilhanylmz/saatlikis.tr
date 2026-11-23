<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Dashboard Raporu - Saatlik İş</title>
    <style>
        @media print {
            @page {
                size: A4;
                margin: 15mm;
            }
            body {
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
            }
            .no-print {
                display: none !important;
            }
        }
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            font-size: 12px;
            color: #333;
            line-height: 1.6;
            background: white;
            padding: 20px;
        }
        .print-button {
            position: fixed;
            top: 20px;
            right: 20px;
            background: #EA580C;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 14px;
            font-weight: bold;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            z-index: 1000;
        }
        .print-button:hover {
            background: #C2410C;
        }
        .header {
            background: linear-gradient(135deg, #EA580C 0%, #F97316 100%);
            color: white;
            padding: 30px;
            margin-bottom: 30px;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(234, 88, 12, 0.2);
        }
        .header h1 {
            font-size: 32px;
            margin-bottom: 10px;
            font-weight: 700;
        }
        .header .subtitle {
            font-size: 16px;
            opacity: 0.95;
        }
        .meta-info {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 30px;
            border-left: 4px solid #EA580C;
        }
        .meta-info p {
            margin: 8px 0;
            font-size: 13px;
        }
        .section {
            margin-bottom: 35px;
            page-break-inside: avoid;
        }
        .section-title {
            font-size: 20px;
            font-weight: 700;
            color: #EA580C;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 3px solid #EA580C;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
            margin-bottom: 25px;
        }
        .stat-card {
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            padding: 20px;
            border-radius: 10px;
            border: 2px solid #e9ecef;
        }
        .stat-label {
            font-size: 12px;
            color: #666;
            margin-bottom: 8px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .stat-value {
            font-size: 32px;
            font-weight: 700;
            color: #EA580C;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
            background: white;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        th {
            background: #EA580C;
            color: white;
            padding: 12px;
            text-align: left;
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        td {
            padding: 12px;
            border-bottom: 1px solid #e9ecef;
            font-size: 12px;
        }
        tr:nth-child(even) {
            background: #f8f9fa;
        }
        tr:last-child td {
            border-bottom: none;
        }
        .chart-bar {
            background: #e9ecef;
            height: 24px;
            border-radius: 6px;
            overflow: hidden;
            margin: 8px 0;
            position: relative;
        }
        .chart-bar-fill {
            background: linear-gradient(90deg, #EA580C 0%, #F97316 100%);
            height: 100%;
            display: flex;
            align-items: center;
            padding-left: 10px;
            color: white;
            font-size: 11px;
            font-weight: 600;
            transition: width 0.3s ease;
        }
        .footer {
            margin-top: 50px;
            padding-top: 25px;
            border-top: 2px solid #e9ecef;
            text-align: center;
            font-size: 11px;
            color: #666;
        }
        .badge {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 6px;
            font-size: 11px;
            font-weight: 600;
        }
        .badge-success {
            background: #10b981;
            color: white;
        }
        .badge-info {
            background: #3b82f6;
            color: white;
        }
        .badge-warning {
            background: #f59e0b;
            color: white;
        }
        .device-stats {
            margin: 20px 0;
        }
        .device-item {
            margin-bottom: 20px;
        }
        .device-label {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            font-weight: 600;
        }
    </style>
</head>
<body>
    <button class="print-button no-print" onclick="window.print()">🖨️ PDF Olarak Kaydet</button>

    <div class="header">
        <h1>📊 Dashboard Raporu</h1>
        <div class="subtitle">Saatlik İş - Admin Panel İstatistikleri</div>
    </div>

    <div class="meta-info">
        <p><strong>📅 Rapor Tarihi:</strong> {{ $generatedAt }}</p>
        <p><strong>📆 Periyot:</strong> {{ $periodLabel }} ({{ $startDate }} - {{ $endDate }})</p>
        <p><strong>👤 Oluşturan:</strong> Admin</p>
    </div>

    <!-- Genel İstatistikler -->
    <div class="section">
        <div class="section-title">📈 Genel İstatistikler</div>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Toplam Sayfa Görüntüleme</div>
                <div class="stat-value">{{ number_format($totalPageViews) }}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Benzersiz Ziyaretçi</div>
                <div class="stat-value">{{ number_format($uniqueVisitors) }}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Toplam İlanlar</div>
                <div class="stat-value">{{ number_format($jobStats['total']) }}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Blog Görüntüleme</div>
                <div class="stat-value">{{ number_format($blogStats['views']) }}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Aktif İlanlar</div>
                <div class="stat-value">{{ number_format($jobStats['active']) }}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Newsletter Aboneleri</div>
                <div class="stat-value">{{ number_format($newsletterTotal) }}</div>
            </div>
        </div>
    </div>

    <!-- Cihaz Dağılımı -->
    <div class="section">
        <div class="section-title">📱 Cihaz Dağılımı</div>
        @php
            $totalDevices = $deviceStats['mobile'] + $deviceStats['desktop'];
            $mobilePercent = $totalDevices > 0 ? ($deviceStats['mobile'] / $totalDevices) * 100 : 0;
            $desktopPercent = $totalDevices > 0 ? ($deviceStats['desktop'] / $totalDevices) * 100 : 0;
        @endphp
        <div class="device-stats">
            <div class="device-item">
                <div class="device-label">
                    <span>📱 Mobil</span>
                    <span>{{ number_format($deviceStats['mobile']) }} ({{ number_format($mobilePercent, 1) }}%)</span>
                </div>
                <div class="chart-bar">
                    <div class="chart-bar-fill" style="width: {{ $mobilePercent }}%">
                        {{ number_format($mobilePercent, 1) }}%
                    </div>
                </div>
            </div>
            <div class="device-item">
                <div class="device-label">
                    <span>💻 Masaüstü</span>
                    <span>{{ number_format($deviceStats['desktop']) }} ({{ number_format($desktopPercent, 1) }}%)</span>
                </div>
                <div class="chart-bar">
                    <div class="chart-bar-fill" style="width: {{ $desktopPercent }}%">
                        {{ number_format($desktopPercent, 1) }}%
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- En Çok Ziyaret Edilen Sayfalar -->
    <div class="section">
        <div class="section-title">🔥 En Çok Ziyaret Edilen Sayfalar</div>
        <table>
            <thead>
                <tr>
                    <th style="width: 10%">Sıra</th>
                    <th style="width: 70%">Sayfa</th>
                    <th style="width: 20%">Görüntüleme</th>
                </tr>
            </thead>
            <tbody>
                @foreach($topPages as $index => $page)
                <tr>
                    <td><span class="badge badge-info">#{{ $index + 1 }}</span></td>
                    <td>{{ $page->page_path }}</td>
                    <td><strong>{{ number_format($page->views) }}</strong></td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <!-- Popüler Aramalar -->
    @if(count($popularSearches) > 0)
    <div class="section">
        <div class="section-title">🔍 Popüler Aramalar</div>
        <table>
            <thead>
                <tr>
                    <th style="width: 10%">Sıra</th>
                    <th style="width: 70%">Arama Terimi</th>
                    <th style="width: 20%">Sayı</th>
                </tr>
            </thead>
            <tbody>
                @foreach($popularSearches as $index => $search)
                <tr>
                    <td><span class="badge badge-warning">#{{ $index + 1 }}</span></td>
                    <td>{{ $search->search_term }}</td>
                    <td><strong>{{ number_format($search->count) }}</strong></td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>
    @endif

    <!-- Blog Performansı -->
    <div class="section">
        <div class="section-title">📝 Blog Performansı</div>
        <div class="stats-grid" style="margin-bottom: 20px;">
            <div class="stat-card">
                <div class="stat-label">Toplam Yazı</div>
                <div class="stat-value" style="font-size: 24px;">{{ $blogStats['total'] }}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Yayında</div>
                <div class="stat-value" style="font-size: 24px;">{{ $blogStats['published'] }}</div>
            </div>
        </div>
        <table>
            <thead>
                <tr>
                    <th style="width: 10%">Sıra</th>
                    <th style="width: 55%">Başlık</th>
                    <th style="width: 20%">Görüntüleme</th>
                    <th style="width: 15%">Tarih</th>
                </tr>
            </thead>
            <tbody>
                @foreach($blogStats['top_posts'] as $index => $post)
                <tr>
                    <td><span class="badge badge-success">#{{ $index + 1 }}</span></td>
                    <td>{{ $post->title }}</td>
                    <td><strong>{{ number_format($post->views) }}</strong></td>
                    <td>{{ $post->published_at ? $post->published_at->format('d.m.Y') : '-' }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>

    <!-- İlan İstatistikleri -->
    <div class="section">
        <div class="section-title">💼 İlan İstatistikleri</div>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Toplam İlan</div>
                <div class="stat-value" style="font-size: 24px;">{{ $jobStats['total'] }}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Aktif İlan</div>
                <div class="stat-value" style="font-size: 24px;">{{ $jobStats['active'] }}</div>
            </div>
        </div>
    </div>

    <!-- Mesaj İstatistikleri -->
    <div class="section">
        <div class="section-title">💬 Mesaj İstatistikleri</div>
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-label">Toplam Mesaj</div>
                <div class="stat-value" style="font-size: 24px;">{{ $messageStats['total'] }}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Okunmamış</div>
                <div class="stat-value" style="font-size: 24px;">{{ $messageStats['unread'] }}</div>
            </div>
        </div>
    </div>

    <div class="footer">
        <p><strong>Saatlik İş</strong> - Admin Panel Dashboard Raporu</p>
        <p>Bu rapor otomatik olarak oluşturulmuştur.</p>
        <p>© {{ date('Y') }} Saatlik İş. Tüm hakları saklıdır.</p>
    </div>

    <script>
        // Auto print dialog on load (optional)
        // window.onload = function() { window.print(); }
    </script>
</body>
</html>
