<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <title>{{ $post->title ?? 'Haftalık Blog Özeti' }}</title>
    <style type="text/css">
        /* Base */
        body {
            width: 100% !important;
            height: 100%;
            margin: 0;
            padding: 0;
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: #f8fafc;
            color: #1e293b;
            line-height: 1.6;
        }
        
        /* Layout */
        .wrapper {
            background-color: #f8fafc;
            width: 100%;
            padding: 40px 0;
        }
        
        .container {
            width: 100%;
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        
        /* Header */
        .header {
            text-align: center;
            padding: 40px 20px 30px;
            background: #ffffff;
        }
        
        .logo {
            max-height: 54px;
            width: auto;
            display: inline-block;
        }

        .header-divider {
            height: 1px;
            background: linear-gradient(to right, rgba(234, 88, 12, 0), rgba(234, 88, 12, 0.2), rgba(234, 88, 12, 0));
            width: 80%;
            margin: 20px auto 0;
        }
        
        /* Content Body */
        .content {
            padding: 20px 40px 40px;
        }
        
        .intro-section {
            margin-bottom: 30px;
        }

        .intro-text {
            font-size: 17px;
            color: #475569;
            margin: 0;
            line-height: 1.7;
            white-space: pre-wrap;
        }
        
        /* Featured Post Card */
        .blog-hero {
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            overflow: hidden;
            margin-bottom: 35px;
            background-color: #ffffff;
        }
        
        .hero-img-container {
            width: 100%;
            height: 280px;
            overflow: hidden;
            background-color: #f1f5f9;
        }

        .hero-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }
        
        .card-body {
            padding: 30px;
        }

        .category-tag {
            display: inline-block;
            background-color: #fff7ed;
            color: #ea580c;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            padding: 4px 12px;
            border-radius: 9999px;
            margin-bottom: 12px;
        }
        
        .post-title {
            margin: 0 0 16px;
            font-size: 24px;
            font-weight: 800;
            color: #0f172a;
            line-height: 1.2;
            letter-spacing: -0.02em;
        }

        .post-link {
            text-decoration: none;
            color: inherit;
        }
        
        .post-excerpt {
            font-size: 16px;
            color: #64748b;
            margin-bottom: 24px;
            line-height: 1.6;
        }
        
        /* Premium Action Button */
        .btn-wrapper {
            margin-top: 10px;
            text-align: center;
        }
        
        .btn {
            display: inline-block;
            background-color: #ea580c;
            background-image: linear-gradient(to right, #ea580c, #f97316);
            color: #ffffff !important;
            font-weight: 600;
            font-size: 15px;
            padding: 14px 36px;
            border-radius: 10px;
            text-decoration: none;
            box-shadow: 0 10px 15px -3px rgba(234, 88, 12, 0.4);
        }
        
        /* Outro & Signature */
        .outro-section {
            margin-top: 40px;
            padding-top: 30px;
            border-top: 1px solid #f1f5f9;
        }

        .outro-text {
            font-size: 15px;
            color: #475569;
            line-height: 1.6;
            white-space: pre-wrap;
            font-style: italic;
        }
        
        /* Social Section */
        .social-bar {
            text-align: center;
            padding: 30px 20px;
            background-color: #ffffff;
            border-top: 1px solid #f1f5f9;
        }

        .social-text {
            font-size: 13px;
            color: #94a3b8;
            margin-bottom: 15px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .social-links {
            margin: 0;
            padding: 0;
        }

        .social-icon {
            display: inline-block;
            margin: 0 12px;
            text-decoration: none;
            transition: transform 0.2s;
        }

        .social-img {
            width: 32px;
            height: 32px;
            display: block;
        }

        /* Footer */
        .footer {
            background-color: #f8fafc;
            padding: 40px 20px;
            text-align: center;
            font-size: 12px;
            color: #94a3b8;
            line-height: 1.8;
        }
        
        .footer-links {
            margin-top: 25px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
        }

        .unsubscribe-box {
            background-color: #fff1f2;
            padding: 15px;
            border-radius: 8px;
            display: inline-block;
            margin-top: 10px;
        }

        .unsubscribe-link {
            color: #e11d48 !important;
            font-weight: 700 !important;
            text-decoration: underline !important;
        }

        /* Mobile Adjustments */
        @media only screen and (max-width: 600px) {
            .wrapper { padding: 0; }
            .container { border-radius: 0; }
            .content { padding: 24px; }
            .hero-img-container { height: 200px; }
            .post-title { font-size: 20px; }
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <div class="container">
            <!-- Header Section -->
            <div class="header">
                {{-- Logo with standard public path embed --}}
                <img src="{{ $message->embed(public_path('images/logo.png')) }}" alt="{{ config('app.name') }}" class="logo">
                <div class="header-divider"></div>
            </div>

            <!-- Content Area -->
            <div class="content">
                <!-- Personal Greeting -->
                @if($intro)
                <div class="intro-section">
                    <p class="intro-text">{{ $intro }}</p>
                </div>
                @endif
                
                <!-- Main Featured Card -->
                @if($post)
                <div class="blog-hero">
                    <a href="{{ route('blog.show', ['slug' => $post->slug]) }}" class="post-link">
                        @if($post->image)
                        <div class="hero-img-container">
                            <img src="{{ $post->image }}" alt="{{ $post->title }}" class="hero-image">
                        </div>
                        @endif
                        <div class="card-body">
                            <div class="category-tag">{{ $post->category ?? 'Ek İş & Kariyer' }}</div>
                            <h2 class="post-title">{{ $post->title }}</h2>
                            <div class="post-excerpt">{{ $post->excerpt }}</div>
                            
                            <div class="btn-wrapper">
                                <span class="btn">Yazıyı Okumaya Başla</span>
                            </div>
                        </div>
                    </a>
                </div>
                @endif

                <!-- Closing Section -->
                @if($outro)
                <div class="outro-section">
                    <p class="outro-text">{{ $outro }}</p>
                </div>
                @endif
            </div>

            <!-- Social Media Section -->
            <div class="social-bar">
                <div class="social-text">Bizi Takip Edin</div>
                <div class="social-links">
                    <a href="https://instagram.com/saatlikis.tr" class="social-icon">
                        <img src="https://img.icons8.com/fluent/96/000000/instagram-new.png" alt="Instagram" class="social-img">
                    </a>
                    <a href="https://youtube.com/@saatlikis" class="social-icon">
                        <img src="https://img.icons8.com/fluent/96/000000/youtube-play.png" alt="YouTube" class="social-img">
                    </a>
                </div>
            </div>

            <!-- Footer Section -->
            <div class="footer">
                <p>
                    <strong>{{ config('app.name') }} Ekibi</strong><br>
                    Profesyonel Saatlik İş Platformu
                </p>
                <p>&copy; {{ date('Y') }} Tüm hakları saklıdır.</p>
                
                <div class="footer-links">
                    @if(isset($unsubscribeUrl) && $unsubscribeUrl !== '#')
                        <div class="unsubscribe-box">
                            <span style="color: #64748b;">Artık bu bülteni almak istemiyor musunuz?</span><br>
                            <a href="{{ $unsubscribeUrl }}" class="unsubscribe-link">Abonelikten Ayrıl</a>
                        </div>
                    @endif
                </div>
            </div>
        </div>
    </div>
</body>
</html>
