import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { router, Link } from '@inertiajs/react';
import {
    ChevronDown,
    ArrowRight,
    MapPin,
    Briefcase,
    Building2,
    Navigation,
    Utensils,
    Truck,
    ShoppingBag,
    Warehouse,
    Sparkles,
    Users,
    HardHat
} from 'lucide-react';
import { cn } from "@/lib/utils";

const AccordionItem = ({ title, icon: Icon, children, isOpen, onClick }) => {
    return (
        <div className="border border-slate-200/60 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-white shadow-[0_4px_20px_rgb(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:border-slate-300 mb-4">
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between px-5 md:px-8 py-4 md:py-6 text-left group"
            >
                <div className="flex items-center gap-3 md:gap-4">
                    <div className={cn(
                        "w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center transition-all duration-300",
                        isOpen ? "bg-orange-500 text-white shadow-lg shadow-orange-200" : "bg-slate-50 text-slate-400 group-hover:bg-orange-50 group-hover:text-orange-500"
                    )}>
                        <Icon size={20} className="md:w-[22px] md:h-[22px]" strokeWidth={2.5} />
                    </div>
                    <span className={cn(
                        "text-[15px] md:text-[17px] font-black transition-colors duration-300",
                        isOpen ? "text-orange-600" : "text-slate-700 group-hover:text-orange-600"
                    )}>
                        {title}
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <Link
                        href="/ilanlar"
                        className="hidden sm:block text-[12px] md:text-[13px] font-bold text-orange-500 hover:text-orange-700 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                    >
                        Tümünü Gör
                    </Link>
                    <div className={cn(
                        "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isOpen ? "rotate-180" : "rotate-0"
                    )}>
                        <ChevronDown className={cn("w-4 h-4 md:w-5 md:h-5", isOpen ? "text-orange-500" : "text-slate-300")} strokeWidth={3} />
                    </div>
                </div>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="px-5 md:px-8 pb-6 md:pb-8 pt-0 md:pt-2">
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-3 md:gap-y-4">
                                {children}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const QuickPicks = ({ categories = [] }) => {
    const [openIndex, setOpenIndex] = useState(0);

    const cities = [
        "İstanbul", "Ankara", "İzmir", "Bursa", "Antalya",
        "Kocaeli", "Adana", "Gaziantep", "Konya", "Mersin",
        "Samsun", "Eskişehir", "Denizli", "Sakarya", "Kayseri"
    ];

    const sectors = [
        { label: "Restoran & Cafe", value: "restaurant" },
        { label: "Depo & Lojistik", value: "warehouse" },
        { label: "Kurye & Dağıtım", value: "delivery" },
        { label: "Mağaza & Satış", value: "retail" },
        { label: "Etkinlik & Fuar", value: "event" },
        { label: "Gıda & Mutfak", value: "food" },
        { label: "Konaklama & Turizm", value: "hospitality" },
        { label: "Ofis & Yönetim", value: "office" },
        { label: "Temizlik", value: "cleaning" },
        { label: "İnşaat", value: "construction" },
        { label: "Eğitim", value: "education" },
        { label: "Hizmet Kesimi", value: "service" }
    ];

    const positions = [
        "Garson", "Motorlu Kurye", "Kasa Sorumlusu", "Karşılama Hostesi",
        "Saha Elemanı", "Vale Park", "Kat Hizmetleri", "Depo Görevlisi",
        "Reyon Görevlisi", "Mutfak Komisi", "Bulaşık Yetkilisi",
        "Promotör", "Temizlik Görevlisi", "Şoför", "Güvenlik Elemanı"
    ];

    const districts = [
        "Şişli", "Çankaya", "Bornova", "Kadıköy", "Muratpaşa",
        "Bakırköy", "Konak", "Nilüfer", "Beşiktaş", "Kepez",
        "Esenyurt", "Gebze", "Sarıyer", "Ataşehir", "Üsküdar"
    ];

    const handleCategoryClick = (value) => {
        router.get('/ilanlar', { category: value });
    };

    const handleLocationClick = (loc) => {
        router.get('/ilanlar', { city: loc });
    };

    const handleSearchClick = (search) => {
        router.get('/ilanlar', { search: search });
    };

    return (
        <section className="py-24 px-6 bg-white font-jakarta">
            <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto text-left lg:text-center">
                <div className="max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-black text-[#0F172A] tracking-tighter leading-tight mb-4 text-center">
                            Kategoriye Göre <span className="text-[#EA580C]">Keşfet</span>
                        </h2>
                        <p className="text-slate-500 font-bold text-lg text-center">
                            Hayalindeki işe ulaşmanın en hızlı yollarını senin için gruplandırdık.
                        </p>
                    </motion.div>
                </div>

                <div className="max-w-5xl mx-auto">
                    {/* Cities Accordion */}
                    <AccordionItem
                        title="İllere Göre İş İlanları"
                        icon={MapPin}
                        isOpen={openIndex === 0}
                        onClick={() => setOpenIndex(openIndex === 0 ? -1 : 0)}
                    >
                        {cities.map((item) => (
                            <button
                                key={item}
                                onClick={() => handleLocationClick(item)}
                                className="text-[14px] font-bold text-slate-500 hover:text-orange-600 transition-colors flex items-center gap-2 group/item"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover/item:bg-orange-500 transition-colors shrink-0" />
                                <span className="truncate">{item} İş İlanları</span>
                            </button>
                        ))}
                    </AccordionItem>

                    {/* Sectors Accordion */}
                    <AccordionItem
                        title="Sektöre Göre İş İlanları"
                        icon={Building2}
                        isOpen={openIndex === 1}
                        onClick={() => setOpenIndex(openIndex === 1 ? -1 : 1)}
                    >
                        {sectors.map((item) => (
                            <button
                                key={item.value}
                                onClick={() => handleCategoryClick(item.value)}
                                className="text-[14px] font-bold text-slate-500 hover:text-orange-600 transition-colors flex items-center gap-2 group/item"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover/item:bg-orange-500 transition-colors shrink-0" />
                                <span className="truncate">{item.label}</span>
                            </button>
                        ))}
                    </AccordionItem>

                    {/* Positions Accordion */}
                    <AccordionItem
                        title="Popüler Pozisyonlar"
                        icon={Briefcase}
                        isOpen={openIndex === 2}
                        onClick={() => setOpenIndex(openIndex === 2 ? -1 : 2)}
                    >
                        {positions.map((item) => (
                            <button
                                key={item}
                                onClick={() => handleSearchClick(item)}
                                className="text-[14px] font-bold text-slate-500 hover:text-orange-600 transition-colors flex items-center gap-2 group/item"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover/item:bg-orange-500 transition-colors shrink-0" />
                                <span className="truncate">{item} İlanları</span>
                            </button>
                        ))}
                    </AccordionItem>

                    {/* Districts Accordion */}
                    <AccordionItem
                        title="İlçeye ve Konuma Göre"
                        icon={Navigation}
                        isOpen={openIndex === 3}
                        onClick={() => setOpenIndex(openIndex === 3 ? -1 : 3)}
                    >
                        {districts.map((item) => (
                            <button
                                key={item}
                                onClick={() => handleSearchClick(item)} // Districts use search as they are not in city_name but title/employer
                                className="text-[14px] font-bold text-slate-500 hover:text-orange-600 transition-colors flex items-center gap-2 group/item"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover/item:bg-orange-500 transition-colors shrink-0" />
                                <span className="truncate">{item} İş Fırsatları</span>
                            </button>
                        ))}
                    </AccordionItem>
                </div>
            </div>
        </section>
    );
};

export default QuickPicks;
