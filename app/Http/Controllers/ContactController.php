<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function submit(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'message' => 'required|string|max:5000',
        ]);

        // Save to database
        $contactMessage = ContactMessage::create([
            'first_name' => $validated['first_name'],
            'last_name' => $validated['last_name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'message' => $validated['message'],
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        // Admin'e bildirim gönder
        try {
            $adminEmail = \App\Models\SiteSetting::where('key', 'contact_email')->value('value') ?? 'bilgi@saatlikis.tr';
            Mail::to($adminEmail)->queue(new \App\Mail\ContactNotificationMail($contactMessage));
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Contact notification mail failed: ' . $e->getMessage());
        }

        // Panel admin > Destek Talepleri'ne de gönder (tüm talepler tek yerde,
        // admin'den yanıtlanabilsin). Panel ulaşılamazsa form yine çalışır.
        $apiKey = config('services.panel_api.key');
        if ($apiKey) {
            try {
                \Illuminate\Support\Facades\Http::withHeaders(['X-API-KEY' => $apiKey])
                    ->acceptJson()
                    ->timeout(5)
                    ->post(config('services.panel_api.support_url'), [
                        'name' => trim($validated['first_name'] . ' ' . $validated['last_name']),
                        'email' => $validated['email'],
                        'phone' => $validated['phone'] ?? null,
                        'message' => $validated['message'],
                    ])
                    ->throw();
            } catch (\Throwable $e) {
                \Illuminate\Support\Facades\Log::warning('Contact → panel support ticket failed: ' . $e->getMessage());
            }
        }

        return back()->with('success', 'Mesajınız başarıyla gönderildi!');
    }
}
