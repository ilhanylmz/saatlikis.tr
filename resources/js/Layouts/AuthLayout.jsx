import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
    {
        id: 1,
        name: "Esther Howard",
        role: "İş Arayan",
        text: "Saatlikİş üzerinden bulduğum ilk iş mülakatı inanılmaz profesyoneldi. Her adım özenle planlanmıştı ve ne yapmam gerektiğini çok iyi biliyordum.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
        bgImage: "/images/auth/seeker.png"
    },
    {
        id: 2,
        name: "Theresa Webb",
        role: "İşveren",
        text: "Hızlıca personel bulmam gerekiyordu ve sistem tam da bunu sağladı. Aday kalitesi beklediğimin çok üzerindeydi.",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
        bgImage: "/images/auth/employer.png"
    }
];

export default function AuthLayout({ children, title, subtitle, isEmployer = false }) {
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex min-h-screen bg-white font-jakarta">
            {/* Left Side: Form */}
            <div className="w-full lg:w-[45%] flex flex-col p-8 md:p-16 overflow-y-auto">
                <div className="max-w-md mx-auto w-full flex-1 flex flex-col justify-center">
                    <div className="mb-8">
                        <Link href="/" className="inline-block">
                            <img src="/images/logo.png" alt="Logo" className="h-10 w-auto mb-4" />
                        </Link>

                        <div className="flex items-center gap-2 text-sm font-bold text-slate-500 mb-6">
                            <span>{isEmployer ? 'İş mi Arıyorsun?' : 'İşveren misin?'}</span>
                            <Link
                                href={isEmployer ? route('register') : route('register')}
                                className="text-[#EA580C] hover:underline"
                            >
                                Buraya Tıkla
                            </Link>
                        </div>
                    </div>

                    {title && (
                        <h1 className="text-3xl font-[900] text-[#0F172A] tracking-tighter mb-4 leading-tight">
                            {title}
                        </h1>
                    )}

                    {subtitle && (
                        <p className="text-slate-500 font-medium mb-8 leading-relaxed">
                            {subtitle}
                        </p>
                    )}

                    <div className="w-full">
                        {children}
                    </div>
                </div>

                <div className="mt-8 text-center text-xs text-slate-400 font-medium">
                    &copy; 2025 Saatlikİş. Tüm hakları saklıdır.
                </div>
            </div>

            {/* Right Side: Visuals & Testimonials */}
            <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden bg-slate-900 p-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeIndex}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="absolute inset-4 rounded-[40px] overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-black/20 z-10" />
                        <img
                            src={testimonials[activeIndex].bgImage}
                            alt="Auth Background"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Testimonial Card Overlay */}
                <div className="absolute bottom-16 left-16 right-16 z-20">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="bg-white/95 backdrop-blur-xl p-8 rounded-[32px] shadow-2xl border border-white/20"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <img
                                    src={testimonials[activeIndex].image}
                                    alt={testimonials[activeIndex].name}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-slate-100"
                                />
                                <div>
                                    <h4 className="text-[#0F172A] font-black text-sm">{testimonials[activeIndex].name}</h4>
                                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{testimonials[activeIndex].role}</p>
                                </div>
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed italic text-sm">
                                "{testimonials[activeIndex].text}"
                            </p>

                            {/* Indicators */}
                            <div className="flex gap-2 mt-8">
                                {testimonials.map((_, i) => (
                                    <div
                                        key={i}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-8 bg-[#EA580C]' : 'w-1.5 bg-slate-200'}`}
                                    />
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
