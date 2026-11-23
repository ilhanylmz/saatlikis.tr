import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { cn } from "@/lib/utils";

const Pagination = ({ links, className }) => {
    if (!links || links.length <= 3) return null;

    return (
        <div className={cn("flex items-center justify-center gap-1.5 py-4 px-4 bg-white", className)}>
            {links.map((link, i) => {
                const isPrev = link.label.includes('Önceki') || link.label.includes('&laquo;');
                const isNext = link.label.includes('Sonraki') || link.label.includes('&raquo;');

                if (link.url === null && !isPrev && !isNext && link.label !== '...') return null;

                if (link.label === '...') {
                    return (
                        <span key={i} className="w-9 h-9 flex items-center justify-center text-slate-300 text-xs font-black">
                            •••
                        </span>
                    );
                }

                const label = isPrev ? <ChevronLeft size={16} strokeWidth={3} /> : (isNext ? <ChevronRight size={16} strokeWidth={3} /> : link.label);

                return (
                    <Link
                        key={i}
                        href={link.url || '#'}
                        preserveScroll
                        className={cn(
                            "w-9 h-9 flex items-center justify-center rounded-xl text-xs font-black transition-all border-2",
                            link.active
                                ? "bg-orange-600 border-orange-600 text-white shadow-lg shadow-orange-600/20 scale-110 z-10"
                                : "bg-white border-slate-100 text-slate-500 hover:border-orange-200 hover:text-orange-600 hover:scale-105",
                            !link.url && "opacity-20 cursor-not-allowed pointer-events-none border-slate-50"
                        )}
                    >
                        {label}
                    </Link>
                );
            })}
        </div>
    );
};

export default Pagination;
