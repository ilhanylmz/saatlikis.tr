import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

const MobileAppPromo = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);

        // Ana sayfa kontrolü
        const isHomePage = window.location.pathname === '/';
        if (isHomePage) return;

        // Admin sayfası kontrolü
        const isAdminPage = window.location.pathname.startsWith('/admin');
        if (isAdminPage) return;

        // Her zaman göster (localStorage kontrolü yok)
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 3000); // 3 saniye sonra göster

        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsVisible(false);
    };

    if (!isClient) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
                    />

                    {/* Popup */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed inset-0 flex items-center justify-center p-4 z-[9999] pointer-events-none"
                    >
                        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-md max-h-[90vh] overflow-y-auto pointer-events-auto">
                            {/* Close Button */}
                            <button
                                onClick={handleClose}
                                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-white transition-all shadow-lg"
                            >
                                <X size={18} strokeWidth={2.5} />
                            </button>

                            {/* Gradient Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-red-500 to-orange-600 opacity-10" />

                            {/* Content */}
                            <div className="relative p-6 md:p-8 text-center">
                                {/* Badge */}
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-50 border border-green-200 mb-4">
                                    <Sparkles size={14} className="text-green-600" />
                                    <span className="text-xs font-black text-green-600 uppercase tracking-wider">Yayında</span>
                                </div>

                                {/* Title */}
                                <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2 md:mb-3 leading-tight">
                                    Mobil Uygulamamızı<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
                                        Şimdi İndirin!
                                    </span>
                                </h3>

                                {/* Description */}
                                <p className="text-xs md:text-sm text-slate-600 font-medium leading-relaxed mb-6 md:mb-8 max-w-sm mx-auto px-2">
                                    İş aramayı daha kolay hale getiren mobil uygulamamız App Store ve Google Play'de sizi bekliyor!
                                </p>

                                {/* Phone Preview */}
                                <div className="relative w-40 h-40 md:w-48 md:h-48 mx-auto mb-6 md:mb-8">
                                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-3xl" />
                                    <img
                                        src="/assets/footer/telefon3.webp"
                                        alt="Mobil Uygulama"
                                        width={192}
                                        height={192}
                                        loading="lazy"
                                        decoding="async"
                                        className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
                                    />
                                </div>

                                {/* Store Badges */}
                                <div className="flex items-center justify-center gap-3 mb-6">
                                    <a
                                        href="https://apps.apple.com/tr/app/saatlik-i-s/id6759008431?l=tr"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors"
                                    >
                                        <OptimizedImage
                                            src="/assets/footer/appstore.png"
                                            alt="App Store"
                                            width={20}
                                            height={20}
                                            className="h-5 w-auto brightness-0 invert"
                                        />
                                        <span className="text-xs font-bold text-white">App Store</span>
                                    </a>
                                    <a
                                        href="https://play.google.com/store/apps/details?id=com.saatlikis.tr"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors"
                                    >
                                        <OptimizedImage
                                            src="/assets/footer/playstore.png"
                                            alt="Play Store"
                                            width={20}
                                            height={20}
                                            className="h-5 w-auto"
                                        />
                                        <span className="text-xs font-bold text-white">Google Play</span>
                                    </a>
                                </div>

                                {/* CTA Button */}
                                <button
                                    onClick={handleClose}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-black text-sm hover:from-orange-600 hover:to-red-600 transition-all shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40"
                                >
                                    Tamam, Kapat
                                </button>

                                {/* Small Text */}
                                <p className="text-xs text-slate-400 font-medium mt-4">
                                    Saatlik İş ile iş bulmak artık çok kolay
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default MobileAppPromo;
