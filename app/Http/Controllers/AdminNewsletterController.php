<?php

namespace App\Http\Controllers;

use App\Models\NewsletterSubscriber;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminNewsletterController extends Controller
{
    public function index(Request $request)
    {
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

    public function toggle($id)
    {
        $subscriber = NewsletterSubscriber::findOrFail($id);
        $subscriber->update([
            'is_active' => !$subscriber->is_active
        ]);

        return back()->with('success', 'Abone durumu başarıyla güncellendi.');
    }

    public function destroy($id)
    {
        $subscriber = NewsletterSubscriber::findOrFail($id);
        $subscriber->delete();

        return back()->with('success', 'Abone tamamen silindi.');
    }
}
