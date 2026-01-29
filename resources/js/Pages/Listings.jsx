import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Head, router, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import {
    MapPin,
    Heart,
    Clock,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Search,
    Filter,
    ArrowLeft,
    Share2,
    Flag,
    Calendar,
    Briefcase,
    BadgeCheck,
    Navigation,
    Info,
    Zap,
    HardHat,
    Code,
    ShoppingBag,
    Utensils,
    GraduationCap,
    HeartPulse,
    Sparkles,
    Star,
    Wallet,
    Banknote,
    Smartphone,
    UserCircle,
    PlusCircle,
    CheckCircle2,
    ArrowRight,
    LocateFixed
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from "@/lib/utils";
import MobileAppCTA from '@/Components/MobileAppCTA';

const calculateDistance = (lat1, lon1, lat2, lon2) => {
    if (lat1 === undefined || lon1 === undefined || lat2 === undefined || lon2 === undefined) return null;
    if (lat1 === null || lon1 === null || lat2 === null || lon2 === null) return null;

    const pLat1 = parseFloat(lat1);
    const pLon1 = parseFloat(lon1);
    const pLat2 = parseFloat(lat2);
    const pLon2 = parseFloat(lon2);

    if (isNaN(pLat1) || isNaN(pLon1) || isNaN(pLat2) || isNaN(pLon2)) return null;

    const R = 6371; // Earth radius in km
    const dLat = (pLat2 - pLat1) * Math.PI / 180;
    const dLon = (pLon2 - pLon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(pLat1 * Math.PI / 180) * Math.cos(pLat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    return d.toFixed(1);
};

const Pagination = ({ links, className }) => {
    if (!links || links.length <= 3) return null;

    return (
        <div className={cn("flex items-center justify-center gap-1.5 py-4 px-4 bg-white", className)}>
            {links.map((link, i) => {
                const isPrev = link.label.includes('Önceki') || link.label.includes('&laquo;');
                const isNext = link.label.includes('Sonraki') || link.label.includes('&raquo;');

                if (link.url === null && !isPrev && !isNext && link.label !== '...') return null;

                if (link.label === '...') {
                    return (
                        <span key={i} className="w-9 h-9 flex items-center justify-center text-slate-300 text-xs font-black">
                            •••
                        </span>
                    );
                }

                const label = isPrev ? <ChevronLeft size={16} strokeWidth={3} /> : (isNext ? <ChevronRight size={16} strokeWidth={3} /> : link.label);

                return (
                    <Link
                        key={i}
                        href={link.url || '#'}
                        preserveScroll
                        className={cn(
                            "w-9 h-9 flex items-center justify-center rounded-xl text-xs font-black transition-all border-2",
                            link.active
                                ? "bg-orange-600 border-orange-600 text-white shadow-lg shadow-orange-600/20 scale-110 z-10"
                                : "bg-white border-slate-100 text-slate-500 hover:border-orange-200 hover:text-orange-600 hover:scale-105",
                            !link.url && "opacity-20 cursor-not-allowed pointer-events-none border-slate-50"
                        )}
                    >
                        {label}
                    </Link>
                );
            })}
        </div>
    );
};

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

            {/* FAQ Section */}
            <div className="space-y-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <h4 className="text-[15px] font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
                    <Info size={16} className="text-orange-500" /> Sıkça Sorulanlar
                </h4>
                <div className="space-y-4">
                    <div className="group cursor-pointer">
                        <h5 className="text-[13px] font-black text-slate-800 group-hover:text-orange-600 transition-colors leading-snug">
                            {cityName} iş ilanları nerelerde daha yoğundur?
                        </h5>
                        <p className="text-[12px] text-slate-500 mt-1.5 font-medium leading-relaxed">
                            {cityName} genelinde özellikle merkezi bölgeler ve ticaret alanları personel ihtiyacının en yüksek olduğu noktalardır.
                        </p>
                    </div>
                </div>
            </div>

            {/* Quick Links Section */}
            <div className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    Popüler Bölgeler
                </h4>
                <div className="flex flex-wrap gap-2">
                    {availableCities.slice(0, 8).map(city => (
                        <Link
                            key={city}
                            href={`/ilanlar?city=${city}`}
                            className="px-3 py-1.5 bg-white border border-slate-100 rounded-xl text-[12px] font-bold text-slate-600 hover:border-orange-200 hover:text-orange-600 hover:shadow-lg hover:shadow-orange-500/5 transition-all"
                        >
                            {city}
                        </Link>
                    ))}
                    <Link href="/ilanlar" className="px-3 py-1.5 bg-orange-50 border border-orange-100 rounded-xl text-[12px] font-black text-orange-600 hover:bg-orange-600 hover:text-white transition-all">Tüm İlanlar</Link>
                </div>
            </div>
        </div>
    );
};

const CompanyLogo = ({ company, className, category, categoryName }) => {
    if (company?.logo_path) {
        return (
            <div className={cn("bg-white flex items-center justify-center overflow-hidden shrink-0", className)}>
                <img
                    src={company.logo_path}
                    alt={company.name}
                    className="w-full h-full object-contain p-2"
                />
            </div>
        );
    }

    const getCategoryIcon = (cat, name) => {
        const c = cat?.toLowerCase() || '';
        const n = name?.toLowerCase() || '';
        if (c === 'tech' || c === 'software' || n.includes('teknoloji') || n.includes('yazılım')) return <Code size={24} />;
        if (c === 'restaurant' || c === 'food' || n.includes('restoran') || n.includes('gıda') || n.includes('mutfak') || n.includes('cafe')) return <Utensils size={24} />;
        if (c === 'construction' || n.includes('inşaat') || n.includes('yapı')) return <HardHat size={24} />;
        if (c === 'education') return <GraduationCap size={24} />;
        if (c === 'healthcare' || c === 'health') return <HeartPulse size={24} />;
        if (c === 'delivery' || c === 'warehouse' || c === 'logistics' || n.includes('lojistik') || n.includes('kurye') || n.includes('depo') || n.includes('dağıtım')) return <Navigation size={24} />;
        if (c === 'retail' || c === 'sales' || c === 'marketing' || n.includes('mağaza') || n.includes('satış') || n.includes('market')) return <ShoppingBag size={24} />;
        if (c === 'event') return <Zap size={24} />;
        return <Briefcase size={24} />;
    };

    return (
        <div className={cn("bg-slate-50 flex items-center justify-center shrink-0 overflow-hidden text-slate-400 group-hover:text-orange-500 transition-colors border border-slate-100", className)}>
            {getCategoryIcon(category, categoryName)}
        </div>
    );
};

const CompactJobCard = ({ job, isActive, onClick, userLocation, locationError }) => {
    const distance = useMemo(() => {
        return calculateDistance(userLocation?.lat, userLocation?.lng, job.latitude, job.longitude);
    }, [userLocation, job.latitude, job.longitude]);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            data-job-id={job.id}
            onClick={onClick}
            className={cn(
                "p-5 border-b border-slate-100 cursor-pointer transition-all flex gap-4 relative border-l-[6px] h-[115px] group",
                isActive
                    ? "bg-orange-50/40 border-l-orange-600 shadow-[inset_0_0_20px_rgba(249,115,22,0.03)]"
                    : "bg-white border-l-transparent hover:bg-slate-50/50"
            )}
        >
            <CompanyLogo
                company={job.company}
                category={job.category}
                categoryName={job.work_type}
                className="w-16 h-16 rounded-2xl border border-slate-100 shadow-sm"
            />

            <div className="flex-1 min-w-0 pr-12">
                <h3 className={cn(
                    "font-[1000] text-[16px] mb-1 truncate tracking-tight transition-colors",
                    isActive ? "text-orange-600" : "text-slate-900 group-hover:text-orange-500"
                )}>
                    {job.title}
                </h3>
                <p className="text-[13px] font-bold text-slate-500 truncate mb-2">
                    {job.company?.name}
                </p>

                <div className="flex items-center gap-3">
                    <span className={cn(
                        "text-[12px] font-black flex items-center gap-1 shrink-0",
                        distance ? "text-orange-600" : "text-slate-400"
                    )}>
                        <MapPin size={12} strokeWidth={3} />
                        {distance ? `${distance} km` : '...'}
                    </span>
                    <span className="text-[12px] font-bold text-slate-400 truncate">
                        {job.location_district}, {job.location_city}
                    </span>
                </div>
            </div>

            {/* Float Info */}
            <div className="absolute top-5 right-5 flex flex-col items-end gap-1.5">
                <span className="flex items-center gap-1 text-[11px] font-black text-slate-700 bg-white/80 px-2.5 py-1 rounded-lg border border-slate-100 shadow-sm">
                    <Star size={10} className="text-orange-500 fill-orange-500" />
                    {(job.company?.rating ?? 0).toFixed(1)}
                </span>
                {job.is_urgent && (
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded shadow-lg shadow-red-500/20 uppercase tracking-tighter"
                    >
                        Acil
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

const InListPromoCard = ({ variation }) => {
    const promos = [
        {
            title: "App Store & Play Store",
            desc: "İlanlar cebine gelsin.",
            badge: "Süper Hızlı",
            bg: "bg-gradient-to-br from-[#0F172A] to-[#1E293B]",
            textColor: "text-white",
            icon: <Smartphone className="text-orange-500" size={24} />,
            link: "https://apps.apple.com/tr/app/saatlik-i%CC%87%C5%9F/id6738407464",
            action: "Hemen İndir"
        },
        {
            title: "Profilini Güçlendir",
            desc: "İşverenlerin dikkatini çek.",
            badge: "Popüler",
            bg: "bg-gradient-to-br from-orange-500 to-red-600",
            textColor: "text-white",
            icon: <UserCircle className="text-white" size={24} />,
            link: "/profil",
            action: "Tamamla"
        },
        {
            title: "Personel mi Lazım?",
            desc: "Dakikalar içinde ilan ver.",
            badge: "Kurumsal",
            bg: "bg-white",
            textColor: "text-slate-900",
            icon: <PlusCircle className="text-orange-500" size={24} />,
            link: "/is-ilani-ver",
            action: "İlan Oluştur"
        }
    ];

    const promo = promos[variation % promos.length];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={cn(
                "p-6 border-b border-slate-100 flex gap-5 h-[125px] items-center relative overflow-hidden group cursor-pointer",
                promo.bg
            )}
        >
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20 shadow-xl group-hover:scale-110 transition-transform">
                {promo.icon}
            </div>
            <div className="flex-1 min-w-0 pr-8">
                <div className="flex items-center gap-2 mb-1">
                    <h3 className={cn("font-black text-[15px] tracking-tight uppercase", promo.textColor)}>{promo.title}</h3>
                    <span className="text-[8px] font-black uppercase tracking-widest bg-orange-600 text-white px-2 py-0.5 rounded-full">
                        {promo.badge}
                    </span>
                </div>
                <p className={cn("text-[12px] font-bold opacity-70 leading-tight mb-3", promo.textColor)}>{promo.desc}</p>
                <div className={cn("text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 group-hover:gap-3 transition-all", promo.textColor === 'text-white' ? "text-orange-400" : "text-orange-600")}>
                    {promo.action} <ArrowRight size={12} />
                </div>
            </div>

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-orange-500/20 transition-all" />
            <div className="absolute bottom-0 left-1/2 w-20 h-20 bg-blue-500/10 rounded-full blur-3xl -mb-10 group-hover:bg-blue-500/20 transition-all" />
        </motion.div>
    );
};

const MapComponent = React.memo(({ lat, lng, userLocation }) => {
    const mapContainerRef = React.useRef(null);
    const mapInstanceRef = React.useRef(null);

    useEffect(() => {
        if (!lat || !lng || typeof window === 'undefined') return;

        if (!document.getElementById('leaflet-css')) {
            const link = document.createElement('link');
            link.id = 'leaflet-css';
            link.rel = 'stylesheet';
            link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
            document.head.appendChild(link);
        }

        const initMap = () => {
            // Prevent multiple initializations on the same container
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
            }

            const L = window.L;
            if (!L || !mapContainerRef.current) return;

            const map = L.map(mapContainerRef.current, {
                zoomControl: false,
                attributionControl: false,
                scrollWheelZoom: false,
                dragging: !L.Browser.mobile,
                touchZoom: L.Browser.mobile
            }).setView([lat, lng], 14);

            L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
                maxZoom: 20
            }).addTo(map);

            const orangeIcon = L.divIcon({
                className: 'custom-div-icon',
                html: `
                    <div class="flex flex-col items-center -translate-y-9 transition-transform hover:scale-110 duration-300">
                        <div class="bg-slate-900 text-white text-[9px] px-3 py-1.5 rounded-xl mb-1.5 shadow-2xl font-black uppercase tracking-widest border border-slate-700 whitespace-nowrap">
                            İş Konumu
                        </div>
                        <div class="relative">
                            <div class="absolute inset-0 bg-orange-500 blur-xl opacity-40 scale-150 animate-pulse"></div>
                            <div class="relative w-10 h-10 bg-white p-1.5 rounded-full shadow-2xl border-2 border-orange-600 flex items-center justify-center">
                                <div class="w-full h-full bg-orange-600 rounded-full flex items-center justify-center text-white">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                `,
                iconSize: [40, 60],
                iconAnchor: [20, 60]
            });

            L.marker([lat, lng], { icon: orangeIcon }).addTo(map);

            if (userLocation?.lat && userLocation?.lng) {
                const userIcon = L.divIcon({
                    className: 'user-icon',
                    html: `
                        <div class="relative flex items-center justify-center">
                            <div class="absolute w-12 h-12 bg-blue-500/20 rounded-full animate-ping"></div>
                            <div class="w-5 h-5 bg-blue-600 border-[3px] border-white rounded-full shadow-2xl"></div>
                        </div>
                    `,
                    iconSize: [20, 20],
                    iconAnchor: [10, 10]
                });

                L.marker([userLocation.lat, userLocation.lng], { icon: userIcon }).addTo(map);

                const route = L.polyline([[userLocation.lat, userLocation.lng], [lat, lng]], {
                    color: '#f97316',
                    weight: 3,
                    opacity: 0.4,
                    dashArray: '8, 12',
                    lineCap: 'round'
                }).addTo(map);

                map.fitBounds(route.getBounds(), { padding: [50, 50] });
            }

            mapInstanceRef.current = map;
        };

        if (window.L) {
            initMap();
        } else {
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
            script.onload = initMap;
            document.head.appendChild(script);
        }

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, [lat, lng, userLocation?.lat, userLocation?.lng]);

    return (
        <div className="w-full h-full relative group cursor-grab active:cursor-grabbing">
            <div ref={mapContainerRef} className="w-full h-full grayscale-[15%] group-hover:grayscale-0 transition-all duration-1000" />
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.03)]" />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-100 shadow-sm text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Navigation size={12} className="text-orange-600" /> Canlı Harita
            </div>
        </div>
    );
}, (prev, next) => prev.lat === next.lat && prev.lng === next.lng && prev.userLocation?.lat === next.userLocation?.lat);

const JobDetailContent = ({ job, userLocation, locationError }) => {
    if (!job) return null;

    const [isApplying, setIsApplying] = useState(false);
    const [applied, setApplied] = useState(false);

    const distance = useMemo(() => {
        return calculateDistance(userLocation?.lat, userLocation?.lng, job.latitude, job.longitude);
    }, [userLocation, job.latitude, job.longitude]);

    const handleApply = () => {
        setIsApplying(true);
        setTimeout(() => {
            setIsApplying(false);
            setApplied(true);
        }, 1500);
    };

    return (
        <div id="detail-panel-content" className="flex-1 overflow-y-auto h-full scroll-smooth custom-scrollbar bg-white" data-lenis-prevent>
            <div className="p-6 md:p-12">
                {/* Header Card */}
                <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12">
                    <div className="flex items-start gap-6 flex-1 min-w-0">
                        <CompanyLogo
                            company={job.company}
                            category={job.category}
                            categoryName={job.work_type}
                            className="w-20 h-20 rounded-[2rem] border-2 border-slate-50 shadow-xl shadow-slate-100"
                        />
                        <div className="flex-1 min-w-0">
                            <h2 className="text-3xl md:text-4xl font-[1000] text-slate-900 mb-2 tracking-tighter leading-[1.1]">
                                {job.title}
                            </h2>
                            <div className="flex flex-wrap items-center gap-3">
                                <span className="text-[14px] font-black text-orange-600 uppercase tracking-widest">{job.company?.name}</span>
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-lg text-slate-500 font-bold text-[13px]">
                                    <Star size={14} className="text-orange-500 fill-orange-500" />
                                    {(job.company?.rating ?? 0).toFixed(1)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {!applied ? (
                            <motion.button
                                key="apply-btn"
                                onClick={handleApply}
                                disabled={isApplying}
                                whileTap={{ scale: 0.95 }}
                                className="w-full lg:w-auto px-10 py-5 bg-orange-600 text-white rounded-[1.5rem] font-[1000] text-sm uppercase tracking-[0.2em] shadow-2xl shadow-orange-600/20 hover:bg-orange-700 transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                            >
                                {isApplying ? (
                                    <>
                                        <div className="w-5 h-5 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                                        İşleniyor
                                    </>
                                ) : (
                                    <>Aday Ol <ArrowRight size={18} /></>
                                )}
                            </motion.button>
                        ) : (
                            <motion.div
                                key="success-msg"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="bg-emerald-500 text-white px-10 py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest flex items-center gap-3 shadow-xl"
                            >
                                <CheckCircle2 size={24} /> Başvuruldu
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Info Dashboard */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-10">
                    {[
                        { icon: Wallet, label: "Saatlik", val: `₺${job.hourly_wage || '-'}` },
                        { icon: Clock, label: "Süre", val: `${job.start_time?.substring(0, 5)} - ${job.end_time?.substring(0, 5)}` },
                        { icon: MapPin, label: "Mesafe", val: distance ? `${distance} km` : '...' },
                        { icon: Banknote, label: "Kazanç", val: `₺${Math.round((new Date(`1970-01-01T${job.end_time}`) - new Date(`1970-01-01T${job.start_time}`)) / 3600000 * job.hourly_wage) || '-'}` }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm shadow-slate-100/50 group hover:border-orange-200 transition-all">
                            <h5 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                                <item.icon size={12} /> {item.label}
                            </h5>
                            <p className="text-[15px] font-[1000] text-slate-900 tracking-tight">{item.val}</p>
                        </div>
                    ))}
                </div>

                {/* Job Description */}
                <section className="mb-12">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-1 h-8 bg-orange-600 rounded-full" />
                        <h4 className="text-xl font-black text-slate-900 tracking-tight">İş Detayları</h4>
                    </div>
                    <div className="text-slate-600 leading-relaxed text-[15px] font-medium whitespace-pre-line bg-white rounded-3xl border border-slate-50 p-6 shadow-sm shadow-slate-100/50">
                        {job.description || "İş tanımı belirtilmemiş."}
                    </div>
                </section>

                {/* Map Section - THE UPGRADE */}
                <section className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <h4 className="text-xl font-black text-slate-900 tracking-tight">Konum</h4>
                        <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
                            <Navigation size={14} /> {job.location_district}, {job.location_city}
                        </span>
                    </div>
                    <div className="w-full h-[400px] rounded-[2.5rem] overflow-hidden border-2 border-slate-50 shadow-2xl shadow-slate-200/50 relative z-0">
                        <MapComponent
                            lat={job.latitude}
                            lng={job.longitude}
                            userLocation={userLocation}
                        />
                    </div>
                </section>

                {/* Trust Section */}
                <div className="bg-white rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 border-2 border-slate-100 shadow-xl shadow-slate-200/40">
                    <div className="w-16 h-16 rounded-3xl bg-orange-600 flex items-center justify-center shrink-0 shadow-lg shadow-orange-600/20">
                        <BadgeCheck size={32} className="text-white" />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h4 className="text-xl font-[1000] text-slate-900 mb-2 uppercase tracking-tight">Onaylı İlan Rehberi</h4>
                        <p className="text-slate-500 text-sm font-bold leading-relaxed opacity-80">
                            Bu ilan kurumsal ekibimiz tarafından doğrulanmış bir işletmeye aittir. Güvenli ödeme ve çalışma standartları Saatlikİş güvencesi altındadır.
                        </p>
                    </div>
                    <button className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-orange-600 transition-all whitespace-nowrap shadow-xl">
                        Detaylı Bilgi
                    </button>
                </div>
            </div>
        </div>
    );
};

const FilterDropdown = ({ label, icon: Icon = ChevronDown, options = [], value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredOptions = options.filter(opt =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "group flex items-center gap-3 px-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-[13px] font-bold tracking-tight transition-all duration-300 outline-none hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/[0.03]",
                    value ? "border-orange-500 bg-orange-50/30 text-orange-600 ring-2 ring-orange-500/5" : "text-slate-600"
                )}
            >
                <div className="flex flex-col items-start leading-none gap-0.5">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-orange-400 transition-colors uppercase">
                        {label}
                    </span>
                    <span className="truncate max-w-[110px] text-slate-900 group-hover:text-orange-600 transition-colors">
                        {options.find(opt => opt.value === value)?.label || 'Belirtilmedi'}
                    </span>
                </div>
                <div className={cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center transition-all",
                    isOpen ? "bg-orange-600 text-white rotate-180" : "bg-slate-50 text-slate-400 group-hover:bg-orange-50 group-hover:text-orange-400"
                )}>
                    <ChevronDown size={14} strokeWidth={3} />
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[110]"
                            onClick={() => { setIsOpen(false); setSearchTerm(''); }}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 15, scale: 0.95 }}
                            transition={{ type: "spring", damping: 20, stiffness: 300 }}
                            className="absolute top-full left-0 mt-3 w-80 bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border border-white/60 z-[111] overflow-hidden"
                        >
                            <div className="p-4">
                                {/* Dropdown Header with Search */}
                                <div className="px-2 mb-4">
                                    <div className="flex items-center justify-between mb-4 px-2">
                                        <h4 className="text-[11px] font-[1000] text-slate-400 uppercase tracking-[0.2em]">{label}</h4>
                                        <button
                                            onClick={() => { onChange(''); setIsOpen(false); setSearchTerm(''); }}
                                            className="text-[10px] font-black text-orange-600 hover:underline uppercase tracking-wider"
                                        >
                                            Sıfırla
                                        </button>
                                    </div>

                                    {options.length > 8 && (
                                        <div className="relative group/search">
                                            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within/search:text-orange-500 transition-colors" />
                                            <input
                                                autoFocus
                                                type="text"
                                                placeholder="İçinde ara..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-orange-500/5 focus:border-orange-500/30 transition-all outline-none"
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="max-h-72 overflow-y-auto no-scrollbar space-y-1.5 px-2 pb-2">
                                    {filteredOptions.length > 0 ? filteredOptions.map((opt) => (
                                        <motion.button
                                            whileHover={{ x: 4 }}
                                            whileTap={{ scale: 0.98 }}
                                            key={opt.value}
                                            onClick={() => { onChange(opt.value); setIsOpen(false); setSearchTerm(''); }}
                                            className={cn(
                                                "w-full text-left px-4 py-3.5 text-sm transition-all rounded-[1.25rem] flex items-center justify-between group/item",
                                                value === opt.value
                                                    ? "bg-orange-600 text-white font-[1000] shadow-lg shadow-orange-600/20"
                                                    : "text-slate-700 hover:bg-orange-50 hover:text-orange-600 font-bold"
                                            )}
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className={cn(
                                                    "w-2 h-2 rounded-full transition-all duration-500",
                                                    value === opt.value ? "bg-white scale-100" : "bg-slate-200 group-hover/item:bg-orange-400 scale-50 group-hover/item:scale-100"
                                                )} />
                                                <span className="truncate">{opt.label}</span>
                                            </div>
                                            {value === opt.value && (
                                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                    <CheckCircle2 size={16} strokeWidth={3} />
                                                </motion.div>
                                            )}
                                        </motion.button>
                                    )) : (
                                        <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                                            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center">
                                                <Search size={20} className="text-slate-300" />
                                            </div>
                                            <p className="text-slate-400 text-[11px] font-black uppercase tracking-widest">Sonuç Bulunamadı</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Bottom Indicator */}
                            <div className="h-2 bg-gradient-to-t from-slate-50/50 to-transparent pointer-events-none" />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function Listings({ pageData, jobs, filters = {}, availableCategories = [], availableCities = [] }) {
    const hero = pageData?.hero || {
        title: 'İlanları Keşfet',
        subtitle: 'Binlerce saatlik iş fırsatı seni bekliyor.'
    };

    const displayJobs = jobs?.data || [];
    const [selectedJob, setSelectedJob] = useState(null);
    const [showDetailOnMobile, setShowDetailOnMobile] = useState(false);
    const [searchKeyword, setSearchKeyword] = useState(filters.search || '');

    const [userLocation, setUserLocation] = useState(null);
    const [locationError, setLocationError] = useState(false);
    const [isDetecting, setIsDetecting] = useState(false);

    const handleDetectLocation = () => {
        setIsDetecting(true);
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                    setIsDetecting(false);
                },
                () => {
                    fetch('https://ipapi.co/json/')
                        .then(r => r.json())
                        .then(data => {
                            setUserLocation({ lat: data.latitude, lng: data.longitude });
                            setIsDetecting(false);
                        })
                        .catch(() => {
                            setLocationError(true);
                            setIsDetecting(false);
                        });
                },
                { enableHighAccuracy: true }
            );
        }
    };

    // Location Discovery Logic
    useEffect(() => {
        handleDetectLocation();
    }, []);

    // Initial Selection
    useEffect(() => {
        if (displayJobs.length > 0 && !selectedJob) {
            const urlParams = new URLSearchParams(window.location.search);
            const id = urlParams.get('selected');
            const target = id ? displayJobs.find(j => String(j.id) === String(id)) : displayJobs[0];
            setSelectedJob(target || displayJobs[0]);
        }
    }, [displayJobs]);

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        if (!value) delete newFilters[key];
        router.get(route('jobs.index'), newFilters, { preserveScroll: true });
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-jakarta antialiased flex flex-col overflow-x-hidden">
            <Head title="İş İlanları - Saatlikİş" />
            <PremiumNavbar />

            <div className="flex-1 flex flex-col pt-8 md:pt-16">
                {/* Modern Header Section */}
                <div className="max-w-7xl mx-auto w-full px-4 md:px-6 mb-1">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5">
                        <motion.h1
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-[1000] text-slate-900 tracking-tighter leading-none"
                        >
                            {hero.title}
                        </motion.h1>


                    </div>
                </div>

                {/* Unified Filters & Stats Row */}
                <div className="sticky top-[76px] z-[1000] bg-[#F8FAFC]/90 backdrop-blur-2xl border-y border-slate-200/40 py-3 mb-4">
                    <div className="max-w-[1440px] mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-4">
                        {/* Search & Location Detection */}
                        <div className="relative w-full lg:max-w-xs group">
                            <Search size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Meslek, şirket..."
                                value={searchKeyword}
                                onChange={(e) => setSearchKeyword(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleFilterChange('search', searchKeyword)}
                                className="w-full pl-11 pr-14 py-2.5 bg-white border border-slate-200/80 rounded-2xl text-[13px] font-bold text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5 transition-all outline-none"
                            />
                            <button
                                onClick={handleDetectLocation}
                                className={cn(
                                    "absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-xl transition-all",
                                    isDetecting ? "bg-orange-50 text-orange-600" : "bg-slate-50 text-slate-400 hover:bg-orange-50 hover:text-orange-600"
                                )}
                            >
                                <LocateFixed size={16} className={cn(isDetecting && "animate-spin")} />
                            </button>
                        </div>

                        {/* Dropdown Filters */}
                        <div className="flex items-center gap-2 w-full lg:w-auto overflow-visible">
                            <FilterDropdown
                                label="Kategori"
                                options={availableCategories}
                                value={filters.category}
                                onChange={(val) => handleFilterChange('category', val)}
                            />
                            <FilterDropdown
                                label="Şehir"
                                options={availableCities.map(c => ({ label: c, value: c }))}
                                value={filters.city}
                                onChange={(val) => handleFilterChange('city', val)}
                            />
                            <button
                                onClick={() => handleFilterChange('urgent', (filters.urgent === '1' || filters.urgent === 1) ? '' : '1')}
                                className={cn(
                                    "px-4 py-2.5 rounded-2xl text-[11px] font-[1000] uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 border",
                                    (filters.urgent === '1' || filters.urgent === 1)
                                        ? "bg-red-600 border-red-600 text-white shadow-lg shadow-red-500/20"
                                        : "bg-white border-slate-200 text-slate-500 hover:border-red-200 hover:text-red-600"
                                )}
                            >
                                <Zap size={12} fill={(filters.urgent === '1' || filters.urgent === 1) ? "currentColor" : "none"} /> Acil
                            </button>
                        </div>

                        {/* Spacer for Desktop */}
                        <div className="hidden lg:block flex-1" />

                        {/* Sort & Stats (Unified) */}
                        <div className="flex items-center gap-4 w-full lg:w-auto">
                            <div className="hidden xl:flex items-center gap-3 px-4 py-2 bg-slate-100/50 rounded-2xl border border-slate-200/40">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">İlan Sayısı</span>
                                <span className="text-[15px] font-[1000] text-orange-600 leading-none">{jobs.total || 0}</span>
                            </div>
                            <FilterDropdown
                                label="Sıralama"
                                options={[
                                    { label: 'En Yeni', value: 'latest' },
                                    { label: 'En Yüksek Ücret', value: 'wage_desc' }
                                ]}
                                value={filters.sort || 'latest'}
                                onChange={(val) => handleFilterChange('sort', val)}
                            />
                        </div>
                    </div>
                </div>

                {/* Main Grid: Listings + Detail */}
                <main className="flex-1 max-w-[1440px] mx-auto w-full px-0 md:px-8 mb-6">
                    <div className="grid lg:grid-cols-12 gap-6 h-[calc(100vh-295px)] max-h-[900px] min-h-[400px]">

                        {/* LEFT: Jobs List */}
                        <div className={cn(
                            "lg:col-span-4 h-full bg-white rounded-none md:rounded-[3rem] border border-slate-200/60 shadow-2xl shadow-slate-900/[0.02] overflow-hidden flex flex-col transition-all",
                            showDetailOnMobile && "hidden lg:flex"
                        )}>
                            <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth" data-lenis-prevent>
                                {displayJobs.length > 0 ? (
                                    displayJobs.reduce((acc, job, index) => {
                                        acc.push(
                                            <CompactJobCard
                                                key={`j-${job.id}`}
                                                job={job}
                                                isActive={selectedJob?.id === job.id}
                                                onClick={() => {
                                                    setSelectedJob(job);
                                                    setShowDetailOnMobile(true);
                                                    const content = document.getElementById('detail-panel-content');
                                                    if (content) content.scrollTo({ top: 0 });
                                                }}
                                                userLocation={userLocation}
                                            />
                                        );
                                        if ((index + 1) % 3 === 0 && index !== displayJobs.length - 1) {
                                            acc.push(<InListPromoCard key={`p-${index}`} variation={Math.floor(index / 3)} />);
                                        }
                                        return acc;
                                    }, [])
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full p-12 text-center bg-slate-50/10">
                                        <div className="w-20 h-20 rounded-full bg-white shadow-xl flex items-center justify-center mb-6">
                                            <Search size={40} className="text-slate-200" />
                                        </div>
                                        <p className="font-[1000] text-slate-900 text-xl uppercase tracking-tighter">İlan Bulunmadı</p>
                                        <p className="text-slate-400 font-bold text-[13px] mt-2 max-w-[220px] mx-auto leading-relaxed">Aradığın kriterlere uygun ilan bulamadık. Filtreleri temizleyerek daha fazla sonuç görebilirsin.</p>
                                        <button
                                            onClick={() => router.get(route('jobs.index'))}
                                            className="mt-8 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:border-orange-600 hover:text-orange-600 transition-all shadow-sm"
                                        >
                                            Filtreleri Sıfırla
                                        </button>
                                    </div>
                                )}
                                {displayJobs.length > 0 && <SidebarSEOContent filters={filters} availableCities={availableCities} />}
                            </div>
                            <Pagination links={jobs.links} className="border-t border-slate-50" />
                        </div>

                        {/* RIGHT: Detail View */}
                        <div className={cn(
                            "lg:col-span-8 bg-white rounded-none md:rounded-[3rem] border border-slate-200/60 shadow-2xl shadow-slate-900/[0.03] overflow-hidden flex flex-col relative",
                            !showDetailOnMobile && "hidden lg:flex"
                        )}>
                            <AnimatePresence mode="wait">
                                {selectedJob ? (
                                    <motion.div
                                        key={selectedJob.id}
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="h-full flex flex-col"
                                    >
                                        <div className="lg:hidden p-4 border-b border-slate-100 flex items-center justify-between bg-white/90 backdrop-blur-xl sticky top-0 z-[100] shadow-sm">
                                            <button
                                                onClick={() => setShowDetailOnMobile(false)}
                                                className="w-12 h-12 flex items-center justify-center bg-slate-50 text-slate-900 rounded-2xl active:scale-90 transition-transform shadow-sm"
                                            >
                                                <ArrowLeft size={24} strokeWidth={3} />
                                            </button>
                                            <div className="flex-1 px-4 text-center">
                                                <span className="font-[1000] text-slate-900 tracking-tighter text-[15px] block truncate">{selectedJob.title}</span>
                                                <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">{selectedJob.company?.name}</span>
                                            </div>
                                            <div className="w-12 h-12 flex items-center justify-center bg-orange-50 text-orange-600 rounded-2xl">
                                                <CheckCircle2 size={20} />
                                            </div>
                                        </div>
                                        <JobDetailContent
                                            job={selectedJob}
                                            userLocation={userLocation}
                                        />
                                    </motion.div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full text-slate-300">
                                        <Briefcase size={64} strokeWidth={1} className="mb-6 opacity-20" />
                                        <p className="font-bold">Bir ilan seçerek detayları görüntüle</p>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </main>
            </div>

            <div className="mt-8 border-t border-slate-100">
                <MobileAppCTA />
            </div>
            <PremiumFooter />

            <style>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 20px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #CBD5E1; }
            `}</style>
        </div>
    );
}
