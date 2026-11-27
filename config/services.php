<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    'openai' => [
        'key' => env('OPENAI_API_KEY'),
    ],

    'pexels' => [
        'key' => env('PEXELS_API_KEY'),
    ],

    'google' => [
        'analytics_property_id' => env('GOOGLE_ANALYTICS_PROPERTY_ID'),
    ],

    'twilio' => [
        'account_sid' => env('TWILIO_ACCOUNT_SID'),
        'auth_token' => env('TWILIO_AUTH_TOKEN'),
        'whatsapp_from' => env('TWILIO_WHATSAPP_FROM'), // whatsapp:+14155238886
    ],

    'maytapi' => [
        'product_id' => env('MAYTAPI_PRODUCT_ID'),
        'phone_id' => env('MAYTAPI_PHONE_ID'),
        'api_token' => env('MAYTAPI_API_TOKEN'),
    ],

    'panel_api' => [
        'key' => env('PANEL_API_KEY'),
        'employers_url' => env('PANEL_API_EMPLOYERS_URL', 'https://panel.saatlikis.tr/api/external/employers'),
        // Sektör listesi (adminden yönetilir). Yerelde test için .env'de yerel panele çevrilebilir.
        'categories_url' => env('PANEL_API_CATEGORIES_URL', 'https://panel.saatlikis.tr/api/categories'),
        // İletişim formu mesajları panel admin'deki Destek Talepleri'ne de düşsün.
        'support_url' => env('PANEL_API_SUPPORT_URL', 'https://panel.saatlikis.tr/api/external/support-tickets'),
    ],

];
