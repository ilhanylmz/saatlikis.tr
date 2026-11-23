import React from 'react';
import { Head } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import SEOHead from '@/Components/SEOHead';
import { motion } from 'framer-motion';
import { FileText, Shield, Lock, ChevronRight } from 'lucide-react';

export default function LegalPage({ pageData }) {
    return (
        <div className="min-h-screen bg-slate-50/50 font-jakarta">
            <SEOHead
                title={`${pageData.title} | Yasal Bilgiler - Saatlik İş`}
                description={`${pageData.title} - İŞBULSAM Yazılım ve İnsan Kaynakları Limited Şirketi yasal bilgilendirme sayfası.`}
                canonical={`/kullanim-kosullari`}
                noIndex={true}
            />

            <PremiumNavbar />

            <main className="pt-32 pb-20">
                <div className="max-w-4xl mx-auto px-6">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">
                        <span>Kurumsal</span>
                        <ChevronRight size={10} />
                        <span className="text-orange-600">{pageData.title}</span>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-[3rem] p-10 md:p-16 border border-slate-200 shadow-xl shadow-slate-900/5 relative overflow-hidden"
                    >
                        {/* Decor */}
                        <div className="absolute top-0 right-0 p-16 opacity-[0.03] pointer-events-none">
                            <FileText size={200} />
                        </div>

                        <div className="relative z-10 space-y-10">
                            <div className="space-y-4">
                                <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-tight">
                                    {pageData.title}
                                </h1>
                                <div className="h-1.5 w-20 bg-orange-500 rounded-full" />
                            </div>

                            <div
                                className="prose prose-slate prose-lg max-w-none prose-headings:font-black prose-headings:tracking-tight prose-p:font-medium prose-p:text-slate-600 prose-p:leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: pageData.body.replace(/\n/g, '<br/>') }}
                            />

                            <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400">
                                        <Shield size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Son Güncelleme</p>
                                        <p className="font-bold text-slate-900">29 Ocak 2024</p>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <button className="px-6 py-2.5 bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-xl font-bold text-sm transition-all">
                                        Yazdır
                                    </button>
                                    <button className="px-6 py-2.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-xl font-bold text-sm transition-all flex items-center gap-2">
                                        <Lock size={16} /> PDF İndir
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>

            <PremiumFooter />
        </div>
    );
}
