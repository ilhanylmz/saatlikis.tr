<?php

namespace App\Http\Controllers;

use App\Models\NewsletterSubscriber;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class NewsletterController extends Controller
{
    public function subscribe(Request $request)
    {
        $request->validate([
            'email' => 'required|email|max:255'
        ], [
            'email.required' => 'E-posta adresi gereklidir.',
            'email.email' => 'Geçerli bir e-posta adresi giriniz.'
        ]);

        $subscriber = NewsletterSubscriber::where('email', $request->email)->first();

        if ($subscriber) {
            if ($subscriber->is_active) {
                throw ValidationException::withMessages([
                    'email' => 'Bu e-posta adresi zaten aktif bir aboneliğe sahip.'
                ]);
            }
            // Re-activate
            $subscriber->update(['is_active' => true]);
        } else {
            NewsletterSubscriber::create([
                'email' => $request->email,
                'is_active' => true
            ]);
        }

        return back()->with('success', 'Abonelik başarıyla oluşturuldu! Artık blog yazılarından haberdar olacaksınız.');
    }

    public function unsubscribeConfirm($token)
    {
        $subscriber = NewsletterSubscriber::where('unsubscribe_token', $token)->first();

        if (!$subscriber) {
             return redirect()->route('home')->with('error', 'Geçersiz abonelik bağlantısı.');
        }

        return \Inertia\Inertia::render('Newsletter/ConfirmUnsubscribe', [
            'token' => $token,
            'email' => $subscriber->email
        ]);
    }

    public function unsubscribe(Request $request, $token) 
    {
        $subscriber = NewsletterSubscriber::where('unsubscribe_token', $token)->first();

        if (!$subscriber) {
             return redirect()->route('home')->with('error', 'Geçersiz abonelik bağlantısı.');
        }

        if ($subscriber->is_active) {
            $subscriber->update(['is_active' => false]);
        }

        return \Inertia\Inertia::render('Newsletter/Unsubscribed', [
            'email' => $subscriber->email
        ]);
    }
}
