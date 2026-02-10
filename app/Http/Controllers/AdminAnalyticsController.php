<?php

namespace App\Http\Controllers;

use App\Models\AnalyticsEvent;
use App\Models\BlogPost;
use App\Models\JobListing;
use App\Models\NewsletterSubscriber;
use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class AdminAnalyticsController extends Controller
{
    public function index(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $period = $request->get('period', '7days');
        $startDate = $this->getStartDate($period);

        // Page Views Over Time
        $pageViews = AnalyticsEvent::where('event_type', 'page_view')
            ->where('created_at', '>=', $startDate)
            ->select(DB::raw('DATE(created_at) as date'), DB::raw('count(*) as count'))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        // Top Pages
        $topPages = AnalyticsEvent::where('event_type', 'page_view')
            ->where('created_at', '>=', $startDate)
            ->select('page_path', DB::raw('count(*) as views'))
            ->groupBy('page_path')
            ->orderByDesc('views')
            ->limit(10)
            ->get();

        // Device Stats
        $deviceStats = [
            'mobile' => AnalyticsEvent::where('event_type', 'page_view')
                ->where('created_at', '>=', $startDate)
                ->where(function ($query) {
                    $query->where('user_agent', 'like', '%Mobile%')
                        ->orWhere('user_agent', 'like', '%Android%')
                        ->orWhere('user_agent', 'like', '%iPhone%');
                })->count(),
            'desktop' => AnalyticsEvent::where('event_type', 'page_view')
                ->where('created_at', '>=', $startDate)
                ->where('user_agent', 'not like', '%Mobile%')
                ->where('user_agent', 'not like', '%Android%')
                ->where('user_agent', 'not like', '%iPhone%')
                ->count(),
        ];

        // Popular Searches
        $popularSearches = AnalyticsEvent::where('event_type', 'search')
            ->where('created_at', '>=', $startDate)
            ->whereNotNull('search_term')
            ->select('search_term', DB::raw('count(*) as count'))
            ->groupBy('search_term')
            ->orderByDesc('count')
            ->limit(10)
            ->get();

        // Blog Performance
        $blogStats = [
            'total' => BlogPost::count(),
            'published' => BlogPost::where('is_published', true)->count(),
            'views' => BlogPost::sum('views'),
            'top_posts' => BlogPost::where('is_published', true)
                ->orderByDesc('views')
                ->limit(5)
                ->get(['id', 'title', 'views', 'published_at']),
        ];

        // Job Stats
        $jobStats = [
            'total' => JobListing::count(),
            'active' => JobListing::where('is_active', true)->count(),
            'recent' => JobListing::where('created_at', '>=', $startDate)->count(),
        ];

        // Newsletter Growth
        $newsletterGrowth = NewsletterSubscriber::where('created_at', '>=', $startDate)
            ->select(DB::raw('DATE(created_at) as date'), DB::raw('count(*) as count'))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        // Contact Messages
        $messageStats = [
            'total' => ContactMessage::where('created_at', '>=', $startDate)->count(),
            'unread' => ContactMessage::whereNull('read_at')->count(),
            'replied' => ContactMessage::whereNotNull('replied_at')->count(),
        ];

        // Hourly Activity (Last 24 hours)
        $hourlyActivity = AnalyticsEvent::where('event_type', 'page_view')
            ->where('created_at', '>=', Carbon::now()->subDay())
            ->select(DB::raw('HOUR(created_at) as hour'), DB::raw('count(*) as count'))
            ->groupBy('hour')
            ->orderBy('hour')
            ->get();

        // Unique Visitors (by IP)
        $uniqueVisitors = AnalyticsEvent::where('event_type', 'page_view')
            ->where('created_at', '>=', $startDate)
            ->distinct('ip_address')
            ->count('ip_address');

        return Inertia::render('Admin/Analytics/Advanced', [
            'period' => $period,
            'pageViews' => $pageViews,
            'topPages' => $topPages,
            'deviceStats' => $deviceStats,
            'popularSearches' => $popularSearches,
            'blogStats' => $blogStats,
            'jobStats' => $jobStats,
            'newsletterGrowth' => $newsletterGrowth,
            'messageStats' => $messageStats,
            'hourlyActivity' => $hourlyActivity,
            'uniqueVisitors' => $uniqueVisitors,
            'totalPageViews' => $pageViews->sum('count'),
        ]);
    }

    private function getStartDate($period)
    {
        return match ($period) {
            'today' => Carbon::today(),
            '7days' => Carbon::now()->subDays(7),
            '30days' => Carbon::now()->subDays(30),
            '90days' => Carbon::now()->subDays(90),
            default => Carbon::now()->subDays(7),
        };
    }
}
