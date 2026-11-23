import React from 'react';
import { Link } from '@inertiajs/react';
import { AlertTriangle, ArrowRight, MapPin, Clock } from 'lucide-react';

export default function ExpiredJobBanner({ expiredMessage, similarJobs = [] }) {
    return (
        <div className="space-y-6">
            {/* Uyarı Banner */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0">
                    <AlertTriangle size={20} className="text-amber-600" />
                </div>
                <div>
                    <h3 className="font-bold text-amber-900 text-[15px]">
                        {expiredMessage || 'Bu ilanın süresi dolmuştur'}
                    </h3>
                    <p className="text-amber-700 text-[13px] mt-1">
                        Bu ilan artık aktif değil. Aşağıdaki benzer ilanları inceleyebilirsiniz.
                    </p>
                </div>
            </div>

            {/* Benzer İlanlar */}
            {similarJobs.length > 0 && (
                <div className="bg-white border border-slate-100 rounded-2xl p-5">
                    <h4 className="font-bold text-slate-900 text-[14px] mb-4 flex items-center gap-2">
                        <Clock size={16} className="text-orange-500" />
                        Benzer Aktif İlanlar
                    </h4>
                    <div className="space-y-3">
                        {similarJobs.map((job, idx) => (
                            <Link
                                key={job.id || idx}
                                href={job.url || `/ilanlar?selected=${job.id}`}
                                className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                            >
                                <div className="min-w-0">
                                    <p className="font-semibold text-[13px] text-slate-900 truncate group-hover:text-orange-600 transition-colors">
                                        {job.title}
                                    </p>
                                    <p className="text-[12px] text-slate-500 flex items-center gap-1 mt-0.5">
                                        <MapPin size={11} />
                                        {job.company?.name || job.company} — {job.location_city || job.city}
                                    </p>
                                </div>
                                <ArrowRight size={14} className="text-slate-300 group-hover:text-orange-500 transition-colors shrink-0" />
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
