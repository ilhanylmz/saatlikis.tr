<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use App\Models\AnalyticsEvent;
use App\Models\BlogPost;
use App\Models\JobListing;
use App\Models\NewsletterSubscriber;
use App\Models\ContactMessage;
use Carbon\Carbon;
use Inertia\Inertia;

class AdminExportController extends Controller
{
    public function exportDashboardPDF(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $period = $request->get('period', '7days');
        $startDate = $this->getStartDate($period);

        // Collect all data
        $data = $this->collectDashboardData($startDate, $period);

        // Return HTML view that can be printed as PDF
        return view('exports.dashboard-pdf', $data);
    }

    public function exportDashboardExcel(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $period = $request->get('period', '7days');
        $startDate = $this->getStartDate($period);

        // Collect all data
        $data = $this->collectDashboardData($startDate, $period);

        // Create CSV (Excel compatible)
        $filename = 'dashboard_report_' . date('Y-m-d_H-i-s') . '.csv';
        $handle = fopen('php://temp', 'r+');

        // Write header
        fputcsv($handle, ['Saatlik İş - Dashboard Raporu']);
        fputcsv($handle, ['Oluşturulma Tarihi: ' . date('d.m.Y H:i:s')]);
        fputcsv($handle, ['Periyot: ' . $this->getPeriodLabel($period)]);
        fputcsv($handle, []);

        // General Stats
        fputcsv($handle, ['GENEL İSTATİSTİKLER']);
        fputcsv($handle, ['Metrik', 'Değer']);
        fputcsv($handle, ['Toplam Sayfa Görüntüleme', $data['totalPageViews']]);
        fputcsv($handle, ['Benzersiz Ziyaretçi', $data['uniqueVisitors']]);
        fputcsv($handle, ['Toplam İlanlar', $data['jobStats']['total']]);
        fputcsv($handle, ['Aktif İlanlar', $data['jobStats']['active']]);
        fputcsv($handle, ['Blog Yazıları', $data['blogStats']['total']]);
        fputcsv($handle, ['Blog Görüntüleme', $data['blogStats']['views']]);
        fputcsv($handle, ['Newsletter Aboneleri', $data['newsletterTotal']]);
        fputcsv($handle, ['Okunmamış Mesajlar', $data['messageStats']['unread']]);
        fputcsv($handle, []);

        // Device Stats
        fputcsv($handle, ['CİHAZ DAĞILIMI']);
        fputcsv($handle, ['Cihaz', 'Sayı', 'Yüzde']);
        $totalDevices = $data['deviceStats']['mobile'] + $data['deviceStats']['desktop'];
        if ($totalDevices > 0) {
            fputcsv($handle, [
                'Mobil', 
                $data['deviceStats']['mobile'],
                round(($data['deviceStats']['mobile'] / $totalDevices) * 100, 2) . '%'
            ]);
            fputcsv($handle, [
                'Masaüstü', 
                $data['deviceStats']['desktop'],
                round(($data['deviceStats']['desktop'] / $totalDevices) * 100, 2) . '%'
            ]);
        }
        fputcsv($handle, []);

        // Top Pages
        fputcsv($handle, ['EN ÇOK ZİYARET EDİLEN SAYFALAR']);
        fputcsv($handle, ['Sıra', 'Sayfa', 'Görüntüleme']);
        foreach ($data['topPages'] as $index => $page) {
            fputcsv($handle, [$index + 1, $page->page_path, $page->views]);
        }
        fputcsv($handle, []);

        // Popular Searches
        if (count($data['popularSearches']) > 0) {
            fputcsv($handle, ['POPÜLER ARAMALAR']);
            fputcsv($handle, ['Sıra', 'Arama Terimi', 'Sayı']);
            foreach ($data['popularSearches'] as $index => $search) {
                fputcsv($handle, [$index + 1, $search->search_term, $search->count]);
            }
            fputcsv($handle, []);
        }

        // Top Blog Posts
        fputcsv($handle, ['EN POPÜLER BLOG YAZILARI']);
        fputcsv($handle, ['Sıra', 'Başlık', 'Görüntüleme', 'Yayın Tarihi']);
        foreach ($data['blogStats']['top_posts'] as $index => $post) {
            fputcsv($handle, [
                $index + 1, 
                $post->title, 
                $post->views,
                $post->published_at ? $post->published_at->format('d.m.Y') : '-'
            ]);
        }

        rewind($handle);
        $csv = stream_get_contents($handle);
        fclose($handle);

        // Add BOM for Excel UTF-8 support
        $csv = "\xEF\xBB\xBF" . $csv;

        return response($csv, 200, [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
        ]);
    }

    private function collectDashboardData($startDate, $period)
    {
        // Page Views
        $pageViews = AnalyticsEvent::where('event_type', 'page_view')
            ->where('created_at', '>=', $startDate)
            ->select(\DB::raw('DATE(created_at) as date'), \DB::raw('count(*) as count'))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        // Top Pages
        $topPages = AnalyticsEvent::where('event_type', 'page_view')
            ->where('created_at', '>=', $startDate)
            ->select('page_path', \DB::raw('count(*) as views'))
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
            ->select('search_term', \DB::raw('count(*) as count'))
            ->groupBy('search_term')
            ->orderByDesc('count')
            ->limit(10)
            ->get();

        // Blog Stats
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

        // Message Stats
        $messageStats = [
            'total' => ContactMessage::where('created_at', '>=', $startDate)->count(),
            'unread' => ContactMessage::whereNull('read_at')->count(),
            'replied' => ContactMessage::whereNotNull('replied_at')->count(),
        ];

        // Unique Visitors
        $uniqueVisitors = AnalyticsEvent::where('event_type', 'page_view')
            ->where('created_at', '>=', $startDate)
            ->distinct('ip_address')
            ->count('ip_address');

        return [
            'period' => $period,
            'periodLabel' => $this->getPeriodLabel($period),
            'startDate' => $startDate->format('d.m.Y'),
            'endDate' => now()->format('d.m.Y'),
            'generatedAt' => now()->format('d.m.Y H:i:s'),
            'pageViews' => $pageViews,
            'topPages' => $topPages,
            'deviceStats' => $deviceStats,
            'popularSearches' => $popularSearches,
            'blogStats' => $blogStats,
            'jobStats' => $jobStats,
            'messageStats' => $messageStats,
            'uniqueVisitors' => $uniqueVisitors,
            'totalPageViews' => $pageViews->sum('count'),
            'newsletterTotal' => NewsletterSubscriber::count(),
        ];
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

    private function getPeriodLabel($period)
    {
        return match ($period) {
            'today' => 'Bugün',
            '7days' => 'Son 7 Gün',
            '30days' => 'Son 30 Gün',
            '90days' => 'Son 90 Gün',
            default => 'Son 7 Gün',
        };
    }
}
