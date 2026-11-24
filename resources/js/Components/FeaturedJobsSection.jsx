import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Clock, ArrowRight, Wallet } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';

// Ultra-Premium Job Card - World-Class Design v2
const JobCard = ({ job }) => {
    const timeAgo = (date) => {
        if (!date) return 'Yeni';
        const now = new Date();
        const posted = new Date(date);
        const diffMs = now - posted;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

        if (diffHours < 1) return 'Az önce';
        if (diffHours < 24) return `${diffHours}sa önce`;
        if (diffDays === 1) return 'Dün';
        if (diffDays < 7) return `${diffDays} gün`;
        return `${Math.floor(diffDays / 7)} hafta`;
    };

    const stats = React.useMemo(() => {
        // Stats sadece saatlik işler için hesaplanır
        if (job.rate_period !== 'hourly' || !job.start_time || !job.end_time) return null;
        
        try {
            const [h1, m1] = job.start_time.split(':').map(Number);
            const [h2, m2] = job.end_time.split(':').map(Number);
            let diffMinutes = (h2 * 60 + m2) - (h1 * 60 + m1);
            if (diffMinutes < 0) diffMinutes += 24 * 60;
            const hours = diffMinutes / 60;
            const totalWage = hours * (job.actual_hourly_rate || job.hourly_wage || 0);
            return {
                hours: hours % 1 === 0 ? hours.toFixed(0) : hours.toFixed(1),
                total: Math.round(totalWage).toLocaleString('tr-TR')
            };
        } catch (e) {
            return null;
        }
    }, [job.start_time, job.end_time, job.hourly_wage, job.actual_hourly_rate, job.rate_period]);

    const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
        setMousePosition({ x, y });
    };

    const handleMouseLeave = () => {
        setMousePosition({ x: 0, y: 0 });
    };

    return (
        <Link
            href={job.detail_url || `/ilanlar?selected=${job.id}`}
            className="group block relative h-full"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Main Card Container with 3D Tilt */}
            <motion.div
                className="relative h-full bg-white rounded-3xl overflow-hidden border border-slate-200/60 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-500"
                animate={{
                    rotateX: mousePosition.y * 5,
                    rotateY: mousePosition.x * 5,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                style={{
                    transformStyle: 'preserve-3d',
                    transform: 'perspective(1000px)'
                }}
            >
                {/* Gradient Accent Bar - Top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content Wrapper */}
                <div className="relative p-4 flex flex-col h-full">

                    {/* Header Section */}
                    <div className="flex items-start gap-2.5 mb-3">
                        {/* Company Logo */}
                        <div className="relative w-12 h-12 shrink-0">
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-xl blur-sm" />
                            <div className="relative w-full h-full rounded-xl bg-white border border-slate-200/60 p-1.5 flex items-center justify-center overflow-hidden">
                                {job.company?.logo_path ? (
                                    <img
                                        src={job.company.logo_path}
                                        alt={job.company?.name}
                                        className="w-full h-full object-contain"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-500 to-red-500 text-white font-black text-base rounded-lg">${job.company?.name?.[0] || 'S'}</div>`;
                                        }}
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-500 to-red-500 text-white font-black text-base rounded-lg">
                                        {job.company?.name?.[0] || 'S'}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Company Info */}
                        <div className="flex-1 min-w-0 pt-0.5">
                            <h4 className="text-sm font-black text-slate-900 leading-tight truncate mb-1 group-hover:text-orange-600 transition-colors">
                                {job.company?.name}
                            </h4>
                            <div className="flex items-center gap-1.5 text-[11px]">
                                <div className="flex items-center gap-0.5 text-slate-500 font-semibold">
                                    <MapPin size={11} className="text-orange-500 shrink-0" />
                                    <span className="truncate">{[job.location_district, job.location_city].filter(Boolean).join(', ') || 'Türkiye'}</span>
                                </div>
                            </div>
                        </div>

                        {/* Time Badge - Top Right */}
                        <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 text-slate-600 text-[9px] font-bold">
                            <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                            {timeAgo(job.created_at)}
                        </div>
                    </div>

                    {/* Tags Row - Above Title */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                        <span className="px-2 py-1 rounded-lg bg-slate-100 text-slate-600 text-[9px] font-black uppercase tracking-wider">
                            {job.work_type}
                        </span>
                        {job.job_type_label && (
                            <span className="px-2 py-1 rounded-lg bg-indigo-50 text-indigo-600 text-[9px] font-black uppercase tracking-wider border border-indigo-100">
                                {job.job_type_label}
                            </span>
                        )}
                        {job.is_urgent && (
                            <span className="px-2 py-1 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white text-[9px] font-black uppercase tracking-wider shadow-sm">
                                <span className="flex items-center gap-1">
                                    <span className="w-1 h-1 rounded-full bg-white animate-pulse" />
                                    Acil
                                </span>
                            </span>
                        )}
                    </div>

                    {/* Job Title - Smart Word Break */}
                    <h3 className="text-base font-black text-slate-900 leading-tight mb-2 min-h-[2.5rem] group-hover:text-orange-600 transition-colors" style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        wordBreak: 'break-word',
                        hyphens: 'auto'
                    }}>
                        {(() => {
                            const title = job.title;
                            const match = title.match(/^(.+?)\s+(Aranıyor|aranıyor|ARANIYOR)$/i);
                            if (match) {
                                return (
                                    <>
                                        {match[1]}
                                        <br />
                                        {match[2]}
                                    </>
                                );
                            }
                            return title;
                        })()}
                    </h3>

                    {/* Description - Compact */}
                    <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2 mb-2.5">
                        {job.description || `${job.title} pozisyonu için deneyimli adaylar arıyoruz. Hemen başvurun!`}
                    </p>

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-2.5" />

                    {/* Stats Grid - Compact */}
                    <div className="space-y-2">
                        {/* Working Hours */}
                        <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50/80 border border-slate-100/50">
                            <div className="flex items-center gap-1.5">
                                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-sm">
                                    <Clock size={12} className="text-white" />
                                </div>
                                <span className="text-xs font-bold text-slate-700">
                                    {job.start_time?.substring(0, 5)} - {job.end_time?.substring(0, 5)}
                                </span>
                            </div>
                            {stats && (
                                <span className="text-[9px] font-black text-slate-500 bg-white px-2 py-0.5 rounded-lg border border-slate-200/50">
                                    {stats.hours}sa
                                </span>
                            )}
                        </div>

                        {/* Wage Display - Dynamic based on rate period */}
                        <div className="flex items-center justify-between p-2 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/50 mb-4">
                            <div className="flex items-center gap-1.5">
                                <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-sm">
                                    <Wallet size={12} className="text-white" />
                                </div>
                                <div>
                                    <span className="text-sm font-black text-slate-900">
                                        ₺{job.hourly_wage?.toLocaleString('tr-TR') || 0}
                                    </span>
                                    <span className="text-[9px] text-slate-500 font-medium ml-0.5">
                                        /{job.wage_period || 'saat'}
                                    </span>
                                </div>
                            </div>
                            {job.wage_label && (
                                <div className="text-right">
                                    <div className="text-[8px] font-bold text-emerald-600 uppercase tracking-tight">
                                        {job.wage_label}
                                    </div>
                                </div>
                            )}
                            {stats && job.rate_period === 'hourly' && (
                                <div className="text-right">
                                    <div className="text-[8px] font-bold text-emerald-600 uppercase tracking-tight">Toplam</div>
                                    <div className="text-xs font-black text-emerald-700">₺{stats.total}</div>
                                </div>
                            )}
                        </div>

                        {/* CTA Button */}
                        <button className="w-full h-10 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-black hover:from-orange-600 hover:to-red-600 transition-all shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/40 active:scale-95 flex items-center justify-center gap-2">
                            <span>İlanı İncele</span>
                            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                        </button>
                    </div>
                </div>

                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 via-transparent to-red-500/0 group-hover:from-orange-500/5 group-hover:to-red-500/5 transition-all duration-500 pointer-events-none rounded-3xl" />
            </motion.div>
        </Link>
    );
};

const FeaturedJobsSection = ({ jobs = [] }) => {
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);

    // Debug: İlanları konsola yazdır
    useEffect(() => {
        console.log('FeaturedJobsSection - jobs count:', jobs?.length || 0);
        console.log('FeaturedJobsSection - jobs:', jobs);
    }, [jobs]);

    // Ensure jobs is always an array
    const safeJobs = Array.isArray(jobs) ? jobs : [];
    const [visibleJobs, setVisibleJobs] = useState([]);
    const [flippingIndex, setFlippingIndex] = useState(-1);
    // Zamanlayıcı her turda en güncel kartları görsün diye ref'te tutuluyor.
    const visibleJobsRef = useRef(visibleJobs);
    visibleJobsRef.current = visibleJobs;

    // Update visibleJobs when jobs prop changes
    useEffect(() => {
        if (safeJobs.length > 0) {
            setVisibleJobs(safeJobs.slice(0, 10)); // 2 sıra için 10 ilan
        }
    }, [safeJobs.length]);

    // Gerçek istatistikler
    const totalJobs = safeJobs.length;
    const activeJobs = safeJobs.filter(j => j.is_active !== false).length;

    // Flip animasyonu - 15 saniyede bir, alternatif üst/alt ama random pozisyon
    //
    // Önceden efekt visibleJobs ve lastWasTop durumuna bağlıydı: kart dönmeye
    // başlarken durum değişiyor, efekt baştan kuruluyor ve eski turun "600 ms
    // sonra ilanı değiştir" zamanlayıcısı geçersiz sayılıp atlanıyordu. Kart
    // dönüyor ama ilan hiç değişmiyordu. Artık efekt yalnızca ilan listesi
    // değişince kuruluyor; tur durumu efektin içinde, güncel kartlar ref'te.
    useEffect(() => {
        if (!isClient || safeJobs.length <= 10) return;

        let lastWasTop = false;
        const timers = new Set();
        const later = (fn, ms) => {
            const t = setTimeout(() => {
                timers.delete(t);
                fn();
            }, ms);
            timers.add(t);
        };

        const changeCard = () => {
            // Alternatif ama random: bir üstten random (0-4), bir alttan random (5-9)
            const randomIndex = lastWasTop
                ? Math.floor(Math.random() * 5) + 5
                : Math.floor(Math.random() * 5);
            lastWasTop = !lastWasTop;

            const currentVisibleIds = new Set(visibleJobsRef.current.filter(Boolean).map(j => j.id));
            const availablePool = safeJobs.filter(j => !currentVisibleIds.has(j.id));

            if (availablePool.length === 0) return;

            const newJob = availablePool[Math.floor(Math.random() * availablePool.length)];

            // Flip animasyonu başlat
            setFlippingIndex(randomIndex);

            // 600ms sonra kartı değiştir (dönüşün ortasında)
            later(() => {
                setVisibleJobs(prev => {
                    const next = [...prev];
                    next[randomIndex] = newJob;
                    return next;
                });
            }, 600);

            // 1200ms sonra flip animasyonunu bitir
            later(() => setFlippingIndex(-1), 1200);
        };

        const interval = setInterval(changeCard, 15000); // Her 15 saniyede bir

        return () => {
            clearInterval(interval);
            timers.forEach(clearTimeout);
        };
    }, [safeJobs, isClient]);

    return (
        <section className="py-12 px-4 md:px-6 bg-[#F8FAFC] font-jakarta relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/5 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            {/* Boş durum kontrolü */}
            {visibleJobs.length === 0 ? (
                <div className="max-w-[1550px] mx-auto relative z-10 text-center py-20">
                    <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-[11px] font-bold uppercase tracking-wider shadow-lg shadow-orange-500/25 mb-8">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                        </span>
                        İlanlar Yükleniyor
                    </div>
                    <h2 className="text-4xl md:text-5xl font-[1000] text-[#0F172A] tracking-tighter leading-none mb-4">
                        İlanlar Hazırlanıyor...
                    </h2>
                    <p className="text-slate-500 text-lg font-medium opacity-80">
                        Lütfen birkaç saniye bekleyin.
                    </p>
                </div>
            ) : (
            <div className="max-w-[1550px] mx-auto relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 px-4">
                    <div className="space-y-4 text-center md:text-left">
                        <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-[11px] font-bold uppercase tracking-wider shadow-lg shadow-orange-500/25">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                            </span>
                            Canlı Vitrin
                        </div>
                        <h2 className="text-4xl md:text-5xl font-[1000] text-[#0F172A] tracking-tighter leading-none">
                            Öne Çıkan <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Fırsatlar</span>
                        </h2>
                        <p className="text-slate-500 text-lg font-medium opacity-80">
                            En güncel part-time ve saatlik iş fırsatları burada! Hemen başvurun.
                        </p>

                        {/* Gerçek İstatistikler: ilan sayıları şimdilik gizlendi, geri açmak için yorumu kaldırın.
                        <div className="flex items-center gap-6 pt-2">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-sm font-bold text-slate-600">
                                    <span className="text-emerald-600 text-lg font-black">{activeJobs}</span> aktif ilan
                                </span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
                                <span className="text-sm font-bold text-slate-600">
                                    <span className="text-blue-600 text-lg font-black">{totalJobs}</span> toplam ilan
                                </span>
                            </div>
                        </div>
                        */}
                    </div>

                    <div className="flex items-center justify-center gap-3 shrink-0">
                        <Link
                            href="/ilanlar"
                            className="h-12 px-8 rounded-full bg-gradient-to-r from-slate-900 to-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all hover:shadow-2xl hover:shadow-slate-900/20 hover:scale-105 active:scale-95"
                        >
                            Tüm İlanları Keşfet
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5 gap-6 mb-16 px-2">
                    {visibleJobs.map((job, index) => {
                        const isFlipping = flippingIndex === index;

                        return (
                            <div
                                key={`slot-${index}`}
                                id={`job-card-${index}`}
                                className="relative flex flex-col items-stretch h-full"
                                style={{
                                    minHeight: '365px',
                                    perspective: '1500px'
                                }}
                            >
                                {isClient && job && (
                                    <motion.div
                                        className="h-full flex flex-col relative"
                                        animate={{
                                            rotateY: isFlipping ? 360 : 0
                                        }}
                                        transition={{
                                            duration: 1.2,
                                            ease: [0.4, 0.0, 0.2, 1]
                                        }}
                                        style={{
                                            transformStyle: 'preserve-3d'
                                        }}
                                    >
                                        {/* Ön yüz - İlan kartı */}
                                        <div
                                            className="h-full"
                                            style={{
                                                backfaceVisibility: 'hidden',
                                                WebkitBackfaceVisibility: 'hidden'
                                            }}
                                        >
                                            <JobCard job={job} />
                                        </div>

                                        {/* Arka yüz - Beyaz minimal */}
                                        <div
                                            className="absolute inset-0 bg-white rounded-3xl flex items-center justify-center overflow-hidden border-2 border-slate-100 shadow-lg"
                                            style={{
                                                backfaceVisibility: 'hidden',
                                                WebkitBackfaceVisibility: 'hidden',
                                                transform: 'rotateY(180deg)'
                                            }}
                                        >
                                            {/* Subtle background pattern */}
                                            <div className="absolute inset-0 opacity-5">
                                                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-orange-500/20 to-transparent" />
                                                <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />
                                            </div>

                                            <div className="relative text-center z-10">
                                                {/* Animated icon */}
                                                <motion.div
                                                    animate={{
                                                        scale: [1, 1.1, 1],
                                                        rotate: [0, 5, -5, 0]
                                                    }}
                                                    transition={{
                                                        duration: 2,
                                                        repeat: Infinity,
                                                        ease: "easeInOut"
                                                    }}
                                                    className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-xl"
                                                >
                                                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                    </svg>
                                                </motion.div>

                                                <h3 className="text-slate-900 text-xl font-black mb-2">Yeni İlan</h3>
                                                <p className="text-slate-500 text-sm font-semibold">Yükleniyor...</p>

                                                {/* Loading dots */}
                                                <div className="flex items-center justify-center gap-1.5 mt-4">
                                                    {[0, 1, 2].map((i) => (
                                                        <motion.div
                                                            key={i}
                                                            animate={{
                                                                scale: [1, 1.5, 1],
                                                                opacity: [0.3, 1, 0.3]
                                                            }}
                                                            transition={{
                                                                duration: 1,
                                                                repeat: Infinity,
                                                                delay: i * 0.2
                                                            }}
                                                            className="w-2 h-2 rounded-full bg-orange-500"
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="w-full py-6 md:py-8 px-10 md:px-14 rounded-[24px] bg-[#0F172A] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden group border border-white/5"
                >
                    {/* Background Detail - Simple and clean */}
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 blur-[80px] -ml-24 -mb-24 rounded-full pointer-events-none" />

                    <div className="relative z-10 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-500 text-[10px] font-black uppercase tracking-widest">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-600"></span>
                            </span>
                            İşveren Bölümü
                        </div>
                        <h3 className="text-2xl lg:text-3xl font-black tracking-tight mb-3 leading-tight">
                            Hızlı Personel <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] to-[#E11D48]">İhtiyacınız mı Var?</span>
                        </h3>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-1 text-slate-400 text-[13px] font-medium opacity-90">
                            <div className="flex items-center gap-2">
                                <div className="w-1 h-1 rounded-full bg-orange-500/50" />
                                <p>Dakikalar içinde ilan oluşturun</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-1 h-1 rounded-full bg-orange-500/50" />
                                <p>Hazır adaylara anında ulaşın</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-1 h-1 rounded-full bg-orange-500/50" />
                                <p>Sadece ihtiyaç duyduğunuz saat için</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 shrink-0 flex flex-col items-center gap-3">
                        <a href="https://panel.saatlikis.tr/register" target="_blank" rel="noopener noreferrer">
                            <motion.button
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="group/btn relative px-10 py-4 rounded-[18px] bg-[#EA580C] text-white font-black text-[13px] transition-all duration-300 shadow-[0_10px_25px_-8px_rgba(234,88,12,0.4)] hover:shadow-[0_15px_35px_-10px_rgba(234,88,12,0.5)] overflow-hidden"
                            >
                                <div className="relative z-10 flex items-center gap-3 uppercase tracking-wider">
                                    <span>Hemen İlan Verin</span>
                                    <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 skew-x-12" />
                            </motion.button>
                        </a>
                        <p className="text-slate-300 text-[10px] font-bold uppercase tracking-[0.15em] opacity-80">
                            Sektöre Göre Aday Keşfedin
                        </p>
                    </div>
                </motion.div>
            </div>
            )}
        </section >
    );
};

export default FeaturedJobsSection;
