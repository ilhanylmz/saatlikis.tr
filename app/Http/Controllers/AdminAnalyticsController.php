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

        $range = $request->input('range', '7d');
        $startDate = $this->getStartDate($range);

        // 1. Page View Trend (Group by Date)
        // Fix: Use raw date expression for grouping to satisfy full_group_by
        $pageViews = AnalyticsEvent::select(
            DB::raw('DATE(created_at) as date'),
            DB::raw('count(*) as count')
        )
            ->where('event_type', 'page_view')
            ->where('created_at', '>=', $startDate)
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date', 'asc')
            ->get();

        // 2. Top Visited Pages
        $topPages = AnalyticsEvent::select('page_path', DB::raw('count(*) as count'))
            ->where('event_type', 'page_view')
            ->where('created_at', '>=', $startDate)
            ->groupBy('page_path')
            ->orderByDesc('count')
            ->limit(10)
            ->get();

        // 3. Device Statistics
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

        // 4. Popular Searches
        $popularSearches = AnalyticsEvent::select('search_term', DB::raw('count(*) as count'))
            ->where('event_type', 'search')
            ->whereNotNull('search_term')
            ->where('search_term', '!=', '')
            ->where('created_at', '>=', $startDate)
            ->groupBy('search_term')
            ->orderByDesc('count')
            ->limit(10)
            ->get();

        // 5. Blog & Job Interaction
        $blogViews = AnalyticsEvent::where('event_type', 'view_blog')
             ->where('created_at', '>=', $startDate)
             ->count();

        $jobViews = AnalyticsEvent::where('event_type', 'view_job')
             ->where('created_at', '>=', $startDate)
             ->count();

        // 6. Newsletter Growth
        $newsletterGrowth = NewsletterSubscriber::select(
            DB::raw('DATE(created_at) as date'),
            DB::raw('count(*) as count')
        )
            ->where('created_at', '>=', $startDate)
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date', 'asc')
            ->get();

        // 7. Message Stats (group by month since no subject column)
        $messageStats = ContactMessage::select(
            DB::raw('DATE(created_at) as date'),
            DB::raw('count(*) as count')
        )
             ->where('created_at', '>=', $startDate)
             ->groupBy(DB::raw('DATE(created_at)'))
             ->orderBy('date', 'asc')
             ->get();

        // 8. Hourly Activity Heatmap
        // Fix: Use raw hour expression for grouping
        $hourlyActivity = AnalyticsEvent::select(
            DB::raw('HOUR(created_at) as hour'),
            DB::raw('count(*) as count')
        )
            ->where('created_at', '>=', $startDate)
            ->groupBy(DB::raw('HOUR(created_at)'))
            ->orderBy('hour', 'asc')
            ->get();

        // 9. Unique Visitors
        $uniqueVisitors = AnalyticsEvent::where('created_at', '>=', $startDate)
            ->distinct('session_id')
            ->count('session_id');

        return Inertia::render('Admin/Analytics/Advanced', [
            'pageViews' => $pageViews,
            'topPages' => $topPages,
            'deviceStats' => $deviceStats,
            'popularSearches' => $popularSearches,
            'contentStats' => [
                'blog_views' => $blogViews,
                'job_views' => $jobViews
            ],
            'newsletterGrowth' => $newsletterGrowth,
            'messageStats' => $messageStats,
            'hourlyActivity' => $hourlyActivity,
            'uniqueVisitors' => $uniqueVisitors,
            'dateRange' => request('range', '7d')
        ]);
    }

    private function getStartDate($period = '7d')
    {
        return match ($period) {
            'today', '1d' => Carbon::today(),
            '7d' => Carbon::now()->subDays(7),
            '30d' => Carbon::now()->subDays(30),
            '90d' => Carbon::now()->subDays(90),
            'all' => Carbon::now()->subYears(5),
            default => Carbon::now()->subDays(7),
        };
    }
}
