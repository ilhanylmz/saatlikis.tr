<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <title>{{ $campaign->subject }}</title>
    <style type="text/css">
        body {
            width: 100% !important;
            height: 100%;
            margin: 0;
            padding: 0;
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: #f1f5f9;
            color: #1e293b;
            line-height: 1.6;
        }
        .wrapper {
            background-color: #f1f5f9;
            width: 100%;
            padding: 40px 0;
        }
        .container {
            width: 100%;
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 20px 50px rgba(0,0,0,0.05);
        }
        .header {
            padding: 40px 20px;
            text-align: center;
        }
        .logo {
            max-height: 50px;
            width: auto;
        }
        .banner {
            width: 100%;
            height: auto;
            display: block;
        }
        .content {
            padding: 40px;
        }
        .campaign-body {
            font-size: 16px;
            color: #475569;
            margin-bottom: 30px;
        }
        .btn-container {
            text-align: center;
            margin-top: 40px;
            margin-bottom: 20px;
        }
        .btn {
            display: inline-block;
            background-color: #0f172a;
            color: #ffffff !important;
            padding: 16px 40px;
            border-radius: 14px;
            text-decoration: none;
            font-weight: 800;
            font-size: 16px;
            letter-spacing: -0.01em;
            box-shadow: 0 10px 25px rgba(15, 23, 42, 0.2);
        }
        .footer {
            padding: 40px;
            text-align: center;
            background-color: #f8fafc;
            border-top: 1px solid #f1f5f9;
        }
        .footer-text {
            font-size: 12px;
            color: #94a3b8;
            margin-bottom: 20px;
        }
        .unsubscribe-link {
            color: #ef4444;
            text-decoration: underline;
            font-weight: 700;
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <div class="container">
            <div class="header">
                <img src="{{ $message->embed(public_path('images/logo.png')) }}" alt="{{ config('app.name') }}" class="logo">
            </div>

            @if($campaign->banner_image)
                <img src="{{ str_starts_with($campaign->banner_image, 'http') ? $campaign->banner_image : url($campaign->banner_image) }}" alt="Campaign Banner" class="banner">
            @endif

            <div class="content">
                <div class="campaign-body">
                    {!! nl2br(e($campaign->content)) !!}
                </div>

                @if($campaign->button_text && $campaign->button_url)
                    <div class="btn-container">
                        <a href="{{ $campaign->button_url }}" class="btn">{{ $campaign->button_text }}</a>
                    </div>
                @endif
            </div>

            <div class="footer">
                <p class="footer-text">
                    <strong>{{ config('app.name') }}</strong><br>
                    Profesyonel Saatlik İş Platformu
                </p>
                <p class="footer-text">
                    Bu e-postayı kampanya duyurularımıza abone olduğunuz için aldınız.<br>
                    Artık bu tür e-postalar almak istemiyor musunuz? 
                    <a href="{{ $unsubscribeUrl }}" class="unsubscribe-link">Buradan iptal edin</a>.
                </p>
                <p class="footer-text">© {{ date('Y') }} Tüm hakları saklıdır.</p>
            </div>
        </div>
    </div>
</body>
</html>
