import React from 'react';
import { motion } from 'framer-motion';

const SelectedLogos = [
    { name: 'Sokak Fest', src: '/assets/hero/markalar/sokakfest.png' },
    { name: 'Er Grup', src: '/assets/hero/markalar/ergrup.png' },
    { name: 'Car Grup', src: '/assets/hero/markalar/cargrup.png' },
    { name: 'Erbey Lojistik', src: '/assets/hero/markalar/erbeylojistik.png' },
    { name: 'Zarif Chef', src: '/assets/hero/markalar/zarifchef.png' },
    { name: 'Erby Tesis', src: '/assets/hero/markalar/erbytesis.png' },
    { name: 'Erbey Dijital', src: '/assets/hero/markalar/erbeydijital.png' },
    { name: 'Demirtaş Sistem', src: '/assets/hero/markalar/demirtas.svg' },
    { name: 'Vardigo', src: '/assets/hero/markalar/vardigo.png' },
    { name: 'İK İstanbul', src: '/assets/hero/markalar/ikistanbul.png' },
];

const BusinessLogos = () => {
    return (
        <section className="py-12 md:py-32 bg-transparent overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 text-center w-full mb-10 md:mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-[#EA580C] text-[11px] font-black uppercase tracking-[0.2em] shadow-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                        </span>
                        Referanslarımız
                    </div>
                    <h2 className="text-3xl md:text-6xl font-[1000] text-slate-900 tracking-tighter leading-tight">
                        Binlerce Şirket <br className="md:hidden" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-600 to-orange-500 bg-[length:200%_auto] animate-gradient">Saatlik İş'le</span> Güçleniyor
                    </h2>
                    <p className="text-slate-500 text-sm md:text-lg font-medium max-w-2xl mx-auto italic">
                        Türkiye'nin öncü işletmeleri bizi tercih ediyor.
                    </p>
                </motion.div>
            </div>

            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-10 items-center">
                    {SelectedLogos.map((brand, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.1,
                                duration: 0.5,
                            }}
                            whileHover={{
                                y: -10,
                                scale: 1.02,
                                transition: { duration: 0.2 }
                            }}
                            className="relative flex items-center justify-center p-4 md:p-8 bg-white/50 backdrop-blur-[2px] border border-slate-200/50 rounded-3xl md:rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:bg-white transition-all duration-500 min-h-[80px] md:min-h-[160px]"
                        >
                            <img
                                src={brand.src}
                                alt={brand.name}
                                title={brand.name}
                                className="max-h-10 md:max-h-12 w-auto max-w-full object-contain relative z-10 transition-transform duration-500"
                            />
                        </motion.div>
                    ))}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .animate-gradient {
                    animation: gradient 5s ease infinite;
                }
            `}} />
        </section>
    );
};

export default BusinessLogos;
