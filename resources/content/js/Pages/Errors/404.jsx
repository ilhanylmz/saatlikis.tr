import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { motion } from 'framer-motion';
import { ArrowLeft, Home, RefreshCw } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-white font-jakarta text-[#0F172A] antialiased flex flex-col">
            <Head title="404 - Sayfa Bulunamadı">
                <meta name="robots" content="noindex,nofollow" />
            </Head>
            <PremiumNavbar />

            <main className="flex-1 flex items-center justify-center pt-32 pb-20 px-6">
                <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-20 items-center">

                    {/* Content */}
                    <div className="space-y-8 text-center lg:text-left order-2 lg:order-1">
                        <div className="space-y-4">
                            <h1 className="text-6xl md:text-8xl font-[1000] tracking-tighter leading-none">
                                Oops! <br />
                                <span className="text-[#EA580C]">Sayfa bulunamadı</span>
                            </h1>
                            <p className="text-xl text-slate-400 font-bold max-w-md mx-auto lg:mx-0 leading-relaxed italic opacity-80">
                                Bir şeyler ters gitti. Aradığınız sayfa kaldırılmış veya bağlantı hatalı olabilir.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                            <Link
                                href="/"
                                className="px-10 h-16 bg-[#EA580C] text-white rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-orange-500/20 hover:bg-orange-600 transition-all flex items-center gap-3 active:scale-95"
                            >
                                Anasayfa <Home size={18} />
                            </Link>
                            <button
                                onClick={() => window.history.back()}
                                className="px-10 h-16 bg-white border-2 border-slate-100 text-slate-900 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] hover:bg-slate-50 transition-all flex items-center gap-3 active:scale-95"
                            >
                                Geri Dön <RefreshCw size={18} />
                            </button>
                        </div>
                    </div>

                    {/* Illustration */}
                    <div className="order-1 lg:order-2 flex justify-center">
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative w-full max-w-lg flex items-center justify-center"
                        >
                            <div className="text-[200px] md:text-[280px] font-[1000] tracking-tighter text-slate-100 select-none leading-none" aria-hidden="true">
                                404
                            </div>
                            {/* Decorative Blobs */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-600/5 blur-[100px] -z-10 rounded-full" />
                        </motion.div>
                    </div>

                </div>
            </main>

            <PremiumFooter />
        </div>
    );
}
