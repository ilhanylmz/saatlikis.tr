import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Home, RefreshCw, AlertTriangle } from 'lucide-react';

export default function ServerError({ status }) {
    const is503 = status === 503;

    return (
        <div className="min-h-screen bg-white font-jakarta text-[#0F172A] antialiased flex flex-col items-center justify-center px-6">
            <Head title={is503 ? "503 - Bakım Modu" : "500 - Sunucu Hatası"}>
                <meta name="robots" content="noindex,nofollow" />
            </Head>

            <main className="max-w-2xl w-full text-center space-y-8" role="main" aria-labelledby="error-title">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto"
                >
                    <AlertTriangle size={48} className="text-orange-600" aria-hidden="true" />
                </motion.div>

                <div className="space-y-4">
                    <p className="text-8xl font-[1000] tracking-tighter text-[#EA580C]">{status || 500}</p>
                    <h1 id="error-title" className="text-4xl md:text-5xl font-[1000] tracking-tighter">
                        {is503 ? 'Bakım Çalışması' : 'Bir Şeyler Ters Gitti'}
                    </h1>
                    <p className="text-lg text-slate-400 font-bold max-w-md mx-auto leading-relaxed italic">
                        {is503
                            ? 'Şu anda bakım çalışması yapıyoruz. Kısa süre içinde geri döneceğiz.'
                            : 'Sunucumuzda beklenmeyen bir hata oluştu. Ekibimiz bilgilendirildi ve sorunu çözmeye çalışıyoruz.'
                        }
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4">
                    <Link
                        href="/"
                        className="px-10 h-16 bg-[#EA580C] text-white rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-orange-500/20 hover:bg-orange-600 transition-all flex items-center gap-3 active:scale-95"
                    >
                        Anasayfa <Home size={18} aria-hidden="true" />
                    </Link>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-10 h-16 bg-white border-2 border-slate-100 text-slate-900 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-50 transition-all flex items-center gap-3 active:scale-95"
                    >
                        Tekrar Dene <RefreshCw size={18} aria-hidden="true" />
                    </button>
                </div>

                <p className="text-sm text-slate-400 font-medium">
                    Sorun devam ediyorsa{' '}
                    <a href="/iletisim" className="text-[#EA580C] hover:underline font-bold">bizimle iletişime geçin</a>.
                </p>
            </main>
        </div>
    );
}
