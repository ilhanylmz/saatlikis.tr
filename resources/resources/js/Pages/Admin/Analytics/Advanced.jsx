import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Eye, Users, Smartphone, Monitor, Search, Clock, TrendingUp, Mail, MessageSquare, Briefcase, FileText } from 'lucide-react';

export default function AdvancedAnalytics({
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
        router.get('/admin/analytics/advanced', { range: newRange }, { 
            preserveState: false,
            preserveScroll: true 
        });
    };

    const totalViews = pageViews.reduce((sum, d) => sum + d.count, 0);
    const totalDevice = (deviceStats.mobile || 0) + (deviceStats.desktop || 0);
    const mobilePercent = totalDevice > 0 ? Math.round((deviceStats.mobile / totalDevice) * 100) : 0;
    const desktopPercent = 100 - mobilePercent;

    return (
        <AdminLayout title="Gelişmiş Analiz">
            <Head title="Gelişmiş Analiz" />

            {/* Range Selector */}
            <div className="flex gap-2 mb-6">
                {[
                    { value: '1d', label: 'Bugün' },
                    { value: '7d', label: '7 Gün' },
                    { value: '30d', label: '30 Gün' },
                    { value: '90d', label: '90 Gün' },
                ].map(r => (
                    <button
                        key={r.value}
                        onClick={() => handleRangeChange(r.value)}
                        className={`px-6 py-2 rounded-lg font-medium transition-all ${
                            range === r.value
                                ? 'bg-orange-500 text-white shadow-lg'
                                : 'bg-white text-slate-700 border hover:bg-slate-50'
                        }`}
                    >
                        {r.label}
                    </button>
                ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                    { icon: Eye, label: 'Görüntülenme', value: totalViews, color: 'blue' },
                    { icon: Users, label: 'Tekil Ziyaretçi', value: uniqueVisitors, color: 'green' },
                    { icon: FileText, label: 'Blog Görüntüleme', value: contentStats.blog_views || 0, color: 'purple' },
                    { icon: Briefcase, label: 'İlan Görüntüleme', value: contentStats.job_views || 0, color: 'orange' },
                ].map((stat, i) => (
                    <Card key={i} className="border-0 shadow-sm">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                                    <p className="text-3xl font-bold">{stat.value.toLocaleString('tr-TR')}</p>
                                </div>
                                <stat.icon className={`w-10 h-10 text-${stat.color}-500 opacity-20`} />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
                {/* Top Pages */}
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                        <h3 className="text-lg font-bold mb-4">En Çok Ziyaret Edilen Sayfalar</h3>
                        <div className="space-y-3">
                            {topPages.slice(0, 10).map((page, i) => (
                                <div key={i}>
                                    <div className="flex items-center justify-between mb-1">
                                        <p className="text-sm font-medium truncate flex-1">{page.page_path}</p>
                                        <Badge variant="secondary">{page.count}</Badge>
                                    </div>
                                    <div className="w-full bg-slate-100 rounded-full h-2">
                                        <div 
                                            className="bg-orange-500 h-2 rounded-full" 
                                            style={{ width: `${(page.count / topPages[0].count) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Device Stats */}
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                        <h3 className="text-lg font-bold mb-4">Cihaz Dağılımı</h3>
                        <div className="space-y-6">
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <Smartphone className="w-5 h-5 text-blue-500" />
                                        <span className="font-medium">Mobil</span>
                                    </div>
                                    <span className="text-2xl font-bold">{mobilePercent}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-3">
                                    <div className="bg-blue-500 h-3 rounded-full" style={{ width: `${mobilePercent}%` }} />
                                </div>
                                <p className="text-sm text-slate-600 mt-1">{deviceStats.mobile || 0} ziyaret</p>
                            </div>
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <Monitor className="w-5 h-5 text-green-500" />
                                        <span className="font-medium">Masaüstü</span>
                                    </div>
                                    <span className="text-2xl font-bold">{desktopPercent}%</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-3">
                                    <div className="bg-green-500 h-3 rounded-full" style={{ width: `${desktopPercent}%` }} />
                                </div>
                                <p className="text-sm text-slate-600 mt-1">{deviceStats.desktop || 0} ziyaret</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Popular Searches */}
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                        <h3 className="text-lg font-bold mb-4">Popüler Aramalar</h3>
                        <div className="space-y-2">
                            {popularSearches.slice(0, 10).map((search, i) => (
                                <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50">
                                    <div className="flex items-center gap-2">
                                        <Search className="w-4 h-4 text-slate-400" />
                                        <span className="text-sm">{search.search_term}</span>
                                    </div>
                                    <Badge variant="secondary">{search.count}</Badge>
                                </div>
                            ))}
                            {popularSearches.length === 0 && (
                                <p className="text-sm text-slate-500 text-center py-8">Henüz arama yapılmamış</p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Hourly Activity */}
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                        <h3 className="text-lg font-bold mb-4">Saatlik Aktivite</h3>
                        <div className="grid grid-cols-6 gap-2">
                            {Array.from({ length: 24 }, (_, i) => {
                                const hourData = hourlyActivity.find(h => h.hour === i);
                                const count = hourData?.count || 0;
                                const maxCount = Math.max(...hourlyActivity.map(h => h.count), 1);
                                const intensity = Math.round((count / maxCount) * 100);
                                return (
                                    <div key={i} className="text-center">
                                        <div 
                                            className="w-full h-12 rounded-lg mb-1 transition-all hover:scale-110"
                                            style={{ 
                                                backgroundColor: intensity > 0 ? `rgba(249, 115, 22, ${intensity / 100})` : '#f1f5f9'
                                            }}
                                            title={`${i}:00 - ${count} aktivite`}
                                        />
                                        <p className="text-xs text-slate-500">{i}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Page Views Chart */}
            <Card className="border-0 shadow-sm mt-6">
                <CardContent className="p-6">
                    <h3 className="text-lg font-bold mb-4">Günlük Görüntülenme Trendi</h3>
                    <div className="flex items-end gap-2 h-64">
                        {pageViews.map((day, i) => {
                            const maxCount = Math.max(...pageViews.map(d => d.count), 1);
                            const height = (day.count / maxCount) * 100;
                            return (
                                <div key={i} className="flex-1 flex flex-col items-center">
                                    <div className="w-full flex items-end justify-center h-full">
                                        <div 
                                            className="w-full bg-gradient-to-t from-orange-500 to-orange-400 rounded-t-lg hover:from-orange-600 hover:to-orange-500 transition-all cursor-pointer"
                                            style={{ height: `${height}%` }}
                                            title={`${day.date}: ${day.count} görüntülenme`}
                                        />
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2">{new Date(day.date).getDate()}</p>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
