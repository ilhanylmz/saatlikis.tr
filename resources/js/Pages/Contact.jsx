import React, { useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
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
import SEOHead from '@/Components/SEOHead';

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
    const { settings = {} } = usePage().props;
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
        
        post(route('contact.submit'), {
            onSuccess: () => {
                setIsSubmitted(true);
                // Reset form
                setData({
                    first_name: '',
                    last_name: '',
                    email: '',
                    phone: '',
                    message: '',
                });
                // Hide success message after 3 seconds
                setTimeout(() => {
                    setIsSubmitted(false);
                }, 3000);
            },
            onError: (errors) => {
                // Form validation errors handled by Inertia
            }
        });
    };

    const contactMethods = [
        {
            icon: Mail,
            title: "E-Posta Hattı",
            desc: "Kurumsal iş birlikleri ve destek talepleriniz için bize yazın.",
            link: {
                name: settings.contact_email || "bilgi@saatlikis.tr",
                href: `mailto:${settings.contact_email || "bilgi@saatlikis.tr"}`
            },
        },
        {
            icon: Phone,
            title: "Telefon Desteği",
            desc: "Uzman ekibimizle hızlı çözüm için mesai saatlerinde arayın.",
            link: {
                name: settings.contact_phone || "0216 706 05 60",
                href: `tel:${(settings.contact_phone || "02167060560").replace(/\s/g, '')}`
            },
        },
        {
            icon: MapPin,
            title: "Merkez Ofis",
            desc: settings.contact_address || "Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul",
            link: {
                name: "Konumu Gör",
                href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.contact_address || "Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul")}`
            },
        },
    ];

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-jakarta antialiased selection:bg-orange-100 selection:text-orange-900 overflow-x-hidden">
            <SEOHead
                title="Bize Ulaşın | Saatlik İş İletişim"
                description="Saatlik İş ile iletişime geçin. Sorularınız, önerileriniz veya iş birlikleri için ekibimiz size yardımcı olmaktan memnuniyet duyar."
                canonical="/iletisim"
                keywords="iletişim, saatlik iş iletişim, bize ulaşın, destek, müşteri hizmetleri"
                organizationSchema={true}
                breadcrumbs={[
                    { name: 'Ana Sayfa', url: '/' },
                    { name: 'Bize Ulaşın', url: '/iletisim' }
                ]}
            />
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

                        {/* Right Side: Form & Map Stack (8 columns) */}
                        <div className="lg:col-span-8 flex flex-col gap-8 lg:-mt-4">
                            {/* Contact Form */}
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
                                        <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 relative z-10 scroll-mt-20">
                                            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-8">
                                                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-orange-600 text-white flex items-center justify-center">
                                                    <Send size={16} className="md:w-5 md:h-5" />
                                                </div>
                                                <h3 className="text-lg md:text-xl font-black text-slate-900 tracking-tight uppercase">Hızlı İletişim</h3>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                                                <div className="space-y-1 md:space-y-1.5">
                                                    <label htmlFor="contact-first-name" className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Adınız</label>
                                                    <input
                                                        id="contact-first-name"
                                                        type="text"
                                                        required
                                                        aria-describedby={errors.first_name ? 'error-first-name' : undefined}
                                                        aria-invalid={!!errors.first_name}
                                                        value={data.first_name}
                                                        onChange={(e) => setData('first_name', e.target.value)}
                                                        placeholder="Adınız"
                                                        className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-slate-50 border-transparent border-2 focus:border-orange-500/20 focus:bg-white rounded-xl outline-none transition-all font-bold text-base"
                                                    />
                                                    {errors.first_name && <p id="error-first-name" role="alert" className="text-red-500 text-xs mt-1">{errors.first_name}</p>}
                                                </div>
                                                <div className="space-y-1 md:space-y-1.5">
                                                    <label htmlFor="contact-last-name" className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Soyadınız</label>
                                                    <input
                                                        id="contact-last-name"
                                                        type="text"
                                                        required
                                                        aria-describedby={errors.last_name ? 'error-last-name' : undefined}
                                                        aria-invalid={!!errors.last_name}
                                                        value={data.last_name}
                                                        onChange={(e) => setData('last_name', e.target.value)}
                                                        placeholder="Soyadınız"
                                                        className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-slate-50 border-transparent border-2 focus:border-orange-500/20 focus:bg-white rounded-xl outline-none transition-all font-bold text-base"
                                                    />
                                                    {errors.last_name && <p id="error-last-name" role="alert" className="text-red-500 text-xs mt-1">{errors.last_name}</p>}
                                                </div>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                                                <div className="space-y-1 md:space-y-1.5">
                                                    <label htmlFor="contact-email" className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">E-Posta Adresi</label>
                                                    <input
                                                        id="contact-email"
                                                        type="email"
                                                        required
                                                        aria-describedby={errors.email ? 'error-email' : undefined}
                                                        aria-invalid={!!errors.email}
                                                        value={data.email}
                                                        onChange={(e) => setData('email', e.target.value)}
                                                        placeholder="ornek@email.com"
                                                        className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-slate-50 border-transparent border-2 focus:border-orange-500/20 focus:bg-white rounded-xl outline-none transition-all font-bold text-base"
                                                    />
                                                    {errors.email && <p id="error-email" role="alert" className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                                </div>
                                                <div className="space-y-1 md:space-y-1.5">
                                                    <label htmlFor="contact-phone" className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Telefon (Opsiyonel)</label>
                                                    <input
                                                        id="contact-phone"
                                                        type="tel"
                                                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                                                        aria-invalid={!!errors.phone}
                                                        value={data.phone}
                                                        onChange={(e) => setData('phone', e.target.value)}
                                                        placeholder="0500 000 00 00"
                                                        className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-slate-50 border-transparent border-2 focus:border-orange-500/20 focus:bg-white rounded-xl outline-none transition-all font-bold text-base"
                                                    />
                                                    {errors.phone && <p id="error-phone" role="alert" className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                                </div>
                                            </div>

                                            <div className="space-y-1 md:space-y-1.5">
                                                <label htmlFor="contact-message" className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mesajınız</label>
                                                <textarea
                                                    id="contact-message"
                                                    required
                                                    rows={4}
                                                    aria-describedby={errors.message ? 'error-message' : undefined}
                                                    aria-invalid={!!errors.message}
                                                    value={data.message}
                                                    onChange={(e) => setData('message', e.target.value)}
                                                    placeholder="Nasıl yardımcı olabiliriz?"
                                                    className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-slate-50 border-transparent border-2 focus:border-orange-500/20 focus:bg-white rounded-xl md:rounded-2xl outline-none transition-all font-bold text-base resize-none"
                                                />
                                                {errors.message && <p id="error-message" role="alert" className="text-red-500 text-xs mt-1">{errors.message}</p>}
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={processing}
                                                className="w-full py-4 md:py-5 bg-orange-600 text-white rounded-xl font-black text-[10px] md:text-[11px] uppercase tracking-[0.2em] hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/10 flex items-center justify-center gap-3 group/btn disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {processing ? (
                                                    <>
                                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                        <span>Gönderiliyor...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>Gönder</span>
                                                        <ArrowRight size={14} className="md:w-4 md:h-4 group-hover/btn:translate-x-1 transition-transform" />
                                                    </>
                                                )}
                                            </button>
                                        </form>
                                    )}
                                </AnimatePresence>
                                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/[0.02] blur-[80px] -mr-32 -mt-32 rounded-full pointer-events-none" />
                            </motion.div>
                        </div>
                    </div>

                    {/* Map Poster Full Width Underneath */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="group relative h-[400px] md:h-[500px] w-full rounded-2xl md:rounded-[2.5rem] overflow-hidden border border-slate-200 shadow-2xl bg-slate-100 mt-8 md:mt-12 mb-8"
                    >
                        <div className="absolute inset-0 transition-all duration-700 ease-in-out">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.518658826435!2d29.10642957657984!3d41.01391997135002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caca93b7696e11%3A0xc3f7a63080aa9848!2sAtakent%2C%20Mithatpa%C5%9Fa%20Cd.%20No%3A116%2C%2034670%20%C3%9Cmraniye%2F%C4%B0stanbul!5e0!3m2!1str!2str!4v1703601234567!5m2!1str!2str"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="transition-transform duration-700"
                            />
                        </div>

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none" />

                        {/* Top Badge */}
                        <div className="absolute top-4 md:top-6 left-4 md:left-6 pointer-events-none">
                            <div className="px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 text-slate-900 text-[9px] md:text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center gap-2">
                                <MapPin size={12} className="text-orange-500" />
                                Merkez Ofis
                            </div>
                        </div>

                        {/* Bottom Info Card */}
                        <div className="absolute bottom-4 md:bottom-8 left-4 md:left-8 right-4 md:right-8 pointer-events-none">
                            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 md:p-6 border border-slate-200 shadow-2xl">
                                <div className="flex items-start gap-3 md:gap-4">
                                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-orange-600 text-white flex items-center justify-center shrink-0">
                                        <MapPin size={20} className="md:w-6 md:h-6" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm md:text-lg font-black text-slate-900 mb-1 md:mb-2">Genel Merkez</h4>
                                        <p className="text-[11px] md:text-sm font-semibold text-slate-600 leading-relaxed">
                                            {settings.contact_address || "Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul"}
                                        </p>
                                        <a
                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.contact_address || "Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul")}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 mt-2 md:mt-3 text-[10px] md:text-xs font-black text-orange-600 hover:text-orange-700 transition-colors pointer-events-auto"
                                        >
                                            Yol Tarifi Al
                                            <ArrowRight size={12} className="md:w-3.5 md:h-3.5" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>

            <MobileAppCTA />
            <PremiumFooter />
        </div>
    );
}
