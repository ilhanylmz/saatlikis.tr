import React from 'react';
import { Link } from '@inertiajs/react';
import { Briefcase, MapPin, ArrowRight } from 'lucide-react';

export default function RelatedJobsSection({ jobs = [], title = 'Benzer İlanlar' }) {
    if (!jobs || jobs.length === 0) return null;

    return (
        <div className="p-6 bg-white border-t border-slate-100">
            <h4 className="text-[13px] font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Briefcase size={14} className="text-orange-500" />
                {title}
            </h4>
            <div className="space-y-2">
                {jobs.slice(0, 6).map((job, idx) => {
                    const brandSlug = (job.company?.name || job.employer_name || 'firma')
                        .toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || 'firma';
                    const titleSlug = (job.title || 'ilan')
                        .toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') || 'ilan';
                    const href = job.url || `/ilanlar/${brandSlug}/${titleSlug}-${job.id}`;

                    return (
                        <Link
                            key={job.id || idx}
                            href={href}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                        >
                            <div className="min-w-0 flex-1">
                                <p className="font-semibold text-[13px] text-slate-900 truncate group-hover:text-orange-600 transition-colors">
                                    {job.title}
                                </p>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-[11px] text-slate-500 truncate">
                                        {job.company?.name || job.employer_name}
                                    </span>
                                    {(job.location_city || job.city_name) && (
                                        <span className="text-[11px] text-slate-400 flex items-center gap-0.5">
                                            <MapPin size={10} />
                                            {job.location_city || job.city_name}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <ArrowRight size={14} className="text-slate-300 group-hover:text-orange-500 transition-colors shrink-0 ml-2" />
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
