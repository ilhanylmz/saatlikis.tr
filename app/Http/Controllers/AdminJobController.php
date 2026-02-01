<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\JobListing;
use App\Models\Company;
use App\Models\Setting;
use Illuminate\Support\Facades\Redirect;

class AdminJobController extends Controller
{
    public function index(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $query = JobListing::with('company');

        // Apply filters
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhereHas('company', function($companyQuery) use ($search) {
                      $companyQuery->where('name', 'like', "%{$search}%");
                  });
            });
        }

        if ($request->has('status') && $request->status !== 'all') {
            try {
                $query->where('status', $request->status);
            } catch (\Exception $e) {
                // Status column doesn't exist yet, skip filter
            }
        }

        if ($request->has('type') && $request->type !== 'all') {
            try {
                $query->where('type', $request->type);
            } catch (\Exception $e) {
                // Type column doesn't exist yet, skip filter
            }
        }

        if ($request->has('location') && $request->location !== 'all') {
            $query->where(function($q) use ($request) {
                $q->where('location_city', 'like', "%{$request->location}%")
                  ->orWhere('location_district', 'like', "%{$request->location}%");
            });
        }

        $jobs = $query->orderBy('created_at', 'desc')->paginate(20)->withQueryString();

        // Get filter options
        $companies = Company::select('id', 'name')->orderBy('name')->get();
        $locations = JobListing::select('location_city')->distinct()->whereNotNull('location_city')->pluck('location_city');
        
        // Stats - check if status column exists
        $stats = [
            'total' => JobListing::count(),
            'active' => 0,
            'inactive' => 0,
            'pending' => 0,
        ];
        
        try {
            $stats['active'] = JobListing::where('status', 'active')->count();
            $stats['inactive'] = JobListing::where('status', 'inactive')->count();
            $stats['pending'] = JobListing::where('status', 'pending')->count();
        } catch (\Exception $e) {
            // Status column doesn't exist yet, use default values
            $stats['active'] = $stats['total'];
        }
        
        return Inertia::render('Admin/Jobs/Index', [
            'jobs' => $jobs,
            'filters' => [
                'search' => $request->search,
                'status' => $request->status ?? 'all',
                'type' => $request->type ?? 'all',
                'location' => $request->location ?? 'all',
            ],
            'companies' => $companies,
            'locations' => $locations,
            'stats' => $stats
        ]);
    }

    public function create()
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $companies = Company::select('id', 'name')->orderBy('name')->get();
        
        return Inertia::render('Admin/Jobs/Editor', [
            'job' => null,
            'companies' => $companies,
            'isEdit' => false
        ]);
    }

    public function store(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'company_id' => 'required|exists:companies,id',
            'location' => 'required|string|max:255',
            'type' => 'required|in:full-time,part-time,contract,internship,remote',
            'salary_min' => 'nullable|numeric|min:0',
            'salary_max' => 'nullable|numeric|min:0',
            'requirements' => 'nullable|string',
            'benefits' => 'nullable|string',
            'status' => 'required|in:active,inactive,pending',
            'expires_at' => 'nullable|date|after:today',
            'is_featured' => 'boolean',
            'is_urgent' => 'boolean',
        ]);

        // Handle image upload
        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $imageName = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
            $image->move(public_path('uploads/jobs'), $imageName);
            $validated['image_url'] = '/uploads/jobs/' . $imageName;
        }

        JobListing::create($validated);

        return Redirect::route('admin.jobs.index')->with('success', 'İş ilanı başarıyla oluşturuldu.');
    }

    public function edit($id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $job = JobListing::with('company')->findOrFail($id);
        $companies = Company::select('id', 'name')->orderBy('name')->get();
        
        return Inertia::render('Admin/Jobs/Editor', [
            'job' => $job,
            'companies' => $companies,
            'isEdit' => true
        ]);
    }

    public function update(Request $request, $id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $job = JobListing::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'company_id' => 'required|exists:companies,id',
            'location' => 'required|string|max:255',
            'type' => 'required|in:full-time,part-time,contract,internship,remote',
            'salary_min' => 'nullable|numeric|min:0',
            'salary_max' => 'nullable|numeric|min:0',
            'requirements' => 'nullable|string',
            'benefits' => 'nullable|string',
            'status' => 'required|in:active,inactive,pending',
            'expires_at' => 'nullable|date|after:today',
            'is_featured' => 'boolean',
            'is_urgent' => 'boolean',
        ]);

        // Handle image upload
        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($job->image_url && file_exists(public_path($job->image_url))) {
                unlink(public_path($job->image_url));
            }
            
            $image = $request->file('image');
            $imageName = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
            $image->move(public_path('uploads/jobs'), $imageName);
            $validated['image_url'] = '/uploads/jobs/' . $imageName;
        }

        $job->update($validated);

        return Redirect::route('admin.jobs.index')->with('success', 'İş ilanı başarıyla güncellendi.');
    }

    public function destroy($id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $job = JobListing::findOrFail($id);
        $job->delete();

        return Redirect::route('admin.jobs.index')->with('success', 'İş ilanı başarıyla silindi.');
    }

    public function toggleStatus(Request $request, $id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $job = JobListing::findOrFail($id);
        
        try {
            $currentStatus = $job->status ?? 'active';
            $newStatus = $currentStatus === 'active' ? 'inactive' : 'active';
            
            $job->update(['status' => $newStatus]);
            
            return response()->json(['success' => true, 'status' => $newStatus]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false, 
                'message' => 'Status kolonu henüz eklenmemiş. Lütfen migration çalıştırın.'
            ], 400);
        }
    }

    public function duplicate($id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $job = JobListing::findOrFail($id);
        
        $newJob = $job->replicate();
        $newJob->title = $job->title . ' (Kopya)';
        
        try {
            $newJob->status = 'inactive';
        } catch (\Exception $e) {
            // Status column doesn't exist yet
        }
        
        $newJob->created_at = now();
        $newJob->updated_at = now();
        $newJob->save();

        return Redirect::route('admin.jobs.edit', $newJob->id)->with('success', 'İş ilanı kopyalandı ve düzenleme modunda açıldı.');
    }

    public function settings()
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        try {
            $settings = \App\Models\Setting::where('key', 'job_data_source')->first();
            
            if ($settings && $settings->value) {
                \Illuminate\Support\Facades\Log::info('Settings found:', ['value' => $settings->value]);
                $currentSettings = is_array($settings->value) ? $settings->value : json_decode($settings->value, true);
            } else {
                \Illuminate\Support\Facades\Log::info('No settings found, using defaults');
                $currentSettings = [
                    'data_source' => 'database',
                    'api_endpoint' => 'https://panel.saatlikis.tr/api/jobs',
                    'api_key' => '',
                    'sync_interval' => 60,
                    'auto_sync' => false,
                ];
            }
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Settings error:', ['error' => $e->getMessage()]);
            // Settings table doesn't exist yet
            $currentSettings = [
                'data_source' => 'database',
                'api_endpoint' => 'https://panel.saatlikis.tr/api/jobs',
                'api_key' => '',
                'sync_interval' => 60,
                'auto_sync' => false,
            ];
        }

        \Illuminate\Support\Facades\Log::info('Rendering settings page with:', ['settings' => $currentSettings]);

        return Inertia::render('Admin/Jobs/Settings', [
            'currentSettings' => $currentSettings
        ]);
    }

    public function updateSettings(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $validated = $request->validate([
            'data_source' => 'required|in:database,api',
            'api_endpoint' => 'nullable|url',
            'api_key' => 'nullable|string',
            'sync_interval' => 'nullable|integer|min:5|max:1440',
            'auto_sync' => 'nullable|boolean',
        ]);

        // Boolean değeri düzelt
        $validated['auto_sync'] = isset($validated['auto_sync']) ? (bool)$validated['auto_sync'] : false;

        try {
            // Önce mevcut ayarı kontrol et
            $existingSetting = \App\Models\Setting::where('key', 'job_data_source')->first();
            
            \Illuminate\Support\Facades\Log::info('Updating settings', [
                'old_value' => $existingSetting ? $existingSetting->value : null,
                'new_value' => $validated
            ]);
            
            // Ayarı kaydet
            $setting = \App\Models\Setting::updateOrCreate(
                ['key' => 'job_data_source'],
                [
                    'value' => $validated,
                    'description' => 'İş ilanları veri kaynağı ayarları'
                ]
            );
            
            // Kaydedilen değeri kontrol et
            $setting->refresh();
            \Illuminate\Support\Facades\Log::info('Settings saved', [
                'saved_value' => $setting->value
            ]);

            // Tüm cache'i temizle
            \Illuminate\Support\Facades\Cache::flush();
            
            return Redirect::route('admin.jobs.settings')
                ->with('success', 'Ayarlar başarıyla kaydedildi.')
                ->with('saved_data_source', $validated['data_source']);
                
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Settings update failed', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return Redirect::route('admin.jobs.settings')
                ->with('error', 'Ayarlar kaydedilirken hata oluştu: ' . $e->getMessage());
        }
    }

    public function testApi(Request $request)
    {
        if (!session('is_admin')) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 401);
        }

        $validated = $request->validate([
            'api_endpoint' => 'required|url',
            'api_key' => 'nullable|string',
        ]);

        try {
            $headers = ['Accept' => 'application/json'];
            
            // API key varsa ekle
            if (!empty($validated['api_key'])) {
                $headers['Authorization'] = 'Bearer ' . $validated['api_key'];
            }
            
            // Test API connection
            $response = \Illuminate\Support\Facades\Http::timeout(10)
                ->withHeaders($headers)
                ->withoutVerifying() // SSL sertifika doğrulamasını atla
                ->get($validated['api_endpoint']);

            if ($response->successful()) {
                $data = $response->json();
                $count = is_array($data) ? count($data) : (isset($data['data']) ? count($data['data']) : 'Bilinmeyen');
                
                return response()->json([
                    'success' => true,
                    'message' => "API bağlantısı başarılı! {$count} ilan bulundu.",
                    'status' => $response->status()
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => 'API bağlantısı başarısız. HTTP ' . $response->status(),
                    'status' => $response->status()
                ]);
            }
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Bağlantı hatası: ' . $e->getMessage(),
                'status' => null
            ]);
        }
    }

    public function syncNow()
    {
        if (!session('is_admin')) {
            return response()->json(['success' => false, 'message' => 'Unauthorized'], 401);
        }

        try {
            // Trigger sync job
            \App\Jobs\SyncJobsFromApi::dispatch();
            
            return response()->json([
                'success' => true,
                'message' => 'Senkronizasyon başlatıldı!'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Senkronizasyon başlatılamadı: ' . $e->getMessage()
            ]);
        }
    }
}