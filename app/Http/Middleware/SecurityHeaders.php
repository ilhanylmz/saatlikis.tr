<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);
        
        // HSTS - Force HTTPS for 1 year
        if (!app()->environment('local')) {
            $response->headers->set(
                'Strict-Transport-Security',
                'max-age=31536000; includeSubDomains; preload'
            );
        }
        
        // Prevent clickjacking
        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');

        // Prevent MIME type sniffing
        $response->headers->set('X-Content-Type-Options', 'nosniff');

        // XSS Protection
        $response->headers->set('X-XSS-Protection', '1; mode=block');

        // Referrer Policy
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        
        // Permissions Policy
        $response->headers->set(
            'Permissions-Policy',
            'geolocation=(self), microphone=(), camera=(), payment=(self)'
        );
        
        // Content Security Policy (local ortamda devre dışı - Vite IPv6 uyumsuzluğu)
        if (!app()->environment('local')) {
            $csp = implode('; ', [
                "default-src 'self'",
                "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://www.google-analytics.com https://unpkg.com https://static.cloudflareinsights.com",
                "style-src 'self' 'unsafe-inline' https://fonts.bunny.net https://fonts.googleapis.com https://unpkg.com",
                "img-src 'self' data: https: blob:",
                "font-src 'self' https://fonts.bunny.net https://fonts.gstatic.com",
                "connect-src 'self' https://api.openai.com https://api.pexels.com https://www.google-analytics.com https://nominatim.openstreetmap.org https://ipapi.co https://panel.saatlikis.tr https://unpkg.com",
                "frame-src 'self' https://www.google.com https://www.instagram.com",
                "worker-src 'self' blob:",
                "object-src 'none'",
                "base-uri 'self'",
                "form-action 'self'",
                "frame-ancestors 'self'",
                "upgrade-insecure-requests"
            ]);
            $response->headers->set('Content-Security-Policy', $csp);
        }
        
        return $response;
    }
}
