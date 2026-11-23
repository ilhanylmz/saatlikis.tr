<?php

namespace App\Http\Controllers;

use App\Models\Campaign;
use App\Jobs\SendCampaignJob;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminCampaignController extends Controller
{
    public function index()
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $campaigns = Campaign::latest()->get();
        return Inertia::render('Admin/Campaign/Index', [
            'campaigns' => $campaigns
        ]);
    }

    public function create()
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        return Inertia::render('Admin/Campaign/Editor');
    }

    public function store(Request $request)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'subject' => 'required|string|max:255',
            'content' => 'required|string',
            'banner_image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:5120',
            'button_text' => 'nullable|string|max:50',
            'button_url' => 'nullable|string',
        ]);

        if ($request->hasFile('banner_image')) {
            $file = $request->file('banner_image');
            $filename = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('uploads/campaigns'), $filename);
            $data['banner_image'] = '/uploads/campaigns/' . $filename;
        }

        Campaign::create($data);

        return redirect()->route('admin.campaigns.index')->with('success', 'Kampanya başarıyla taslak olarak oluşturuldu.');
    }

    public function edit(Campaign $campaign)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        return Inertia::render('Admin/Campaign/Editor', [
            'campaign' => $campaign
        ]);
    }

    public function update(Request $request, Campaign $campaign)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'subject' => 'required|string|max:255',
            'content' => 'required|string',
            'banner_image' => 'nullable', // Could be file or string (existing)
            'button_text' => 'nullable|string|max:50',
            'button_url' => 'nullable|string',
        ]);

        if ($request->hasFile('banner_image')) {
            // Delete old file if exists and is local
            if ($campaign->banner_image && str_starts_with($campaign->banner_image, '/uploads/')) {
                $oldPath = public_path($campaign->banner_image);
                if (file_exists($oldPath)) @unlink($oldPath);
            }

            $file = $request->file('banner_image');
            $filename = time() . '_' . $file->getClientOriginalName();
            $file->move(public_path('uploads/campaigns'), $filename);
            $data['banner_image'] = '/uploads/campaigns/' . $filename;
        } else if (is_string($request->banner_image) && str_starts_with($request->banner_image, 'http')) {
             $data['banner_image'] = $request->banner_image;
        } else {
            unset($data['banner_image']);
        }

        $campaign->update($data);

        return redirect()->route('admin.campaigns.index')->with('success', 'Kampanya güncellendi.');
    }

    public function destroy(Campaign $campaign)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $campaign->delete();
        return redirect()->back()->with('success', 'Kampanya silindi.');
    }

    public function send(Campaign $campaign)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        if ($campaign->status !== 'draft') {
            return redirect()->back()->with('error', 'Bu kampanya zaten gönderilmiş veya gönderim aşamasında.');
        }

        SendCampaignJob::dispatch($campaign);

        return redirect()->back()->with('success', 'Kampanya gönderimi arka planda başlatıldı.');
    }

    public function sendTest(Request $request, Campaign $campaign)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $request->validate(['email' => 'required|email']);
        
        // Find or create a temporary subscriber object for testing
        $subscriber = \App\Models\NewsletterSubscriber::first() ?? new \App\Models\NewsletterSubscriber(['email' => $request->email]);
        
        \Mail::to($request->email)->send(new \App\Mail\CampaignMail($campaign, $subscriber));

        return redirect()->back()->with('success', 'Test e-postası gönderildi: ' . $request->email);
    }

    public function duplicate(Campaign $campaign)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $newCampaign = $campaign->replicate();
        $newCampaign->title = $campaign->title . ' (Kopya)';
        $newCampaign->status = 'draft';
        $newCampaign->total_sent = 0;
        $newCampaign->sent_at = null;
        $newCampaign->save();

        return redirect()->route('admin.campaigns.index')->with('success', 'Kampanya kopyalandı.');
    }

    public function reset(Campaign $campaign)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $campaign->update([
            'status' => 'draft',
            'total_sent' => 0,
            'sent_at' => null
        ]);

        return redirect()->back()->with('success', 'Kampanya durumu sıfırlandı ve taslağa çekildi.');
    }
}
