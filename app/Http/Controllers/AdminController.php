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

        // Check credentials against database
        $admin = \App\Models\AdminUser::where('email', $credentials['username'])
            ->where('is_active', true)
            ->first();
        
        if ($admin && Hash::check($credentials['password'], $admin->password)) {
            // Clear rate limiter on successful login
            RateLimiter::clear($key);
            
            // Update last login
            $admin->update(['last_login_at' => now()]);
            
            // Regenerate session to prevent fixation
            $request->session()->regenerate();
            session([
                'is_admin' => true, 
                'admin_id' => $admin->id,
                'admin_name' => $admin->name,
                'admin_email' => $admin->email
            ]);
            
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

        // --- Dashboard Stats ---
        
        // 1. Blog Stats
        $totalPosts = \App\Models\BlogPost::count();
        $publishedPosts = \App\Models\BlogPost::where('is_published', true)->count();
        $draftPosts = $totalPosts - $publishedPosts;

        // 2. Jobs & Employers (Fully Local)
        $totalJobs = \Illuminate\Support\Facades\Cache::remember('dashboard_total_jobs', 300, function () {
            try { return \App\Models\JobListing::count(); } catch (\Exception $e) { return 0; }
        });
        $totalEmployers = \Illuminate\Support\Facades\Cache::remember('dashboard_total_companies', 300, function () {
            try { return \App\Models\Company::count(); } catch (\Exception $e) { return 0; }
        });

        // 3. Analytics Stats
        // Exclude admin pages from stats
        $analyticsQuery = \App\Models\AnalyticsEvent::where('page_path', 'not like', '/admin%');

        // Total Page Views (excluding admin)
        $totalPageViews = (clone $analyticsQuery)->where('event_type', 'page_view')->count();
        
        // Top 5 Pages (excluding admin)
        $topPages = (clone $analyticsQuery)->where('event_type', 'page_view')
            ->select('page_path', \Illuminate\Support\Facades\DB::raw('count(*) as count'))
            ->whereNotNull('page_path')
            ->where('page_path', '!=', '')
            ->groupBy('page_path')
            ->orderByDesc('count')
            ->limit(5)
            ->get();

        // Recent Activity (excluding admin)
        $latestEvents = (clone $analyticsQuery)->latest()
            ->take(10)
            ->get();

        // Popular Searches (excluding admin)
        $popularSearches = (clone $analyticsQuery)->where('event_type', 'search')
            ->select('search_term', \Illuminate\Support\Facades\DB::raw('count(*) as count'))
            ->whereNotNull('search_term')
            ->where('search_term', '!=', '')
            ->groupBy('search_term')
            ->orderByDesc('count')
            ->limit(5)
            ->get();

        // Simple Device/Browser Stats (from User Agent) - Excluding admin
        $mobileVisits = (clone $analyticsQuery)->where('event_type', 'page_view')
            ->where(function ($query) {
                $query->where('user_agent', 'like', '%Mobile%')
                      ->orWhere('user_agent', 'like', '%Android%')
                      ->orWhere('user_agent', 'like', '%iPhone%');
            })->count();
            
        $desktopVisits = $totalPageViews > 0 ? ($totalPageViews - $mobileVisits) : 0;

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'total_posts' => $totalPosts,
                'published_posts' => $publishedPosts,
                'draft_posts' => $draftPosts,
                'total_jobs' => $totalJobs,
                'total_employers' => $totalEmployers,
                'analytics' => [
                    'total_pageviews' => $totalPageViews,
                    'active_users' => 0, 
                    'latest_events' => $latestEvents,
                    'popular_searches' => $popularSearches,
                    'top_pages' => $topPages,
                    'device_stats' => [
                        'mobile' => $mobileVisits,
                        'desktop' => $desktopVisits
                    ]
                ]
            ]
        ]);
    }

    public function trackEvent(Request $request)
    {
        $data = $request->validate([
            'event_type' => 'required|string',
            'page_url' => 'required|string',
            'page_path' => 'required|string',
            'element_text' => 'nullable|string',
            'element_url' => 'nullable|string',
            'search_term' => 'nullable|string',
            'session_id' => 'nullable|string',
        ]);

        \App\Models\AnalyticsEvent::create(array_merge($data, [
            'ip_address' => $request->ip(),
            'user_agent' => $request->header('User-Agent'),
        ]));

        return response()->json(['success' => true]);
    }

    public function analytics(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $query = \App\Models\AnalyticsEvent::query()
            ->where('page_path', 'not like', '/admin%')
            ->orderBy('created_at', 'desc');

        // Apply filters
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('page_path', 'like', "%{$search}%")
                  ->orWhere('ip_address', 'like', "%{$search}%")
                  ->orWhere('element_text', 'like', "%{$search}%")
                  ->orWhere('search_term', 'like', "%{$search}%");
            });
        }

        if ($request->has('type') && $request->type !== 'all') {
            $query->where('event_type', $request->type);
        }

        if ($request->has('date') && $request->date !== 'all') {
            switch ($request->date) {
                case 'today':
                    $query->whereDate('created_at', \Carbon\Carbon::today());
                    break;
                case 'week':
                    $query->whereBetween('created_at', [\Carbon\Carbon::now()->startOfWeek(), \Carbon\Carbon::now()->endOfWeek()]);
                    break;
                case 'month':
                    $query->whereMonth('created_at', \Carbon\Carbon::now()->month);
                    break;
            }
        }

        $events = $query->paginate(50)->withQueryString();

        return Inertia::render('Admin/Analytics', [
            'events' => $events,
            'filters' => [
                'search' => $request->search,
                'type' => $request->type ?? 'all',
                'date' => $request->date ?? 'all',
            ]
        ]);
    }

    public function logout()
    {
        session()->forget(['is_admin', 'admin_username']);
        session()->invalidate();
        session()->regenerateToken();
        
        return Redirect::route('admin.login');
    }
}
