<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminAuth
{
    /**
     * Admin oturum kontrolü middleware.
     * Tüm admin route'larını merkezi olarak korur.
     * 2 saat inaktivite sonrası otomatik çıkış yapar.
     */
    private const SESSION_TIMEOUT_MINUTES = 120;

    public function handle(Request $request, Closure $next): Response
    {
        if (!session('is_admin')) {
            if ($request->expectsJson() || $request->ajax()) {
                return response()->json(['error' => 'Yetkisiz erişim'], 403);
            }
            return redirect()->route('admin.login');
        }

        // Session timeout kontrolü
        $lastActivity = session('admin_last_activity');
        if ($lastActivity && now()->diffInMinutes($lastActivity) > self::SESSION_TIMEOUT_MINUTES) {
            session()->forget(['is_admin', 'admin_id', 'admin_name', 'admin_email', 'admin_last_activity']);
            session()->invalidate();
            session()->regenerateToken();

            if ($request->expectsJson() || $request->ajax()) {
                return response()->json(['error' => 'Oturum süresi doldu'], 401);
            }
            return redirect()->route('admin.login')->with('error', 'Oturum süreniz doldu. Lütfen tekrar giriş yapın.');
        }

        // Son aktivite zamanını güncelle
        session(['admin_last_activity' => now()]);

        return $next($request);
    }
}
