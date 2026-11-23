import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { AlertCircle, ArrowLeft, Mail } from 'lucide-react';

export default function ConfirmUnsubscribe({ token, email }) {
    const { post, processing } = useForm();

    const handleUnsubscribe = (e) => {
        e.preventDefault();
        post(route('newsletter.unsubscribe.confirm', { token }));
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-jakarta">
            <Head title="Abonelik İptalini Onayla" />

            <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl max-w-md w-full text-center space-y-8 border border-white relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 to-orange-500" />

                <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mx-auto transition-transform hover:scale-110">
                    <Mail className="w-10 h-10 text-red-500" />
                </div>

                <div className="space-y-4">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">Abonelikten Ayrıl</h1>
                    <p className="text-slate-500 font-medium text-lg leading-relaxed">
                        <span className="text-slate-900 font-bold underline decoration-red-200 decoration-4">{email}</span> adresi için e-posta aboneliğinizi sonlandırmak istediğinizden emin misiniz?
                    </p>
                </div>

                <div className="pt-6 space-y-4">
                    <form onSubmit={handleUnsubscribe}>
                        <button
                            type="submit"
                            disabled={processing}
                            className={`w-full py-4 rounded-2xl font-black text-white shadow-xl transition-all flex items-center justify-center gap-2 ${processing
                                    ? 'bg-slate-400 cursor-not-allowed'
                                    : 'bg-red-500 hover:bg-red-600 shadow-red-200'
                                }`}
                        >
                            {processing ? 'İşleniyor...' : 'Evet, Aboneliğimi İptal Et'}
                        </button>
                    </form>

                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 text-slate-400 hover:text-slate-900 font-bold transition-colors group"
                    >
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        Vazgeç ve Ana Sayfaya Dön
                    </Link>
                </div>
            </div>

            <div className="mt-8 text-slate-400 text-sm font-bold opacity-60">
                © {new Date().getFullYear()} Saatlik İş · Güvenli Ayrılma Portalı
            </div>
        </div>
    );
}
