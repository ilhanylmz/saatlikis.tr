import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '@inertiajs/react';
import { Cookie, X, ShieldCheck, ChevronRight } from 'lucide-react';

const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Doğru yazım: cookieConsent
        const consent = localStorage.getItem('cookieConsent');
        if (!consent) {
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 2000); // 2 saniye bekle
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookieConsent', 'accepted');
        localStorage.setItem('cookieConsentDate', new Date().toISOString());
        setIsVisible(false);
        // Analytics'i etkinleştir
        if (window.gtag) {
            window.gtag('consent', 'update', {
                'analytics_storage': 'granted',
                'ad_storage': 'granted',
            });
        }
    };

    const handleReject = () => {
        localStorage.setItem('cookieConsent', 'rejected');
        localStorage.setItem('cookieConsentDate', new Date().toISOString());
        setIsVisible(false);
        // Analytics'i devre dışı bırak
        if (window.gtag) {
            window.gtag('consent', 'update', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied',
            });
        }
    };

    const handleClose = () => {
        // X butonuna basınca da kabul et (UX için)
        localStorage.setItem('cookieConsent', 'accepted');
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
                                        <Cookie size={18} strokeWidth={2.5} />
                                    </div>
                                    <div className="space-y-0.5">
                                        <h4 className="text-[13px] font-black text-slate-900 tracking-tight leading-none">Çerezler Hakkında</h4>
                                        <p className="text-[11px] font-medium text-slate-600 leading-relaxed max-w-xl">
                                            Sana daha iyi hizmet verebilmek için çerezler kullanıyoruz. Detaylar için <Link href="/cerez-politikasi" className="text-orange-600 hover:text-orange-700 underline">Çerez Politikası</Link>'na göz atabilirsin.
                                        </p>
                                    </div>
                                </div>

                                {/* Action Buttons Area */}
                                <div className="flex items-center gap-2.5 shrink-0">
                                    <button
                                        onClick={handleReject}
                                        aria-label="Çerezleri reddet"
                                        className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] font-bold transition-all"
                                    >
                                        Reddet
                                    </button>
                                    <button
                                        onClick={handleAccept}
                                        aria-label="Çerezleri kabul et"
                                        className="px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-[11px] font-bold transition-all shadow-lg shadow-orange-600/20"
                                    >
                                        Kabul Et
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Minimal Close button */}
                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 p-2 text-slate-300 hover:text-slate-500 transition-colors"
                            aria-label="Kapat"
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
