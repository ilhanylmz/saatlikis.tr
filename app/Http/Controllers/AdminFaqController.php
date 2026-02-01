<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

class AdminFaqController extends Controller
{
    public function index()
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $faqs = Faq::ordered()->get();

        return Inertia::render('Admin/Faq/Index', [
            'faqs' => $faqs
        ]);
    }

    public function store(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $validated = $request->validate([
            'question' => 'required|string|max:500',
            'answer' => 'required|string',
            'order' => 'nullable|integer',
            'is_active' => 'nullable|boolean'
        ]);

        $validated['order'] = $validated['order'] ?? Faq::max('order') + 1;
        $validated['is_active'] = $validated['is_active'] ?? true;

        Faq::create($validated);

        return Redirect::route('admin.faq.index')->with('success', 'FAQ başarıyla eklendi!');
    }

    public function update(Request $request, $id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $faq = Faq::findOrFail($id);

        $validated = $request->validate([
            'question' => 'required|string|max:500',
            'answer' => 'required|string',
            'order' => 'nullable|integer',
            'is_active' => 'nullable|boolean'
        ]);

        $faq->update($validated);

        return Redirect::route('admin.faq.index')->with('success', 'FAQ başarıyla güncellendi!');
    }

    public function destroy($id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $faq = Faq::findOrFail($id);
        $faq->delete();

        return Redirect::route('admin.faq.index')->with('success', 'FAQ başarıyla silindi!');
    }

    public function toggleActive($id)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $faq = Faq::findOrFail($id);
        $faq->is_active = !$faq->is_active;
        $faq->save();

        $status = $faq->is_active ? 'aktif edildi' : 'pasif edildi';
        return Redirect::back()->with('success', "FAQ {$status}!");
    }

    public function reorder(Request $request)
    {
        if (!session('is_admin')) {
            return Redirect::route('admin.login');
        }

        $validated = $request->validate([
            'faqs' => 'required|array',
            'faqs.*.id' => 'required|integer|exists:faqs,id',
            'faqs.*.order' => 'required|integer'
        ]);

        foreach ($validated['faqs'] as $faqData) {
            Faq::where('id', $faqData['id'])->update(['order' => $faqData['order']]);
        }

        return Redirect::back()->with('success', 'Sıralama güncellendi!');
    }
}
