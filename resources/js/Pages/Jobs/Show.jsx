import React from 'react';
import { Link } from '@inertiajs/react';
import SEOHead from '@/Components/SEOHead';
import Breadcrumb from '@/Components/Breadcrumb';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import OptimizedImage from '@/Components/OptimizedImage';
import { MapPin, Clock, Banknote, Users, Calendar, Briefcase, AlertCircle, CheckCircle2 } from 'lucide-react';
import { formatRate, getRateLabel, getDisplayRate, getPeriodBadge } from '@/lib/wage';

const cityToSlug = (city) => {
    if (!city) return '';
    return city.toLowerCase()
        .replace(/ı/g, 'i').replace(/İ/g, 'i')
        .replace(/ş/g, 's').replace(/Ş/g, 's')
        .replace(/ç/g, 'c').replace(/Ç/g, 'c')
        .replace(/ğ/g, 'g').replace(/Ğ/g, 'g')
        .replace(/ü/g, 'u').replace(/Ü/g, 'u')
        .replace(/ö/g, 'o').replace(/Ö/g, 'o')
        .replace(/\s+/g, '-');
};

const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
        return new Date(dateStr).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
        return dateStr;
    }
};

const stripHtml = (html) => {
    if (!html) return '';
    return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
};

export default function JobShow({ job, similarJobs = [], isExpired = false, expiredMessage = '' }) {
    if (!job) return null;

    const citySlug = cityToSlug(job.location_city);
    const breadcrumbItems = [
        { name: 'Ana Sayfa', url: '/' },
        { name: 'İş İlanları', url: '/ilanlar' },
        ...(job.location_city ? [{ name: `${job.location_city} İş İlanları`, url: `/${citySlug}-is-ilanlari` }] : []),
        { name: job.title },
    ];

    const descriptionText = stripHtml(job.description).slice(0, 160);
    const wageText = getDisplayRate(job) > 0 ? formatRate(job) : '';
    const locationText = [job.location_district, job.location_city].filter(Boolean).join(', ') || 'Türkiye';

    const metaDescription = `${job.title}${job.location_city ? ` – ${job.location_city}` : ''}${wageText ? `, ${wageText}` : ''}. ${descriptionText}`.slice(0, 160);

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-jakarta antialiased flex flex-col">
            <SEOHead
                title={`${job.title}${job.location_city ? ` – ${job.location_city}` : ''} | Saatlik İş`}
                description={metaDescription}
                canonical={job.detail_url}
                jobPosting={job}
                breadcrumbs={breadcrumbItems}
                ogImage={job.company?.logo_path || '/images/og-default.png'}
            />
            <PremiumNavbar />

            <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 md:px-8 py-6 md:py-10">
                <Breadcrumb items={breadcrumbItems} />

                {isExpired && (
                    <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
                        <AlertCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
                        <div>
                            <p className="font-semibold text-amber-900 text-sm">Bu ilanın süresi dolmuştur</p>
                            {expiredMessage && <p className="text-amber-700 text-sm mt-1">{expiredMessage}</p>}
                        </div>
                    </div>
                )}

                <div className="grid lg:grid-cols-3 gap-6 mt-6">
                    <article className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
                        <header className="pb-5 border-b border-slate-100">
                            <div className="flex items-start gap-4">
                                {job.company?.logo_path && (
                                    <OptimizedImage
                                        src={job.company.logo_path}
                                        alt={`${job.company.name} logosu`}
                                        className="w-16 h-16 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                                        width={64}
                                        height={64}
                                    />
                                )}
                                <div className="flex-1 min-w-0">
                                    <h1 className="text-[22px] md:text-[28px] lg:text-[32px] font-black font-heading text-[#0F172A] leading-tight">
                                        {job.title}
                                    </h1>
                                    {job.company?.name && (
                                        <p className="text-slate-600 font-semibold mt-1">{job.company.name}</p>
                                    )}
                                </div>
                                {job.is_urgent && (
                                    <span className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-full border border-red-200 flex-shrink-0">
                                        ACİL
                                    </span>
                                )}
                            </div>
                        </header>

                        <dl className="grid grid-cols-2 md:grid-cols-3 gap-4 py-5 border-b border-slate-100">
                            {job.location_city && (
                                <div className="flex items-start gap-2">
                                    <MapPin size={18} className="text-orange-500 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <dt className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Konum</dt>
                                        <dd className="text-sm text-slate-900 font-semibold">{locationText}</dd>
                                    </div>
                                </div>
                            )}
                            {getDisplayRate(job) > 0 && (
                                <div className="flex items-start gap-2">
                                    <Banknote size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <dt className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">{getRateLabel(job)}</dt>
                                        <dd className="text-sm text-slate-900 font-semibold">{formatRate(job)}</dd>
                                    </div>
                                </div>
                            )}
                            <div className="flex items-start gap-2">
                                <Briefcase size={18} className="text-blue-500 mt-0.5 flex-shrink-0" />
                                <div>
                                    <dt className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Ücret Tipi</dt>
                                    <dd className="text-sm text-slate-900 font-semibold">{getPeriodBadge(job)}</dd>
                                </div>
                            </div>
                            {(job.start_time || job.end_time) && (
                                <div className="flex items-start gap-2">
                                    <Clock size={18} className="text-purple-500 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <dt className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Saatler</dt>
                                        <dd className="text-sm text-slate-900 font-semibold">
                                            {job.start_time?.slice(0, 5)} - {job.end_time?.slice(0, 5)}
                                        </dd>
                                    </div>
                                </div>
                            )}
                            {job.work_date && (
                                <div className="flex items-start gap-2">
                                    <Calendar size={18} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <dt className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Tarih</dt>
                                        <dd className="text-sm text-slate-900 font-semibold">{job.work_date}</dd>
                                    </div>
                                </div>
                            )}
                            {job.workers_needed > 0 && (
                                <div className="flex items-start gap-2">
                                    <Users size={18} className="text-pink-500 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <dt className="text-[11px] text-slate-500 font-medium uppercase tracking-wide">Kişi Sayısı</dt>
                                        <dd className="text-sm text-slate-900 font-semibold">{job.workers_needed}</dd>
                                    </div>
                                </div>
                            )}
                        </dl>

                        {job.description && (
                            <section className="pt-5">
                                <h2 className="text-lg font-bold text-slate-900 mb-3">İş Tanımı</h2>
                                <div
                                    className="prose prose-slate max-w-none text-slate-700 text-[15px] leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: job.description }}
                                />
                            </section>
                        )}

                        {job.benefits && (
                            <section className="pt-5">
                                <h2 className="text-lg font-bold text-slate-900 mb-3">Yan Haklar</h2>
                                <p className="text-slate-700 text-[15px] leading-relaxed whitespace-pre-line">{job.benefits}</p>
                            </section>
                        )}

                        {!isExpired && (
                            <div className="mt-6 pt-5 border-t border-slate-100">
                                <a
                                    href="/ilanlar"
                                    className="inline-flex items-center gap-2 bg-[#FF5A3C] hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-colors"
                                >
                                    <CheckCircle2 size={18} />
                                    Tüm İlanları İncele
                                </a>
                            </div>
                        )}
                    </article>

                    {similarJobs.length > 0 && (
                        <aside className="space-y-3">
                            <h2 className="text-base font-bold text-slate-900 px-1">Benzer İlanlar</h2>
                            {similarJobs.slice(0, 6).map((sim) => (
                                <Link
                                    key={sim.id}
                                    href={sim.detail_url}
                                    className="block bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:border-orange-300 transition-colors"
                                >
                                    <h3 className="text-sm font-bold text-slate-900 line-clamp-2">{sim.title}</h3>
                                    <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                                        {sim.location_city && (
                                            <span className="flex items-center gap-1">
                                                <MapPin size={12} /> {sim.location_city}
                                            </span>
                                        )}
                                        {getDisplayRate(sim) > 0 && (
                                            <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                                                <Banknote size={12} /> {formatRate(sim)}
                                            </span>
                                        )}
                                    </div>
                                </Link>
                            ))}
                        </aside>
                    )}
                </div>
            </main>

            <PremiumFooter />
        </div>
    );
}
