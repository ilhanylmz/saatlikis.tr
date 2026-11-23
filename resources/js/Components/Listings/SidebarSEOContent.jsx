import React from 'react';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { Link } from '@inertiajs/react';

const SidebarSEOContent = ({ filters, availableCities = [] }) => {
    const cityName = filters.city || 'Türkiye';
    const categoryName = filters.category || '';
    const searchQuery = filters.search || '';

    return (
        <div className="p-8 space-y-8 bg-white border-t border-slate-100 pb-20">
            {/* SEO Text Section */}
            <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-[10px] font-black uppercase tracking-wider">
                    Saatlik İş Rehberi
                </div>
                <h4 className="text-xl font-[1000] text-slate-900 tracking-tighter leading-tight">
                    {cityName} {categoryName} {searchQuery ? `"${searchQuery}"` : ''} İş Fırsatları
                </h4>
                <p className="text-[13px] text-slate-500 leading-relaxed font-bold opacity-80">
                    {cityName} bölgesindeki en güncel {categoryName || 'iş'} fırsatlarını keşfedin.
                    Saatlik İş platformu olarak, konumunuza ve kriterlerinize uygun {categoryName ? `${categoryName} alanındaki` : ''} en yeni ilanları sizin için listeliyoruz.
                    {searchQuery && `"${searchQuery}" aramanıza en uygun sonuçları inceleyerek hayalinizdeki işe hemen başvurabilirsiniz.`}
                </p>
                <button className="text-[11px] font-black text-orange-600 uppercase tracking-widest hover:underline flex items-center gap-2 group">
                    Tüm Rehberi Oku <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>



            {/* Quick Links Section */}
            <div className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    Popüler Bölgeler
                </h4>
                <div className="flex flex-wrap gap-2">
                    {Array.isArray(availableCities) && availableCities
                        .filter(city => city && city.hasJobs !== false)
                        .slice(0, 8)
                        .map(city => (
                            <Link
                                key={city.value || city.label || city}
                                href={`/ilanlar?city=${city.value || city.label || city}`}
                                className="px-3 py-1.5 bg-white border border-slate-100 rounded-xl text-[12px] font-bold text-slate-600 hover:border-orange-200 hover:text-orange-600 hover:shadow-lg hover:shadow-orange-500/5 transition-all"
                            >
                                {city.label || city.value || city}
                            </Link>
                        ))}
                    <Link href="/ilanlar" className="px-3 py-1.5 bg-orange-50 border border-orange-100 rounded-xl text-[12px] font-black text-orange-600 hover:bg-orange-600 hover:text-white transition-all">Tüm İlanlar</Link>
                </div>
            </div>
        </div>
    );
};

export default SidebarSEOContent;
