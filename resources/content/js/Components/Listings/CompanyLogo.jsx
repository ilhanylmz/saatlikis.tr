import React from 'react';
import { Briefcase, Code, Utensils, HardHat, GraduationCap, HeartPulse, Navigation, ShoppingBag, Zap } from 'lucide-react';
import { cn } from "@/lib/utils";
import OptimizedImage from '@/Components/OptimizedImage';

const CompanyLogo = ({ company, className, category, categoryName }) => {
    if (company?.logo_path) {
        return (
            <div className={cn("bg-white flex items-center justify-center overflow-hidden shrink-0", className)}>
                <OptimizedImage
                    src={company.logo_path}
                    alt={company.name}
                    className="w-full h-full object-contain p-2"
                />
            </div>
        );
    }

    const getCategoryIcon = (cat, name) => {
        const c = cat?.toLowerCase() || '';
        const n = name?.toLowerCase() || '';
        if (c === 'tech' || c === 'software' || n.includes('teknoloji') || n.includes('yazılım')) return <Code size={24} />;
        if (c === 'restaurant' || c === 'food' || n.includes('restoran') || n.includes('gıda') || n.includes('mutfak') || n.includes('cafe')) return <Utensils size={24} />;
        if (c === 'construction' || n.includes('inşaat') || n.includes('yapı')) return <HardHat size={24} />;
        if (c === 'education') return <GraduationCap size={24} />;
        if (c === 'healthcare' || c === 'health') return <HeartPulse size={24} />;
        if (c === 'delivery' || c === 'warehouse' || c === 'logistics' || n.includes('lojistik') || n.includes('kurye') || n.includes('depo') || n.includes('dağıtım')) return <Navigation size={24} />;
        if (c === 'retail' || c === 'sales' || c === 'marketing' || n.includes('mağaza') || n.includes('satış') || n.includes('market')) return <ShoppingBag size={24} />;
        if (c === 'event') return <Zap size={24} />;
        return <Briefcase size={24} />;
    };

    return (
        <div className={cn("bg-slate-50 flex items-center justify-center shrink-0 overflow-hidden text-slate-400 group-hover:text-orange-500 transition-colors border border-slate-100", className)}>
            {getCategoryIcon(category, categoryName)}
        </div>
    );
};

export default CompanyLogo;
