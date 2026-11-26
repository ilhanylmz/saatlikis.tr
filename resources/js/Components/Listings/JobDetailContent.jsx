import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Clock,
    ArrowRight,
    Calendar,
    BadgeCheck,
    Navigation,
    Wallet,
    Banknote,
    CheckCircle2,
    Briefcase,
    MapPin
} from 'lucide-react';
import { calculateDistance } from '@/lib/geo';
import CompanyLogo from './CompanyLogo';
import MapComponent from './MapComponent';
import ExpiredJobBanner from '@/Components/ExpiredJobBanner';

const JobDetailContent = ({ job, userLocation, locationError, isExpired = false, expiredMessage = '', similarJobs = [] }) => {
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
        <div id="detail-panel-content" className={`flex-1 overflow-y-auto h-full scroll-smooth no-scrollbar bg-white ${isExpired ? 'opacity-75' : ''}`} data-lenis-prevent>
            <div className="p-6 md:p-12">
                {/* Expired Job Banner */}
                {isExpired && (
                    <div className="mb-8">
                        <ExpiredJobBanner expiredMessage={expiredMessage} similarJobs={similarJobs} />
                    </div>
                )}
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

                {/* Yan haklar (işveren girdiyse) */}
                {job.benefits && (
                    <section className="mb-12">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-1 h-8 bg-orange-600 rounded-full" />
                            <h4 className="text-xl font-black text-slate-900 tracking-tight">Yan Haklar</h4>
                        </div>
                        <div className="text-slate-600 leading-relaxed text-[15px] font-medium whitespace-pre-line bg-white rounded-3xl border border-slate-50 p-6 shadow-sm shadow-slate-100/50">
                            {job.benefits}
                        </div>
                    </section>
                )}

                {/* Map Section */}
                <section className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-1 h-8 bg-orange-600 rounded-full" />
                            <h4 className="text-xl font-black text-slate-900 tracking-tight">İş Konumu</h4>
                        </div>
                        <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-full">
                            <Navigation size={14} className="text-orange-500" /> {job.location_district}, {job.location_city}
                        </span>
                    </div>
                    <div className="w-full h-[450px] rounded-[2.5rem] overflow-hidden border-2 border-slate-100 shadow-2xl shadow-slate-200/50 relative z-0 bg-slate-50">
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
                            Bu ilan kurumsal ekibimiz tarafından doğrulanmış bir işletmeye aittir. Güvenli ödeme ve çalışma standartları Saatlik İş güvencesi altındadır.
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

export default JobDetailContent;
