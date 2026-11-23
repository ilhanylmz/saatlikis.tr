import React from 'react';
import { Link } from '@inertiajs/react';
import { MapPin } from 'lucide-react';

export default function DistrictLinksSection({ citySlug, cityName, districts = [] }) {
    if (!districts || districts.length === 0 || !citySlug) return null;

    return (
        <div className="p-6 bg-white border-t border-slate-100">
            <h4 className="text-[13px] font-bold text-slate-800 mb-3 flex items-center gap-2">
                <MapPin size={14} className="text-orange-500" />
                {cityName} İlçeleri
            </h4>
            <div className="flex flex-wrap gap-2">
                {districts.slice(0, 20).map((district, idx) => {
                    const districtSlug = typeof district === 'string'
                        ? district.toLowerCase().replace(/\s+/g, '-').replace(/[ıİ]/g, 'i').replace(/[şŞ]/g, 's').replace(/[çÇ]/g, 'c').replace(/[ğĞ]/g, 'g').replace(/[üÜ]/g, 'u').replace(/[öÖ]/g, 'o')
                        : (district?.slug || '');
                    const districtName = typeof district === 'string' ? district : (district?.label || district?.name || '');

                    if (!districtName || !districtSlug) return null;

                    return (
                        <Link
                            key={districtSlug || idx}
                            href={`/${citySlug}-is-ilanlari/${districtSlug}-ilcesi`}
                            className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-semibold text-slate-600 hover:border-orange-200 hover:text-orange-600 hover:bg-orange-50 transition-all"
                        >
                            {districtName}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
