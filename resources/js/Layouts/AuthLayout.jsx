import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

const features = [
    {
        icon: Zap,
        title: "Hızlı Eşleşme",
        desc: "Yapay zeka algoritmamız ile saniyeler içinde sana en uygun ilanı buluyoruz."
    },
    {
        icon: ShieldCheck,
        title: "Güvenli Ödeme",
        desc: "Paranız Saatlik İş güvencesi altında. İş bitiminde anında ödeme."
    },
    {
        icon: CheckCircle2,
        title: "Onaylı Profiller",
        desc: "Tüm işveren ve çalışan profilleri ekibimiz tarafından doğrulanmaktadır."
    }
];

export default function AuthLayout({ children, title, subtitle }) {
    return (
        <div className="flex min-h-screen font-jakarta overflow-hidden">
            {/* Left Side: Brand & Info (Blue Gradient) */}
            <div className="hidden lg:flex w-[45%] bg-[#0F172A] relative flex-col justify-between p-16 text-white overflow-hidden">
                {/* Dynamic Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-[#EA580C]/20 blur-[150px] rounded-full animate-pulse" />
                    <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-blue-600/20 blur-[120px] rounded-full animate-pulse [animation-delay:2s]" />
                </div>

                {/* Content Z-Index Fix */}
                <div className="relative z-10 h-full flex flex-col justify-between">
                    {/* Logo Area */}
                    <div>
                        <Link href="/" className="inline-block hover:opacity-80 transition-opacity">
                            <div className="flex items-center gap-3">
                                <div className="bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/10">
                                    <Zap className="text-[#EA580C] w-8 h-8 fill-[#EA580C]" />
                                </div>
                                <span className="text-2xl font-[1000] tracking-tighter text-white">
                                    Saatlik<span className="text-[#EA580C]">İş</span>
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Middle Features */}
                    <div className="space-y-10">
                        <div className="space-y-4">
                            <h2 className="text-4xl xl:text-5xl font-[1000] tracking-tighter leading-tight">
                                Kariyerinde <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] to-orange-400">Yeni Bir Sayfa Aç.</span>
                            </h2>
                            <p className="text-slate-400 font-medium text-lg leading-relaxed max-w-md">
                                Türkiye'nin en hızlı büyüyen saatlik iş platformuna katıl, hayalindeki işe veya çalışana hemen ulaş.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {features.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 + idx * 0.1 }}
                                    className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors backdrop-blur-sm"
                                >
                                    <div className="p-2 bg-[#EA580C]/20 text-[#EA580C] rounded-xl self-start shrink-0">
                                        <item.icon size={20} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-[15px] mb-1">{item.title}</h4>
                                        <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center gap-6 text-xs font-bold text-slate-500 uppercase tracking-widest">
                        <span>© 2025 Saatlik İş</span>
                        <div className="w-1 h-1 bg-slate-700 rounded-full" />
                        <Link href="/gizlilik" className="hover:text-white transition-colors">Gizlilik</Link>
                        <Link href="/sartlar" className="hover:text-white transition-colors">Şartlar</Link>
                    </div>
                </div>
            </div>

            {/* Right Side: Form (White) */}
            <div className="w-full lg:w-[55%] bg-white flex flex-col justify-center items-center p-8 md:p-12 lg:p-24 overflow-y-auto relative">
                {/* Mobile Logo Only */}
                <div className="lg:hidden absolute top-8 left-8">
                    <Link href="/" className="inline-block">
                        <div className="flex items-center gap-2">
                            <div className="bg-[#EA580C]/10 p-2 rounded-xl">
                                <Zap className="text-[#EA580C] w-5 h-5 fill-[#EA580C]" />
                            </div>
                            <span className="text-xl font-[1000] tracking-tighter text-[#0F172A]">
                                Saatlik<span className="text-[#EA580C]">İş</span>
                            </span>
                        </div>
                    </Link>
                </div>

                <div className="w-full max-w-md mt-12 lg:mt-0">
                    <div className="mb-10">
                        {title && (
                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-3xl md:text-4xl font-[1000] text-[#0F172A] tracking-tighter mb-3 leading-tight"
                            >
                                {title}
                            </motion.h1>
                        )}
                        {subtitle && (
                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-slate-500 font-medium text-base md:text-lg leading-relaxed"
                            >
                                {subtitle}
                            </motion.p>
                        )}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        {children}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
