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
                'admin_email' => $admin->email,
                'admin_last_activity' => now(),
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
        // Collect stats — optimized with fewer queries
        $weekAgo = now()->subDays(7);
        $today = today();

        $stats = \Illuminate\Support\Facades\Cache::remember('admin_dashboard_stats', 120, function () use ($weekAgo, $today) {
            $analyticsBase = \App\Models\AnalyticsEvent::where('event_type', 'page_view');

            $weeklyBase = (clone $analyticsBase)->where('created_at', '>=', $weekAgo);
            $todayBase = (clone $analyticsBase)->whereDate('created_at', $today);

            return [
                'totalJobs' => \App\Models\JobListing::count(),
                'totalBlogs' => \App\Models\BlogPost::count(),
                'publishedBlogs' => \App\Models\BlogPost::where('is_published', true)->count(),
                'totalSubscribers' => \App\Models\NewsletterSubscriber::count(),
                'totalMessages' => \App\Models\ContactMessage::unread()->count(),
                'totalFaqs' => \App\Models\Faq::count(),
                'totalPromoCards' => \App\Models\PromoCard::count(),
                'totalCampaigns' => \App\Models\Campaign::count(),
                'weeklyPageViews' => (clone $weeklyBase)->count(),
                'weeklyUniqueVisitors' => (clone $weeklyBase)
                    ->selectRaw('COUNT(DISTINCT COALESCE(session_id, ip_address)) as unique_count')
                    ->value('unique_count'),
                'todayPageViews' => (clone $todayBase)->count(),
                'todayUniqueVisitors' => (clone $todayBase)
                    ->selectRaw('COUNT(DISTINCT COALESCE(session_id, ip_address)) as unique_count')
                    ->value('unique_count'),
            ];
        });

        // Recent activities from analytics
        $recentActivities = \App\Models\AnalyticsEvent::select('event_type', 'page_path', 'created_at', 'search_term')
            ->whereIn('event_type', ['page_view', 'search', 'click'])
            ->where('page_path', 'not like', '/admin%')
            ->orderByDesc('created_at')
            ->limit(15)
            ->get()
            ->map(fn($e) => [
                'type' => $e->event_type,
                'path' => $e->page_path,
                'search_term' => $e->search_term,
                'time' => $e->created_at->diffForHumans(),
            ]);

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentActivities' => $recentActivities,
        ]);
    }

    public function trackEvent(Request $request)
    {
        try {
            $data = $request->validate([
                'event_type' => 'required|string|in:page_view,click,search,scroll,js_error,form_submit',
                'page_url' => 'required|string|max:2048',
                'page_path' => 'required|string|max:500',
                'element_text' => 'nullable|string|max:255',
                'element_url' => 'nullable|string|max:2048',
                'search_term' => 'nullable|string|max:255',
                'session_id' => 'nullable|string|max:100',
            ]);

            $userAgent = $request->header('User-Agent');
            // user_agent kolonunun taşmasını önle
            if ($userAgent && strlen($userAgent) > 65535) {
                $userAgent = substr($userAgent, 0, 65535);
            }

            \App\Models\AnalyticsEvent::create(array_merge($data, [
                'ip_address' => $request->ip(),
                'user_agent' => $userAgent,
            ]));

            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Track event error: ' . $e->getMessage());
            return response()->json(['success' => false, 'error' => 'Tracking failed'], 500);
        }
    }

    public function analytics(Request $request)
    {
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
