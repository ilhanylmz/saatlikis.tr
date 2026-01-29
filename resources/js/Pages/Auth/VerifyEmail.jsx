import React from 'react';
import AuthLayout from '@/Layouts/AuthLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Send, LogOut } from 'lucide-react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    return (
        <AuthLayout
            title="E-posta Adresinizi Doğrulayın"
            subtitle="Kaydınızı tamamlamak için size bir doğrulama bağlantısı gönderdik. Lütfen e-posta kutunuzu kontrol edin."
        >
            <Head title="E-posta Doğrulama" />

            {status === 'verification-link-sent' && (
                <div className="mb-6 p-4 rounded-xl bg-green-50 text-sm font-bold text-green-600 border border-green-100">
                    Yeni bir doğrulama bağlantısı e-posta adresinize başarıyla gönderildi.
                </div>
            )}

            <div className="flex justify-center gap-4 mb-12">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-16 h-16 rounded-2xl border-2 border-slate-100 bg-slate-50 flex items-center justify-center text-slate-300 font-black text-2xl">
                        -
                    </div>
                ))}
            </div>

            <form onSubmit={submit} className="space-y-6">
                <button
                    className="w-full h-14 bg-[#EA580C] text-white rounded-[20px] font-black text-sm uppercase tracking-[0.1em] shadow-lg shadow-orange-500/20 hover:bg-[#F97316] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    disabled={processing}
                >
                    E-POSTAYI TEKRAR GÖNDER
                    <Send size={20} />
                </button>

                <div className="text-center pt-4">
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-red-600 transition-colors"
                    >
                        <LogOut size={18} />
                        Çıkış Yap
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
