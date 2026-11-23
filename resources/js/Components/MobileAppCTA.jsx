import { motion } from 'framer-motion';
import { Smartphone, Zap, ShieldCheck, Heart } from 'lucide-react';
import OptimizedImage from '@/Components/OptimizedImage';
import { Link, usePage } from '@inertiajs/react';

const MobileAppCTA = () => {
    const { settings = {} } = usePage().props;
    const siteName = settings.site_name || 'Saatlik İş';
    const appStoreUrl = settings.app_store_url || 'https://apps.apple.com/tr/app/saatlik-i-s/id6759008431?l=tr';
    const playStoreUrl = settings.play_store_url || 'https://play.google.com/store/apps/details?id=com.saatlikis.tr';

    return (
        <section className="pb-24 pt-28 px-4 md:px-6 bg-[#FCFCFD] overflow-hidden">
            <div className="max-w-7xl mx-auto w-full">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

                    {/* Content Area */}
                    <div className="flex-1 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-[#EA580C] text-[11px] font-bold uppercase tracking-wider mb-6"
                        >
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                            </span>
                            {siteName} Mobil Uygulaması
                        </motion.div>

                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-[1.1] mb-6 tracking-tight">
                            Geleceğin İş Modeli <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] to-[#E11D48]">Cebine Sığdı.</span>
                        </h2>

                        <p className="text-slate-500 text-sm md:text-lg font-medium mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed italic">
                            Konumuna en yakın saatlik ve part-time işleri saniyeler içinde keşfet.
                            İşin saati geldiğinde, fırsat cebinde olsun.
                        </p>


                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                            {/* App Store Button */}
                            <motion.a
                                href={appStoreUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="flex items-center gap-3 bg-slate-900 text-white rounded-2xl px-6 py-3 shadow-xl shadow-slate-900/10 hover:bg-[#FF5A3C] transition-all duration-300 group"
                            >
                                <OptimizedImage src="/assets/footer/appstore.png" alt="App Store" width={28} height={28} className="h-7 w-auto brightness-0 invert" />
                                <div className="text-left border-l border-white/20 pl-3">
                                    <p className="text-[10px] uppercase font-bold opacity-60 leading-none mb-1">App Store</p>
                                    <p className="text-[15px] font-black leading-none">Şimdi İndirin!</p>
                                </div>
                            </motion.a>

                            {/* Google Play Button */}
                            <motion.a
                                href={playStoreUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="flex items-center gap-3 bg-slate-900 text-white rounded-2xl px-6 py-3 shadow-xl shadow-slate-900/10 hover:bg-[#FF5A3C] transition-all duration-300 group"
                            >
                                <OptimizedImage src="/assets/footer/playstore.png" alt="Play Store" width={28} height={28} className="h-7 w-auto" />
                                <div className="text-left border-l border-white/20 pl-3">
                                    <p className="text-[10px] uppercase font-bold opacity-60 leading-none mb-1">Google Play</p>
                                    <p className="text-[15px] font-black leading-none">Şimdi İndirin!</p>
                                </div>
                            </motion.a>
                        </div>
                    </div>

                    {/* Phone Image Area - Absolute positioning to prevent stretching */}
                    <div className="hidden lg:block flex-1 relative min-h-[400px] lg:min-h-0">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="absolute left-1/2 lg:left-auto lg:right-0 top-0 lg:-top-44 -translate-x-1/2 lg:translate-x-0"
                        >
                            <motion.img
                                src="/assets/hero/Grup1.webp"
                                alt="Saatlik İş Ekibi"
                                width={600}
                                height={400}
                                loading="lazy"
                                decoding="async"
                                className="w-full max-w-[600px] h-auto drop-shadow-[0_40px_80px_rgba(0,0,0,0.15)] pointer-events-none rounded-2xl"
                            />
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default MobileAppCTA;
