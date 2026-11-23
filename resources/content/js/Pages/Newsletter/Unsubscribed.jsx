import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { CheckCircle } from 'lucide-react';

export default function Unsubscribed({ email }) {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-jakarta">
            <Head title="Abonelik İptal Edildi" />

            <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center space-y-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                </div>

                <div>
                    <h1 className="text-2xl font-black text-slate-900 mb-2">Abonelik İptal Edildi</h1>
                    <p className="text-slate-500 font-medium">
                        <span className="font-bold text-slate-900">{email}</span> adresi blog bülteni abonelik listesinden başarıyla çıkarıldı.
                    </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                    <p className="text-sm text-slate-400 mb-6">
                        Fikrinizi değiştirirseniz web sitemizden tekrar abone olabilirsiniz.
                    </p>

                    <Link
                        href="/"
                        className="inline-block w-full py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors"
                    >
                        Ana Sayfaya Dön
                    </Link>
                </div>
            </div>

            <div className="mt-8 text-slate-400 text-sm font-bold">
                © {new Date().getFullYear()} Saatlik İş
            </div>
        </div>
    );
}
