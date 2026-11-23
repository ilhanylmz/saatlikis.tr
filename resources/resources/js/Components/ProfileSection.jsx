import React from 'react';
import { motion } from 'framer-motion';
import { Bell, UserCheck, Search, ArrowRight, ShieldCheck, CreditCard, MousePointer2 } from 'lucide-react';

const ProfileSection = () => {
    return (
        <section className="py-40 px-6 bg-[#FCFCFD] overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-32">

                {/* Content Side (Left) */}
                <div className="flex-1 space-y-16">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-xs font-black uppercase tracking-[0.2em]">
                            <MousePointer2 className="w-4 h-4" />
                            Kolay Başlangıç
                        </div>
                        <h2 className="text-6xl font-[1000] text-slate-900 leading-[1] tracking-tighter">
                            Profilini Oluştur,<br />
                            <span className="text-orange-500">Ritmi Yakala.</span>
                        </h2>
                        <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-md">
                            Saatlik İş dünyasına katılmak çok basit. Sadece birkaç adımda hayalindeki esnek çalışma modeline geçiş yapabilirsin.
                        </p>
                    </div>

                    <div className="space-y-12">
                        {[
                            { n: "01", t: "Özgeçmişini Tanımla", d: "Saniyeler içinde yeteneklerini ve deneyimini vurgulayan dijital kimliğini oluştur.", icon: <ShieldCheck /> },
                            { n: "02", t: "Fırsatları Filtrele", d: "Sana en yakın, kazancı en yüksek ve programına en uygun işleri anında listele.", icon: <Search /> },
                            { n: "03", t: "Anında Ödeme Al", d: "İş bittiği an sistem üzerinden onayını al ve kazancını beklemeden hesabına aktar.", icon: <CreditCard /> }
                        ].map((step, i) => (
                            <div key={i} className="flex gap-8 group">
                                <div className="text-4xl font-[1000] text-slate-200 group-hover:text-orange-500 transition-all duration-500 lining-nums">
                                    {step.n}
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black text-slate-900 leading-none">{step.t}</h3>
                                    <p className="text-slate-400 font-bold text-sm max-w-sm leading-relaxed">
                                        {step.d}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Visual Side (Right) - Precision Layering */}
                <div className="flex-1 relative flex justify-center lg:justify-end">
                    {/* Architectural Shape */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-orange-500 rounded-[4rem] rotate-[15deg] shadow-2xl shadow-orange-500/20 opacity-90" />

                    {/* Main Image Replacement */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="relative z-10 mr-12"
                    >
                        <img
                            src="/assets/images/isci.png"
                            alt="Professional Worker"
                            className="w-full max-w-[420px] h-auto drop-shadow-[0_40px_40px_rgba(0,0,0,0.25)]"
                        />
                    </motion.div>

                    {/* Highly Refined UI Fragments */}
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-20 -left-10 z-20 bg-white/95 backdrop-blur-md p-6 rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] flex items-center gap-5 border border-white"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center text-white">
                            <Bell className="w-7 h-7" />
                        </div>
                        <div>
                            <div className="text-lg font-black text-slate-900 leading-tight">Mülakat Onayı</div>
                            <div className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Az Önce Geldi</div>
                        </div>
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 15, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute top-10 right-0 z-20 bg-slate-900 p-6 rounded-[2.5rem] shadow-2xl border border-slate-800 text-white min-w-[240px]"
                    >
                        <div className="flex items-center gap-4 mb-5">
                            <div className="w-12 h-12 rounded-full border-2 border-orange-500 p-0.5">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aria" alt="Avatar" className="w-full h-full rounded-full" />
                            </div>
                            <div>
                                <div className="text-base font-black leading-none mb-1">Ecem T.</div>
                                <div className="text-[9px] font-black text-orange-500 uppercase tracking-[0.2em]">Verified Talent</div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                            <div className="text-[10px] font-bold text-slate-500 uppercase">Saatlik Ücret</div>
                            <div className="text-xl font-black text-white">180₺</div>
                        </div>
                    </motion.div>

                </div>

            </div>
        </section>
    );
};

export default ProfileSection;
