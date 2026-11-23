import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, CheckCircle2 } from 'lucide-react';
import { cn } from "@/lib/utils";

const FilterDropdown = ({ label, icon: Icon = ChevronDown, options = [], value, onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const normalizeTr = (str) => (str || '').toLowerCase().replace(/İ/g, 'i').replace(/I/g, 'ı').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c');

    const filteredOptions = options.filter(opt => {
        // Null/undefined kontrolü
        if (!opt || !opt.label) return false;
        return normalizeTr(opt.label).includes(normalizeTr(searchTerm));
    });

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "group flex items-center gap-3 px-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-[13px] font-bold tracking-tight transition-all duration-300 outline-none hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/[0.03]",
                    value ? "border-orange-500 bg-orange-50/30 text-orange-600 ring-2 ring-orange-500/5" : "text-slate-600"
                )}
            >
                <div className="flex flex-col items-start leading-none gap-0.5">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-orange-400 transition-colors uppercase">
                        {label}
                    </span>
                    <span className="truncate max-w-[110px] text-slate-900 group-hover:text-orange-600 transition-colors">
                        {options.find(opt => opt.value === value)?.label || 'Belirtilmedi'}
                    </span>
                </div>
                <div className={cn(
                    "w-6 h-6 rounded-lg flex items-center justify-center transition-all",
                    isOpen ? "bg-orange-600 text-white rotate-180" : "bg-slate-50 text-slate-400 group-hover:bg-orange-50 group-hover:text-orange-400"
                )}>
                    <ChevronDown size={14} strokeWidth={3} />
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[110]"
                            onClick={() => { setIsOpen(false); setSearchTerm(''); }}
                        />
                        <motion.div
                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 15, scale: 0.95 }}
                            transition={{ type: "spring", damping: 20, stiffness: 300 }}
                            className="absolute top-full left-0 mt-3 w-80 bg-white/95 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border border-white/60 z-[111] overflow-hidden"
                        >
                            <div className="p-4">
                                {/* Dropdown Header with Search */}
                                <div className="px-2 mb-4">
                                    <div className="flex items-center justify-between mb-4 px-2">
                                        <h4 className="text-[11px] font-[1000] text-slate-400 uppercase tracking-[0.2em]">{label}</h4>
                                        <button
                                            onClick={() => { onChange(''); setIsOpen(false); setSearchTerm(''); }}
                                            className="text-[10px] font-black text-orange-600 hover:underline uppercase tracking-wider"
                                        >
                                            Sıfırla
                                        </button>
                                    </div>

                                    {options.length > 8 && (
                                        <div className="relative group/search">
                                            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within/search:text-orange-500 transition-colors" />
                                            <input
                                                autoFocus
                                                type="text"
                                                placeholder="İçinde ara..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-orange-500/5 focus:border-orange-500/30 transition-all outline-none"
                                            />
                                        </div>
                                    )}
                                </div>

                                <div className="max-h-72 overflow-y-auto custom-scrollbar overscroll-contain space-y-1.5 px-2 pb-2" style={{ WebkitOverflowScrolling: 'touch' }}>
                                    {filteredOptions.length > 0 ? filteredOptions.map((opt) => {
                                        const isDisabled = opt.disabled || false;
                                        const hasJobs = opt.hasJobs !== undefined ? opt.hasJobs : true;
                                        
                                        return (
                                            <motion.button
                                                whileHover={!isDisabled ? { x: 4 } : {}}
                                                whileTap={!isDisabled ? { scale: 0.98 } : {}}
                                                key={opt.value}
                                                onClick={() => { 
                                                    if (!isDisabled) {
                                                        onChange(opt.value); 
                                                        setIsOpen(false); 
                                                        setSearchTerm(''); 
                                                    }
                                                }}
                                                disabled={isDisabled}
                                                className={cn(
                                                    "w-full text-left px-4 py-3.5 text-sm transition-all rounded-[1.25rem] flex items-center justify-between group/item",
                                                    isDisabled && "opacity-40 cursor-not-allowed",
                                                    value === opt.value
                                                        ? "bg-orange-600 text-white font-[1000] shadow-lg shadow-orange-600/20"
                                                        : isDisabled 
                                                            ? "text-slate-400 font-bold"
                                                            : "text-slate-700 hover:bg-orange-50 hover:text-orange-600 font-bold"
                                                )}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={cn(
                                                        "w-2 h-2 rounded-full transition-all duration-500",
                                                        value === opt.value 
                                                            ? "bg-white scale-100" 
                                                            : isDisabled
                                                                ? "bg-slate-200 scale-50"
                                                                : "bg-slate-200 group-hover/item:bg-orange-400 scale-50 group-hover/item:scale-100"
                                                    )} />
                                                    <span className="truncate">
                                                        {opt.label}
                                                        {isDisabled && <span className="ml-2 text-[10px] opacity-60">(İlan Yok)</span>}
                                                    </span>
                                                </div>
                                                {value === opt.value && (
                                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                        <CheckCircle2 size={16} strokeWidth={3} />
                                                    </motion.div>
                                                )}
                                            </motion.button>
                                        );
                                    }) : (
                                        <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                                            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center">
                                                <Search size={20} className="text-slate-300" />
                                            </div>
                                            <p className="text-slate-400 text-[11px] font-black uppercase tracking-widest">Sonuç Bulunamadı</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Bottom Indicator */}
                            <div className="h-2 bg-gradient-to-t from-slate-50/50 to-transparent pointer-events-none" />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default FilterDropdown;
