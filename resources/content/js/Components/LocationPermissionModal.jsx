import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const LocationPermissionModal = ({ isOpen, onClose, onAllow }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[10000]"
                    />

                    {/* Modal - Positioned below navbar */}
                    <div className="fixed inset-0 z-[10001] flex items-start sm:items-center justify-center pt-24 sm:pt-0 p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors z-10"
                            >
                                <X size={24} strokeWidth={2} />
                            </button>

                            {/* Content */}
                            <div className="px-6 sm:px-10 py-10 text-center">
                                {/* Illustration - Simple and clean like the reference */}
                                <div className="flex justify-center mb-8">
                                    <div className="relative w-48 sm:w-56 h-32 sm:h-36">
                                        {/* Browser window - simple outline */}
                                        <div className="absolute inset-0 bg-white rounded-2xl border-3 border-slate-300 overflow-hidden">
                                            {/* Browser dots */}
                                            <div className="absolute top-3 right-3 flex gap-1.5">
                                                <div className="w-2 h-2 rounded-full bg-slate-400" />
                                                <div className="w-2 h-2 rounded-full bg-slate-400" />
                                                <div className="w-2 h-2 rounded-full bg-slate-400" />
                                            </div>
                                            
                                            {/* Map background - light orange with simple grid */}
                                            <div className="absolute inset-0 mt-10 bg-orange-50">
                                                {/* Simple grid lines */}
                                                <div className="absolute inset-0">
                                                    <div className="absolute top-1/3 left-0 right-0 h-px bg-orange-200" />
                                                    <div className="absolute top-2/3 left-0 right-0 h-px bg-orange-200" />
                                                    <div className="absolute left-1/3 top-0 bottom-0 w-px bg-orange-200" />
                                                    <div className="absolute left-2/3 top-0 bottom-0 w-px bg-orange-200" />
                                                </div>
                                                
                                                {/* Simple roads - dashed lines */}
                                                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                                                    <line x1="20%" y1="40%" x2="50%" y2="40%" stroke="#f97316" strokeWidth="2" strokeDasharray="4 4" />
                                                    <line x1="50%" y1="40%" x2="50%" y2="70%" stroke="#f97316" strokeWidth="2" strokeDasharray="4 4" />
                                                    <circle cx="50%" cy="70%" r="3" fill="#1f2937" />
                                                </svg>
                                                
                                                {/* Lock icon - centered, simple, orange theme */}
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-xl">
                                                        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Title */}
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3">
                                    Konum iznini açmalısın
                                </h2>
                                
                                {/* Description */}
                                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 font-medium px-2">
                                    Yakınındaki ilanları görebilmek için konum izni gerekiyor, hemen konum izni ver.
                                </p>

                                {/* Steps - Responsive grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                    {/* Step 1 */}
                                    <div className="bg-slate-50 rounded-2xl p-5">
                                        <div className="text-sm font-bold text-slate-500 mb-3">1. Kilit ikonuna tıkla.</div>
                                        <div className="bg-white rounded-xl p-3 border-2 border-slate-200 flex items-center gap-2.5 min-w-0">
                                            <svg className="w-5 h-5 text-slate-500 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                                            </svg>
                                            <span className="text-sm text-slate-700 font-semibold overflow-hidden text-ellipsis whitespace-nowrap">saatlikis.tr</span>
                                        </div>
                                    </div>

                                    {/* Step 2 */}
                                    <div className="bg-slate-50 rounded-2xl p-5">
                                        <div className="text-sm font-bold text-slate-500 mb-3">2. Konum izni ver.</div>
                                        <div className="bg-white rounded-xl p-3 border-2 border-slate-200 flex items-center gap-2.5">
                                            <svg className="w-5 h-5 text-slate-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <circle cx="12" cy="10" r="3" />
                                            </svg>
                                            <span className="text-sm text-slate-700 font-semibold">Konum</span>
                                            <button className="px-3 py-1.5 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-black rounded-lg whitespace-nowrap shrink-0 ml-auto">
                                                İzin Ver
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default LocationPermissionModal;
