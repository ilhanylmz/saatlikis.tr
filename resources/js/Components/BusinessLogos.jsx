import React from 'react';
import OptimizedImage from '@/Components/OptimizedImage';

const SelectedLogos = [
    { name: 'Sokak Fest', src: '/assets/hero/markalar/sokakfest.webp', fallback: '/assets/hero/markalar/sokakfest.png' },
    { name: 'Er Grup', src: '/assets/hero/markalar/ergrup.webp', fallback: '/assets/hero/markalar/ergrup.png' },
    { name: 'Car Grup', src: '/assets/hero/markalar/cargrup.webp', fallback: '/assets/hero/markalar/cargrup.png' },
    { name: 'Erbey Lojistik', src: '/assets/hero/markalar/erbeylojistik.webp', fallback: '/assets/hero/markalar/erbeylojistik.png' },
    { name: 'Zarif Chef', src: '/assets/hero/markalar/zarifchef.webp', fallback: '/assets/hero/markalar/zarifchef.png' },
    { name: 'Erby Tesis', src: '/assets/hero/markalar/erbytesis.webp', fallback: '/assets/hero/markalar/erbytesis.png' },
    { name: 'Erbey Dijital', src: '/assets/hero/markalar/erbeydijital.webp', fallback: '/assets/hero/markalar/erbeydijital.png' },
    { name: 'Demirtaş Sistem', src: '/assets/hero/markalar/demirtas.svg', fallback: '/assets/hero/markalar/demirtas.svg' },
    { name: 'Vardigo', src: '/assets/hero/markalar/vardigo.webp', fallback: '/assets/hero/markalar/vardigo.png' },
    { name: 'İK İstanbul', src: '/assets/hero/markalar/ikistanbul.webp', fallback: '/assets/hero/markalar/ikistanbul.png' },
];

const BusinessLogos = () => {
    return (
        <section className="py-12 md:py-32 bg-white overflow-hidden relative">
            {/* Clean white background - no gradients */}
            <div className="absolute inset-0 bg-white z-0"></div>
            
            <div className="max-w-7xl mx-auto px-6 text-center w-full mb-10 md:mb-24 relative z-10">
                <div className="space-y-4">
                    <h2 className="text-3xl md:text-6xl font-[1000] text-slate-900 tracking-tighter leading-tight">
                        Binlerce Şirket <br className="md:hidden" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-600 to-orange-500 bg-[length:200%_auto] animate-gradient">Saatlik İş'le</span> Güçleniyor
                    </h2>
                    <p className="text-slate-500 text-sm md:text-lg font-medium max-w-2xl mx-auto italic">
                        Türkiye'nin öncü işletmeleri bizi tercih ediyor.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-10 items-center">
                    {SelectedLogos.map((brand, index) => (
                        <div
                            key={index}
                            className="relative flex items-center justify-center p-4 md:p-8 bg-white border border-slate-200/50 rounded-3xl md:rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500 min-h-[80px] md:min-h-[160px] hover:-translate-y-2"
                        >
                            <img
                                src={brand.fallback || brand.src}
                                alt={brand.name}
                                title={brand.name}
                                width={140}
                                height={48}
                                loading="lazy"
                                decoding="async"
                                className="max-h-10 md:max-h-12 w-auto max-w-full object-contain relative z-10 transition-transform duration-500"
                            />
                        </div>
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
