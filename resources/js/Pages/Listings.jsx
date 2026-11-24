import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Head, router, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import LocationPermissionModal from '@/Components/LocationPermissionModal';
import SEOHead from '@/Components/SEOHead';
import Breadcrumb from '@/Components/Breadcrumb';
import DistrictLinksSection from '@/Components/DistrictLinksSection';
import RelatedJobsSection from '@/Components/RelatedJobsSection';
import EmptyJobsState from '@/Components/EmptyJobsState';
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
    Navigation2,
    Info,
    Zap,
    HardHat,
    Code,
    ShoppingBag,
    Utensils,
    GraduationCap,
    HeartPulse,
    Sparkles,
    Wallet,
    Banknote,
    Smartphone,
    UserCircle,
    PlusCircle,
    CheckCircle2,
    ArrowRight,
    LocateFixed,
    Send,
    Telescope,
    ShieldCheck,
    Users,
    Quote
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
                            "w-8 h-8 flex items-center justify-center rounded-lg text-xs font-semibold transition-all border",
                            link.active
                                ? "bg-[#1D1D1F] border-[#1D1D1F] text-white z-10"
                                : "bg-white border-slate-100 text-slate-400 hover:border-slate-300 hover:text-[#1D1D1F]",
                            !link.url && "opacity-10 cursor-not-allowed pointer-events-none"
                        )}
                    >
                        {label}
                    </Link>
                );
            })}
        </div>
    );
};

const SidebarSEOContent = ({ filters, availableCities = [], onCityClick, onSearchClick }) => {
    const cityName = filters.city || 'Türkiye';
    const categoryName = filters.category || '';
    const searchQuery = filters.search || '';

    // Ensure availableCities is always an array
    const safeCities = Array.isArray(availableCities) ? availableCities : [];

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
                    {safeCities.filter(c => {
                        const hasJobs = typeof c === 'string' ? true : (c?.hasJobs !== false);
                        return hasJobs;
                    }).slice(0, 8).map((city, idx) => {
                        const cityLabel = typeof city === 'string' ? city : (city?.label || city?.value || '');
                        const cityValue = typeof city === 'string' ? city : (city?.value || city?.label || '');
                        if (!cityLabel) return null;
                        return (
                            <button
                                key={cityValue || idx}
                                onClick={() => onCityClick && onCityClick(cityValue)}
                                className="px-3 py-1.5 bg-white border border-slate-100 rounded-xl text-[12px] font-bold text-slate-600 hover:border-orange-200 hover:text-orange-600 hover:shadow-lg hover:shadow-orange-500/5 transition-all cursor-pointer"
                            >
                                {cityLabel}
                            </button>
                        );
                    })}
                    <Link href="/ilanlar" className="px-3 py-1.5 bg-orange-50 border border-orange-100 rounded-xl text-[12px] font-black text-orange-600 hover:bg-orange-600 hover:text-white transition-all">Tüm İlanlar</Link>
                </div>
            </div>
        </div>
    );
};

const CompanyLogo = ({ company, className, category, categoryName }) => {
    // Check if we have a valid logo URL
    const hasValidLogo = company?.logo_path && company.logo_path.trim() !== '';

    if (hasValidLogo) {
        return (
            <div className={cn("bg-white flex items-center justify-center overflow-hidden shrink-0", className)}>
                <img
                    src={company.logo_path}
                    alt={company?.name || 'Company'}
                    className="w-full h-full object-contain p-2"
                    onError={(e) => {
                        // If image fails to load, hide it and show fallback icon
                        e.target.parentElement.style.display = 'none';
                    }}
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

    // Real published time from created_at
    const publishedTime = useMemo(() => {
        if (!job.created_at) return 'Yeni';
        const now = new Date();
        const posted = new Date(job.created_at);
        const diffMs = now - posted;
        if (diffMs < 0) return 'Yeni';
        const diffMinutes = Math.floor(diffMs / (1000 * 60));
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        if (diffMinutes < 60) return `${diffMinutes}dk önce`;
        if (diffHours < 24) return `${diffHours}s önce`;
        if (diffDays === 1) return 'Dün';
        if (diffDays < 7) return `${diffDays}g önce`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)}h önce`;
        return `${Math.floor(diffDays / 30)}ay önce`;
    }, [job.created_at]);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            data-job-id={job.id}
            onClick={onClick}
            className={cn(
                "p-4 border-b-2 border-slate-200 cursor-pointer transition-all duration-500 flex gap-3.5 relative h-[100px] group overflow-hidden",
                isActive
                    ? "bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] border-b-orange-500"
                    : "bg-white hover:bg-slate-50 hover:shadow-[0_2px_6px_rgba(0,0,0,0.04)]"
            )}
        >
            {/* Hover Bloom Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/0 via-orange-500/[0.02] to-orange-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-orange-600 transition-all duration-700",
                isActive ? "opacity-100 scale-110" : "opacity-0 scale-50"
            )} />

            {/* Job Image or Company Logo */}
            {(() => {
                if (job.image_url) {
                    return (
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-100/50 shadow-sm transition-transform group-hover:scale-105 shrink-0">
                            <img
                                src={job.image_url}
                                alt={job.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    );
                } else if (job.company?.logo_path) {
                    return (
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-100/50 shadow-sm transition-transform group-hover:scale-105 shrink-0 bg-white flex items-center justify-center">
                            <img
                                src={job.company.logo_path}
                                alt={job.company.name}
                                className="w-full h-full object-contain p-1"
                            />
                        </div>
                    );
                } else {
                    return (
                        <CompanyLogo
                            company={job.company}
                            category={job.category}
                            categoryName={job.work_type}
                            className="w-12 h-12 rounded-xl border border-slate-100/50 shadow-sm transition-transform group-hover:scale-105"
                        />
                    );
                }
            })()}

            <div className="flex-1 min-w-0 pr-10">
                <h3 className={cn(
                    "font-bold text-[15px] mb-1 truncate transition-colors leading-tight",
                    isActive ? "text-[#1D1D1F]" : "text-slate-900"
                )}>
                    {job.title}
                </h3>
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-[13px] font-semibold text-slate-600 truncate max-w-[140px]">
                        {job.company?.name}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <span className={cn(
                        "text-[12px] font-bold flex items-center gap-1 shrink-0",
                        distance ? "text-[#1D1D1F]" : "text-slate-400"
                    )}>
                        <MapPin size={12} strokeWidth={2.5} />
                        {distance ? `${distance} km` : '...'}
                    </span>
                    <span className="text-[12px] font-semibold text-slate-500 truncate">
                        {[job.location_district, job.location_city].filter(Boolean).join(', ') || 'Konum belirtilmemiş'}
                    </span>
                </div>
            </div>

            {/* Compact Float Info */}
            <div className="absolute top-4 right-4 flex flex-col items-end gap-2">
                <span className="text-[11px] font-bold text-slate-400">
                    {publishedTime}
                </span>
                {job.job_type_label && (
                    <div className="bg-blue-50 text-blue-600 text-[9px] font-black px-2 py-1 rounded-full border border-blue-100 uppercase tracking-wider">
                        {job.job_type_label}
                    </div>
                )}
                {job.is_urgent && (
                    <div className="bg-red-500 text-white text-[9px] font-black px-2 py-1 rounded-full shadow-lg shadow-red-500/10 uppercase">
                        Acil
                    </div>
                )}
            </div>
        </motion.div>
    );
};

const InListPromoCard = ({ promo, onAction, onSearchClick }) => {
    if (!promo) return null;

    if (promo.type === 'suggestions') {
        return (
            <div className="p-6 border-b border-slate-100 bg-[#FCFDFF] h-[150px] flex flex-col justify-center">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-500/40">Keşif Zamanı</span>
                        <h3 className="font-semibold text-[15px] tracking-tight text-[#1D1D1F] mt-0.5">İlgini Çekebilecekler</h3>
                    </div>

                    {/* Animated Search Demo with Typewriter */}
                    <div className="w-32 h-10 flex items-center justify-center shrink-0 relative">
                        {/* Search Bar with Typewriter Effect - Gets consumed */}
                        <motion.div
                            animate={{
                                opacity: [0, 1, 1, 1, 1, 1, 0, 0],
                                width: ['85px', '85px', '85px', '85px', '85px', '0px', '0px', '0px'],
                                height: ['32px', '32px', '32px', '32px', '32px', '0px', '0px', '0px'],
                                paddingLeft: ['12px', '12px', '12px', '12px', '12px', '0px', '0px', '0px'],
                                paddingRight: ['12px', '12px', '12px', '12px', '12px', '0px', '0px', '0px'],
                                scale: [1, 1, 1, 1, 1, 0.5, 0, 0],
                                borderWidth: ['1px', '1px', '1px', '1px', '1px', '0px', '0px', '0px']
                            }}
                            transition={{
                                duration: 5,
                                ease: "easeInOut",
                                times: [0, 0.1, 0.5, 0.6, 0.65, 0.75, 0.8, 0.85],
                                repeat: Infinity,
                                repeatDelay: 0.5
                            }}
                            className="absolute left-10 bg-white rounded-full border-slate-200/70 shadow-sm flex items-center overflow-hidden"
                            style={{ borderStyle: 'solid' }}
                        >
                            <motion.span
                                className="text-[11px] font-semibold text-slate-600 whitespace-nowrap inline-block overflow-hidden"
                                animate={{
                                    width: ['0ch', '0ch', '6ch', '6ch', '6ch', '6ch', '6ch', '0ch'],
                                }}
                                transition={{
                                    duration: 5,
                                    ease: "linear",
                                    times: [0, 0.15, 0.45, 0.6, 0.65, 0.75, 0.8, 0.85],
                                    repeat: Infinity,
                                    repeatDelay: 0.5
                                }}
                            >
                                Garson
                            </motion.span>
                            <motion.div
                                animate={{
                                    opacity: [0, 0, 0.3, 1, 0.3, 0, 0, 0]
                                }}
                                transition={{
                                    duration: 5,
                                    times: [0, 0.15, 0.25, 0.35, 0.45, 0.65, 0.8, 0.85],
                                    repeat: Infinity,
                                    repeatDelay: 0.5
                                }}
                                className="ml-0.5 w-[1.5px] h-3 bg-blue-500"
                            />
                        </motion.div>

                        {/* Icon - Moves right consuming bar after typing */}
                        <motion.div
                            animate={{
                                x: ['0px', '0px', '0px', '0px', '0px', '55px', '55px', '0px']
                            }}
                            transition={{
                                duration: 5,
                                ease: "easeInOut",
                                times: [0, 0.1, 0.45, 0.6, 0.65, 0.8, 0.85, 1],
                                repeat: Infinity,
                                repeatDelay: 0.5
                            }}
                            className="absolute left-0"
                        >
                            <motion.div
                                animate={{
                                    backgroundColor: ['#3b82f6', '#3b82f6', '#3b82f6', '#3b82f6', '#3b82f6', '#10b981', '#10b981', '#3b82f6'],
                                    scale: [1, 1, 1, 1, 1, 1.1, 1.1, 1]
                                }}
                                transition={{
                                    duration: 5,
                                    ease: "easeInOut",
                                    times: [0, 0.1, 0.45, 0.6, 0.65, 0.8, 0.85, 1],
                                    repeat: Infinity,
                                    repeatDelay: 0.5
                                }}
                                className="w-9 h-9 rounded-full flex items-center justify-center shadow-md"
                            >
                                <Search size={16} className="text-white" strokeWidth={2.5} />
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
                <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-2 px-2">
                    {["İstanbul", "Garson", "Ankara", "Kurye", "Depo", "Aşçı", "Temizlik", "Satış Danışmanı"].map((t, i) => (
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            key={i}
                            onClick={() => onSearchClick && onSearchClick(t)}
                            className="px-3.5 py-1.5 bg-white text-[11px] font-semibold rounded-lg whitespace-nowrap text-slate-600 border border-slate-100 shadow-sm hover:border-blue-200 hover:text-blue-600 transition-all cursor-pointer"
                        >
                            {t}
                        </motion.button>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onClick={onAction}
            className={cn(
                "p-5 sm:p-6 border-b border-slate-100 flex gap-5 sm:gap-8 h-[150px] items-center relative overflow-hidden group cursor-pointer transition-all duration-700 hover:bg-slate-50/30",
                promo.bg || "bg-transparent"
            )}
        >
            {/* Background Mesh for Dark Cards */}
            {
                promo.bg?.includes('slate-900') || promo.bg?.includes('#0F172A') ? (
                    <div className="absolute inset-0 opacity-30 pointer-events-none">
                        <div className="absolute top-1/2 left-0 w-[40%] h-[40%] bg-orange-500/20 blur-[60px] rounded-full" />
                        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-500/10 blur-[60px] rounded-full" />
                    </div>
                ) : null
            }
            {/* Visual Side */}
            <div className="shrink-0 flex items-center justify-center w-32 relative">
                <motion.div
                    whileHover={{ scale: 1.1, rotate: [0, -2, 2, 0] }}
                    className="relative z-10"
                >
                    {promo.visual}
                </motion.div>
                <div className="absolute inset-x-0 inset-y-0 bg-transparent rounded-full scale-125 transition-transform duration-1000" />
            </div>

            {/* Info Side */}
            <div className="flex-1 min-w-0 flex flex-col justify-center relative z-10 py-1">
                <div className="mb-1.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[7px] font-black uppercase tracking-[0.2em] bg-white border border-slate-100/50 text-orange-600 shadow-sm">
                        Saatlik İş <div className="ml-1 w-1 h-1 bg-orange-400 rounded-full animate-ping" />
                    </span>
                </div>
                <h3 className={cn("font-[1000] text-[16px] md:text-[18px] tracking-tight mb-0.5 leading-tight transition-transform duration-500 group-hover:-translate-y-0.5", promo.textColor)}>
                    {promo.title.includes("Ücretsiz") ? (
                        <>
                            {promo.title.split("Ücretsiz")[0]}
                            <span className="text-orange-600">Ücretsiz</span>
                            {promo.title.split("Ücretsiz")[1]}
                        </>
                    ) : promo.title}
                </h3>
                <p className={cn("text-[12px] font-medium opacity-50 leading-tight mb-3 max-w-sm line-clamp-1 transition-all duration-500 group-hover:opacity-70", promo.textColor)}>{promo.desc}</p>

                {promo.action && (
                    <div className="flex">
                        <div className={cn("inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-white border border-slate-100 text-[9px] font-black uppercase tracking-widest transition-all duration-500 group-hover:gap-3 group-hover:border-orange-200 group-hover:text-orange-600 shadow-sm hover:shadow-md", promo.textColor)}>
                            {promo.action} <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform duration-500" />
                        </div>
                    </div>
                )}
            </div>

            {/* Premium Edge Light */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200/50 to-transparent" />
        </motion.div >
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
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
            }

            const L = window.L;
            if (!L || !mapContainerRef.current) return;

            const map = L.map(mapContainerRef.current, {
                zoomControl: false,
                attributionControl: false,
                scrollWheelZoom: false,
                dragging: true,
                touchZoom: true,
                doubleClickZoom: true,
                zoomAnimation: true,
                fadeAnimation: true,
                markerZoomAnimation: true
            }).setView([lat, lng], 15);

            // Premium Voyager Tiles - More elegant and modern
            L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
                maxZoom: 20,
                subdomains: 'abcd'
            }).addTo(map);

            // Elegant Job Location Marker - Refined
            const jobIcon = L.divIcon({
                className: 'custom-div-icon',
                html: `
                    <div class="flex flex-col items-center -translate-y-12">
                        <div class="relative">
                            <!-- Soft Ambient Glow -->
                            <div class="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-500 blur-3xl opacity-40 scale-[2]"></div>
                            
                            <!-- Main Pin -->
                            <div class="relative">
                                <!-- Pin Body -->
                                <div class="w-14 h-14 bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 rounded-full shadow-[0_8px_24px_rgba(251,146,60,0.5)] border-[3px] border-white flex items-center justify-center relative overflow-hidden">
                                    <!-- Shine Effect -->
                                    <div class="absolute inset-0 bg-gradient-to-tr from-white/30 via-transparent to-transparent"></div>
                                    <!-- Icon -->
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="1.5">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                        <circle cx="12" cy="10" r="3" fill="white"></circle>
                                    </svg>
                                </div>
                                <!-- Pin Pointer -->
                                <div class="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[12px] border-t-orange-600"></div>
                                <!-- Shadow -->
                                <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-2 bg-black/30 rounded-full blur-md"></div>
                            </div>
                        </div>
                    </div>
                `,
                iconSize: [56, 70],
                iconAnchor: [28, 70]
            });

            L.marker([lat, lng], { icon: jobIcon }).addTo(map);

            // User Location Marker - More refined
            if (userLocation?.lat && userLocation?.lng) {
                const userIcon = L.divIcon({
                    className: 'user-icon',
                    html: `
                        <div class="relative flex items-center justify-center">
                            <!-- Outer Pulse Ring -->
                            <div class="absolute w-20 h-20 bg-blue-400/20 rounded-full animate-ping"></div>
                            <!-- Middle Ring -->
                            <div class="absolute w-14 h-14 bg-blue-400/30 rounded-full animate-pulse"></div>
                            <!-- Inner Dot -->
                            <div class="relative w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 border-[3px] border-white rounded-full shadow-[0_4px_16px_rgba(59,130,246,0.6)]">
                                <!-- Shine -->
                                <div class="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent rounded-full"></div>
                            </div>
                        </div>
                    `,
                    iconSize: [32, 32],
                    iconAnchor: [16, 16]
                });

                L.marker([userLocation.lat, userLocation.lng], { icon: userIcon }).addTo(map);

                // Elegant curved line with gradient effect
                const latlngs = [
                    [userLocation.lat, userLocation.lng],
                    [lat, lng]
                ];

                // Main line
                L.polyline(latlngs, {
                    color: '#3B82F6',
                    weight: 3,
                    opacity: 0.6,
                    dashArray: '10, 10',
                    lineCap: 'round',
                    lineJoin: 'round'
                }).addTo(map);

                // Shadow line for depth
                L.polyline(latlngs, {
                    color: '#1E40AF',
                    weight: 5,
                    opacity: 0.15,
                    dashArray: '10, 10',
                    lineCap: 'round',
                    lineJoin: 'round'
                }).addTo(map);

                // Fit bounds to show both markers with padding
                const bounds = L.latLngBounds([
                    [userLocation.lat, userLocation.lng],
                    [lat, lng]
                ]);
                map.fitBounds(bounds, { padding: [60, 60] });
            }

            // Custom Zoom Controls - Hidden by default, shown on hover
            const zoomControl = L.control.zoom({
                position: 'bottomleft'
            });
            zoomControl.addTo(map);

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
        <div className="w-full h-full relative group overflow-hidden rounded-2xl">
            {/* Map Container */}
            <div ref={mapContainerRef} className="w-full h-full" />

            {/* Subtle Vignette Effect */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-900/5 via-transparent to-transparent" />
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_60px_rgba(0,0,0,0.03)] rounded-2xl" />

            {/* Top Info Badge - More refined */}
            <div className="absolute top-3 left-3 bg-white/98 backdrop-blur-2xl px-3.5 py-2 rounded-xl border border-slate-200/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] z-[1000] flex items-center gap-2.5">
                <div class="relative flex items-center justify-center">
                    <div class="absolute w-3 h-3 bg-emerald-400 rounded-full animate-ping opacity-75"></div>
                    <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
                </div>
                <div>
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.08em] leading-none mb-0.5">Canlı Konum</div>
                    <div className="text-[12px] font-bold text-slate-900 leading-none">İş Lokasyonu</div>
                </div>
            </div>


            {/* Custom Zoom Control Styling */}
            <style jsx>{`
                .leaflet-control-zoom {
                    border: none !important;
                    box-shadow: 0 4px 16px rgba(0,0,0,0.1) !important;
                    border-radius: 12px !important;
                    overflow: hidden;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                .group:hover .leaflet-control-zoom {
                    opacity: 1;
                }
                .leaflet-control-zoom a {
                    width: 36px !important;
                    height: 36px !important;
                    line-height: 36px !important;
                    background: white !important;
                    color: #334155 !important;
                    border: none !important;
                    font-size: 20px !important;
                    font-weight: 600 !important;
                    transition: all 0.2s ease !important;
                }
                .leaflet-control-zoom a:hover {
                    background: #F97316 !important;
                    color: white !important;
                }
                .leaflet-control-zoom a:first-child {
                    border-bottom: 1px solid #E2E8F0 !important;
                }
            `}</style>
        </div>
    );
}, (prev, next) => prev.lat === next.lat && prev.lng === next.lng && prev.userLocation?.lat === next.userLocation?.lat);

const JobDetailContent = ({ job, userLocation, locationError }) => {
    if (!job) return null;

    const [isApplying, setIsApplying] = useState(false);
    const [applied, setApplied] = useState(false);
    const [showAppModal, setShowAppModal] = useState(false);

    const distance = useMemo(() => {
        return calculateDistance(userLocation?.lat, userLocation?.lng, job.latitude, job.longitude);
    }, [userLocation, job.latitude, job.longitude]);

    const handleApply = () => {
        setShowAppModal(true);
    };

    return (
        <>
            {/* Mobile App Download Modal */}
            <AnimatePresence>
                {showAppModal && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowAppModal(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999]"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
                        >
                            <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden">
                                {/* Close Button */}
                                <button
                                    onClick={() => setShowAppModal(false)}
                                    className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 6 6 18M6 6l12 12" />
                                    </svg>
                                </button>

                                {/* Gradient Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-blue-50 opacity-60" />

                                {/* Content */}
                                <div className="relative p-8 text-center">
                                    {/* Phone Image */}
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.1, type: "spring", damping: 20 }}
                                        className="mb-6 flex justify-center"
                                    >
                                        <div className="relative">
                                            <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full scale-150" />
                                            <img
                                                src="/assets/footer/telefon3.webp"
                                                alt="Mobil Uygulama"
                                                className="relative w-32 h-auto drop-shadow-2xl"
                                            />
                                        </div>
                                    </motion.div>

                                    {/* Title */}
                                    <motion.h3
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="text-2xl font-bold text-slate-900 mb-3 leading-tight"
                                    >
                                        Mobil Uygulamamızı İndirin
                                    </motion.h3>

                                    {/* Description */}
                                    <motion.p
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="text-slate-600 text-[15px] leading-relaxed mb-8 max-w-sm mx-auto"
                                    >
                                        İş ilanlarına başvurabilmek için mobil uygulamamızı indirmeniz gerekmektedir.
                                        Uygulama üzerinden kolayca başvuru yapabilir ve işverenlerle iletişime geçebilirsiniz.
                                    </motion.p>

                                    {/* App Store Buttons */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 }}
                                        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6"
                                    >
                                        <a
                                            href="https://apps.apple.com/tr/app/saatlik-i-s/id6759008431?l=tr"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative flex items-center gap-3 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl transition-all shadow-lg hover:shadow-xl hover:scale-105"
                                        >
                                            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                            </svg>
                                            <div className="text-left">
                                                <div className="text-[10px] opacity-80">Download on the</div>
                                                <div className="text-[15px] font-bold leading-none">App Store</div>
                                            </div>
                                        </a>
                                        <a
                                            href="https://play.google.com/store/apps/details?id=com.saatlikis.tr"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative flex items-center gap-3 px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl transition-all shadow-lg hover:shadow-xl hover:scale-105"
                                        >
                                            <svg className="w-7 h-7" viewBox="0 0 24 24">
                                                <defs>
                                                    <linearGradient id="playGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                                                        <stop offset="0%" style={{ stopColor: '#00D7FE' }} />
                                                        <stop offset="100%" style={{ stopColor: '#0084FF' }} />
                                                    </linearGradient>
                                                    <linearGradient id="playGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                                                        <stop offset="0%" style={{ stopColor: '#FFD800' }} />
                                                        <stop offset="100%" style={{ stopColor: '#FF8A00' }} />
                                                    </linearGradient>
                                                    <linearGradient id="playGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                                                        <stop offset="0%" style={{ stopColor: '#FF3A44' }} />
                                                        <stop offset="100%" style={{ stopColor: '#C31162' }} />
                                                    </linearGradient>
                                                    <linearGradient id="playGradient4" x1="0%" y1="0%" x2="0%" y2="100%">
                                                        <stop offset="0%" style={{ stopColor: '#00E676' }} />
                                                        <stop offset="100%" style={{ stopColor: '#00C853' }} />
                                                    </linearGradient>
                                                </defs>
                                                <path fill="url(#playGradient1)" d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5Z" />
                                                <path fill="url(#playGradient2)" d="M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12Z" />
                                                <path fill="url(#playGradient3)" d="M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81Z" />
                                                <path fill="url(#playGradient4)" d="M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                            </svg>
                                            <div className="text-left">
                                                <div className="text-[10px] opacity-80">GET IT ON</div>
                                                <div className="text-[15px] font-bold leading-none">Google Play</div>
                                            </div>
                                        </a>
                                    </motion.div>

                                    {/* Features */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.5 }}
                                        className="flex items-center justify-center gap-6 text-[12px] text-slate-500 pt-6 border-t border-slate-100"
                                    >
                                        <div className="flex items-center gap-2">
                                            <CheckCircle2 size={16} className="text-emerald-500" />
                                            <span className="font-semibold">Hızlı Başvuru</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <CheckCircle2 size={16} className="text-emerald-500" />
                                            <span className="font-semibold">Anlık Bildirim</span>
                                        </div>
                                    </motion.div>
                                </div>

                                {/* Bottom Accent */}
                                <div className="h-1.5 bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500" />
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 10, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ type: "spring", damping: 30, stiffness: 200 }}
                id="detail-panel-content"
                className="flex-1 overflow-y-auto h-full scroll-smooth custom-scrollbar bg-white"
                data-lenis-prevent
            >
                <div className="p-6 md:p-10 max-w-4xl mx-auto">
                    {/* Job Image Banner */}
                    {job.image_url && (
                        <div className="mb-10 -mx-6 md:-mx-10 -mt-6 md:-mt-10">
                            <div className="relative w-full h-64 md:h-80 overflow-hidden">
                                <img
                                    src={job.image_url}
                                    alt={job.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent" />
                            </div>
                        </div>
                    )}

                    {/* Header: Dense & Professional */}
                    <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10 pb-10 border-b border-slate-50">
                        <div className="flex items-start gap-5">
                            <CompanyLogo
                                company={job.company}
                                category={job.category}
                                categoryName={job.work_type}
                                className="w-16 h-16 rounded-2xl border border-slate-100"
                            />
                            <div>
                                <h2 className="text-[26px] font-bold text-[#1D1D1F] mb-2 leading-tight">
                                    {job.title}
                                </h2>
                                <div className="flex flex-wrap items-center gap-y-2 gap-x-3 text-[14px]">
                                    <span className="text-[#0066CC] font-bold hover:underline cursor-pointer">{job.company?.name}</span>
                                    <span className="text-slate-300">•</span>
                                    <div className="flex items-center gap-1.5 text-slate-600 font-semibold">
                                        <MapPin size={14} className="text-slate-400" />
                                        {[job.location_district, job.location_city].filter(Boolean).join(', ') || 'Konum belirtilmemiş'}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 w-full md:w-auto">
                            <motion.button
                                onClick={handleApply}
                                whileTap={{ scale: 0.98 }}
                                className="w-full md:w-auto px-10 py-3.5 bg-[#1D1D1F] text-white rounded-2xl font-semibold text-sm tracking-tight hover:bg-black transition-all flex items-center justify-center gap-2"
                            >
                                Başvur
                            </motion.button>
                        </div>
                    </div>

                    {/* Info Grid: Higher Scanability */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                        {[
                            { 
                                icon: Wallet, 
                                val: `₺${job.hourly_wage?.toLocaleString('tr-TR') || 0}`, 
                                label: job.wage_label || "Ücret",
                                sublabel: job.wage_period ? `/${job.wage_period}` : '',
                                color: "text-blue-600" 
                            },
                            { 
                                icon: Clock, 
                                val: `${job.start_time?.substring(0, 5)} - ${job.end_time?.substring(0, 5)}`, 
                                label: "Çalışma Saatleri", 
                                color: "text-slate-600" 
                            },
                            ...(job.rate_period === 'hourly' ? [{
                                icon: Banknote,
                                val: (() => {
                                    try {
                                        const [h1, m1] = (job.start_time || '00:00').split(':').map(Number);
                                        const [h2, m2] = (job.end_time || '00:00').split(':').map(Number);
                                        let diffMinutes = (h2 * 60 + m2) - (h1 * 60 + m1);
                                        if (diffMinutes < 0) diffMinutes += 24 * 60;
                                        const hours = diffMinutes / 60;
                                        const total = hours * (job.actual_hourly_rate || job.hourly_wage || 0);
                                        return `₺${Math.round(total).toLocaleString('tr-TR')}`;
                                    } catch (e) {
                                        return '₺0';
                                    }
                                })(),
                                label: "Günlük Kazanç",
                                color: "text-emerald-600"
                            },
                            {
                                icon: Calendar,
                                val: (() => {
                                    try {
                                        const [h1, m1] = (job.start_time || '00:00').split(':').map(Number);
                                        const [h2, m2] = (job.end_time || '00:00').split(':').map(Number);
                                        let diffMinutes = (h2 * 60 + m2) - (h1 * 60 + m1);
                                        if (diffMinutes < 0) diffMinutes += 24 * 60;
                                        const hours = diffMinutes / 60;
                                        return hours % 1 === 0 ? `${hours} Saat` : `${hours.toFixed(1)} Saat`;
                                    } catch (e) {
                                        return '8 Saat';
                                    }
                                })(),
                                label: "Toplam Süre",
                                color: "text-orange-600"
                            }] : [
                                {
                                    icon: Banknote,
                                    val: job.payment_type || 'Ödeme Bilgisi',
                                    label: "Ödeme Şekli",
                                    color: "text-emerald-600"
                                },
                                {
                                    icon: Calendar,
                                    val: job.job_type_label || 'İş Tipi',
                                    label: "Çalışma Tipi",
                                    color: "text-orange-600"
                                }
                            ])
                        ].map((item, idx) => (
                            <div key={idx} className="p-5 bg-white border-2 border-slate-100 rounded-lg hover:shadow-sm transition-all group">
                                <div className="flex items-center gap-2 mb-2 opacity-60">
                                    <item.icon size={14} className="text-slate-500" />
                                    <span className="text-[12px] font-bold uppercase tracking-wide text-slate-500">{item.label}</span>
                                </div>
                                <span className={cn("text-[16px] font-bold tracking-tight truncate block", item.color)}>
                                    {item.val}
                                    {item.sublabel && <span className="text-xs opacity-60">{item.sublabel}</span>}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Content Sections */}
                    <div className="space-y-12">
                        <section>
                            <div className="flex items-center gap-3 mb-5">
                                <h4 className="text-[15px] font-bold text-[#1D1D1F] uppercase tracking-wide">İş Tanımı</h4>
                                <div className="h-px flex-1 bg-slate-50" />
                            </div>
                            <div className="text-slate-700 text-[16px] leading-[1.7] font-normal whitespace-pre-line">
                                {job.description || "İlan açıklaması bulunmuyor."}
                            </div>
                        </section>

                        <section className="bg-[#F8FAFC] p-8 rounded-lg border-2 border-slate-100">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h4 className="text-[15px] font-bold text-[#1D1D1F] uppercase tracking-wide mb-1">Konum Detayı</h4>
                                    <p className="text-[13px] text-slate-500 font-medium">Ulaşım ve ulaşılabilirlik</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-[15px] font-bold text-[#1D1D1F] block">{job.location_district || 'Belirtilmemiş'}</span>
                                    <span className="text-[13px] font-medium text-slate-500">{job.location_city || ''}</span>
                                </div>
                            </div>
                            <div className="w-full h-[280px] rounded-2xl overflow-hidden border-2 border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] relative z-0">
                                <MapComponent
                                    lat={job.latitude}
                                    lng={job.longitude}
                                    userLocation={userLocation}
                                />
                            </div>
                            <div className="mt-6 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col">
                                        <span className="text-[12px] font-bold text-slate-500 uppercase tracking-wide">Mesafe</span>
                                        <span className="text-[16px] font-bold text-[#1D1D1F]">{distance ? `${distance} km` : '...'}</span>
                                    </div>
                                </div>
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${job.latitude},${job.longitude}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[14px] font-bold text-[#0066CC] hover:underline flex items-center gap-1.5"
                                >
                                    <Navigation size={16} /> Haritada Aç
                                </a>
                            </div>
                        </section>

                        {/* Footer Info */}
                        <div className="pt-8 flex items-center border-t border-slate-50 opacity-60">
                            <div className="flex items-center gap-3">
                                <BadgeCheck size={20} className="text-emerald-500" />
                                <span className="text-[13px] font-bold text-slate-500 uppercase tracking-wide">Doğrulanmış İşletme</span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </>
    );
};

const FilterDropdown = ({ label, icon: Icon = ChevronDown, options = [], value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Ensure options is always an array
    const safeOptions = Array.isArray(options) ? options : [];

    const filteredOptions = safeOptions.filter(opt => {
        // Null/undefined kontrolü
        if (!opt || !opt.label) return false;
        return opt.label.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "group flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-[13px] font-semibold transition-all outline-none hover:border-slate-300",
                    value ? "border-orange-500 bg-orange-50/20 text-orange-600" : "text-slate-600"
                )}
            >
                <span className="truncate max-w-[110px]">
                    {value ? safeOptions.find(opt => opt.value === value)?.label : label}
                </span>
                <ChevronDown size={14} className={cn("transition-transform duration-300", isOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[110]"
                            onClick={() => setIsOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 z-[111] overflow-hidden p-1.5"
                        >
                            {safeOptions.length > 8 && (
                                <div className="px-2 pb-1.5">
                                    <input
                                        type="text"
                                        placeholder="Ara..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        onClick={(e) => e.stopPropagation()}
                                        className="w-full px-3 py-2 text-[13px] border border-slate-200 rounded-xl outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-500/10 placeholder:text-slate-400"
                                        autoFocus
                                    />
                                </div>
                            )}
                            <div className="max-h-[300px] overflow-y-auto overscroll-contain custom-scrollbar">
                                {value && (
                                    <button
                                        onClick={() => { onChange(null); setIsOpen(false); setSearchTerm(''); }}
                                        className="w-full text-left px-4 py-2.5 text-[13px] rounded-xl transition-colors text-slate-400 hover:bg-red-50 hover:text-red-500 font-medium"
                                    >
                                        Filtreyi Kaldır
                                    </button>
                                )}
                                {(filteredOptions || []).map((opt) => (
                                    <button
                                        key={opt.value}
                                        onClick={() => { onChange(opt.value); setIsOpen(false); setSearchTerm(''); }}
                                        className={cn(
                                            "w-full text-left px-4 py-2.5 text-[13px] rounded-xl transition-colors flex items-center justify-between group",
                                            value === opt.value
                                                ? "bg-slate-50 text-[#1D1D1F] font-bold"
                                                : opt.disabled
                                                ? "text-slate-300 cursor-default"
                                                : "text-slate-600 hover:bg-slate-50 font-medium"
                                        )}
                                        disabled={opt.disabled}
                                    >
                                        <span className="truncate">{opt.label}</span>
                                        {value === opt.value && <CheckCircle2 size={14} className="text-orange-600" />}
                                    </button>
                                ))}
                                {filteredOptions.length === 0 && (
                                    <div className="px-4 py-3 text-[13px] text-slate-400 text-center">Sonuç bulunamadı</div>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default function Listings({ pageData, jobs, filters: rawFilters = {}, availableCategories = [], availableCities = [], availableDistricts: serverDistricts = [], isExpired = false, expiredMessage = '', similarJobs = [] }) {
    // "null", "undefined" string değerlerini temizle
    const filters = useMemo(() => {
        const clean = {};
        for (const [k, v] of Object.entries(rawFilters)) {
            if (v && v !== 'null' && v !== 'undefined') {
                clean[k] = v;
            }
        }
        return clean;
    }, [rawFilters]);

    // Selected job ID from URL (works with both Inertia and direct navigation)
    const selectedIdFromUrl = useMemo(() => {
        // First check rawFilters (Inertia passes query params here)
        if (rawFilters?.selected) return String(rawFilters.selected);
        // Fallback to window.location
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const sel = params.get('selected');
            if (sel) return String(sel);
        }
        return null;
    }, [rawFilters?.selected]);

    // Mobil kullanıcıları ana sayfaya yönlendir (client-side fallback)
    useEffect(() => {
        if (typeof window !== 'undefined' && window.innerWidth <= 768) {
            router.visit('/');
        }
    }, []);

    const hero = pageData?.hero || {
        title: 'İlanları Keşfet',
        subtitle: 'Binlerce saatlik iş fırsatı seni bekliyor.'
    };

    // Ensure arrays are always valid
    const safeCategories = Array.isArray(availableCategories) ? availableCategories : [];
    const safeCities = Array.isArray(availableCities) ? availableCities : [];

    // Sort jobs to show selected job first
    const displayJobs = useMemo(() => {
        const jobsData = jobs?.data || [];

        if (selectedIdFromUrl) {
            const selectedIndex = jobsData.findIndex(j => String(j.id) === String(selectedIdFromUrl));
            if (selectedIndex > 0) {
                const sortedJobs = [...jobsData];
                const [selJob] = sortedJobs.splice(selectedIndex, 1);
                sortedJobs.unshift(selJob);
                return sortedJobs;
            }
        }

        return jobsData;
    }, [jobs?.data, selectedIdFromUrl]);

    const [selectedJob, setSelectedJob] = useState(null);
    const [showDetailOnMobile, setShowDetailOnMobile] = useState(false);

    const [videoModalOpen, setVideoModalOpen] = useState(false);
    const [currentVideoUrl, setCurrentVideoUrl] = useState('');

    const handlePromoAction = (promo) => {
        if (promo.type === 'testimonial' && promo.videoUrl) {
            setCurrentVideoUrl(promo.videoUrl);
            setVideoModalOpen(true);
        } else if (promo.type === 'phone_qr') {
            const isAndroid = /android/i.test(navigator.userAgent);
            if (isAndroid) {
                window.open('https://play.google.com/store/apps/details?id=com.saatlikis.tr', '_blank');
            } else {
                window.open('https://apps.apple.com/tr/app/saatlik-i-s/id6759008431?l=tr', '_blank');
            }
        } else if (promo.type === 'employer') {
            window.open('https://panel.saatlikis.tr/register', '_blank');
        } else if (promo.type === 'banner') {
            window.location.href = '/iletisim';
        } else if (promo.type === 'trust') {
            window.location.href = '/hakkimizda';
        } else if (promo.type === 'tips') {
            window.location.href = '/blog';
        }
    };

    // Stable Random Promos Generation
    const displayListWithPromos = useMemo(() => {
        const promoContent = [
            {
                type: 'phone_qr',
                title: "Uygulamayı Ücretsiz İndir",
                desc: "Konuma en yakın iş ilanları cebine gelsin.",
                action: "Hemen İndir",
                bg: "bg-transparent",
                textColor: "text-[#1D1D1F]",
                visual: (
                    <div className="relative flex items-center justify-center">
                        <div className="relative w-24 sm:w-28 z-10">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-auto drop-shadow-[0_20px_50px_rgba(37,99,235,0.2)]"
                            >
                                <source src="/assets/footer/t.webm" type="video/webm" />
                            </video>
                        </div>
                    </div>
                )
            },
            {
                type: 'employer',
                title: "Ücretsiz İlanını Ver",
                desc: "Sana özel işveren paneliyle kolayca yönet.",
                action: "İşveren Ol",
                bg: "bg-transparent",
                textColor: "text-[#1D1D1F]",
                visual: (
                    <div className="relative flex items-center justify-center">
                        <div className="relative z-10 w-28 sm:w-32">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-auto drop-shadow-[0_15px_40px_rgba(249,115,22,0.3)]"
                            >
                                <source src="/assets/footer/i.webm" type="video/webm" />
                            </video>
                        </div>
                    </div>
                )
            },
            {
                type: 'suggestions',
                title: "Senin İçin Seçtiklerimiz"
            },
            {
                type: 'banner',
                title: "Markanı Öne Çıkar",
                desc: "Bu alan reklam yerleşimi için idealdir.",
                action: "Reklam Ver",
                bg: "bg-transparent",
                textColor: "text-[#1D1D1F]",
                visual: (
                    <div className="relative flex items-center justify-center">
                        <div className="relative z-10 w-20 sm:w-24">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-auto drop-shadow-[0_15px_40px_rgba(99,102,241,0.25)]"
                            >
                                <source src="/assets/footer/rek.webm" type="video/webm" />
                            </video>
                        </div>
                    </div>
                )
            },
            {
                type: 'trust',
                title: "Güvenli Çalış, Güvenle Kazan",
                desc: "Tüm ödemeler Saatlik İş güvencesi altındadır.",
                action: "Detayları Gör",
                bg: "bg-transparent",
                textColor: "text-yellow-700",
                visual: (
                    <div className="relative flex items-center justify-center">
                        <div className="relative z-10 w-24 sm:w-28 rotate-[-2deg]">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-auto drop-shadow-[0_10px_30px_rgba(234,179,8,0.3)]"
                            >
                                <source src="/assets/footer/g.webm" type="video/webm" />
                            </video>
                        </div>
                    </div>
                )
            },
            {
                type: 'testimonial',
                title: "İşverenler Ne Diyor?",
                desc: "\"Aradığım personeli Saatlik İş ile hızla buldum!\"",
                action: "İzle",
                bg: "bg-transparent",
                textColor: "text-[#1D1D1F]",
                videoUrl: "https://www.instagram.com/p/DT7MaH4EYA_/embed",
                visual: (
                    <div className="relative flex items-center justify-center">
                        <div className="relative w-28 sm:w-32 z-10">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-auto drop-shadow-[0_20px_50px_rgba(255,90,60,0.25)]"
                            >
                                <source src="/assets/footer/r.webm" type="video/webm" />
                            </video>
                        </div>
                    </div>
                )
            },
            {
                type: 'tips',
                title: "Kariyer İpuçları",
                desc: "Daha kolay ve hızlı iş bulmanın yollarını keşfet.",
                action: "Rehberi Oku",
                bg: "bg-transparent",
                textColor: "text-[#1E1B4B]",
                visual: (
                    <div className="relative flex items-center justify-center">
                        <div className="relative z-10 w-24 sm:w-28">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-auto drop-shadow-[0_15px_35px_rgba(79,70,229,0.25)]"
                            >
                                <source src="/assets/footer/kariyer.webm" type="video/webm" />
                            </video>
                        </div>
                    </div>
                )
            }
        ];

        let result = [];
        let lastPromoIndex = -3; // Start closer to 0
        let usedPromoTypes = new Set();

        displayJobs.forEach((job, index) => {
            result.push({ type: 'job', data: job });

            // Ensure we don't put promos too close to each other
            // Decrease gap to 3 to make them appear more often
            const gap = index - lastPromoIndex;
            if (gap >= 3) {
                if (Math.random() < 0.6) { // Increased chance to 60%
                    const availablePromos = promoContent.filter(p => !usedPromoTypes.has(p.type));

                    // Reset if we ran out of promos
                    if (availablePromos.length === 0) {
                        usedPromoTypes.clear();
                    }

                    const promosToUse = availablePromos.length > 0 ? availablePromos : promoContent;

                    if (promosToUse.length > 0) {
                        const promoIndex = Math.floor(Math.random() * promosToUse.length);
                        const selectedPromo = promosToUse[promoIndex];

                        result.push({ type: 'promo', data: selectedPromo, key: `p-${index}-${selectedPromo.type}` });
                        usedPromoTypes.add(selectedPromo.type);
                        lastPromoIndex = index;
                    }
                }
            }
        });
        return result;
    }, [displayJobs]);

    const [searchKeyword, setSearchKeyword] = useState(filters.search || '');
    const [detectedCity, setDetectedCity] = useState('');
    const [userLocation, setUserLocation] = useState(null);
    const [locationError, setLocationError] = useState(false);
    const [isDetecting, setIsDetecting] = useState(false);
    const [showPermissionModal, setShowPermissionModal] = useState(false);

    const handleDetectLocation = () => {
        setIsDetecting(true);
        setLocationError(false);

        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const location = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                    setUserLocation(location);

                    // Reverse geocode to get full location (city + district)
                    fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`)
                        .then(r => r.json())
                        .then(data => {
                            if (!import.meta.env.PROD) {
                                console.log('Geocoding result:', data);
                            }
                            const city = data.address?.province || data.address?.city || data.address?.state;
                            const district = data.address?.town || data.address?.district || data.address?.suburb;
                            if (!import.meta.env.PROD) {
                                console.log('Detected city:', city, 'district:', district);
                            }

                            // Set full location: "İlçe, İl" format
                            let fullLocation = '';
                            if (city && district) {
                                fullLocation = `${district}, ${city}`;
                            } else if (city) {
                                fullLocation = city;
                            }

                            if (fullLocation) {
                                // Find matching city in availableCities for filter
                                const matchedCity = safeCities.find(c => {
                                    const cityLabel = typeof c === 'string' ? c : (c.label || c.value);
                                    return cityLabel && (
                                        cityLabel.toLowerCase().includes(city.toLowerCase()) ||
                                        city.toLowerCase().includes(cityLabel.toLowerCase())
                                    );
                                });

                                if (!import.meta.env.PROD) {
                                    console.log('Matched city from list:', matchedCity);
                                }

                                if (matchedCity) {
                                    const cityValue = typeof matchedCity === 'string' ? matchedCity : (matchedCity.value || matchedCity.label);
                                    setDetectedCity(fullLocation);
                                    setSearchKeyword(fullLocation);
                                    handleFilterChange('city', cityValue);
                                } else {
                                    setDetectedCity(fullLocation);
                                    setSearchKeyword(fullLocation);
                                }
                            }
                            setIsDetecting(false);

                            setTimeout(() => {
                                setDetectedCity('');
                            }, 2000);
                        })
                        .catch((err) => {
                            console.error('Geocoding error:', err);
                            setIsDetecting(false);
                            // Don't show modal for geocoding errors, just fail silently
                        });
                },
                (error) => {
                    console.error('Geolocation error:', error, 'Code:', error.code);
                    setIsDetecting(false);

                    // Only show permission modal if permission was denied (code 1)
                    if (error.code === 1) {
                        setShowPermissionModal(true);
                    }
                    // For other errors (timeout, position unavailable), fail silently
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        } else {
            console.error('Geolocation not available');
            setLocationError(true);
            setIsDetecting(false);
            setShowPermissionModal(true);
        }
    };

    // Location Discovery Logic - Only get location, don't auto-filter on page load
    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                },
                () => {
                    fetch('https://ipapi.co/json/')
                        .then(r => r.json())
                        .then(data => {
                            setUserLocation({ lat: data.latitude, lng: data.longitude });
                        })
                        .catch(() => {
                            setLocationError(true);
                        });
                }
            );
        }
    }, []);

    // Initial Selection and Scroll to Selected Job
    useEffect(() => {
        if (displayJobs.length > 0 && !selectedJob) {
            const target = selectedIdFromUrl
                ? displayJobs.find(j => String(j.id) === String(selectedIdFromUrl))
                : null;
            setSelectedJob(target || displayJobs[0]);

            // When coming from Öne Çıkan Fırsatlar, scroll to top and highlight
            if (selectedIdFromUrl && target) {
                window.scrollTo({ top: 0, behavior: 'instant' });

                setTimeout(() => {
                    const jobCard = document.querySelector(`[data-job-id="${selectedIdFromUrl}"]`);
                    if (jobCard) {
                        jobCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                    const detailPanel = document.getElementById('detail-panel-content');
                    if (detailPanel) {
                        detailPanel.scrollTo({ top: 0, behavior: 'instant' });
                    }
                }, 400);
            }
        }
    }, [displayJobs, selectedIdFromUrl]);

    // Kategori → slug mapping (temiz URL canonical için)
    const categorySlugs = {
        'restaurant': 'restoran', 'warehouse': 'depo-lojistik', 'delivery': 'kurye-dagitim',
        'retail': 'magaza-satis', 'event': 'etkinlik-fuar', 'food': 'gida-mutfak',
        'hospitality': 'konaklama-turizm', 'office': 'ofis-yonetim', 'cleaning': 'temizlik',
        'construction': 'insaat', 'education': 'egitim', 'service': 'hizmet',
        'tech': 'teknoloji', 'healthcare': 'saglik', 'marketing': 'pazarlama',
    };

    // Şehir → slug mapping (temiz URL canonical için)
    const cityToSlug = (city) => {
        const map = {
            'İstanbul': 'istanbul', 'Ankara': 'ankara', 'İzmir': 'izmir', 'Bursa': 'bursa',
            'Antalya': 'antalya', 'Adana': 'adana', 'Konya': 'konya', 'Gaziantep': 'gaziantep',
            'Kocaeli': 'kocaeli', 'Mersin': 'mersin', 'Diyarbakır': 'diyarbakir',
            'Eskişehir': 'eskisehir', 'Samsun': 'samsun', 'Trabzon': 'trabzon',
            'Kayseri': 'kayseri', 'Denizli': 'denizli', 'Sakarya': 'sakarya',
        };
        return map[city] || city.toLowerCase().replace(/[ıİ]/g, 'i').replace(/[şŞ]/g, 's').replace(/[çÇ]/g, 'c').replace(/[ğĞ]/g, 'g').replace(/[üÜ]/g, 'u').replace(/[öÖ]/g, 'o');
    };

    const handleFilterChange = (key, value) => {
        // "null"/"undefined" string temizliği
        const cleanValue = (value && value !== 'null' && value !== 'undefined') ? value : null;
        const newFilters = { ...filters, [key]: cleanValue };
        if (!newFilters[key]) delete newFilters[key];

        // Tüm filtrelerde null/undefined string temizliği
        Object.keys(newFilters).forEach(k => {
            if (!newFilters[k] || newFilters[k] === 'null' || newFilters[k] === 'undefined') {
                delete newFilters[k];
            }
        });

        // If city changes, clear district filter
        if (key === 'city') {
            delete newFilters.district;
        }

        // Slug-based URL routing for city/district/category
        const city = newFilters.city;
        const district = newFilters.district;
        const category = newFilters.category;

        if (city) {
            const slug = cityToSlug(city);
            if (district) {
                const districtSlug = district.toLowerCase()
                    .replace(/[ıİ]/g, 'i').replace(/[şŞ]/g, 's').replace(/[çÇ]/g, 'c')
                    .replace(/[ğĞ]/g, 'g').replace(/[üÜ]/g, 'u').replace(/[öÖ]/g, 'o')
                    .replace(/\s+/g, '-');
                const { city: _c, district: _d, ...rest } = newFilters;
                router.get(`/${slug}-is-ilanlari/${districtSlug}-ilcesi`, rest, { preserveScroll: true });
            } else if (category && categorySlugs[category]) {
                const { city: _c, category: _cat, ...rest } = newFilters;
                router.get(`/${slug}-is-ilanlari/${categorySlugs[category]}`, rest, { preserveScroll: true });
            } else {
                const { city: _c, ...rest } = newFilters;
                router.get(`/${slug}-is-ilanlari`, rest, { preserveScroll: true });
            }
        } else if (category && categorySlugs[category] && !newFilters.search) {
            const { category: _cat, ...rest } = newFilters;
            router.get(`/${categorySlugs[category]}-ilanlari`, rest, { preserveScroll: true });
        } else if (newFilters.search && !category) {
            const searchSlug = newFilters.search.toLowerCase()
                .replace(/[ıİ]/g, 'i').replace(/[şŞ]/g, 's').replace(/[çÇ]/g, 'c')
                .replace(/[ğĞ]/g, 'g').replace(/[üÜ]/g, 'u').replace(/[öÖ]/g, 'o')
                .replace(/\s+/g, '-');
            const { search: _s, ...rest } = newFilters;
            router.get(`/pozisyon/${searchSlug}`, rest, { preserveScroll: true });
        } else {
            router.get(route('jobs.index'), newFilters, { preserveScroll: true });
        }
    };

    // İlçeler backend'den dinamik geliyor (ilanlardan çekiliyor)
    const [availableDistricts, setAvailableDistricts] = useState(serverDistricts);

    useEffect(() => {
        setAvailableDistricts(serverDistricts);
    }, [serverDistricts]);

    // Kategori çevirisi (SEO için Türkçe label)
    const categoryTranslations = {
        'warehouse': 'Depo & Lojistik', 'restaurant': 'Restoran & Cafe', 'delivery': 'Kurye & Dağıtım',
        'tech': 'Teknoloji', 'retail': 'Mağaza & Satış', 'event': 'Etkinlik & Fuar', 'service': 'Hizmet',
        'creative': 'Yaratıcı', 'technical': 'Teknik', 'general': 'Genel', 'cleaning': 'Temizlik',
        'construction': 'İnşaat', 'food': 'Gıda & Mutfak', 'other': 'Diğer', 'office': 'Ofis & Yönetim',
        'hospitality': 'Konaklama & Turizm', 'healthcare': 'Sağlık', 'education': 'Eğitim',
        'marketing': 'Pazarlama', 'sales': 'Satış'
    };
    const categoryLabel = filters.category ? (categoryTranslations[filters.category] || filters.category) : '';

    // SEO canonical URL oluştur - temiz URL'lere yönlendir
    const seoCanonical = useMemo(() => {
        // Şehir + İlçe filtresi varsa temiz URL
        if (filters.city && filters.district && !filters.category && !filters.search) {
            const districtSlug = filters.district.toLowerCase()
                .replace(/[ıİ]/g, 'i').replace(/[şŞ]/g, 's').replace(/[çÇ]/g, 'c')
                .replace(/[ğĞ]/g, 'g').replace(/[üÜ]/g, 'u').replace(/[öÖ]/g, 'o')
                .replace(/\s+/g, '-');
            return `/${cityToSlug(filters.city)}-is-ilanlari/${districtSlug}-ilcesi`;
        }
        // Şehir + kategori
        if (filters.city && filters.category && categorySlugs[filters.category]) {
            return `/${cityToSlug(filters.city)}-is-ilanlari/${categorySlugs[filters.category]}`;
        }
        // Sadece şehir filtresi varsa temiz URL
        if (filters.city && !filters.category && !filters.search) {
            return `/${cityToSlug(filters.city)}-is-ilanlari`;
        }
        // Sadece kategori filtresi varsa temiz URL
        if (filters.category && !filters.city && !filters.search && categorySlugs[filters.category]) {
            return `/${categorySlugs[filters.category]}-ilanlari`;
        }
        // Sadece search filtresi varsa pozisyon URL
        if (filters.search && !filters.city && !filters.category) {
            const slug = filters.search.toLowerCase().replace(/\s+/g, '-').replace(/[ıİ]/g, 'i').replace(/[şŞ]/g, 's').replace(/[çÇ]/g, 'c').replace(/[ğĞ]/g, 'g').replace(/[üÜ]/g, 'u').replace(/[öÖ]/g, 'o');
            return `/pozisyon/${slug}`;
        }
        return '/ilanlar';
    }, [filters.city, filters.category, filters.search, filters.district]);

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-jakarta antialiased flex flex-col overflow-x-hidden">
            <SEOHead
                title={
                    filters.city && filters.category
                        ? `${filters.city} ${categoryLabel} İş İlanları | Saatlik İş`
                        : filters.city
                        ? `${filters.city} Saatlik İş İlanları | Part-Time İş Fırsatları - Saatlik İş`
                        : filters.category
                        ? `${categoryLabel} Saatlik İş İlanları | Türkiye Geneli - Saatlik İş`
                        : filters.search
                        ? `${filters.search} İş İlanları | Saatlik İş Ara - Saatlik İş`
                        : "Saatlik İş İlanları | Türkiye'nin En Büyük Part-Time İş Platformu - Saatlik İş"
                }
                description={
                    filters.city && filters.category
                        ? `${filters.city} ${categoryLabel} iş ilanları. ${filters.city}'de ${categoryLabel} alanında saatlik ve part-time iş fırsatları. Hemen başvur!`
                        : filters.city
                        ? `${filters.city} saatlik iş ilanları. ${filters.city}'de part-time, yarı zamanlı ve günlük iş fırsatları. Hemen başvur, bugün işe başla!`
                        : filters.category
                        ? `${categoryLabel} saatlik iş ilanları. Türkiye genelinde ${categoryLabel} alanında part-time ve günlük iş fırsatları. Hemen başvur!`
                        : filters.search
                        ? `${filters.search} ile ilgili saatlik iş ilanları. Türkiye genelinde ${filters.search} pozisyonunda part-time iş fırsatları.`
                        : "Türkiye'nin en büyük saatlik iş platformu. Binlerce part-time, yarı zamanlı ve günlük iş ilanı. İstanbul, Ankara, İzmir ve tüm Türkiye'de iş fırsatları."
                }
                canonical={seoCanonical}
                keywords={`saatlik iş ilanları, part time iş, yarı zamanlı iş${filters.city ? `, ${filters.city} iş ilanları, ${filters.city} part time iş` : ''}${filters.category ? `, ${categoryLabel} iş ilanları, ${categoryLabel} saatlik iş` : ''}${filters.search ? `, ${filters.search} iş ilanları, ${filters.search} saatlik iş` : ''}, günlük iş, esnek çalışma, iş ara`}
                ogImage="/images/og-default.png"
                breadcrumbs={[
                    { name: 'Ana Sayfa', url: '/' },
                    { name: 'İş İlanları', url: '/ilanlar' },
                    ...(filters.city ? [{ name: `${filters.city} İlanları`, url: `/ilanlar?city=${filters.city}` }] : []),
                    ...(filters.category ? [{ name: `${categoryLabel} İlanları`, url: `/ilanlar?category=${filters.category}` }] : []),
                    ...(filters.search ? [{ name: `${filters.search} Araması`, url: `/ilanlar?search=${filters.search}` }] : [])
                ]}
            />
            <PremiumNavbar />

            {/* Location Permission Modal */}
            <LocationPermissionModal
                isOpen={showPermissionModal}
                onClose={() => setShowPermissionModal(false)}
                onAllow={() => {
                    setShowPermissionModal(false);
                    handleDetectLocation();
                }}
            />

            <VideoModal
                isOpen={videoModalOpen}
                onClose={() => setVideoModalOpen(false)}
                videoUrl={currentVideoUrl}
            />

            <div className="flex-1 flex flex-col pt-4 md:pt-6">
                {/* Breadcrumb Navigation */}
                {(filters.city || filters.category || filters.search) && (
                    <div className="max-w-[1440px] mx-auto px-4 md:px-8 w-full">
                        <Breadcrumb items={[
                            { name: 'Ana Sayfa', url: '/' },
                            { name: 'İş İlanları', url: '/ilanlar' },
                            ...(filters.city ? [{ name: `${filters.city} İş İlanları`, url: `/${cityToSlug(filters.city)}-is-ilanlari` }] : []),
                            ...(filters.category ? [{ name: `${categoryLabel} İlanları`, url: filters.city ? `/${cityToSlug(filters.city)}-is-ilanlari/${categorySlugs[filters.category] || ''}` : `/${categorySlugs[filters.category] || ''}-ilanlari` }] : []),
                            ...(filters.search ? [{ name: `${filters.search}` }] : []),
                        ]} />
                    </div>
                )}
                {/* Unified Filters & Stats Row: Transparent */}
                <div className="sticky top-[76px] z-[1000] py-2 mb-4">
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
                                className="w-full pl-11 pr-14 py-2.5 bg-white/50 border border-slate-200 rounded-full text-[14px] font-semibold text-slate-900 placeholder:text-slate-400 transition-all outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/5"
                            />
                            <button
                                onClick={handleDetectLocation}
                                disabled={isDetecting}
                                className={cn(
                                    "absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-xl transition-all",
                                    isDetecting ? "bg-orange-500 text-white" :
                                        detectedCity ? "bg-emerald-500 text-white" :
                                            "bg-orange-50 text-orange-500 hover:bg-orange-100 border border-orange-200/50"
                                )}
                                title="Konumumu Tespit Et"
                            >
                                {isDetecting ? (
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : detectedCity ? (
                                    <CheckCircle2 size={18} strokeWidth={2.5} />
                                ) : (
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <circle cx="12" cy="10" r="3" fill="currentColor" />
                                    </svg>
                                )}
                            </button>
                        </div>

                        {/* Dropdown Filters */}
                        <div className="flex items-center gap-2 w-full lg:w-auto overflow-visible">
                            <FilterDropdown
                                label="Kategori"
                                options={safeCategories}
                                value={filters.category}
                                onChange={(val) => handleFilterChange('category', val)}
                            />
                            <FilterDropdown
                                label="Şehir"
                                options={safeCities}
                                value={filters.city}
                                onChange={(val) => handleFilterChange('city', val)}
                            />
                            {filters.city && (
                                <FilterDropdown
                                    label="İlçe"
                                    options={availableDistricts}
                                    value={filters.district}
                                    onChange={(val) => handleFilterChange('district', val)}
                                />
                            )}
                            <button
                                onClick={() => handleFilterChange('urgent', (filters.urgent === '1' || filters.urgent === 1) ? '' : '1')}
                                className={cn(
                                    "px-4 py-2 bg-white border border-slate-200 rounded-xl text-[12px] font-semibold transition-all flex items-center gap-2 shrink-0",
                                    (filters.urgent === '1' || filters.urgent === 1)
                                        ? "bg-red-50 border-red-200 text-red-600"
                                        : "text-slate-600 hover:border-slate-300"
                                )}
                            >
                                <Zap size={12} fill={(filters.urgent === '1' || filters.urgent === 1) ? "currentColor" : "none"} /> Acil
                            </button>

                            {(filters.category || filters.city || filters.district || filters.search || filters.urgent) && (
                                <button
                                    onClick={() => router.get(route('jobs.index'))}
                                    className="px-4 py-2 text-[12px] font-bold text-slate-400 hover:text-orange-600 transition-colors uppercase tracking-widest"
                                >
                                    Filtreleri Temizle
                                </button>
                            )}
                        </div>

                        {/* Spacer for Desktop */}
                        <div className="hidden lg:block flex-1" />

                        {/* Sort & Stats (Unified) */}
                        <div className="flex items-center gap-4 w-full lg:w-auto">
                            {/* Toplam ilan sayısı ziyaretçilere gösterilmiyor; geri açmak için yorumu kaldırın.
                            <div className="hidden xl:flex items-center gap-3 px-4 py-2 bg-white/40 border border-slate-100 rounded-xl">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Toplam İlan</span>
                                <span className="text-[15px] font-black text-slate-900 leading-none">{jobs.total || 0}</span>
                            </div>
                            */}
                            <FilterDropdown
                                label="Yeni İlanlar"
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
                <main className="flex-1 max-w-[1440px] mx-auto w-full px-0 md:px-8 mb-4">
                    <div className="grid lg:grid-cols-12 gap-6 h-[calc(100vh-160px)] max-h-[1000px] min-h-[500px]">

                        {/* LEFT: Jobs List */}
                        <div className={cn(
                            "lg:col-span-4 h-full bg-white rounded-lg border-2 border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col transition-all",
                            showDetailOnMobile && "hidden lg:flex"
                        )}>
                            <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth" data-lenis-prevent>
                                {displayListWithPromos.length > 0 ? (
                                    (displayListWithPromos || []).map((item, index) => {
                                        if (item.type === 'job') {
                                            const job = item.data;
                                            return (
                                                <CompactJobCard
                                                    key={`j-${job.id}`}
                                                    job={job}
                                                    isActive={selectedJob?.id === job.id}
                                                    onClick={() => {
                                                        setSelectedJob(job);
                                                        setShowDetailOnMobile(true);
                                                        const content = document.getElementById('detail-panel-content');
                                                        if (content) content.scrollTo({ top: 0 });
                                                        // URL'yi SEO-friendly formata güncelle
                                                        if (job.detail_url) {
                                                            window.history.replaceState({}, '', job.detail_url);
                                                        }
                                                    }}
                                                    userLocation={userLocation}
                                                    locationError={locationError}
                                                />
                                            );
                                        } else {
                                            return <InListPromoCard key={item.key} promo={item.data} onAction={() => handlePromoAction(item.data)} onSearchClick={(term) => {
                                                const cities = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep'];
                                                if (cities.includes(term)) {
                                                    handleFilterChange('city', term);
                                                } else {
                                                    handleFilterChange('search', term);
                                                }
                                            }} />;
                                        }
                                    })
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full p-12 text-center bg-slate-50/10">
                                        <div className="w-20 h-20 rounded-full bg-white shadow-xl flex items-center justify-center mb-6">
                                            <Search size={40} className="text-slate-200" />
                                        </div>
                                        <p className="font-[1000] text-slate-900 text-xl uppercase tracking-tighter mb-2">İlan Bulunmadı</p>
                                        <p className="text-slate-400 font-bold text-[13px] mt-2 max-w-[280px] mx-auto leading-relaxed mb-6">
                                            {filters.city && filters.category ? (
                                                `${filters.city} şehrinde ${filters.category} kategorisinde aktif ilan bulunmuyor.`
                                            ) : filters.city ? (
                                                `${filters.city} şehrinde seçtiğiniz kriterlerde ilan bulunmuyor.`
                                            ) : filters.search ? (
                                                `"${filters.search}" aramanız için sonuç bulunamadı.`
                                            ) : (
                                                'Aradığın kriterlere uygun ilan bulamadık. Filtreleri temizleyerek daha fazla sonuç görebilirsin.'
                                            )}
                                        </p>
                                        
                                        <div className="flex flex-col gap-3 w-full max-w-xs">
                                            <button
                                                onClick={() => router.get(route('jobs.index'))}
                                                className="px-6 py-3 bg-orange-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-orange-700 transition-all shadow-sm"
                                            >
                                                Tüm İlanları Gör
                                            </button>
                                            
                                            {(filters.city || filters.category || filters.search) && (
                                                <button
                                                    onClick={() => {
                                                        const newFilters = { ...filters };
                                                        if (filters.category) delete newFilters.category;
                                                        else if (filters.district) delete newFilters.district;
                                                        else if (filters.search) delete newFilters.search;
                                                        router.get(route('jobs.index'), newFilters);
                                                    }}
                                                    className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:border-orange-600 hover:text-orange-600 transition-all shadow-sm"
                                                >
                                                    Filtreleri Genişlet
                                                </button>
                                            )}
                                        </div>
                                        
                                        {filters.city && (
                                            <div className="mt-8 pt-8 border-t border-slate-100 w-full max-w-md">
                                                <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4">Yakın Şehirler</p>
                                                <div className="flex flex-wrap gap-2 justify-center">
                                                    {['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya'].filter(c => c !== filters.city).slice(0, 4).map(city => (
                                                        <button
                                                            key={city}
                                                            onClick={() => handleFilterChange('city', city)}
                                                            className="px-4 py-2 bg-white border border-slate-100 rounded-xl text-[12px] font-bold text-slate-600 hover:border-orange-200 hover:text-orange-600 transition-all"
                                                        >
                                                            {city}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                                <Pagination links={jobs.links} className="border-t border-slate-50 py-6" />
                                {displayJobs.length > 0 && <SidebarSEOContent filters={filters} availableCities={availableCities} onCityClick={(city) => handleFilterChange('city', city)} onSearchClick={(term) => handleFilterChange('search', term)} />}
                                {/* Şehir sayfalarında ilçe bağlantıları */}
                                {filters.city && availableDistricts.length > 0 && (
                                    <DistrictLinksSection
                                        citySlug={cityToSlug(filters.city)}
                                        cityName={filters.city}
                                        districts={availableDistricts.filter(d => d.hasJobs !== false).map(d => typeof d === 'string' ? d : d.label || d.value)}
                                    />
                                )}
                            </div>
                        </div>

                        {/* RIGHT: Detail View */}
                        <div className={cn(
                            "lg:col-span-8 bg-white rounded-lg border-2 border-slate-200 shadow-[0_2px_8px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col relative",
                            !showDetailOnMobile && "hidden lg:flex"
                        )}>
                            <AnimatePresence mode="wait">
                                {jobs.total === 0 && jobs.data.length === 0 ? (
                                    <div className="h-full overflow-y-auto p-8 flex flex-col items-center justify-center">
                                        <div className="w-32 h-32 bg-gradient-to-br from-orange-100 to-orange-50 rounded-full flex items-center justify-center mb-6">
                                            <Search size={48} className="text-orange-400" strokeWidth={1.5} />
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-900 mb-3">
                                            Aradığınız kriterlerde ilan bulunamadı
                                        </h3>
                                        <p className="text-slate-600 text-sm leading-relaxed mb-6 text-center max-w-md">
                                            {filters.city && filters.category ? (
                                                `${filters.city} şehrinde ${filters.category} kategorisinde aktif ilan bulunmuyor.`
                                            ) : filters.city ? (
                                                `${filters.city} şehrinde seçtiğiniz kriterlerde ilan bulunmuyor.`
                                            ) : filters.search ? (
                                                `"${filters.search}" aramanız için sonuç bulunamadı.`
                                            ) : (
                                                'Seçtiğiniz filtrelere uygun ilan bulunmuyor.'
                                            )}
                                        </p>
                                        <div className="flex gap-3">
                                            <Link
                                                href="/ilanlar"
                                                className="px-6 py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-colors"
                                            >
                                                Tüm İlanları Gör
                                            </Link>
                                            {filters.city && (
                                                <button
                                                    onClick={() => {
                                                        const newFilters = { ...filters };
                                                        delete newFilters.category;
                                                        delete newFilters.district;
                                                        router.get(route('jobs.index'), newFilters);
                                                    }}
                                                    className="px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-bold hover:border-orange-300 hover:text-orange-600 transition-colors"
                                                >
                                                    {filters.city} Tüm İlanlar
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ) : selectedJob ? (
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
                                            isExpired={isExpired}
                                            expiredMessage={expiredMessage}
                                            similarJobs={similarJobs}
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

function VideoModal({ isOpen, onClose, videoUrl }) {
    if (!isOpen) return null;
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Premium Backdrop with Gradient Mesh */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/98 z-[9999] backdrop-blur-2xl"
                        style={{
                            backgroundImage: 'radial-gradient(circle at 20% 30%, rgba(255, 90, 60, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(37, 99, 235, 0.06) 0%, transparent 50%)'
                        }}
                    >
                        {/* Animated Gradient Overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.3 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-blue-500/5"
                        />
                    </motion.div>

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{
                            duration: 0.5,
                            ease: [0.19, 1, 0.22, 1],
                            delay: 0.05
                        }}
                        className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-6 pointer-events-none"
                    >
                        <div className="relative pointer-events-auto w-full max-w-sm sm:max-w-md">
                            {/* Glow Effect Behind Modal */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.6 }}
                                className="absolute inset-0 bg-gradient-to-br from-orange-500/30 via-pink-500/20 to-blue-500/30 blur-3xl rounded-[3rem] -z-10"
                            />

                            {/* Main Modal Card */}
                            <motion.div
                                initial={{ rotateX: 15 }}
                                animate={{ rotateX: 0 }}
                                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                                className="relative bg-gradient-to-br from-slate-900 via-black to-slate-900 rounded-[2.5rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10"
                                style={{ perspective: '1000px' }}
                            >
                                {/* Premium Border Gradient */}
                                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-orange-500/20 via-transparent to-blue-500/20 opacity-50 pointer-events-none" />

                                {/* Animated Shine Effect */}
                                <motion.div
                                    initial={{ x: '-100%', opacity: 0 }}
                                    animate={{ x: '200%', opacity: [0, 0.3, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none"
                                />

                                {/* Close Button - Premium Design */}
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.8, rotate: -90 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ delay: 0.2, duration: 0.3 }}
                                    whileHover={{ scale: 1.1, rotate: 90 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={onClose}
                                    className="absolute -top-2 -right-2 sm:top-4 sm:right-4 z-50 w-11 h-11 bg-gradient-to-br from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 backdrop-blur-xl rounded-full flex items-center justify-center text-white transition-all duration-300 border border-white/20 shadow-2xl group"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="22"
                                        height="22"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="transition-transform duration-500"
                                    >
                                        <path d="M18 6 6 18" />
                                        <path d="m6 6 12 12" />
                                    </svg>

                                    {/* Button Glow */}
                                    <div className="absolute inset-0 rounded-full bg-orange-500/0 group-hover:bg-orange-500/20 transition-all duration-300 blur-md" />
                                </motion.button>

                                {/* Video Container with Glass Effect */}
                                <div className="relative p-3 sm:p-4">
                                    <div className="relative rounded-2xl overflow-hidden bg-black ring-1 ring-white/5 shadow-2xl">
                                        {/* Loading Shimmer Effect */}
                                        <motion.div
                                            initial={{ opacity: 1 }}
                                            animate={{ opacity: 0 }}
                                            transition={{ delay: 0.8, duration: 0.5 }}
                                            className="absolute inset-0 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 animate-pulse"
                                        />

                                        {/* Instagram Embed - Optimized for Audio */}
                                        <iframe
                                            className="w-full aspect-[9/16] sm:aspect-[4/5] rounded-xl relative z-10"
                                            src={videoUrl}
                                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                                            allowFullScreen
                                            frameBorder="0"
                                            scrolling="no"
                                            style={{ border: 'none' }}
                                        />
                                    </div>

                                    {/* Bottom Gradient Fade */}
                                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent pointer-events-none rounded-b-2xl" />
                                </div>

                                {/* Floating Particles Effect */}
                                {[...Array(6)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{
                                            opacity: [0, 0.4, 0],
                                            y: [-20, -60],
                                            x: Math.random() * 40 - 20
                                        }}
                                        transition={{
                                            duration: 3 + Math.random() * 2,
                                            repeat: Infinity,
                                            delay: i * 0.4,
                                            ease: 'easeOut'
                                        }}
                                        className="absolute bottom-0 w-1 h-1 bg-orange-500/50 rounded-full blur-[1px]"
                                        style={{
                                            left: `${20 + i * 15}%`
                                        }}
                                    />
                                ))}
                            </motion.div>

                            {/* Bottom Reflection Effect */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.15 }}
                                exit={{ opacity: 0 }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                                className="absolute -bottom-32 left-0 right-0 h-64 bg-gradient-to-b from-white/5 to-transparent blur-2xl rounded-[3rem] -z-20"
                                style={{ transform: 'scaleY(-1)' }}
                            />
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
