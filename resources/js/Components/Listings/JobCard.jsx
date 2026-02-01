import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { cn } from "@/lib/utils";
import { calculateDistance } from '@/lib/geo';
import { MapPin, Star } from 'lucide-react';
import CompanyLogo from './CompanyLogo';

const JobCard = ({ job, isActive, onClick, userLocation, locationError }) => {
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

export default JobCard;
