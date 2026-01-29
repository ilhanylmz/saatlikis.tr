import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import MobileAppCTA from '@/Components/MobileAppCTA';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Mail, Phone, MapPin, ArrowRight,
    Send, CheckCircle, MessageSquare,
    Clock, Globe, ShieldCheck, ChevronRight
} from 'lucide-react';
import { cn } from "@/lib/utils";

const ContactMethod = ({ icon: Icon, title, desc, link, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay }}
        className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 hover:border-orange-200 transition-all hover:shadow-lg hover:shadow-orange-500/5 group"
    >
        <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
            <Icon size={18} strokeWidth={2.5} />
        </div>
        <div className="flex-1 min-w-0">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">{title}</p>
            <a href={link.href} target={link.href.startsWith('http') ? "_blank" : "_self"} className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors truncate block">
                {link.name}
            </a>
        </div>
        <ChevronRight size={14} className="text-slate-300 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
    </motion.div>
);

export default function Contact() {
    const { data, setData, post, processing, errors, wasSuccessful } = useForm({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        message: '',
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    const contactMethods = [
        {
            icon: Mail,
            title: "E-Posta Hattı",
            desc: "Kurumsal iş birlikleri ve destek talepleriniz için bize yazın.",
            link: { name: "info@saatlikis.tr", href: "mailto:info@saatlikis.tr" },
        },
        {
            icon: Phone,
            title: "Telefon Desteği",
            desc: "Uzman ekibimizle hızlı çözüm için mesai saatlerinde arayın.",
            link: { name: "0216 706 05 60", href: "tel:02167060560" },
        },
        {
            icon: MapPin,
            title: "Merkez Ofis",
            desc: "Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul",
            link: {
                name: "Atakent, Ümraniye / İst.",
                href: "https://www.google.com/maps/search/?api=1&query=Atakent,+Mithatpaşa+Cd.+No:116,+34670+Ümraniye+/+İstanbul"
            },
        },
    ];

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-jakarta antialiased selection:bg-orange-100 selection:text-orange-900 overflow-x-hidden">
            <Head title="Bize Ulaşın - Saatlikİş" />
            <PremiumNavbar />

            <main className="relative">
                {/* Hero Gradient Background */}
                <div className="absolute top-0 left-0 right-0 h-[400px] bg-gradient-to-b from-white to-transparent -z-10" />

                <div className="max-w-7xl mx-auto px-4 md:px-6 pt-6 md:pt-12 pb-0">

                    <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">

                        {/* Left Side: Info (4 columns) */}
                        <div className="lg:col-span-4 space-y-6 md:space-y-8">
                            <div className="space-y-2 md:space-y-3 text-left">
                                <motion.h1
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.6 }}
                                    className="text-3xl sm:text-5xl lg:text-6xl font-[1000] text-slate-900 tracking-tighter leading-none"
                                >
                                    Bize <span className="text-orange-600">Ulaşın</span>
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-slate-500 text-xs md:text-base font-medium leading-relaxed max-w-sm opacity-80"
                                >
                                    Sorularınız ve önerileriniz için buradayız. Ekibimiz size en kısa sürede dönüş sağlayacaktır.
                                </motion.p>
                            </div>

                            <div className="space-y-2.5 md:space-y-3">
                                {contactMethods.map((method, idx) => (
                                    <ContactMethod key={idx} {...method} delay={0.3 + idx * 0.1} />
                                ))}
                            </div>

                            {/* Trust Badge */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="flex items-center gap-3 p-3 md:p-4 rounded-2xl bg-orange-600 text-white shadow-xl shadow-orange-600/10"
                            >
                                <ShieldCheck size={18} className="md:w-5 md:h-5 text-white" />
                                <div>
                                    <p className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-orange-200">KVKK Korumalı</p>
                                    <p className="text-[10px] md:text-[11px] font-bold opacity-100">Verileriniz %100 güvende.</p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Side: Compact Form (8 columns) */}
                        <div className="lg:col-span-8 lg:-mt-4">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 border border-slate-100 shadow-[0_40px_100px_-30px_rgba(15,23,42,0.06)] relative overflow-hidden"
                            >
                                <AnimatePresence mode="wait">
                                    {isSubmitted ? (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            className="text-center py-12 md:py-20"
                                        >
                                            <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                                <CheckCircle className="w-8 h-8 md:w-10 md:h-10" />
                                            </div>
                                            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-2 uppercase tracking-tight">İletildi!</h3>
                                            <p className="text-slate-500 font-bold text-xs md:text-sm mb-8 md:mb-10">En kısa sürede dönüş yapacağız.</p>
                                            <button
                                                onClick={() => setIsSubmitted(false)}
                                                className="px-6 md:px-8 py-3 md:py-4 bg-orange-600 text-white rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest hover:bg-orange-700 transition-all active:scale-95"
                                            >
                                                Yeni Mesaj
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 relative z-10">
                                            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-8">
                                                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-orange-600 text-white flex items-center justify-center">
                                                    <Send size={16} className="md:w-5 md:h-5" />
                                                </div>
                                                <h3 className="text-lg md:text-xl font-black text-slate-900 tracking-tight uppercase">Hızlı İletişim</h3>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                                                <div className="space-y-1 md:space-y-1.5">
                                                    <label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Adınız</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="Ahmet"
                                                        className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-slate-50 border-transparent border-2 focus:border-orange-500/20 focus:bg-white rounded-xl outline-none transition-all font-bold text-xs md:text-sm"
                                                    />
                                                </div>
                                                <div className="space-y-1 md:space-y-1.5">
                                                    <label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Soyadınız</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        placeholder="Yılmaz"
                                                        className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-slate-50 border-transparent border-2 focus:border-orange-500/20 focus:bg-white rounded-xl outline-none transition-all font-bold text-xs md:text-sm"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-1 md:space-y-1.5">
                                                <label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">E-Posta Adresi</label>
                                                <input
                                                    type="email"
                                                    required
                                                    placeholder="ahmet@sirket.com"
                                                    className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-slate-50 border-transparent border-2 focus:border-orange-500/20 focus:bg-white rounded-xl outline-none transition-all font-bold text-xs md:text-sm"
                                                />
                                            </div>

                                            <div className="space-y-1 md:space-y-1.5">
                                                <label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mesajınız</label>
                                                <textarea
                                                    required
                                                    rows={4}
                                                    placeholder="Nasıl yardımcı olabiliriz?"
                                                    className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-slate-50 border-transparent border-2 focus:border-orange-500/20 focus:bg-white rounded-xl md:rounded-2xl outline-none transition-all font-bold text-xs md:text-sm resize-none"
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                className="w-full py-4 md:py-5 bg-orange-600 text-white rounded-xl font-black text-[10px] md:text-[11px] uppercase tracking-[0.2em] hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/10 flex items-center justify-center gap-3 group/btn"
                                            >
                                                <span>Gönder</span>
                                                <ArrowRight size={14} className="md:w-4 md:h-4 group-hover/btn:translate-x-1 transition-transform" />
                                            </button>
                                        </form>
                                    )}
                                </AnimatePresence>
                                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/[0.02] blur-[80px] -mr-32 -mt-32 rounded-full pointer-events-none" />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>

            <MobileAppCTA />
            <PremiumFooter />
        </div>
    );
}
