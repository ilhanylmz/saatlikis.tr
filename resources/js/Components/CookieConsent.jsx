import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '@inertiajs/react';
import { Cookie, X, ShieldCheck, ChevronRight } from 'lucide-react';

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookieConcent');
        if (!consent) {
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookieConcent', 'true');
        setIsVisible(false);
    };

    const handleReject = () => {
        localStorage.setItem('cookieConcent', 'rejected');
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", damping: 30, stiffness: 200 }}
                    className="fixed bottom-0 left-0 right-0 w-full z-[99999]"
                >
                    <div className="bg-white/90 backdrop-blur-2xl border-t border-slate-200/60 shadow-[0_-20px_50px_rgba(0,0,0,0.05)] relative overflow-hidden group">
                        {/* Decorative Gradient Line at Top */}
                        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 opacity-50" />

                        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-3.5">
                            <div className="flex flex-col lg:flex-row items-center justify-between gap-5">

                                {/* Text Content Area */}
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="w-9 h-9 shrink-0 rounded-xl bg-orange-600 flex items-center justify-center text-white shadow-lg shadow-orange-600/20 hidden md:flex">
                                        <ShieldCheck size={18} strokeWidth={2.5} />
                                    </div>
                                    <div className="space-y-0.5">
                                        <div className="flex items-center gap-2.5">
                                            <h4 className="text-[13px] font-black text-slate-900 tracking-tight leading-none uppercase">Veri ve Gizlilik Yapılandırması</h4>
                                            <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-[8px] font-black text-emerald-600 uppercase tracking-widest border border-emerald-100/50">Güvenli</span>
                                        </div>
                                        <p className="text-[11px] font-bold text-slate-500 leading-relaxed max-w-xl">
                                            Size en uygun iş fırsatlarını ve profesyonel deneyimi sunabilmemiz için temel çerezleri kullanıyoruz. Tercihlerinizi istediğiniz zaman <Link href="/aydinlatma-metni" className="text-orange-600 hover:text-orange-700 underline underline-offset-4">Aydınlatma Metni</Link> üzerinden yönetebilirsiniz.
                                        </p>
                                    </div>
                                </div>

                                {/* Action Buttons Area */}
                                <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full lg:w-auto shrink-0">
                                    <button
                                        onClick={handleReject}
                                        className="w-full sm:w-auto px-5 py-2.5 bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all"
                                    >
                                        Gerekli Olmayanları Reddet
                                    </button>
                                    <button
                                        onClick={handleAccept}
                                        className="w-full lg:min-w-[140px] px-8 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2 group/btn"
                                    >
                                        Deneyimi Başlat
                                        <ChevronRight size={13} className="transition-transform group-hover/btn:translate-x-1" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Minimal Close button */}
                        <button
                            onClick={() => setIsVisible(false)}
                            className="absolute top-4 right-4 p-2 text-slate-300 hover:text-slate-500 transition-colors"
                        >
                            <X size={18} />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default CookieConsent;
