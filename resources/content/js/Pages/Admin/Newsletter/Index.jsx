import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
    Users, Search, Trash2, Power,
    CheckCircle, XCircle, Mail, Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Index({ subscribers, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('admin.newsletter.index'), { search }, { preserveState: true });
    };

    const handleToggle = (id) => {
        router.post(route('admin.newsletter.toggle', id));
    };

    const handleDelete = (id) => {
        if (confirm('Bu aboneyi tamamen silmek istediğinizden emin misiniz?')) {
            router.delete(route('admin.newsletter.destroy', id));
        }
    };

    return (
        <AdminLayout title="Abone Yönetimi">
            <Head title="Abone Yönetimi - Admin" />

            <div className="max-w-6xl mx-auto space-y-8 pb-20">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
                            <Users size={30} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Abone Yönetimi</h1>
                            <p className="text-slate-500 font-medium text-sm">Bültene kayıtlı tüm e-posta adreslerini yönetin.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSearch} className="flex gap-2 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="E-posta ara..."
                                className="w-full h-12 pl-12 pr-4 bg-slate-50 border-slate-100 rounded-xl focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 font-bold transition-all outline-none"
                            />
                        </div>
                        <button type="submit" className="px-6 h-12 bg-slate-900 text-white rounded-xl font-black text-sm hover:bg-orange-600 transition-all">
                            BUL
                        </button>
                    </form>
                </div>

                {/* Subscribers List */}
                <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50/50">
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Abone</th>
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Durum</th>
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 text-right">İşlemler</th>
                                </tr>
                            </thead>
                            <tbody>
                                {subscribers.data.map((sub, index) => (
                                    <motion.tr
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        key={sub.id}
                                        className="group hover:bg-slate-50/50 transition-colors"
                                    >
                                        <td className="px-8 py-4 border-b border-slate-100">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
                                                    <Mail size={18} />
                                                </div>
                                                <span className="font-bold text-slate-700">{sub.email}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-4 border-b border-slate-100">
                                            {sub.is_active ? (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black border border-emerald-100 uppercase">
                                                    <CheckCircle size={12} /> AKTİF
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-600 rounded-full text-[10px] font-black border border-red-100 uppercase">
                                                    <XCircle size={12} /> PASİF (AYRILDI)
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-8 py-4 border-b border-slate-100 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => handleToggle(sub.id)}
                                                    className={`p-2 rounded-xl border transition-all ${sub.is_active
                                                            ? 'bg-slate-50 border-slate-200 text-slate-400 hover:text-red-500 hover:bg-red-50 hover:border-red-100'
                                                            : 'bg-emerald-50 border-emerald-100 text-emerald-600 hover:bg-emerald-100'
                                                        }`}
                                                    title={sub.is_active ? "Aboneliği Durdur" : "Aboneliği Aktif Et"}
                                                >
                                                    <Power size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(sub.id)}
                                                    className="p-2 bg-slate-50 border border-slate-200 text-slate-400 hover:text-red-600 hover:bg-red-50 hover:border-red-100 rounded-xl transition-all"
                                                    title="Aboneyi Sil"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {subscribers.links.length > 3 && (
                        <div className="p-8 bg-slate-50/50 flex justify-center gap-2">
                            {subscribers.links.map((link, i) => (
                                <button
                                    key={i}
                                    onClick={() => router.get(link.url)}
                                    disabled={!link.url || link.active}
                                    className={`px-4 py-2 rounded-xl text-xs font-black border transition-all ${link.active
                                            ? 'bg-slate-900 border-slate-900 text-white shadow-lg'
                                            : link.url
                                                ? 'bg-white border-slate-200 text-slate-600 hover:border-orange-500 hover:text-orange-600'
                                                : 'bg-transparent border-transparent text-slate-300 pointer-events-none'
                                        }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Info Block */}
                <div className="bg-blue-50 border border-blue-100 rounded-[2rem] p-8 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                        <Users size={20} />
                    </div>
                    <div>
                        <h4 className="font-black text-slate-900 uppercase text-sm mb-1">Nasıl Kullanılır?</h4>
                        <p className="text-slate-600 text-[13px] font-medium leading-relaxed">
                            Aboneliğini iptal eden (Pasif) kullanıcıları, yanlarındaki güç butonuna basarak tekrar **Aktif** hale getirebilirsiniz.
                            Bu işlem kullanıcının tekrar mail almasını sağlar. Bir kullanıcıyı tamamen sistemden çıkarmak için silme butonunu kullanın.
                        </p>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
