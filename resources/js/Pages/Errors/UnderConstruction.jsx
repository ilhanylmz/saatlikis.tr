import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { motion } from 'framer-motion';
import { Mail, Send, Rocket, Bell } from 'lucide-react';

export default function UnderConstruction() {
    const [email, setEmail] = useState('');

    const handleSubscribe = (e) => {
        e.preventDefault();
        // Handle subscription
    };

    return (
        <div className="min-h-screen bg-white font-jakarta text-[#0F172A] antialiased flex flex-col">
            <Head title="Bakım Modu - Saatlik İş" />
            <PremiumNavbar />

            <main className="flex-1 flex items-center justify-center pt-32 pb-20 px-6">
                <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-20 items-center">

                    {/* Content */}
                    <div className="space-y-10 text-center lg:text-left order-2 lg:order-1">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-orange-50 text-[#EA580C] text-[11px] font-black uppercase tracking-widest border border-orange-100/50">
                                <Rocket size={14} /> Çok yakında yayındayız
                            </div>
                            <h1 className="text-6xl md:text-8xl font-[1000] tracking-tighter leading-[0.9]">
                                Sitemiz şu an <br />
                                <span className="text-[#EA580C]">yapım aşamasında</span>
                            </h1>
                            <p className="text-xl text-slate-500 font-bold max-w-lg mx-auto lg:mx-0 leading-relaxed italic opacity-70">
                                Size daha iyi bir deneyim sunmak için çalışıyoruz. Çok yakında yeni yüzümüzle karşınızda olacağız!
                            </p>
                        </div>

                        {/* Subscription Form */}
                        <form onSubmit={handleSubscribe} className="relative max-w-md mx-auto lg:mx-0 group">
                            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#EA580C] transition-colors">
                                <Mail size={20} />
                            </div>
                            <input
                                type="email"
                                placeholder="E-posta Adresiniz"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full h-16 pl-16 pr-44 rounded-2xl border border-slate-100 bg-slate-50/50 focus:bg-white focus:border-[#EA580C] focus:ring-4 focus:ring-orange-600/5 font-bold text-sm transition-all outline-none"
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-2 bottom-2 px-8 bg-[#EA580C] text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-orange-500/20 hover:bg-orange-600 transition-all active:scale-95 flex items-center gap-2"
                            >
                                Abone Ol <Send size={14} />
                            </button>
                        </form>

                        <div className="flex items-center justify-center lg:justify-start gap-4 text-slate-400 font-bold text-sm italic">
                            <Bell size={18} className="text-[#EA580C]" />
                            Yayına girdiğimizde ilk siz haberdar olun!
                        </div>
                    </div>

                    {/* Illustration */}
                    <div className="order-1 lg:order-2 flex justify-center">
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative w-full max-w-xl"
                        >
                            <img
                                src="https://cdni.iconscout.com/illustration/premium/thumb/website-under-construction-4261073-3561001.png"
                                className="w-full h-auto object-contain drop-shadow-2xl"
                                alt="under construction illustration"
                            />
                            <div className="absolute inset-0 bg-orange-600/5 blur-[120px] rounded-full -z-10" />
                        </motion.div>
                    </div>

                </div>
            </main>

            <PremiumFooter />
        </div>
    );
}
