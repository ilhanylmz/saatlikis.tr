import React from 'react';
import { usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Building2, Shield, Zap, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import SEOHead from '@/Components/SEOHead';

export default function AboutUs() {
    const { settings = {} } = usePage().props;

    return (
        <div className="bg-[#FAFAFA] font-jakarta text-[#0F172A] antialiased min-h-screen">
            <SEOHead
                title="Hakkımızda | Saatlik İş"
                description="Saatlik İş, işletmelerin kısa süreli personel ihtiyaçlarına hızlı çözümler sunan İŞKUR onaylı yeni nesil ilan platformudur."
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
                <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 md:py-28 px-6 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <div className="absolute top-0 left-1/4 w-80 h-80 bg-orange-500 rounded-full blur-[100px]" />
                    </div>
                    <div className="max-w-3xl mx-auto text-center relative z-10">
                        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[12px] font-bold mb-5">
                                <Building2 size={14} className="text-orange-400" />
                                İŞBULSAM Yazılım ve İnsan Kaynakları
                            </div>
                            <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-4 leading-tight">
                                Biz <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">Kimiz?</span>
                            </h1>
                            <p className="text-base md:text-lg text-slate-300 max-w-xl mx-auto leading-relaxed">
                                İşletmelerin kısa süreli personel ihtiyaçlarına hızlı ve pratik çözümler sunan, İŞKUR onaylı yeni nesil ilan platformu.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Content */}
                <section className="py-16 md:py-20 px-6">
                    <div className="max-w-3xl mx-auto space-y-6 text-[15px] md:text-[16px] text-slate-600 font-medium leading-[1.8]">
                        <p>
                            <span className="font-black text-slate-900">Saatlik İş</span>, işletmelerin saatlik, günlük ve part-time personel ihtiyaçlarını karşılamak için geliştirilmiş bir ilan platformudur. İşverenler dakikalar içinde ilan oluşturabilir, iş arayanlar ise konumlarına yakın fırsatlara hızlıca başvurabilir.
                        </p>
                        <p>
                            Platform, ilan ve başvuru süreçlerini sadeleştirerek tarafların en kısa sürede bir araya gelmesini sağlar. Esnek çalışma modellerinin yaygınlaştığı günümüzde, anlık personel ihtiyaçlarına çözüm üretmek ve bireylerin ek gelir fırsatlarına erişimini kolaylaştırmak temel amacımızdır.
                        </p>

                        <div className="bg-orange-50/80 border border-orange-100 rounded-xl p-5 text-[13px] text-orange-800 font-semibold leading-relaxed">
                            Saatlik İş bir işverenlik, bordrolama veya personel kiralama hizmeti sunmaz; işveren ile iş arayan arasında ilan ve başvuru süreçlerine aracılık eden bir platformdur.
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="pb-16 md:pb-20 px-6">
                    <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { icon: Zap, title: 'Hızlı Eşleşme', desc: 'Dakikalar içinde ilan ver, anında başvuru al.' },
                            { icon: Shield, title: 'Güvenli Altyapı', desc: 'SSL, KVKK uyumlu ve İŞKUR onaylı.' },
                            { icon: MapPin, title: 'Konum Bazlı', desc: 'En yakın iş fırsatlarını otomatik keşfet.' },
                        ].map((item, i) => (
                            <div key={i} className="p-5 bg-white rounded-xl border border-slate-200 text-center">
                                <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-orange-50 flex items-center justify-center">
                                    <item.icon size={18} className="text-orange-500" />
                                </div>
                                <h3 className="text-sm font-black text-slate-900 mb-1">{item.title}</h3>
                                <p className="text-[13px] text-slate-500">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <PremiumFooter />
        </div>
    );
}
