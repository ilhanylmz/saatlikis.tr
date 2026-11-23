<?php

namespace App\Http\Controllers;

use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminSettingsController extends Controller
{
    public function index()
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $settings = SiteSetting::all()->groupBy('group');
        return Inertia::render('Admin/Settings/Index', [
            'settings' => $settings
        ]);
    }

    public function update(Request $request)
    {
        if (!session('is_admin')) {
            return redirect()->route('admin.login');
        }

        $data = $request->validate([
            'settings' => 'required|array',
            'settings.*.key' => 'required|string',
            'settings.*.value' => 'nullable',
        ]);

        foreach ($data['settings'] as $item) {
            SiteSetting::updateOrCreate(
                ['key' => $item['key']],
                [
                    'value' => $item['value'],
                    'group' => $item['group'] ?? 'general',
                    'type' => $item['type'] ?? 'text'
                ]
            );
        }
        
        \Illuminate\Support\Facades\Cache::forget('site_settings');

        return redirect()->back()->with('success', 'Ayarlar güncellendi.');
    }

    public function updateSingle(Request $request)
    {
        if (!session('is_admin')) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $data = $request->validate([
            'key' => 'required|string',
            'value' => 'nullable',
            'group' => 'nullable|string',
        ]);

        SiteSetting::updateOrCreate(
            ['key' => $data['key']],
            [
                'value' => $data['value'],
                'group' => $data['group'] ?? 'general'
            ]
        );

        \Illuminate\Support\Facades\Cache::forget('site_settings');

        return response()->json(['success' => true]);
    }
}
