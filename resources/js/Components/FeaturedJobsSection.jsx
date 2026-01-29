import React, { useState, useEffect } from 'react';
import { MapPin, Clock, ArrowRight, DollarSign, SlidersHorizontal, Banknote, Wallet, Star, RefreshCw } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';

// Data will be passed from JobController@home

// Premium Job Card Component (Redesigned per reference)
const JobCard = ({ job }) => {
    const timeAgo = (date) => {
        if (!date) return 'Yeni';
        const now = new Date();
        const posted = new Date(date);
        const diffMs = now - posted;
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Bugün';
        return `${diffDays} gün önce`;
    };

    return (
        <Link
            href={`/ilanlar?selected=${job.id}`}
            className="group block bg-white border border-slate-200 border-b-4 border-b-slate-100 rounded-[28px] p-5 md:p-6 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.03)] hover:border-[#FF5A3C]/30 hover:border-b-[#FF5A3C] hover:-translate-y-2 hover:shadow-[0_25px_50px_-12px_rgba(255,90,60,0.12)] transition-all duration-500 relative overflow-hidden h-full flex flex-col justify-between min-h-[280px] md:min-h-[300px]"
        >
            <div>
                {/* Header: Logo & Company Info */}
                <div className="flex items-start gap-4 mb-5">
                    <div className="w-12 h-12 shrink-0 rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 p-1">
                        <img
                            src={job.company?.logo_path || '/assets/images/placeholder-company.png'}
                            alt={job.company?.name}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-orange-50 text-orange-600 font-black text-xl">' + (job.company?.name?.[0] || 'S') + '</div>';
                            }}
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                            <h4 className="text-sm font-black text-slate-900 leading-none truncate uppercase tracking-tighter">
                                {job.company?.name}
                            </h4>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-bold uppercase tracking-tight">
                            <MapPin size={11} className="text-orange-500" />
                            <span className="truncate">{job.location_district}</span>
                        </div>
                    </div>
                </div>

                {/* Job Title */}
                <h3 className="text-[17px] md:text-lg font-black text-slate-900 mb-4 group-hover:text-[#FF5A3C] transition-colors line-clamp-2 leading-tight tracking-tight uppercase">
                    {job.title}
                </h3>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-100 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                        {job.work_type}
                    </span>
                    {job.is_urgent && (
                        <span className="px-2.5 py-1 rounded-lg bg-red-50 border border-red-100 text-red-600 text-[10px] font-black uppercase tracking-widest animate-pulse">
                            Acil
                        </span>
                    )}
                </div>

                {/* Details List */}
                <div className="space-y-3 mb-6 text-[12px] text-slate-600 font-bold">
                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                            <Wallet size={14} className="text-blue-600" />
                        </div>
                        <span className="text-slate-900">
                            ₺{job.hourly_wage}<span className="text-slate-400">/saat</span>
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                            <Clock size={14} className="text-orange-600" />
                        </div>
                        <span>{job.start_time?.substring(0, 5)} - {job.end_time?.substring(0, 5)}</span>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                <span className="inline-flex items-center px-3 py-1 bg-slate-900 text-white text-[9px] font-black uppercase tracking-widest rounded-lg group-hover:bg-[#FF5A3C] transition-colors">
                    İNCELE
                </span>
                <span className="text-slate-300 text-[10px] font-black uppercase tracking-widest">
                    {timeAgo(job.created_at)}
                </span>
            </div>
        </Link>
    );
};

const FeaturedJobsSection = ({ jobs = [] }) => {
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);

    // Increased to 12 slots for better utilization of large screens
    const [visibleJobs, setVisibleJobs] = useState(jobs.slice(0, 12));
    const [swappingIndices, setSwappingIndices] = useState([]);

    useEffect(() => {
        if (!isClient || jobs.length <= 12) return;

        let isMounted = true;
        const timeouts = [];

        const scheduleSwap = (minRow, maxRow) => {
            const delay = Math.floor(Math.random() * 4000) + 4000; // 4-8 seconds

            const timeoutId = setTimeout(() => {
                if (!isMounted) return;

                const slotIndex = Math.floor(Math.random() * (maxRow - minRow + 1)) + minRow;

                // Start exit animation
                setSwappingIndices(prev => [...prev, slotIndex]);

                // Swap data after animation
                setTimeout(() => {
                    if (!isMounted) return;

                    setVisibleJobs(prev => {
                        const next = [...prev];
                        const currentVisibleIds = new Set(prev.filter(Boolean).map(j => j.id));
                        const availablePool = jobs.filter(j => !currentVisibleIds.has(j.id));

                        if (availablePool.length > 0) {
                            const randomIndex = Math.floor(Math.random() * availablePool.length);
                            next[slotIndex] = availablePool[randomIndex];
                        }
                        return next;
                    });

                    // End exit animation (enter new job)
                    setSwappingIndices(prev => prev.filter(i => i !== slotIndex));

                    // Schedule next swap for this row group
                    scheduleSwap(minRow, maxRow);
                }, 600);
            }, delay);

            timeouts.push(timeoutId);
        };

        // Independent loops for 3 row groups (0-3, 4-7, 8-11)
        scheduleSwap(0, 3);
        scheduleSwap(4, 7);
        scheduleSwap(8, 11);

        return () => {
            isMounted = false;
            timeouts.forEach(clearTimeout);
        };
    }, [jobs, isClient]);

    return (
        <section className="py-24 px-4 md:px-6 bg-white font-jakarta">
            <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 px-4">
                    <div className="space-y-4 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-[#EA580C] text-[11px] font-bold uppercase tracking-wider border border-orange-100">
                            <RefreshCw size={12} className="animate-spin-slow" />
                            Canlı Vitrin
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-none">
                            Öne Çıkan <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] to-[#E11D48]">Fırsatlar</span>
                        </h2>
                        <p className="text-slate-500 text-lg font-medium italic opacity-80">
                            Canlı olarak güncellenen en yeni iş fırsatları.
                        </p>
                    </div>

                    <div className="flex items-center justify-center gap-3 shrink-0">
                        <Link
                            href={route('jobs.index')}
                            className="h-12 px-8 rounded-full bg-slate-900 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all hover:bg-[#FF5A3C] shadow-lg active:scale-95"
                        >
                            Tüm İlanları Keşfet
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-6 gap-6 mb-16">
                    {visibleJobs.map((job, index) => (
                        <div key={index} className="relative flex flex-col items-stretch h-full">
                            {isClient && job ? (
                                <AnimatePresence mode="wait">
                                    {!swappingIndices.includes(index) ? (
                                        <motion.div
                                            key={job.id}
                                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                            transition={{ duration: 0.5, ease: "easeOut" }}
                                            className="h-full flex flex-col"
                                        >
                                            <JobCard job={job} />
                                        </motion.div>
                                    ) : (
                                        <div key="placeholder" className="h-[280px] md:h-[300px] w-full" />
                                    )}
                                </AnimatePresence>
                            ) : (
                                job && <JobCard job={job} />
                            )}
                        </div>
                    ))}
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
                        <p className="text-slate-300 text-[10px] font-bold uppercase tracking-[0.15em] opacity-80">
                            Sektöre Göre Aday Keşfedin
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FeaturedJobsSection;
