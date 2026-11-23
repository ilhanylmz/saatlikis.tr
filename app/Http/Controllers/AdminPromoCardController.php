<?php

namespace App\Http\Controllers;

use App\Models\PromoCard;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class AdminPromoCardController extends Controller
{
    public function index()
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $promoCards = PromoCard::orderBy('order')->get();
        
        return Inertia::render('Admin/PromoCards/Index', [
            'promoCards' => $promoCards
        ]);
    }

    public function store(Request $request)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $validated = $request->validate([
            'type' => 'required|string|in:mobile_app,custom,popup',
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image_url' => 'nullable|string|max:500',
            'button_text' => 'nullable|string|max:100',
            'button_url' => 'nullable|string|max:500',
            'is_active' => 'boolean',
            'display_frequency' => 'required|integer|min:1|max:10',
            'order' => 'required|integer|min:0',
        ]);

        PromoCard::create($validated);

        return redirect()->back()->with('success', 'Promo kartı başarıyla oluşturuldu!');
    }

    public function update(Request $request, PromoCard $promoCard)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $validated = $request->validate([
            'type' => 'required|string|in:mobile_app,custom,popup',
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image_url' => 'nullable|string|max:500',
            'button_text' => 'nullable|string|max:100',
            'button_url' => 'nullable|string|max:500',
            'is_active' => 'boolean',
            'display_frequency' => 'required|integer|min:1|max:10',
            'order' => 'required|integer|min:0',
        ]);

        $promoCard->update($validated);

        return redirect()->back()->with('success', 'Promo kartı başarıyla güncellendi!');
    }

    public function destroy(PromoCard $promoCard)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $promoCard->delete();

        return redirect()->back()->with('success', 'Promo kartı başarıyla silindi!');
    }

    public function toggleActive(PromoCard $promoCard)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $promoCard->update(['is_active' => !$promoCard->is_active]);

        return redirect()->back()->with('success', 'Promo kartı durumu güncellendi!');
    }
}
