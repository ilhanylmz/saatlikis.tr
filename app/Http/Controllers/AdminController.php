<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;

class AdminController extends Controller
{
    public function login()
    {
        if (session('is_admin')) {
            return Redirect::route('admin.dashboard');
        }
        return Inertia::render('Admin/Login');
    }

    public function authenticate(Request $request)
    {
        $credentials = $request->validate([
            'username' => ['required', 'string'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        // Rate limiting: Max 5 attempts per minute per IP
        $key = 'admin-login:' . $request->ip();
        
        if (RateLimiter::tooManyAttempts($key, 5)) {
            $seconds = RateLimiter::availableIn($key);
            throw ValidationException::withMessages([
                'username' => "Çok fazla deneme yaptınız. Lütfen {$seconds} saniye sonra tekrar deneyin.",
            ]);
        }

        // Check credentials against environment variables
        // In production, these should be in database with hashed passwords
        $adminUsername = env('ADMIN_USERNAME', 'admin@saatlikis.tr');
        $adminPasswordHash = env('ADMIN_PASSWORD_HASH');
        
        if ($credentials['username'] === $adminUsername && 
            Hash::check($credentials['password'], $adminPasswordHash)) {
            
            // Clear rate limiter on successful login
            RateLimiter::clear($key);
            
            // Regenerate session to prevent fixation
            $request->session()->regenerate();
            session(['is_admin' => true, 'admin_username' => $adminUsername]);
            
            return Redirect::route('admin.dashboard');
        }

        // Increment failed attempts
        RateLimiter::hit($key, 60);

        throw ValidationException::withMessages([
            'username' => 'Girdiğiniz bilgiler hatalı.',
        ]);
    }

    public function dashboard()
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }
        return Inertia::render('Admin/Dashboard');
    }

    public function editHero()
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $path = resource_path('content/hero.json');
        if (!file_exists($path)) {
            $elements = []; 
        } else {
            $elements = json_decode(file_get_contents($path), true);
        }

        return Inertia::render('Admin/HeroEditor', [
            'heroElements' => $elements
        ]);
    }

    public function updateHero(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $validated = $request->validate([
            'elements' => 'required|array',
            'elements.*.type' => 'required|string',
            'elements.*.content' => 'required|string|max:5000',
        ]);

        $elements = $validated['elements'];
        $path = resource_path('content/hero.json');
        
        if (!file_exists(dirname($path))) {
            mkdir(dirname($path), 0755, true);
        }

        file_put_contents($path, json_encode($elements, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        return back()->with('success', 'Hero alanı güncellendi.');
    }

    public function logout()
    {
        session()->forget(['is_admin', 'admin_username']);
        session()->invalidate();
        session()->regenerateToken();
        
        return Redirect::route('admin.login');
    }
}
