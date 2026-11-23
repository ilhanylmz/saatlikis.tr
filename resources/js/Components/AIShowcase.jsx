import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles, Bot, PenTool, Building2, ArrowRight, Smartphone } from 'lucide-react';
import OptimizedImage from '@/Components/OptimizedImage';

const features = [
    {
        icon: Bot,
        label: 'İş Arayan',
        title: 'AI Profil Özeti',
        desc: 'Deneyimlerini yaz, yapay zeka seni en iyi anlatan profesyonel profil oluşturur.',
    },
    {
        icon: PenTool,
        label: 'İşveren',
        title: 'Akıllı İlan Yazımı',
        desc: 'İlanını yaz, yapay zeka metni düzenler ve doğru adaylara ulaşmanı sağlar.',
    },
    {
        icon: Building2,
        label: 'İşveren',
        title: 'İşletme Tanıtımı',
        desc: 'İşletmeni anlat, yapay zeka kurumsal tanıtım metni oluşturur.',
    },
];

export default function AIShowcase() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section ref={ref} id="ai-section" className="py-20 md:py-28 bg-white font-jakarta">
            <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto px-5 md:px-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-14 md:mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200/60 mb-5">
                        <Sparkles className="w-3.5 h-3.5 text-[#EA580C]" />
                        <span className="text-[11px] font-black text-[#EA580C] uppercase tracking-[0.15em]">Yapay Zeka Destekli</span>
                    </div>
                    <h2 className="text-3xl md:text-6xl font-[1000] text-[#0F172A] tracking-tighter leading-tight mb-4">
                        Saatlik İş <span className="text-[#EA580C]">AI</span>
                    </h2>
                    <p className="text-slate-500 text-sm md:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Yapay zeka; iş arayanların profilini, işverenlerin ilanlarını ve işletme tanıtımlarını saniyeler içinde hazırlar.
                    </p>
                </motion.div>

                {/* Layout: Phone + Cards */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Phone */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="w-full lg:w-[38%] flex justify-center"
                    >
                        <div className="relative">
                            {/* Subtle warm glow behind phone */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] md:w-[320px] md:h-[320px] bg-[#EA580C]/[0.04] blur-[80px] rounded-full pointer-events-none" />

                            <div className="relative z-10">
                                <img
                                    src="/assets/footer/telefon39.webp"
                                    alt="Saatlik İş AI Mobil Uygulama"
                                    width={320}
                                    height={440}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-auto h-[300px] md:h-[440px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.10)]"
                                />
                            </div>

                            {/* Float: AI Profil — positioned above phone, not overlapping */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.5, duration: 0.5 }}
                                className="absolute -right-6 md:-right-20 -top-8 md:-top-6 z-20"
                            >
                                <div className="flex items-center gap-2.5 bg-white rounded-2xl px-4 py-3 shadow-[0_8px_30px_rgba(234,88,12,0.08)] border border-orange-100/60">
                                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#EA580C] to-[#DC2626] flex items-center justify-center shadow-sm">
                                        <Bot className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider leading-none mb-0.5">Saatlik İş AI</p>
                                        <p className="text-[12px] font-black text-[#0F172A] leading-none">Profilini özetle ✨</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Float: İlan Yazımı — positioned below phone, not overlapping */}
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.7, duration: 0.5 }}
                                className="absolute -left-4 md:-left-14 -bottom-4 md:-bottom-2 z-20"
                            >
                                <div className="flex items-center gap-2.5 bg-white rounded-2xl px-4 py-3 shadow-[0_8px_30px_rgba(234,88,12,0.08)] border border-orange-100/60">
                                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#EA580C] to-[#DC2626] flex items-center justify-center shadow-sm">
                                        <PenTool className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider leading-none mb-0.5">AI Asistan</p>
                                        <p className="text-[12px] font-black text-[#0F172A] leading-none">İlan metni hazır ✓</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Decorative dots */}
                            <div className="absolute top-[20%] -left-6 w-2 h-2 rounded-full bg-[#EA580C]/20" />
                            <div className="absolute top-[40%] -right-4 w-1.5 h-1.5 rounded-full bg-[#EA580C]/15" />
                            <div className="absolute bottom-[15%] -left-3 w-1 h-1 rounded-full bg-[#EA580C]/25" />
                        </div>
                    </motion.div>

                    {/* Cards */}
                    <div className="w-full lg:w-[62%] flex flex-col gap-4 md:gap-5">
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.45, delay: 0.25 + i * 0.12 }}
                                className="group relative p-5 md:p-7 rounded-[1.5rem] md:rounded-[2rem] bg-white border border-slate-200/60 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_50px_-12px_rgba(234,88,12,0.10)] hover:border-orange-200/60 transition-all duration-500 hover:-translate-y-1"
                            >
                                {/* Subtle gradient on hover */}
                                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-orange-50/0 to-orange-50/0 group-hover:from-orange-50/40 group-hover:to-white transition-all duration-500 pointer-events-none" />

                                <div className="relative flex items-start gap-4 md:gap-5">
                                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-[#EA580C] to-[#DC2626] flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/15 group-hover:shadow-orange-500/25 group-hover:scale-105 transition-all duration-300">
                                        <f.icon className="w-6 h-6 md:w-7 md:h-7 text-white" strokeWidth={1.8} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2.5 mb-2">
                                            <h3 className="text-lg md:text-xl font-[900] text-[#0F172A] tracking-tight">
                                                {f.title}
                                            </h3>
                                            <span className="px-2.5 py-0.5 bg-orange-50 text-[#EA580C] text-[9px] font-black uppercase tracking-wider rounded-md border border-orange-100 shrink-0">
                                                {f.label}
                                            </span>
                                        </div>
                                        <p className="text-[14px] md:text-[15px] text-slate-500 font-medium leading-relaxed">
                                            {f.desc}
                                        </p>
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-[#EA580C] opacity-0 group-hover:opacity-100 transition-all duration-300 shrink-0 mt-1.5 group-hover:translate-x-1" />
                                </div>
                            </motion.div>
                        ))}

                        {/* Bottom message + CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.65, duration: 0.4 }}
                            className="mt-6 pt-6 border-t border-slate-100"
                        >
                            <p className="text-[13px] text-slate-500 font-medium leading-relaxed text-center mb-5">
                                Profil oluştur, ilan yaz, işletmeni tanıt — hepsi saniyeler içinde.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                                <a
                                    href="https://apps.apple.com/tr/app/saatlik-i-s/id6759008431?l=tr"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#0F172A] text-white rounded-xl font-bold text-[13px] shadow-lg hover:shadow-xl hover:bg-[#EA580C] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83"/><path d="M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11"/></svg>
                                    <div className="text-left">
                                        <div className="text-[9px] opacity-70 uppercase tracking-wider leading-none">Download on the</div>
                                        <div className="text-[15px] font-black leading-none">App Store</div>
                                    </div>
                                </a>
                                <a
                                    href="https://play.google.com/store/apps/details?id=com.saatlikis.tr"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#0F172A] text-white rounded-xl font-bold text-[13px] shadow-lg hover:shadow-xl hover:bg-[#EA580C] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
                                >
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/></svg>
                                    <div className="text-left">
                                        <div className="text-[9px] opacity-70 uppercase tracking-wider leading-none">Get it on</div>
                                        <div className="text-[15px] font-black leading-none">Google Play</div>
                                    </div>
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
