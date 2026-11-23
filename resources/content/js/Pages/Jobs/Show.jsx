import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import SEOHead from '@/Components/SEOHead';
import { MapPin, Clock, DollarSign, Briefcase, Zap, CheckCircle, ArrowLeft, Bookmark, MessageSquare, ChevronRight, Globe, Share2, BriefcaseBusiness, UserCheck, Heart, Navigation as LucideNavigation } from 'lucide-react';
import { motion } from 'framer-motion';

const MetaItem = ({ icon: Icon, label, value }) => (
    <div className="flex flex-col items-center md:items-start md:flex-row gap-4 p-4 md:border-r border-slate-100 last:border-r-0 flex-1">
        <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
            <Icon size={22} />
        </div>
        <div>
            <div className="text-[13px] font-bold text-slate-900">{value}</div>
            <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">{label}</div>
        </div>
    </div>
);

export default function Show({ job, similarJobs = [] }) {
    const [isSaved, setIsSaved] = useState(false);

    const timeAgo = (date) => {
        if (!date) return 'Yeni';
        const now = new Date();
        const posted = new Date(date);
        const diffMs = now - posted;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMins < 1) return 'Az önce';
        if (diffMins < 60) return `${diffMins} dk önce`;
        if (diffHours < 24) return `${diffHours} sa önce`;
        return `${diffDays} gün önce`;
    };

    return (
        <div className="min-h-screen bg-[#FDFDFD] font-jakarta text-[#0F172A] antialiased">
            <SEOHead
                title={`${job.title} | ${job.location_city} - ${job.company.name} | Saatlik İş`}
                description={`${job.company.name} şirketi ${job.location_city}${job.location_district ? ', ' + job.location_district : ''} bölgesinde ${job.title} arıyor. Saatlik ${job.hourly_wage}₺ ücret. Hemen başvur!`}
                canonical={`/ilanlar/${job.slug || job.id}`}
                ogType="article"
                ogImage={job.company.logo_path || '/images/og-default.png'}
                keywords={`${job.title}, ${job.location_city} ${job.title}, ${job.work_type}, ${job.location_city} iş ilanları, saatlik iş, part time iş, ${job.company.name} iş ilanı`}
                jobPosting={{
                    title: job.title,
                    description: job.description,
                    created_at: job.created_at,
                    valid_through: job.valid_through,
                    company: job.company,
                    location_city: job.location_city,
                    location_district: job.location_district,
                    hourly_wage: job.hourly_wage,
                    start_time: job.start_time,
                    end_time: job.end_time
                }}
                breadcrumbs={[
                    { name: 'Ana Sayfa', url: '/' },
                    { name: 'İş İlanları', url: '/ilanlar' },
                    { name: job.title, url: `/ilanlar/${job.slug || job.id}` }
                ]}
            />
            <PremiumNavbar />

            <main className="pt-44 pb-24 px-6 max-w-7xl mx-auto">
                <div className="flex flex-col items-center md:items-start gap-12 mb-16 px-2">
                    <div className="w-full flex flex-col md:flex-row items-center md:items-start gap-10 text-center md:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-32 h-32 rounded-[32px] bg-white border border-slate-100 shadow-xl shadow-slate-200/50 flex items-center justify-center p-6 shrink-0 relative group overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <img
                                src={job.company.logo_path}
                                alt={job.company.name}
                                className="w-full h-full object-contain relative z-10 transition-transform group-hover:scale-110 duration-500"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-slate-300 font-black text-4xl">' + (job.company?.name?.[0] || 'S') + '</div>';
                                }}
                            />
                        </motion.div>

                        <div className="flex-1 space-y-6">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex flex-wrap items-center justify-center md:justify-start gap-3"
                            >
                                <span className="text-[#EA580C] font-extrabold text-sm flex items-center gap-1.5 px-3 py-1 bg-orange-50 rounded-full">
                                    {job.company.name}
                                    <CheckCircle size={14} className="text-[#EA580C]" fill="currentColor" fillOpacity={0.2} />
                                </span>
                                <div className="w-1.5 h-1.5 bg-slate-200 rounded-full hidden md:block" />
                                <span className="text-slate-400 text-sm font-bold tracking-tight">{job.work_type}</span>
                                {job.job_type_label && (
                                    <>
                                        <div className="w-1.5 h-1.5 bg-slate-200 rounded-full hidden md:block" />
                                        <span className="text-slate-400 text-sm font-bold tracking-tight">{job.job_type_label}</span>
                                    </>
                                )}
                                <div className="w-1.5 h-1.5 bg-slate-200 rounded-full hidden md:block" />
                                <span className="text-slate-400 text-sm font-bold tracking-tight">Aktif İlan</span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl md:text-6xl font-[1000] tracking-tighter leading-[1.1] flex flex-wrap items-center gap-4 justify-center md:justify-start uppercase"
                            >
                                {job.title}
                                <button onClick={() => setIsSaved(!isSaved)} className={`p-2 transition-all hover:scale-110 active:scale-90 ${isSaved ? 'text-[#EA580C]' : 'text-slate-200 hover:text-orange-400'}`}>
                                    <Heart size={32} fill={isSaved ? "currentColor" : "none"} strokeWidth={2.5} />
                                </button>
                            </motion.h1>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4"
                            >
                                {job.application?.app && (
                                    <button className="px-12 h-16 bg-[#EA580C] text-white rounded-2xl font-black text-[13px] uppercase tracking-widest shadow-2xl shadow-orange-500/30 hover:bg-orange-600 hover:shadow-orange-500/40 transition-all active:scale-95 flex items-center gap-3">
                                        <Zap size={18} fill="currentColor" />
                                        Hemen Başvur
                                    </button>
                                )}

                                {job.application?.phone && (
                                    <a href={`tel:${job.application.phone_number}`} className="px-10 h-16 bg-white border-2 border-slate-100 text-slate-800 rounded-2xl font-black text-[13px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95 flex items-center gap-3">
                                        <MessageSquare size={18} />
                                        Telefonla Ara
                                    </a>
                                )}

                                {!job.application?.app && !job.application?.phone && (
                                    <button className="px-10 h-16 bg-white border-2 border-slate-100 text-slate-800 rounded-2xl font-black text-[13px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95">
                                        Başvuru Kapalı
                                    </button>
                                )}

                                <button className="p-4 rounded-2xl border-2 border-slate-100 text-slate-400 hover:text-slate-600 hover:border-slate-200 transition-all">
                                    <Share2 size={20} />
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/30 flex flex-col md:flex-row items-stretch mb-20 overflow-hidden"
                >
                    <MetaItem icon={Clock} label="Çalışma Tarihi" value={job.work_date} />
                    <MetaItem icon={Zap} label="Çalışma Saatleri" value={`${job.start_time?.substring(0, 5)} - ${job.end_time?.substring(0, 5)}`} />
                    <MetaItem icon={MapPin} label="Konum" value={`${job.location_city}, ${job.location_district}`} />
                    <MetaItem icon={DollarSign} label="Saatlik Ücret" value={`${job.hourly_wage}₺`} />
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-20 items-start">
                    <div className="flex-1 space-y-16">
                        <section className="space-y-8">
                            <div className="flex items-center gap-4">
                                <div className="w-1.5 h-8 bg-orange-500 rounded-full" />
                                <h2 className="text-3xl font-[1000] tracking-tighter">İş Tanımı</h2>
                            </div>
                            <div className="text-slate-500 text-xl font-medium leading-[1.8] pl-5 whitespace-pre-wrap">
                                {job.description}
                            </div>
                        </section>

                        {job.requirements && job.requirements.length > 0 && (
                            <section className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-1.5 h-8 bg-orange-500 rounded-full" />
                                    <h2 className="text-3xl font-[1000] tracking-tighter">Aranan Nitelikler</h2>
                                </div>
                                <ul className="space-y-5 pl-5">
                                    {job.requirements.map((item, i) => (
                                        <li key={i} className="flex items-start gap-4 text-slate-700 font-bold text-lg group">
                                            <div className="w-2.5 h-2.5 rounded-full bg-orange-100 border-2 border-orange-500 mt-2 shrink-0 group-hover:bg-orange-500 transition-colors" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {job.benefits && job.benefits.length > 0 && (
                            <section className="space-y-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-1.5 h-8 bg-emerald-500 rounded-full" />
                                    <h2 className="text-3xl font-[1000] tracking-tighter text-slate-900">Yan Haklar & Avantajlar</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-5">
                                    {job.benefits.map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100/50 hover:bg-white hover:shadow-lg transition-all group">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                                                <Zap size={18} />
                                            </div>
                                            <span className="text-slate-700 font-bold">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        <section className="space-y-8">
                            <div className="flex items-center gap-4">
                                <div className="w-1.5 h-8 bg-blue-500 rounded-full" />
                                <h2 className="text-3xl font-[1000] tracking-tighter text-slate-900">Konum & Adres</h2>
                            </div>
                            <div className="pl-5 space-y-6">
                                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-start gap-5">
                                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <div className="text-xl font-black text-slate-900 mb-1 uppercase tracking-tight">{job.location_city}, {job.location_district}</div>
                                        {job.address && <div className="text-slate-500 font-medium text-lg mb-4">{job.address}</div>}
                                        {job.latitude && job.longitude && (
                                            <a
                                                href={`https://www.google.com/maps?q=${job.latitude},${job.longitude}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors"
                                            >
                                                <LucideNavigation size={18} />
                                                Haritada Görüntüle
                                                <ChevronRight size={16} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </section>

                        <div className="flex flex-wrap gap-3 pt-12 border-t border-slate-100 pl-5">
                            {['Öne Çıkan', job.work_type, 'Güvenli Ödeme', 'Hızlı İşe Alım'].map(tag => (
                                <span key={tag} className="px-6 py-3 bg-white text-slate-500 text-[12px] font-black uppercase tracking-[0.15em] rounded-2xl border-2 border-slate-100 hover:border-orange-500 hover:text-orange-600 transition-all cursor-default">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Internal Linking: Blog & Kariyer Rehberi */}
                        <div className="bg-orange-50 border border-orange-100 rounded-[2rem] p-8 mt-8">
                            <h3 className="text-xl font-black text-slate-900 tracking-tight mb-3">Kariyer Rehberi</h3>
                            <p className="text-slate-600 font-medium text-sm leading-relaxed mb-4">
                                İş arama sürecinizde size yardımcı olacak blog yazılarımızı keşfedin. Mülakat ipuçları, özgeçmiş hazırlama ve kariyer gelişimi hakkında uzman tavsiyeleri.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <Link href="/blog" className="px-5 py-2.5 bg-orange-600 text-white rounded-xl font-bold text-sm hover:bg-orange-700 transition-all inline-flex items-center gap-2">
                                    Blog Yazıları <ChevronRight size={16} />
                                </Link>
                                <Link href="/sss" className="px-5 py-2.5 bg-white text-slate-700 rounded-xl font-bold text-sm border border-slate-200 hover:border-orange-300 transition-all">
                                    S.S.S
                                </Link>
                            </div>
                        </div>
                    </div>

                    <aside className="w-full lg:w-[420px] space-y-12 lg:sticky lg:top-40">
                        <div className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden group shadow-2xl shadow-slate-900/20">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
                            <div className="relative z-10 space-y-8">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-2">
                                        <h3 className="text-2xl font-[1000] tracking-tighter">İşveren Hakkında</h3>
                                        <div className="flex items-center gap-2 text-orange-400 font-bold text-xs uppercase tracking-widest">
                                            <Globe size={12} /> DOĞRULANMIŞ ŞİRKET
                                        </div>
                                    </div>
                                    <div className="w-16 h-16 rounded-2xl bg-white p-3 flex items-center justify-center">
                                        <img
                                            src={job.company.logo_path}
                                            alt={job.company.name}
                                            className="w-full h-full object-contain"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-slate-400 font-black text-2xl">' + (job.company?.name?.[0] || 'S') + '</div>';
                                            }}
                                        />
                                    </div>
                                </div>
                                <p className="text-slate-300 text-[17px] font-medium leading-relaxed italic">
                                    {job.company.name}, {job.location_city} bölgesinde nitelikli çalışma arkadaşları arıyor.
                                </p>
                            </div>
                        </div>

                        {similarJobs && similarJobs.length > 0 && (
                            <div className="space-y-8 px-2">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-2xl font-[1000] tracking-tighter">Benzer İlanlar</h3>
                                    <Link href={route('jobs.index')} className="text-[#EA580C] text-[13px] font-black uppercase tracking-widest hover:translate-x-1 transition-transform flex items-center gap-1">
                                        TÜMÜ <ChevronRight size={16} />
                                    </Link>
                                </div>
                                <div className="grid gap-6">
                                    {similarJobs.map(simJob => (
                                        <Link key={simJob.id} href={route('jobs.show', simJob.slug)} className="group block bg-white border border-slate-100 rounded-[32px] p-7 hover:shadow-2xl hover:shadow-orange-500/5 transition-all duration-500 hover:-translate-y-1">
                                            <div className="flex items-center gap-6 mb-6">
                                                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center p-3 border border-slate-100 group-hover:bg-orange-50 group-hover:border-orange-100 transition-all">
                                                    <img
                                                        src={simJob.company.logo_path}
                                                        alt={simJob.company.name}
                                                        className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none';
                                                            e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-slate-300 font-black text-xl">' + (simJob.company?.name?.[0] || 'S') + '</div>';
                                                        }}
                                                    />
                                                </div>
                                                <div>
                                                    <h4 className="text-[17px] font-[1000] text-[#0F172A] group-hover:text-[#EA580C] transition-colors line-clamp-1">{simJob.title}</h4>
                                                    <div className="text-[12px] font-bold text-slate-400 mt-1 uppercase tracking-tight">{simJob.work_type} • {simJob.location_city}</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                                <div className="text-[18px] font-[1000] text-slate-900 group-hover:text-[#EA580C] transition-colors">{simJob.hourly_wage}₺ <span className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">/ Saat</span></div>
                                                <div className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-bold rounded-lg uppercase tracking-widest group-hover:bg-orange-50 group-hover:text-orange-500 transition-all">
                                                    İncele
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </aside>
                </div>
            </main>

            <PremiumFooter />
        </div>
    );
}
