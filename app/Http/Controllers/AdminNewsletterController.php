<?php

namespace App\Http\Controllers;

use App\Models\NewsletterSubscriber;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminNewsletterController extends Controller
{
    public function index(Request $request)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $query = NewsletterSubscriber::query();

        if ($request->filled('search')) {
            $query->where('email', 'like', '%' . $request->search . '%');
        }

        $subscribers = $query->latest()->paginate(20)->withQueryString();

        return Inertia::render('Admin/Newsletter/Index', [
            'subscribers' => $subscribers,
            'filters' => $request->only(['search'])
        ]);
    }

    public function store(Request $request)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $request->validate([
            'email' => 'required|email',
        ]);

        // Check if email was previously unsubscribed
        $existing = NewsletterSubscriber::where('email', $request->email)->first();
        
        if ($existing && !$existing->is_active) {
            return back()->withErrors([
                'email' => 'Bu email adresi daha önce mail almayı reddetmiş. Tekrar eklenemez.'
            ]);
        }

        if ($existing && $existing->is_active) {
            return back()->withErrors([
                'email' => 'Bu email adresi zaten kayıtlı.'
            ]);
        }

        NewsletterSubscriber::create([
            'email' => $request->email,
            'is_active' => true,
        ]);

        return back()->with('success', 'Abone başarıyla eklendi.');
    }

    public function toggle($id)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $subscriber = NewsletterSubscriber::findOrFail($id);
        $subscriber->update([
            'is_active' => !$subscriber->is_active
        ]);

        return back()->with('success', 'Abone durumu başarıyla güncellendi.');
    }

    public function destroy($id)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $subscriber = NewsletterSubscriber::findOrFail($id);
        $subscriber->delete();

        return back()->with('success', 'Abone tamamen silindi.');
    }
}
