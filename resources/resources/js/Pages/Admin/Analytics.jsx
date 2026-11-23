import React, { useState, useEffect } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { ArrowUpRight, Search, FileText, Filter, Eye } from 'lucide-react';

export default function Analytics({ auth, events, filters }) {
    const { data, setData, get, processing } = useForm({
        search: filters?.search || '',
        type: filters?.type || 'all',
        date: filters?.date || 'all'
    });

    const [autoRefresh, setAutoRefresh] = useState(false);

    useEffect(() => {
        let interval;
        if (autoRefresh) {
            interval = setInterval(() => {
                get(route('admin.analytics'), { preserveState: true, preserveScroll: true });
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [autoRefresh]);

    const handleSearch = (e) => {
        e.preventDefault();
        get(route('admin.analytics'), { preserveState: true });
    };

    const handleFilterChange = (key, value) => {
        setData(key, value);
        const newData = { ...data, [key]: value };
        router.get(route('admin.analytics'), newData, { preserveState: true, preserveScroll: true });
    };

    const getEventIcon = (type) => {
        switch (type) {
            case 'click': return <ArrowUpRight className="w-4 h-4" />;
            case 'search': return <Search className="w-4 h-4" />;
            default: return <Eye className="w-4 h-4" />;
        }
    };

    const getEventColor = (type) => {
        switch (type) {
            case 'click': return 'bg-blue-100 text-blue-700';
            case 'search': return 'bg-orange-100 text-orange-700';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getEventLabel = (event) => {
        if (event.event_type === 'click') return `"${event.element_text}" tıklandı`;
        if (event.event_type === 'search') return `"${event.search_term}" arandı`;
        return 'Sayfa görüntülendi';
    };

    return (
        <AdminLayout user={auth.user} title="Tüm Etkileşimler">
            <Head title="Tüm Etkileşimler" />

            <div className="space-y-6">
                {/* Filters */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                            <Filter className="w-6 h-6 text-orange-600" />
                            Filtreler
                        </h2>
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-slate-600">Otomatik Yenile</span>
                            <button
                                onClick={() => setAutoRefresh(!autoRefresh)}
                                className={`w-12 h-6 rounded-full p-1 transition-colors ${autoRefresh ? 'bg-orange-500' : 'bg-slate-300'}`}
                            >
                                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${autoRefresh ? 'translate-x-6' : 'translate-x-0'}`} />
                            </button>
                        </div>
                    </div>
                    
                    <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-2">
                            <input
                                type="text"
                                placeholder="Ara... (sayfa, IP, metin)"
                                value={data.search}
                                onChange={(e) => setData('search', e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base font-medium focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                            />
                        </div>
                        <div>
                            <select
                                value={data.type}
                                onChange={(e) => handleFilterChange('type', e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base font-medium focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                            >
                                <option value="all">Tüm Tipler</option>
                                <option value="page_view">Sayfa Görüntüleme</option>
                                <option value="click">Tıklama</option>
                                <option value="search">Arama</option>
                            </select>
                        </div>
                        <div>
                            <select
                                value={data.date}
                                onChange={(e) => handleFilterChange('date', e.target.value)}
                                className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base font-medium focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                            >
                                <option value="all">Tüm Zamanlar</option>
                                <option value="today">Bugün</option>
                                <option value="week">Bu Hafta</option>
                                <option value="month">Bu Ay</option>
                            </select>
                        </div>
                        <div className="md:col-span-4 flex justify-end gap-3">
                            <button
                                type="submit"
                                className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-bold"
                            >
                                Filtrele
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setData({ search: '', type: 'all', date: 'all' });
                                    router.get(route('admin.analytics'));
                                }}
                                className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-3 rounded-lg font-bold"
                            >
                                Temizle
                            </button>
                        </div>
                    </form>
                </div>

                {/* Events Table */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                    <div className="p-8 border-b border-slate-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-2xl font-black text-slate-900">Tüm Etkileşimler</h2>
                                <p className="text-slate-600 mt-1">Toplam {events?.total || 0} kayıt</p>
                            </div>
                            <span className="px-4 py-2 rounded-lg bg-green-100 text-green-700 font-bold">Canlı Veri</span>
                        </div>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50 border-b-2 border-slate-200">
                                <tr>
                                    <th className="text-left p-4 text-sm font-black text-slate-700">Tip</th>
                                    <th className="text-left p-4 text-sm font-black text-slate-700">Etkinlik</th>
                                    <th className="text-left p-4 text-sm font-black text-slate-700">Sayfa</th>
                                    <th className="text-left p-4 text-sm font-black text-slate-700">IP</th>
                                    <th className="text-left p-4 text-sm font-black text-slate-700">Tarih</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {events?.data?.map((event, i) => (
                                    <tr key={event.id} className="hover:bg-slate-50">
                                        <td className="p-4">
                                            <span className={`${getEventColor(event.event_type)} px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-2 w-fit`}>
                                                {getEventIcon(event.event_type)}
                                                {event.event_type}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <p className="font-bold text-slate-900">
                                                {getEventLabel(event)}
                                            </p>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm text-slate-600 font-mono">
                                                {event.page_path}
                                            </p>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm text-slate-500 font-mono">
                                                {event.ip_address}
                                            </p>
                                        </td>
                                        <td className="p-4">
                                            <p className="text-sm font-bold text-slate-900">
                                                {new Date(event.created_at).toLocaleString('tr-TR', {
                                                    day: '2-digit',
                                                    month: '2-digit',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </p>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {events?.last_page > 1 && (
                        <div className="border-t border-slate-200 p-6 flex items-center justify-between">
                            <p className="text-sm font-bold text-slate-600">
                                Sayfa {events.current_page} / {events.last_page}
                            </p>
                            <div className="flex gap-2">
                                {events.links?.map((link, i) => (
                                    <a
                                        key={i}
                                        href={link.url}
                                        className={`px-4 py-2 rounded-lg font-bold transition-colors ${link.active
                                            ? 'bg-orange-600 text-white'
                                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                            } ${!link.url && 'opacity-50 cursor-not-allowed'}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {(!events?.data || events.data.length === 0) && (
                        <div className="p-12 text-center">
                            <p className="text-slate-400 text-lg">Henüz etkileşim kaydedilmedi.</p>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
