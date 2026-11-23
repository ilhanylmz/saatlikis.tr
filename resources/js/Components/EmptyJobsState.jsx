import React from 'react';
import { Link } from '@inertiajs/react';
import { Search, MapPin, Briefcase, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EmptyJobsState({ filters, suggestions = [] }) {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-12">
            {/* Empty State Icon */}
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-8"
            >
                <div className="relative">
                    <div className="w-32 h-32 bg-gradient-to-br from-orange-100 to-orange-50 rounded-full flex items-center justify-center">
                        <Search size={48} className="text-orange-400" strokeWidth={1.5} />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-orange-100">
                        <Briefcase size={20} className="text-orange-500" />
                    </div>
                </div>
            </motion.div>

            {/* Message */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center max-w-md mb-8"
            >
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    Aradığınız kriterlerde ilan bulunamadı
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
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
            </motion.div>

            {/* Suggestions */}
            {suggestions.length > 0 && (
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="w-full max-w-6xl"
                >
                    {suggestions.map((suggestion, idx) => (
                        <div key={idx} className="mb-12">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full">
                                    <MapPin size={16} className="text-orange-600" />
                                    <span className="text-sm font-bold text-orange-600">
                                        {suggestion.type === 'same_city' ? 'Aynı Şehir' : 
                                         suggestion.type === 'nearby_cities' ? 'Yakın Şehirler' : 
                                         'Önerilen İlanlar'}
                                    </span>
                                </div>
                            </div>
                            
                            <h4 className="text-xl font-bold text-slate-900 mb-2">
                                {suggestion.title}
                            </h4>
                            <p className="text-slate-600 text-sm mb-6">
                                {suggestion.description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {suggestion.jobs.map((job) => (
                                    <Link
                                        key={job.id}
                                        href={`/ilanlar?selected=${job.id}`}
                                        className="group p-5 bg-white border border-slate-200 rounded-2xl hover:border-orange-300 hover:shadow-lg transition-all"
                                    >
                                        <div className="flex items-start gap-3 mb-3">
                                            {job.company?.logo_path ? (
                                                <img
                                                    src={job.company.logo_path}
                                                    alt={job.company.name}
                                                    className="w-12 h-12 rounded-lg object-contain bg-slate-50"
                                                />
                                            ) : (
                                                <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center">
                                                    <Briefcase size={20} className="text-slate-400" />
                                                </div>
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <h5 className="font-bold text-slate-900 text-sm mb-1 line-clamp-1 group-hover:text-orange-600 transition-colors">
                                                    {job.title}
                                                </h5>
                                                <p className="text-xs text-slate-600 line-clamp-1">
                                                    {job.company?.name}
                                                </p>
                                            </div>
                                        </div>
                                        
                                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                                            <MapPin size={12} />
                                            <span className="line-clamp-1">
                                                {[job.location_district, job.location_city].filter(Boolean).join(', ')}
                                            </span>
                                        </div>

                                        {job.hourly_wage && (
                                            <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold">
                                                ₺{job.hourly_wage}/saat
                                            </div>
                                        )}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </motion.div>
            )}

            {/* Actions */}
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-3 justify-center mt-8"
            >
                <Link
                    href="/ilanlar"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-colors"
                >
                    Tüm İlanları Gör
                    <ArrowRight size={16} />
                </Link>
                
                {filters.city && (
                    <Link
                        href={`/ilanlar?city=${filters.city}`}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-bold hover:border-orange-300 hover:text-orange-600 transition-colors"
                    >
                        <MapPin size={16} />
                        {filters.city} İlanları
                    </Link>
                )}
            </motion.div>
        </div>
    );
}
