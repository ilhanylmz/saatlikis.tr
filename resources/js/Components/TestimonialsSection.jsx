import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Sparkles, Play } from 'lucide-react';

const TestimonialsSection = () => {
    return (
        <section className="py-24 relative overflow-hidden bg-[#0F172A]">
            {/* Background Decor */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-[-10%] w-[40%] h-[40%] bg-[#FF5A3C]/10 blur-[120px] rounded-full" />
                <div className="absolute top-0 right-[-10%] w-[30%] h-[30%] bg-blue-500/10 blur-[100px] rounded-full" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Left Side: Video Preview */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-1/2 relative group"
                    >
                        <div className="relative rounded-[32px] overflow-hidden border-8 border-white/5 shadow-2xl aspect-video">
                            <video
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover"
                            >
                                <source src="/assets/footer/r.webm" type="video/webm" />
                            </video>
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />

                            {/* Floating Play Button Stylized */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="w-16 h-16 rounded-full bg-[#FF5A3C] flex items-center justify-center shadow-2xl shadow-orange-500/40"
                                >
                                    <Play size={24} className="text-white fill-white ml-1" />
                                </motion.div>
                            </div>
                        </div>

                        {/* Decorative Badge */}
                        <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-2xl hidden md:block">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-[#FF5A3C]">
                                    <Sparkles size={24} />
                                </div>
                                <div>
                                    <p className="text-slate-900 font-black text-sm uppercase tracking-wider">Saatlik İş</p>
                                    <p className="text-slate-500 text-xs font-bold">Gerçek Deneyimler</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side: Content */}
                    <div className="w-full lg:w-1/2 text-left space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-[#FF5A3C] text-[11px] font-black uppercase tracking-widest border border-orange-500/20 mb-6">
                                REFERANSLARIMIZ
                            </div>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight mb-6">
                                İşverenler <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5A3C] to-[#E11D48]">Ne Diyor?</span>
                            </h2>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="relative"
                        >
                            <Quote size={60} className="absolute -top-6 -left-8 text-white/5 -z-10" />
                            <p className="text-xl md:text-2xl lg:text-3xl font-bold text-slate-300 leading-relaxed italic">
                                "Aradığım personeli <span className="text-white font-black underline decoration-[#FF5A3C] decoration-4 underline-offset-8">Saatlik İş</span> ile bir saat içinde buldum!"
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                            className="flex items-center gap-4 pt-4"
                        >
                            <div className="w-14 h-14 rounded-full border-2 border-[#FF5A3C] p-1">
                                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center font-black text-white text-lg">H</div>
                            </div>
                            <div>
                                <p className="text-white font-black text-lg">Hüseyin Bey</p>
                                <p className="text-slate-500 font-bold text-sm">İşletme Sahibi</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
