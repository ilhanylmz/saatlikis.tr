import React, { useState, useEffect } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Input } from "@/Components/ui/input";
import { Button } from "@/Components/ui/button";
import { ArrowUpRight, Search, FileText, Filter, Download } from 'lucide-react';

export default function Analytics({ auth, events, filters }) {
    const { data, setData, get, processing } = useForm({
        search: filters?.search || '',
        type: filters?.type || 'all',
        date: filters?.date || 'all'
    });

    const [autoRefresh, setAutoRefresh] = useState(false);

    // Auto refresh logic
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
        // We need to trigger the get request with the new data immediately for better UX
        // However, since setData is async, we use a timeout or just pass the integrated object
        const newData = { ...data, [key]: value };
        router.get(route('admin.analytics'), newData, { preserveState: true, preserveScroll: true });
    };

    const getEventIcon = (type) => {
        switch (type) {
            case 'click': return <ArrowUpRight className="w-4 h-4" />;
            case 'search': return <Search className="w-4 h-4" />;
            default: return <FileText className="w-4 h-4" />;
        }
    };

    const getEventColor = (type) => {
        switch (type) {
            case 'click': return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'search': return 'bg-orange-50 text-orange-700 border-orange-200';
            default: return 'bg-slate-50 text-slate-700 border-slate-200';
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
                <Card className="border-slate-200 shadow-sm">
                    <CardHeader className="pb-3 border-b border-slate-100">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Filter className="w-5 h-5 text-orange-600" />
                                Detaylı Filtreleme
                            </CardTitle>
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-medium text-slate-500">Otomatik Yenile</span>
                                <button
                                    onClick={() => setAutoRefresh(!autoRefresh)}
                                    className={`w-10 h-6 rounded-full p-1 transition-colors ${autoRefresh ? 'bg-orange-500' : 'bg-slate-200'}`}
                                >
                                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${autoRefresh ? 'translate-x-4' : 'translate-x-0'}`} />
                                </button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="md:col-span-2">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <Input
                                        placeholder="Ara... (sayfa, IP, metin)"
                                        value={data.search}
                                        onChange={(e) => setData('search', e.target.value)}
                                        className="pl-9 h-10 border-slate-3000 focus:border-orange-500 focus:ring-orange-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <select
                                    value={data.type}
                                    onChange={(e) => handleFilterChange('type', e.target.value)}
                                    className="w-full h-10 px-3 rounded-md border border-slate-300 text-sm focus:border-orange-500 focus:ring-orange-500"
                                >
                                    <option value="all">Tüm Etkinlik Tipleri</option>
                                    <option value="page_view">Sayfa Görüntüleme</option>
                                    <option value="click">Tıklama</option>
                                    <option value="search">Arama</option>
                                </select>
                            </div>
                            <div>
                                <select
                                    value={data.date}
                                    onChange={(e) => handleFilterChange('date', e.target.value)}
                                    className="w-full h-10 px-3 rounded-md border border-slate-300 text-sm focus:border-orange-500 focus:ring-orange-500"
                                >
                                    <option value="all">Tüm Zamanlar</option>
                                    <option value="today">Bugün</option>
                                    <option value="week">Bu Hafta</option>
                                    <option value="month">Bu Ay</option>
                                </select>
                            </div>
                            <div className="md:col-span-4 flex justify-end gap-2 mt-2">
                                <Button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white">
                                    Filtrele
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => {
                                        setData({ search: '', type: 'all', date: 'all' });
                                        router.get(route('admin.analytics'));
                                    }}
                                >
                                    Temizle
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>

                {/* Events Table */}
                <Card className="border-slate-200">
                    <CardHeader className="border-b border-slate-100">
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle>Tüm Etkileşimler</CardTitle>
                                <CardDescription>
                                    Toplam {events?.total || 0} kayıt bulundu
                                </CardDescription>
                            </div>
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                Canlı Veri
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="text-left p-3 text-xs font-bold text-slate-600 uppercase tracking-wider">Tip</th>
                                        <th className="text-left p-3 text-xs font-bold text-slate-600 uppercase tracking-wider">Etkinlik</th>
                                        <th className="text-left p-3 text-xs font-bold text-slate-600 uppercase tracking-wider">Sayfa</th>
                                        <th className="text-left p-3 text-xs font-bold text-slate-600 uppercase tracking-wider">IP Adresi</th>
                                        <th className="text-left p-3 text-xs font-bold text-slate-600 uppercase tracking-wider">Tarih/Saat</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {events?.data?.map((event, i) => (
                                        <tr key={event.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="p-3">
                                                <Badge variant="outline" className={`${getEventColor(event.event_type)} text-xs font-medium`}>
                                                    <span className="flex items-center gap-1.5">
                                                        {getEventIcon(event.event_type)}
                                                        {event.event_type}
                                                    </span>
                                                </Badge>
                                            </td>
                                            <td className="p-3">
                                                <p className="text-sm font-semibold text-slate-900">
                                                    {getEventLabel(event)}
                                                </p>
                                            </td>
                                            <td className="p-3">
                                                <p className="text-xs text-slate-600 font-mono max-w-xs truncate">
                                                    {event.page_path}
                                                </p>
                                            </td>
                                            <td className="p-3">
                                                <p className="text-xs text-slate-500 font-mono">
                                                    {event.ip_address}
                                                </p>
                                            </td>
                                            <td className="p-3">
                                                <p className="text-xs text-slate-900 font-medium">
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
                            <div className="border-t border-slate-200 p-4 flex items-center justify-between">
                                <p className="text-sm text-slate-600">
                                    Sayfa {events.current_page} / {events.last_page}
                                </p>
                                <div className="flex gap-2">
                                    {events.links?.map((link, i) => (
                                        <a
                                            key={i}
                                            href={link.url}
                                            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${link.active
                                                ? 'bg-orange-600 text-white font-semibold'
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
                                <p className="text-slate-400">Henüz etkileşim kaydedilmedi.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
