import React from 'react';
import { usePage, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Building2, Shield, Zap, MapPin, ArrowRight, Clock, Users, Briefcase, AlertTriangle } from 'lucide-react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import SEOHead from '@/Components/SEOHead';

const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }
});

export default function AboutUs() {
    const { settings = {} } = usePage().props;

    return (
        <div className="bg-[#FAFAFA] font-jakarta text-[#0F172A] antialiased min-h-screen">
            <SEOHead
                title="Hakkımızda | Saatlik İş"
                description="Saatlik İş, işletmelerin kısa süreli personel ihtiyaçlarına hızlı çözümler sunan yeni nesil ilan platformudur."
                canonical="/hakkimizda"
                keywords="hakkımızda, saatlik iş platformu, part time iş, işbulsam"
                organizationSchema={true}
                breadcrumbs={[
                    { name: 'Ana Sayfa', url: '/' },
                    { name: 'Hakkımızda', url: '/hakkimizda' }
                ]}
            />
            <PremiumNavbar />

            <main>
                {/* Hero */}
                <section className="relative bg-[#0F172A] text-white overflow-hidden">
                    {/* Background elements */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-orange-500/8 rounded-full blur-[120px]" />
                        <div className="absolute bottom-[-30%] left-[-5%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
                        {/* Grid pattern */}
                        <div className="absolute inset-0 opacity-[0.03]" style={{
                            backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
                            backgroundSize: '60px 60px'
                        }} />
                    </div>

                    <div className="relative z-10 max-w-4xl mx-auto px-6 pt-24 pb-20 md:pt-32 md:pb-28">
                        <motion.div {...fadeUp(0)} className="text-center">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[11px] font-bold tracking-wider uppercase text-slate-400 mb-8">
                                <Building2 size={13} className="text-orange-400" />
                                İŞBULSAM Yazılım
                            </div>
                        </motion.div>

                        <motion.h1 {...fadeUp(0.1)} className="text-center text-4xl md:text-6xl font-black tracking-[-0.03em] leading-[1.1] mb-6">
                            Biz{' '}
                            <span className="relative inline-block">
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-red-400">Kimiz?</span>
                                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none">
                                    <path d="M2 6C50 2 150 2 198 6" stroke="url(#underline-grad)" strokeWidth="3" strokeLinecap="round" />
                                    <defs><linearGradient id="underline-grad" x1="0" y1="0" x2="200" y2="0"><stop stopColor="#fb923c" /><stop offset="1" stopColor="#ef4444" /></linearGradient></defs>
                                </svg>
                            </span>
                        </motion.h1>

                        <motion.p {...fadeUp(0.2)} className="text-center text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
                            Saatlik İş, işletmelerin saatlik, günlük ve part-time personel ihtiyaçlarını hızlı ve pratik şekilde karşılamak amacıyla geliştirilmiş yeni nesil bir iş ilan platformudur.
                        </motion.p>

                        {/* Mini stats */}
                        <motion.div {...fadeUp(0.3)} className="flex items-center justify-center gap-8 md:gap-12 mt-12">
                            {[
                                { icon: Briefcase, label: 'Aktif İlan', value: '2.500+' },
                                { icon: Users, label: 'Kayıtlı Aday', value: '10.000+' },
                                { icon: Clock, label: 'Ort. Eşleşme', value: '<5 dk' },
                            ].map((stat, i) => (
                                <div key={i} className="text-center group">
                                    <div className="flex items-center justify-center gap-1.5 mb-1">
                                        <stat.icon size={14} className="text-orange-400/70" />
                                        <span className="text-xl md:text-2xl font-black text-white tracking-tight">{stat.value}</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.label}</span>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Bottom fade */}
                    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FAFAFA] to-transparent" />
                </section>

                {/* Content Section */}
                <section className="py-16 md:py-24 px-6">
                    <div className="max-w-3xl mx-auto">
                        {/* Paragraphs with left accent */}
                        <div className="space-y-8">
                            <motion.div {...fadeUp(0)} className="relative pl-6 border-l-[3px] border-orange-400/30">
                                <p className="text-[15px] md:text-[16px] text-slate-600 font-medium leading-[1.9]">
                                    İşverenler platform üzerinden dakikalar içinde ilan oluşturabilir, iş arayanlar ise konumlarına yakın iş fırsatlarını kolayca keşfederek başvuru yapabilir.
                                </p>
                            </motion.div>

                            <motion.div {...fadeUp(0.1)} className="relative pl-6 border-l-[3px] border-orange-400/20">
                                <p className="text-[15px] md:text-[16px] text-slate-600 font-medium leading-[1.9]">
                                    Amacımız, kısa süreli personel ihtiyacı olan işletmeler ile çalışmak isteyen bireyleri hızlı, güvenilir ve kolay bir şekilde bir araya getirmektir. Esnek çalışma modellerinin yaygınlaştığı günümüzde, işletmelerin anlık personel ihtiyaçlarına çözüm sunarken bireylerin ek gelir fırsatlarına ulaşmasını sağlamayı hedefliyoruz.
                                </p>
                            </motion.div>

                            <motion.div {...fadeUp(0.2)} className="relative pl-6 border-l-[3px] border-orange-400/10">
                                <p className="text-[15px] md:text-[16px] text-slate-600 font-medium leading-[1.9]">
                                    <span className="font-black text-slate-900">Saatlik İş</span>, ilan oluşturma ve başvuru süreçlerini sadeleştirerek işveren ile iş arayan arasındaki iletişimi hızlandıran bir platform olarak tasarlanmıştır.
                                </p>
                            </motion.div>
                        </div>

                        {/* Warning box */}
                        <motion.div {...fadeUp(0.3)} className="mt-10 bg-amber-50/60 border border-amber-200/60 rounded-2xl p-6 flex gap-4 items-start">
                            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
                                <AlertTriangle size={16} className="text-amber-600" />
                            </div>
                            <div>
                                <span className="text-[13px] font-black text-amber-900 block mb-1">Not</span>
                                <p className="text-[13px] text-amber-800 font-medium leading-relaxed">
                                    Saatlik İş; işverenlik, bordrolama veya personel kiralama hizmeti sunmaz. Platform yalnızca işveren ile iş arayanı buluşturan bir ilan ve başvuru aracıdır.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Features */}
                <section className="pb-20 md:pb-28 px-6">
                    <div className="max-w-3xl mx-auto">
                        <motion.div {...fadeUp(0)} className="text-center mb-10">
                            <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">Neden Saatlik İş?</span>
                        </motion.div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                { icon: Zap, title: 'Hızlı Eşleşme', desc: 'Dakikalar içinde ilan ver, anında başvuru al.', color: 'orange' },
                                { icon: Shield, title: 'Güvenli Altyapı', desc: 'SSL korumalı, KVKK uyumlu platform.', color: 'blue' },
                                { icon: MapPin, title: 'Konum Bazlı', desc: 'En yakın iş fırsatlarını otomatik keşfet.', color: 'emerald' },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    {...fadeUp(i * 0.1)}
                                    className="group relative p-6 bg-white rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-lg hover:shadow-slate-900/[0.03] transition-all duration-500 text-center"
                                >
                                    <div className={`w-11 h-11 mx-auto mb-4 rounded-xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${
                                        item.color === 'orange' ? 'bg-orange-50 text-orange-500' :
                                        item.color === 'blue' ? 'bg-blue-50 text-blue-500' :
                                        'bg-emerald-50 text-emerald-500'
                                    }`}>
                                        <item.icon size={20} strokeWidth={2.5} />
                                    </div>
                                    <h3 className="text-[14px] font-black text-slate-900 mb-1.5 tracking-tight">{item.title}</h3>
                                    <p className="text-[13px] text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="pb-20 md:pb-28 px-6">
                    <motion.div {...fadeUp(0)} className="max-w-3xl mx-auto">
                        <div className="relative bg-[#0F172A] rounded-3xl p-8 md:p-12 text-center overflow-hidden">
                            <div className="absolute inset-0 pointer-events-none">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px]" />
                            </div>
                            <div className="relative z-10">
                                <h2 className="text-xl md:text-2xl font-black text-white tracking-tight mb-3">
                                    Hemen Başlayın
                                </h2>
                                <p className="text-[14px] text-slate-400 font-medium mb-6 max-w-md mx-auto">
                                    İlan verin veya size en yakın iş fırsatlarını keşfedin.
                                </p>
                                <div className="flex items-center justify-center gap-3 flex-wrap">
                                    <Link
                                        href="/ilanlar"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white text-[13px] font-bold rounded-xl transition-all shadow-lg shadow-orange-500/20"
                                    >
                                        İş Ara <ArrowRight size={15} />
                                    </Link>
                                    <Link
                                        href="/iletisim"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 text-white text-[13px] font-bold rounded-xl transition-all border border-white/10"
                                    >
                                        İletişim
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </section>
            </main>

            <PremiumFooter />
        </div>
    );
}
