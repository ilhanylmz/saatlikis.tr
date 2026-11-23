import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
    Plus, Send, Mail, Trash2, Edit, CheckCircle,
    Clock, AlertTriangle, Eye, ArrowRight, BarChart2,
    Copy, RotateCcw
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Index({ campaigns }) {
    const handleDuplicate = (id) => {
        router.post(route('admin.campaigns.duplicate', id));
    };

    const handleReset = (id) => {
        if (confirm('Bu kampanyayı tekrar gönderilebilir hale getirmek ve istatistikleri sıfırlamak istiyor musunuz?')) {
            router.post(route('admin.campaigns.reset', id));
        }
    };

    const handleDelete = (id) => {
        if (confirm('Bu kampanyayı silmek istediğinizden emin misiniz?')) {
            router.delete(route('admin.campaigns.destroy', id));
        }
    };

    const handleSend = (id) => {
        if (confirm('TÜM ABONELERE bu kampanyayı göndermek istediğinizden emin misiniz? Bu işlem geri alınamaz.')) {
            router.post(route('admin.campaigns.send', id));
        }
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'completed': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'sending': return 'bg-blue-50 text-blue-600 border-blue-100 animate-pulse';
            case 'failed': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-slate-50 text-slate-500 border-slate-100';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed': return <CheckCircle size={14} />;
            case 'sending': return <Clock size={14} />;
            case 'failed': return <AlertTriangle size={14} />;
            default: return <Eye size={14} />;
        }
    };

    return (
        <AdminLayout title="Kampanyalar">
            <Head title="Kampanya Yönetimi - Admin" />

            <div className="space-y-8 max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Kampanyalar</h1>
                        <p className="text-slate-500 font-medium">Abonelerinize özel duyurular ve kampanyalar gönderin.</p>
                    </div>
                    <Link
                        href={route('admin.campaigns.create')}
                        className="flex items-center justify-center gap-2 px-6 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-xl shadow-slate-900/20 hover:bg-orange-600 transition-all group active:scale-95"
                    >
                        <Plus size={20} />
                        YENİ KAMPANYA OLUŞTUR
                    </Link>
                </div>

                {/* Campaigns List */}
                <div className="grid gap-6">
                    {campaigns.length > 0 ? (
                        campaigns.map((campaign, index) => (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={campaign.id}
                                className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-all group overflow-hidden relative"
                            >
                                <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
                                    {/* Status Badge & Icon */}
                                    <div className="flex flex-col items-center gap-3">
                                        <div className={`w-16 h-16 rounded-3xl flex items-center justify-center text-2xl shadow-inner ${getStatusStyle(campaign.status)}`}>
                                            <Mail />
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border flex items-center gap-1.5 ${getStatusStyle(campaign.status)}`}>
                                            {getStatusIcon(campaign.status)}
                                            {campaign.status === 'draft' ? 'TASLAK' : campaign.status.toUpperCase()}
                                        </span>
                                    </div>

                                    {/* Content Info */}
                                    <div className="flex-1 space-y-2 text-center lg:text-left">
                                        <h3 className="text-2xl font-black text-slate-900 tracking-tight group-hover:text-orange-600 transition-colors uppercase">
                                            {campaign.title}
                                        </h3>
                                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-slate-400 font-medium text-sm">
                                            <span className="flex items-center gap-1.5">
                                                <Eye size={16} /> {campaign.subject}
                                            </span>
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                                            <span>{new Date(campaign.updated_at).toLocaleDateString('tr-TR')}</span>
                                        </div>
                                    </div>

                                    {/* Stats (if not draft) */}
                                    {campaign.status !== 'draft' && (
                                        <div className="flex items-center gap-8 px-8 py-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <div className="text-center">
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Gönderilen</p>
                                                <p className="text-xl font-black text-slate-900 leading-none">{campaign.total_sent}</p>
                                            </div>
                                            <div className="w-px h-8 bg-slate-200" />
                                            <div className="text-center">
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Port</p>
                                                <p className="text-xl font-black text-emerald-600 leading-none">8443</p>
                                            </div>
                                        </div>
                                    )}

                                    {/* Actions */}
                                    <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto mt-4 lg:mt-0">
                                        <button
                                            onClick={() => handleDuplicate(campaign.id)}
                                            className="p-3 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 font-bold text-xs"
                                            title="Kopyala"
                                        >
                                            <Copy size={16} />
                                        </button>

                                        {campaign.status === 'completed' && (
                                            <button
                                                onClick={() => handleReset(campaign.id)}
                                                className="p-3 rounded-xl border border-blue-100 text-blue-500 hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 font-bold text-xs"
                                                title="Sıfırla ve Tekrar Gönder"
                                            >
                                                <RotateCcw size={16} />
                                            </button>
                                        )}

                                        {campaign.status === 'draft' && (
                                            <>
                                                <Link
                                                    href={route('admin.campaigns.edit', campaign.id)}
                                                    className="p-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 font-bold text-xs px-5"
                                                >
                                                    <Edit size={16} /> Düzenle
                                                </Link>
                                                <button
                                                    onClick={() => handleSend(campaign.id)}
                                                    className="p-3 bg-slate-900 text-white rounded-xl font-black shadow-lg shadow-slate-900/10 hover:bg-orange-600 transition-all flex items-center justify-center gap-2 text-xs px-5"
                                                >
                                                    <Send size={16} /> Yayınla
                                                </button>
                                            </>
                                        )}

                                        <button
                                            onClick={() => handleDelete(campaign.id)}
                                            className="p-3 rounded-xl border border-red-50 text-red-400 hover:bg-red-50 transition-colors flex items-center justify-center active:scale-95"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="bg-white border-2 border-dashed border-slate-200 rounded-[3rem] p-20 text-center space-y-4">
                            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto text-slate-300">
                                <Mail size={40} />
                            </div>
                            <h2 className="text-2xl font-black text-slate-900">Henüz kampanya yok</h2>
                            <p className="text-slate-400 max-w-xs mx-auto font-medium">
                                Hemen ilk kampanyanızı oluşturun ve takipçilerinize ulaşın.
                            </p>
                            <Link
                                href={route('admin.campaigns.create')}
                                className="inline-flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-2xl font-black mt-4 hover:bg-orange-600 transition-all"
                            >
                                <Plus size={20} /> Başla
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
