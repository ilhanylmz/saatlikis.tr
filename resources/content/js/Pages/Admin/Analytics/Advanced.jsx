import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import {
    Eye, TrendingUp, Smartphone, Monitor, Search, Clock,
    Users, MessageSquare, FileText, Briefcase, BarChart3, Globe
} from 'lucide-react';

const RANGES = [
    { value: '1d', label: 'Bugün' },
    { value: '7d', label: '7 Gün' },
    { value: '30d', label: '30 Gün' },
    { value: '90d', label: '90 Gün' },
];

const ProgressBar = ({ value, max, color = 'bg-orange-500' }) => {
    const pct = max > 0 ? Math.round((value / max) * 100) : 0;
    return (
        <div className="w-full bg-slate-100 rounded-full h-2">
            <div className={`${color} h-2 rounded-full transition-all`} style={{ width: `${pct}%` }} />
        </div>
    );
};

export default function Advanced({
    pageViews = [],
    topPages = [],
    deviceStats = {},
    popularSearches = [],
    contentStats = {},
    newsletterGrowth = [],
    messageStats = [],
    hourlyActivity = [],
    uniqueVisitors = 0,
    dateRange = '7d',
}) {
    const [range, setRange] = useState(dateRange);

    const handleRangeChange = (newRange) => {
        setRange(newRange);
        router.get('/admin/analytics/advanced', { range: newRange }, { preserveState: true, preserveScroll: true });
    };

    const totalViews = pageViews.reduce((sum, d) => sum + d.count, 0);
    const totalDevice = (deviceStats.mobile || 0) + (deviceStats.desktop || 0);
    const topPageMax = topPages.length > 0 ? topPages[0].count : 1;

    return (
        <AdminLayout title="Gelişmiş Analiz">
            <Head title="Gelişmiş Analiz" />

            <div className="space-y-6">
                {/* Range Selector */}
                <div className="flex items-center gap-2">
                    {RANGES.map(r => (
                        <button
                            key={r.value}
                            onClick={() => handleRangeChange(r.value)}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                                range === r.value
                                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-500/25'
                                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                            }`}
                        >
                            {r.label}
                        </button>
                    ))}
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <Card className="border-slate-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">Toplam Görüntülenme</p>
                                    <p className="text-3xl font-bold text-slate-900 mt-1">{totalViews.toLocaleString('tr-TR')}</p>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                                    <Eye className="w-6 h-6 text-blue-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-slate-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">Tekil Ziyaretçi</p>
                                    <p className="text-3xl font-bold text-slate-900 mt-1">{uniqueVisitors.toLocaleString('tr-TR')}</p>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                                    <Users className="w-6 h-6 text-green-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-slate-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">Blog Görüntülenme</p>
                                    <p className="text-3xl font-bold text-slate-900 mt-1">{(contentStats.blog_views || 0).toLocaleString('tr-TR')}</p>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                                    <FileText className="w-6 h-6 text-purple-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-slate-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">İlan Görüntülenme</p>
                                    <p className="text-3xl font-bold text-slate-900 mt-1">{(contentStats.job_views || 0).toLocaleString('tr-TR')}</p>
                                </div>
                                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                                    <Briefcase className="w-6 h-6 text-orange-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Page View Trend */}
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <BarChart3 className="w-5 h-5 text-orange-600" />
                                Günlük Sayfa Görüntülenme
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {pageViews.length > 0 ? (
                                <div className="space-y-3">
                                    {pageViews.slice(-14).map((d, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <span className="text-xs text-slate-500 w-20 shrink-0">{d.date}</span>
                                            <ProgressBar value={d.count} max={Math.max(...pageViews.map(p => p.count))} />
                                            <span className="text-xs font-bold text-slate-700 w-12 text-right">{d.count}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 text-center py-8">Bu dönemde veri yok</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Top Pages */}
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Globe className="w-5 h-5 text-orange-600" />
                                En Çok Ziyaret Edilen Sayfalar
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {topPages.length > 0 ? (
                                <div className="space-y-3">
                                    {topPages.map((p, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <span className="text-xs font-bold text-slate-400 w-6">{i + 1}.</span>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-slate-700 truncate">{p.page_path}</p>
                                                <ProgressBar value={p.count} max={topPageMax} color="bg-blue-500" />
                                            </div>
                                            <Badge variant="outline" className="shrink-0">{p.count}</Badge>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 text-center py-8">Bu dönemde veri yok</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Device Stats */}
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Smartphone className="w-5 h-5 text-orange-600" />
                                Cihaz Dağılımı
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                                        <Smartphone className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-sm font-medium text-slate-700">Mobil</span>
                                            <span className="text-sm font-bold text-slate-900">
                                                {deviceStats.mobile || 0} ({totalDevice > 0 ? Math.round(((deviceStats.mobile || 0) / totalDevice) * 100) : 0}%)
                                            </span>
                                        </div>
                                        <ProgressBar value={deviceStats.mobile || 0} max={totalDevice} color="bg-blue-500" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                                        <Monitor className="w-6 h-6 text-green-600" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-sm font-medium text-slate-700">Masaüstü</span>
                                            <span className="text-sm font-bold text-slate-900">
                                                {deviceStats.desktop || 0} ({totalDevice > 0 ? Math.round(((deviceStats.desktop || 0) / totalDevice) * 100) : 0}%)
                                            </span>
                                        </div>
                                        <ProgressBar value={deviceStats.desktop || 0} max={totalDevice} color="bg-green-500" />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Popular Searches */}
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Search className="w-5 h-5 text-orange-600" />
                                Popüler Aramalar
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {popularSearches.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {popularSearches.map((s, i) => (
                                        <Badge key={i} variant="outline" className="px-3 py-1.5 text-sm bg-slate-50">
                                            {s.search_term} <span className="ml-1 text-orange-600 font-bold">({s.count})</span>
                                        </Badge>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 text-center py-8">Bu dönemde arama yapılmamış</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Hourly Activity */}
                    <Card className="border-slate-200 lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <Clock className="w-5 h-5 text-orange-600" />
                                Saatlik Aktivite Dağılımı
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {hourlyActivity.length > 0 ? (
                                <div className="flex items-end gap-1 h-40">
                                    {Array.from({ length: 24 }, (_, h) => {
                                        const data = hourlyActivity.find(a => a.hour === h);
                                        const count = data?.count || 0;
                                        const maxCount = Math.max(...hourlyActivity.map(a => a.count), 1);
                                        const height = (count / maxCount) * 100;
                                        return (
                                            <div key={h} className="flex-1 flex flex-col items-center gap-1" title={`${h}:00 - ${count} ziyaret`}>
                                                <div
                                                    className="w-full bg-orange-500 rounded-t hover:bg-orange-600 transition-colors cursor-default"
                                                    style={{ height: `${Math.max(height, 2)}%` }}
                                                />
                                                {h % 3 === 0 && (
                                                    <span className="text-[10px] text-slate-400">{h}:00</span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 text-center py-8">Bu dönemde veri yok</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Newsletter Growth */}
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <TrendingUp className="w-5 h-5 text-orange-600" />
                                Newsletter Büyümesi
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {newsletterGrowth.length > 0 ? (
                                <div className="space-y-2">
                                    {newsletterGrowth.slice(-10).map((d, i) => (
                                        <div key={i} className="flex items-center justify-between py-1">
                                            <span className="text-xs text-slate-500">{d.date}</span>
                                            <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200">+{d.count}</Badge>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 text-center py-8">Bu dönemde yeni abone yok</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Message Stats */}
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <MessageSquare className="w-5 h-5 text-orange-600" />
                                İletişim Mesajları Trendi
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {messageStats.length > 0 ? (
                                <div className="space-y-2">
                                    {messageStats.slice(-10).map((d, i) => (
                                        <div key={i} className="flex items-center justify-between py-1">
                                            <span className="text-xs text-slate-500">{d.date}</span>
                                            <Badge variant="outline">{d.count} mesaj</Badge>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-slate-400 text-center py-8">Bu dönemde mesaj yok</p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
