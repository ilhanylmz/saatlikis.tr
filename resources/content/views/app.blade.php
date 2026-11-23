<!DOCTYPE html>
<html lang="tr" prefix="og: https://ogp.me/ns#">
<head>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-5MQ7H6H3T5"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  'analytics_storage': 'denied',
  'ad_storage': 'denied',
  'wait_for_update': 500
});
gtag('js', new Date());
gtag('config', 'G-5MQ7H6H3T5', { 'anonymize_ip': true });
</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5">
<meta name="csrf-token" content="{{ csrf_token() }}">
<meta name="msvalidate.01" content="A1CFD0A4F043C49D895DA5305539A9A3">
<meta name="google-site-verification" content="{{ config('app.google_site_verification', '') }}">
<meta name="description" content="Saatlik, part-time ve günlük iş ilanlarını keşfedin. Konumunuza yakın iş fırsatlarına hemen başvurun. Türkiye geneli güncel ilanlar burada!">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
<meta name="language" content="Turkish">
<meta http-equiv="content-language" content="tr">
<meta name="geo.region" content="TR">
<meta name="author" content="Saatlik İş">
<meta property="og:site_name" content="Saatlik İş">
<meta property="og:locale" content="tr_TR">
<meta property="og:type" content="website">
<meta property="og:image" content="https://saatlikis.tr/images/og-default.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Saatlik İş - Türkiye'nin En Büyük Saatlik İş Platformu">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@saatlikis">
<meta name="twitter:image" content="https://saatlikis.tr/images/og-default.png">
<meta name="twitter:image:alt" content="Saatlik İş - Türkiye'nin En Büyük Saatlik İş Platformu">
<link rel="alternate" hreflang="tr" href="https://saatlikis.tr">
<link rel="alternate" hreflang="x-default" href="https://saatlikis.tr">
<title inertia></title>
<meta name="theme-color" content="#FF5A3C">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="Saatlik İş">
<link rel="manifest" href="/manifest.json">
<link rel="icon" href="/favicon.ico?v=2" type="image/x-icon">
<link rel="shortcut icon" href="/favicon.ico?v=2" type="image/x-icon">
<link rel="apple-touch-icon" sizes="180x180" href="/images/icons/icon-192x192.png?v=2">
<link rel="preconnect" href="https://fonts.bunny.net" crossorigin>
<link rel="dns-prefetch" href="https://fonts.bunny.net">
<link rel="dns-prefetch" href="https://www.googletagmanager.com">
<link rel="dns-prefetch" href="https://www.google-analytics.com">
<link rel="dns-prefetch" href="https://images.pexels.com">
<link rel="dns-prefetch" href="https://panel.saatlikis.tr">
<link rel="icon" type="image/png" sizes="32x32" href="/images/logo.png?v=2">
<link rel="icon" type="image/png" sizes="16x16" href="/images/logo.png?v=2">
<meta name="msapplication-TileColor" content="#FF5A3C">
<meta name="msapplication-TileImage" content="/images/icons/icon-144x144.png">
<link href="https://fonts.bunny.net/css?family=figtree:400,500,600|inter:300,400,500,600,700,800|space-grotesk:300,400,500,600,700&display=swap" rel="stylesheet">
<script type="application/ld+json">{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'WebSite',
    '@id' => 'https://saatlikis.tr/#website',
    'name' => 'Saatlik İş',
    'alternateName' => ['Saatlik İş', 'Saatlik Is', 'saatlikis'],
    'url' => 'https://saatlikis.tr',
    'inLanguage' => 'tr-TR',
    'potentialAction' => [
        '@type' => 'SearchAction',
        'target' => [
            '@type' => 'EntryPoint',
            'urlTemplate' => 'https://saatlikis.tr/ilanlar?search={search_term_string}'
        ],
        'query-input' => 'required name=search_term_string'
    ]
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>
<script type="application/ld+json">{!! json_encode([
    '@context' => 'https://schema.org',
    '@type' => 'Organization',
    '@id' => 'https://saatlikis.tr/#organization',
    'name' => 'Saatlik İş',
    'legalName' => 'İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ',
    'url' => 'https://saatlikis.tr',
    'logo' => [
        '@type' => 'ImageObject',
        'url' => 'https://saatlikis.tr/images/logo.png',
        'width' => 512,
        'height' => 512
    ],
    'sameAs' => [
        'https://www.instagram.com/saatlikis.tr/',
        'https://www.youtube.com/@saatlikis'
    ]
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) !!}</script>
@routes
@viteReactRefresh
@vite(['resources/css/app.css', 'resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
@inertiaHead
</head>
<body class="font-sans antialiased">
@inertia
</body>
</html>
