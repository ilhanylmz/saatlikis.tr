<?php

namespace App\Http\Controllers;

use App\Models\WhatsAppContact;
use App\Models\WhatsAppTemplate;
use App\Models\WhatsAppCampaign;
use App\Models\WhatsAppLog;
use App\Models\WhatsAppGroup;
use App\Services\WhatsAppService;
use App\Jobs\SendWhatsAppMessageJob;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminWhatsAppController extends Controller
{
    protected $whatsappService;

    public function __construct(WhatsAppService $whatsappService)
    {
        $this->whatsappService = $whatsappService;
    }

    // ==================== CONTACTS ====================
    
    public function contacts()
    {
        $contacts = WhatsAppContact::with('groups')->orderBy('created_at', 'desc')->get();
        $groups = WhatsAppGroup::withCount('contacts')->orderBy('name')->get();
        
        // Daha önce mesaj gönderilmiş telefonlar
        $sentPhones = WhatsAppLog::where('status', '!=', 'failed')
            ->distinct()
            ->pluck('phone')
            ->toArray();
        
        $stats = [
            'total' => WhatsAppContact::count(),
            'active' => WhatsAppContact::where('is_active', true)->where('is_opted_out', false)->count(),
            'opted_out' => WhatsAppContact::where('is_opted_out', true)->count(),
            'inactive' => WhatsAppContact::where('is_active', false)->count(),
            'from_api' => WhatsAppContact::where('source', 'api')->count(),
            'last_sync' => WhatsAppContact::where('source', 'api')->max('synced_at'),
        ];

        return Inertia::render('Admin/WhatsApp/Contacts', [
            'contacts' => $contacts,
            'groups' => $groups,
            'stats' => $stats,
            'sentPhones' => $sentPhones,
        ]);
    }

    /**
     * panel.saatlikis.tr/api/external/employers API'sinden kişileri senkronize et
     */
    public function syncFromApi(Request $request)
    {
        $apiKey = config('services.panel_api.key');
        $apiUrl = config('services.panel_api.employers_url');

        if (!$apiKey) {
            return redirect()->back()->with('error', 'PANEL_API_KEY .env dosyasında tanımlı değil');
        }

        $imported = 0;
        $updated = 0;
        $skipped = 0;
        $page = 1;

        try {
            do {
                $response = \Illuminate\Support\Facades\Http::withHeaders([
                    'X-API-KEY' => $apiKey,
                ])->timeout(15)->get($apiUrl, [
                    'per_page' => 100,
                    'page' => $page,
                ]);

                if (!$response->successful()) {
                    return redirect()->back()->with('error', 'API hatası: ' . $response->status());
                }

                $data = $response->json();
                $employers = $data['data'] ?? [];
                $lastPage = $data['pagination']['last_page'] ?? 1;

                foreach ($employers as $employer) {
                    $phone = $this->whatsappService->formatPhone($employer['phone'] ?? '');

                    if (!$phone || !$this->whatsappService->validatePhone($phone)) {
                        $skipped++;
                        continue;
                    }

                    $existing = WhatsAppContact::where('phone', $phone)
                        ->orWhere('external_id', $employer['id'])
                        ->first();

                    if ($existing) {
                        // Opted-out ise güncelleme yapma, sadece bilgileri güncelle
                        $existing->update([
                            'external_id' => $employer['id'],
                            'name' => $employer['full_name'] ?? $existing->name,
                            'company_name' => $employer['company_name'] ?? $existing->company_name,
                            'city' => $employer['city'] ?? $existing->city,
                            'district' => $employer['district'] ?? $existing->district,
                            'email' => $employer['email'] ?? $existing->email,
                            'source' => 'api',
                            'synced_at' => now(),
                        ]);
                        $updated++;
                    } else {
                        WhatsAppContact::create([
                            'external_id' => $employer['id'],
                            'phone' => $phone,
                            'name' => $employer['full_name'] ?? null,
                            'company_name' => $employer['company_name'] ?? null,
                            'city' => $employer['city'] ?? null,
                            'district' => $employer['district'] ?? null,
                            'email' => $employer['email'] ?? null,
                            'source' => 'api',
                            'synced_at' => now(),
                            'is_active' => true,
                            'is_opted_out' => false,
                        ]);
                        $imported++;
                    }
                }

                $page++;
            } while ($page <= $lastPage);

            $msg = "Senkronizasyon tamamlandı: {$imported} yeni, {$updated} güncellendi, {$skipped} atlandı";
            return redirect()->back()->with('success', $msg);

        } catch (\Exception $e) {
            \Log::error('WhatsApp API Sync Error: ' . $e->getMessage());
            return redirect()->back()->with('error', 'Senkronizasyon hatası: ' . $e->getMessage());
        }
    }

    public function storeContact(Request $request)
    {
        $validated = $request->validate([
            'phone' => 'required|string|unique:whatsapp_contacts,phone',
            'name' => 'nullable|string',
            'tags' => 'nullable|string',
            'notes' => 'nullable|string',
        ]);

        // Convert tags string to array
        if (!empty($validated['tags'])) {
            $validated['tags'] = array_map('trim', explode(',', $validated['tags']));
        }

        WhatsAppContact::create($validated);

        return redirect()->back()->with('success', 'Kişi eklendi');
    }

    public function deleteContact($id)
    {
        WhatsAppContact::findOrFail($id)->delete();
        return redirect()->back()->with('success', 'Kişi silindi');
    }

    public function bulkImportContacts(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:xlsx,xls,csv,txt',
        ]);

        try {
            $file = $request->file('file');
            $extension = strtolower($file->getClientOriginalExtension());
            
            \Log::info('WhatsApp Import Started:', [
                'filename' => $file->getClientOriginalName(),
                'extension' => $extension,
                'size' => $file->getSize(),
            ]);
            
            $data = [];
            
            if ($extension === 'xlsx' || $extension === 'xls') {
                // Excel okuma - SimpleXLSX kullan (GD gerektirmez)
                if (class_exists('\Shuchkin\SimpleXLSX')) {
                    $xlsx = \Shuchkin\SimpleXLSX::parse($file->getRealPath());
                    if ($xlsx) {
                        $data = $xlsx->rows();
                    } else {
                        return redirect()->back()->with('error', 'Excel dosyası okunamadı: ' . \Shuchkin\SimpleXLSX::parseError());
                    }
                } else {
                    return redirect()->back()->with('error', 'Excel desteği için kütüphane yüklü değil. Lütfen CSV kullanın.');
                }
            } else {
                // CSV okuma - farklı encoding'leri dene
                $content = file_get_contents($file->getRealPath());
                
                // UTF-8 BOM varsa kaldır
                $content = preg_replace('/^\xEF\xBB\xBF/', '', $content);
                
                // Windows-1254 (Türkçe) encoding'den UTF-8'e çevir
                if (!mb_check_encoding($content, 'UTF-8')) {
                    $content = mb_convert_encoding($content, 'UTF-8', 'Windows-1254');
                }
                
                // Satırlara böl
                $lines = explode("\n", $content);
                
                foreach ($lines as $line) {
                    $line = trim($line);
                    if (empty($line)) continue;
                    
                    // Virgül, noktalı virgül veya tab ile ayrılmış olabilir
                    if (strpos($line, "\t") !== false) {
                        $row = explode("\t", $line);
                    } elseif (strpos($line, ';') !== false) {
                        $row = explode(';', $line);
                    } else {
                        $row = str_getcsv($line);
                    }
                    
                    $data[] = array_map('trim', $row);
                }
            }

            \Log::info('WhatsApp Import Data Loaded:', [
                'total_rows' => count($data),
                'first_row' => $data[0] ?? null,
            ]);

            if (empty($data)) {
                return redirect()->back()->with('error', 'Dosya boş veya okunamadı');
            }

            $imported = 0;
            $skipped = 0;
            $errors = [];

            // İlk satırı kontrol et - başlık mı yoksa veri mi?
            $firstRow = $data[0];
            $hasHeader = false;
            
            // Eğer ilk satır "telefon", "phone", "numara" gibi kelimeler içeriyorsa başlıktır
            if (!empty($firstRow[0])) {
                $firstCell = mb_strtolower(trim($firstRow[0]), 'UTF-8');
                if (in_array($firstCell, ['telefon', 'phone', 'numara', 'number', 'tel', 'gsm'])) {
                    $hasHeader = true;
                    array_shift($data); // Başlığı atla
                    \Log::info('WhatsApp Import: Header row detected and skipped');
                }
            }

            foreach ($data as $index => $row) {
                // Boş satırları atla
                if (empty($row) || (empty($row[0]) && empty($row[1]))) {
                    continue;
                }

                try {
                    // Telefon numarasını al (ilk sütun)
                    $phoneRaw = trim((string)$row[0]);
                    
                    // Boş ise atla
                    if (empty($phoneRaw)) {
                        $skipped++;
                        continue;
                    }

                    // Telefon numarasını formatla
                    $phone = $this->whatsappService->formatPhone($phoneRaw);
                    
                    // Telefon numarası geçerli mi?
                    if (!$this->whatsappService->validatePhone($phone)) {
                        $errors[] = "Satır " . ($index + 2) . ": Geçersiz telefon - $phoneRaw";
                        $skipped++;
                        continue;
                    }

                    // Zaten var mı?
                    if (WhatsAppContact::where('phone', $phone)->exists()) {
                        $skipped++;
                        continue;
                    }

                    // İsim (2. sütun)
                    $name = !empty($row[1]) ? trim((string)$row[1]) : null;
                    
                    // Etiketler (3. sütun) - virgül veya noktalı virgülle ayrılmış
                    $tags = null;
                    if (!empty($row[2])) {
                        $tagsRaw = trim((string)$row[2]);
                        // Virgül veya noktalı virgülle ayır
                        $tagsSplit = preg_split('/[,;]/', $tagsRaw);
                        $tags = array_map('trim', array_filter($tagsSplit));
                    }
                    
                    // Notlar (4. sütun)
                    $notes = !empty($row[3]) ? trim((string)$row[3]) : null;

                    // Kişiyi oluştur
                    WhatsAppContact::create([
                        'phone' => $phone,
                        'name' => $name,
                        'tags' => $tags,
                        'notes' => $notes,
                    ]);

                    $imported++;

                } catch (\Exception $e) {
                    $errors[] = "Satır " . ($index + 2) . ": " . $e->getMessage();
                    $skipped++;
                    \Log::error('WhatsApp Import Row Error:', [
                        'row' => $index + 2,
                        'data' => $row,
                        'error' => $e->getMessage(),
                    ]);
                }
            }

            \Log::info('WhatsApp Import Completed:', [
                'imported' => $imported,
                'skipped' => $skipped,
                'errors' => count($errors),
            ]);

            $message = "$imported kişi eklendi";
            if ($skipped > 0) {
                $message .= ", $skipped atlandı";
            }
            
            if (!empty($errors) && count($errors) <= 5) {
                $message .= ". Hatalar: " . implode('; ', $errors);
            } elseif (!empty($errors)) {
                $message .= ". " . count($errors) . " hata oluştu (detaylar log'da)";
            }

            return redirect()->back()->with('success', $message);

        } catch (\Exception $e) {
            \Log::error('WhatsApp Import Error: ' . $e->getMessage(), [
                'trace' => $e->getTraceAsString(),
            ]);
            return redirect()->back()->with('error', 'Import hatası: ' . $e->getMessage());
        }
    }

    // ==================== TEMPLATES ====================
    
    public function templates()
    {
        $templates = WhatsAppTemplate::orderBy('created_at', 'desc')->get();
        
        $stats = [
            'total' => WhatsAppTemplate::count(),
            'approved' => WhatsAppTemplate::where('status', 'approved')->count(),
            'pending' => WhatsAppTemplate::where('status', 'pending')->count(),
            'active' => WhatsAppTemplate::where('is_active', true)->count(),
        ];

        return Inertia::render('Admin/WhatsApp/Templates', [
            'templates' => $templates,
            'stats' => $stats,
        ]);
    }

    public function storeTemplate(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'body' => 'required|string',
            'footer' => 'nullable|string',
            'category' => 'required|in:marketing,utility,authentication',
            'media' => 'nullable|file|mimes:jpg,jpeg,png,gif,mp4,pdf,webm,mov,avi|max:51200', // 50MB
        ]);

        // Extract variables from body
        preg_match_all('/\{\{(\w+)\}\}/', $validated['body'], $matches);
        $validated['variables'] = $matches[1] ?? [];
        $validated['status'] = 'pending';
        $validated['is_active'] = true;

        // Handle media upload
        if ($request->hasFile('media')) {
            $file = $request->file('media');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('whatsapp/media', $filename, 'public');
            $validated['media_url'] = '/storage/' . $path;
            $mimeType = $file->getMimeType();
            if (str_starts_with($mimeType, 'image/')) {
                $validated['media_type'] = 'image';
            } elseif (str_starts_with($mimeType, 'video/')) {
                $validated['media_type'] = 'video';
            } else {
                $validated['media_type'] = 'document';
            }
        } elseif ($request->filled('media_url_external')) {
            // External URL (video link veya görsel URL)
            $externalUrl = $request->input('media_url_external');
            $validated['media_url'] = $externalUrl;
            // URL'den tip tahmin et
            $ext = strtolower(pathinfo(parse_url($externalUrl, PHP_URL_PATH), PATHINFO_EXTENSION));
            $validated['media_type'] = in_array($ext, ['mp4', 'mov', 'avi', 'webm']) ? 'video' : 'image';
        }

        WhatsAppTemplate::create($validated);
        return redirect()->back()->with('success', 'Şablon oluşturuldu');
    }

    public function deleteTemplate($id)
    {
        WhatsAppTemplate::findOrFail($id)->delete();
        return redirect()->back()->with('success', 'Şablon silindi');
    }

    public function editTemplate($id)
    {
        $template = WhatsAppTemplate::findOrFail($id);
        return Inertia::render('Admin/WhatsApp/TemplateEdit', [
            'template' => $template,
        ]);
    }

    public function updateTemplate(Request $request, $id)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'body' => 'required|string',
            'footer' => 'nullable|string',
            'category' => 'required|in:marketing,utility,authentication',
            'media' => 'nullable|file|mimes:jpg,jpeg,png,gif,mp4,pdf,webm,mov,avi|max:51200', // 50MB
            'remove_media' => 'nullable|boolean',
        ]);

        // Extract variables from body
        preg_match_all('/\{\{(\w+)\}\}/', $validated['body'], $matches);
        $validated['variables'] = $matches[1] ?? [];

        $template = WhatsAppTemplate::findOrFail($id);

        // Handle media removal
        if ($request->has('remove_media') && $request->remove_media) {
            if ($template->media_url) {
                // Delete old file
                $oldPath = str_replace('/storage/', '', $template->media_url);
                \Storage::disk('public')->delete($oldPath);
            }
            $validated['media_url'] = null;
            $validated['media_type'] = null;
        }

        // Handle new media upload
        if ($request->hasFile('media')) {
            // Delete old file if exists
            if ($template->media_url && str_starts_with($template->media_url, '/storage/')) {
                $oldPath = str_replace('/storage/', '', $template->media_url);
                \Storage::disk('public')->delete($oldPath);
            }

            $file = $request->file('media');
            $filename = time() . '_' . $file->getClientOriginalName();
            $path = $file->storeAs('whatsapp/media', $filename, 'public');
            $validated['media_url'] = '/storage/' . $path;
            $mimeType = $file->getMimeType();
            if (str_starts_with($mimeType, 'image/')) {
                $validated['media_type'] = 'image';
            } elseif (str_starts_with($mimeType, 'video/')) {
                $validated['media_type'] = 'video';
            } else {
                $validated['media_type'] = 'document';
            }
        } elseif ($request->filled('media_url_external')) {
            $externalUrl = $request->input('media_url_external');
            $validated['media_url'] = $externalUrl;
            $ext = strtolower(pathinfo(parse_url($externalUrl, PHP_URL_PATH), PATHINFO_EXTENSION));
            $validated['media_type'] = in_array($ext, ['mp4', 'mov', 'avi', 'webm']) ? 'video' : 'image';
        }

        $template->update($validated);

        return redirect()->route('admin.whatsapp.templates')->with('success', 'Şablon güncellendi');
    }

    // ==================== GROUPS ====================

    public function storeGroup(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'color' => 'nullable|string|max:7',
            'description' => 'nullable|string',
        ]);

        WhatsAppGroup::create($validated);
        return redirect()->back()->with('success', 'Grup oluşturuldu');
    }

    public function updateGroup(Request $request, $id)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'color' => 'nullable|string|max:7',
            'description' => 'nullable|string',
        ]);

        WhatsAppGroup::findOrFail($id)->update($validated);
        return redirect()->back()->with('success', 'Grup güncellendi');
    }

    public function deleteGroup($id)
    {
        WhatsAppGroup::findOrFail($id)->delete();
        return redirect()->back()->with('success', 'Grup silindi');
    }

    public function addContactsToGroup(Request $request, $id)
    {
        $request->validate([
            'contact_ids' => 'required|array',
            'contact_ids.*' => 'exists:whatsapp_contacts,id',
        ]);

        $group = WhatsAppGroup::findOrFail($id);
        $group->contacts()->syncWithoutDetaching($request->contact_ids);
        $group->update(['contacts_count' => $group->contacts()->count()]);

        return redirect()->back()->with('success', count($request->contact_ids) . ' kişi gruba eklendi');
    }

    public function removeContactFromGroup($groupId, $contactId)
    {
        $group = WhatsAppGroup::findOrFail($groupId);
        $group->contacts()->detach($contactId);
        $group->update(['contacts_count' => $group->contacts()->count()]);

        return redirect()->back()->with('success', 'Kişi gruptan çıkarıldı');
    }

    /**
     * Belirli bir tarihteki kişileri otomatik gruba ekle
     */
    public function autoCreateGroup(Request $request)
    {
        $request->validate(['date' => 'required|date']);
        
        $date = $request->date;
        $label = \Carbon\Carbon::parse($date)->format('d M Y');
        $groupName = "$label Kişileri";

        // Grup varsa bul, yoksa oluştur
        $group = WhatsAppGroup::firstOrCreate(
            ['name' => $groupName],
            ['color' => '#' . substr(md5($date), 0, 6), 'description' => "$label tarihinde eklenen kişiler"]
        );

        // O tarihteki kişileri bul
        $contactIds = WhatsAppContact::whereDate('created_at', $date)
            ->where('is_active', true)
            ->where('is_opted_out', false)
            ->pluck('id')
            ->toArray();

        if (empty($contactIds)) {
            return redirect()->back()->with('error', 'Bu tarihte kişi bulunamadı');
        }

        $group->contacts()->syncWithoutDetaching($contactIds);
        $group->update(['contacts_count' => $group->contacts()->count()]);

        return redirect()->back()->with('success', "\"$groupName\" grubu oluşturuldu - {$group->contacts_count} kişi");
    }

    // ==================== CAMPAIGNS ====================
    
    public function campaigns()
    {
        $campaigns = WhatsAppCampaign::with('template')
            ->orderBy('created_at', 'desc')
            ->get();
        
        $stats = [
            'total' => WhatsAppCampaign::count(),
            'sent' => WhatsAppCampaign::where('status', 'sent')->count(),
            'scheduled' => WhatsAppCampaign::where('status', 'scheduled')->count(),
            'total_recipients' => WhatsAppCampaign::sum('total_recipients'),
        ];

        return Inertia::render('Admin/WhatsApp/Campaigns', [
            'campaigns' => $campaigns,
            'stats' => $stats,
        ]);
    }

    public function createCampaign()
    {
        $templates = WhatsAppTemplate::where('is_active', true)->get();
        $contacts = WhatsAppContact::active()->get();
        $groups = WhatsAppGroup::withCount('contacts')->orderBy('name')->get();

        return Inertia::render('Admin/WhatsApp/CampaignCreate', [
            'templates' => $templates,
            'contacts' => $contacts,
            'groups' => $groups,
        ]);
    }

    public function storeCampaign(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'template_id' => 'required|exists:whatsapp_templates,id',
            'group_id' => 'nullable|exists:whatsapp_groups,id',
            'scheduled_at' => 'nullable|date',
        ]);

        // Alıcı sayısını hesapla
        if (!empty($validated['group_id'])) {
            $group = WhatsAppGroup::findOrFail($validated['group_id']);
            $recipientCount = $group->contacts()->active()->count();
        } else {
            $recipientCount = WhatsAppContact::active()->count();
        }

        $validated['total_recipients'] = $recipientCount;
        $validated['status'] = 'draft';

        WhatsAppCampaign::create($validated);

        return redirect()->back()->with('success', "Kampanya oluşturuldu ($recipientCount kişi)");
    }

    public function sendCampaign($id)
    {
        $campaign = WhatsAppCampaign::with('template')->findOrFail($id);
        
        if ($campaign->status !== 'draft') {
            return redirect()->back()->with('error', 'Bu kampanya zaten gönderilmiş');
        }

        // Grup varsa grup kişilerini al, yoksa tüm aktif kişileri
        if (!empty($campaign->group_id)) {
            $group = WhatsAppGroup::findOrFail($campaign->group_id);
            $contacts = $group->contacts()->active()->get();
        } else {
            $contacts = WhatsAppContact::active()->get();
        }
        
        if ($contacts->isEmpty()) {
            return redirect()->back()->with('error', 'Aktif kişi bulunamadı');
        }

        // Aynı şablonu daha önce almış kişileri filtrele (duplicate mesaj engelleme)
        $alreadySentPhones = WhatsAppLog::where('template_id', $campaign->template_id)
            ->where('status', '!=', 'failed')
            ->pluck('phone')
            ->toArray();

        $filteredContacts = $contacts->filter(function ($contact) use ($alreadySentPhones) {
            return !in_array($contact->phone, $alreadySentPhones);
        });

        if ($filteredContacts->isEmpty()) {
            return redirect()->back()->with('error', 'Bu şablon tüm kişilere zaten gönderilmiş. Farklı bir şablon seçin.');
        }

        // Kampanya güncelle
        $campaign->update([
            'status' => 'sending',
            'sent_at' => now(),
            'total_recipients' => $filteredContacts->count(),
        ]);

        // Job'ları dispatch et
        foreach ($filteredContacts as $contact) {
            SendWhatsAppMessageJob::dispatch($campaign, $contact);
        }

        // Sync queue ise hemen güncelle
        if (config('queue.default') === 'sync') {
            $campaign->update(['status' => 'sent']);
        }

        $skipped = $contacts->count() - $filteredContacts->count();
        $msg = "Kampanya gönderiliyor ({$filteredContacts->count()} kişi)";
        if ($skipped > 0) {
            $msg .= " - $skipped kişi daha önce bu mesajı aldığı için atlandı";
        }

        return redirect()->back()->with('success', $msg);
    }

    public function deleteCampaign($id)
    {
        WhatsAppCampaign::findOrFail($id)->delete();
        return redirect()->back()->with('success', 'Kampanya silindi');
    }

    // ==================== LOGS ====================
    
    public function logs(Request $request)
    {
        $query = WhatsAppLog::with(['contact', 'campaign', 'template'])
            ->orderBy('sent_at', 'desc');

        // Filters
        if ($request->search) {
            $query->where('phone', 'like', '%' . $request->search . '%');
        }
        if ($request->status) {
            $query->where('status', $request->status);
        }

        $logs = $query->paginate(50);
        
        $stats = [
            'total' => WhatsAppLog::count(),
            'sent' => WhatsAppLog::where('status', 'sent')->count(),
            'delivered' => WhatsAppLog::whereNotNull('delivered_at')->count(),
            'read' => WhatsAppLog::whereNotNull('read_at')->count(),
            'failed' => WhatsAppLog::where('status', 'failed')->count(),
        ];

        // Webhook bilgisi
        $webhookUrl = url('/webhook/whatsapp/maytapi');
        $webhookInfo = [
            'url' => $webhookUrl,
            'csrf_exempt' => true,
            'recent_webhooks' => $this->getRecentWebhooks(),
        ];

        return Inertia::render('Admin/WhatsApp/Logs', [
            'logs' => $logs,
            'stats' => $stats,
            'filters' => $request->only(['search', 'status']),
            'webhookInfo' => $webhookInfo,
        ]);
    }

    /**
     * Son webhook çağrılarını log'dan al
     */
    protected function getRecentWebhooks()
    {
        try {
            $logFile = storage_path('logs/laravel.log');
            if (!file_exists($logFile)) {
                return [];
            }

            $lines = file($logFile);
            $webhooks = [];
            
            // Son 1000 satırı kontrol et
            $lines = array_slice($lines, -1000);
            
            foreach ($lines as $line) {
                if (strpos($line, 'WhatsApp Webhook Received:') !== false) {
                    $webhooks[] = [
                        'time' => substr($line, 1, 19), // Timestamp
                        'line' => trim($line),
                    ];
                }
            }

            return array_slice(array_reverse($webhooks), 0, 10);
        } catch (\Exception $e) {
            return [];
        }
    }
}

