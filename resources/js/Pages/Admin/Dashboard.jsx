import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { ArrowUpRight, Search, FileText, Activity, Users, Building, TrendingUp, Calendar, Zap, ChevronRight } from 'lucide-react';

const StatCard = ({ title, value, difference, icon: Icon, trend, color, bg }) => (
    <Card className="border-none shadow-lg relative overflow-hidden group hover:shadow-xl transition-all duration-300">
        <div className={`absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 bg-gradient-to-br ${bg} opacity-20 group-hover:scale-150 transition-transform duration-500`}></div>
        <CardContent className="p-6 relative z-10">
            <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${bg} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                {difference && (
                    <Badge variant="outline" className={`${trend === 'up' ? 'text-green-600 bg-green-50 border-green-200' : 'text-slate-600 bg-slate-50 border-slate-200'} flex items-center gap-1`}>
                        {difference}
                    </Badge>
                )}
            </div>
            <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">{value}</h3>
            </div>
        </CardContent>
    </Card>
);

const ActivityItem = ({ event }) => {
    const isClick = event.event_type === 'click';
    const isSearch = event.event_type === 'search';

    return (
        <div className="flex gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-colors group">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-colors ${isClick ? 'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' :
                isSearch ? 'bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white' :
                    'bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white'
                }`}>
                {isClick ? <ArrowUpRight size={18} /> : isSearch ? <Search size={18} /> : <FileText size={18} />}
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-bold text-slate-900 truncate pr-4">
                        {isClick ? `"${event.element_text}" tıklandı` :
                            isSearch ? `"${event.search_term}" arandı` : 'Sayfa Görüntüleme'}
                    </p>
                    <span className="text-[10px] font-mono font-medium text-slate-400">
                        {new Date(event.created_at).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
                <p className="text-xs text-slate-500 font-medium truncate flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                    {event.page_path}
                </p>
            </div>
        </div>
    );
};

export default function Dashboard({ stats }) {
    return (
        <AdminLayout user={{ name: 'Admin' }} title="Dashboard">
            <Head title="Admin Dashboard" />

            <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        title="Blog İstatistikleri"
                        value={stats.total_posts}
                        icon={FileText}
                        bg="from-blue-500 to-blue-600"
                        color="text-blue-600"
                        difference={
                            <span className="text-[10px] font-normal text-slate-500 flex gap-2">
                                <span className="text-emerald-600 font-bold">{stats.published_posts} Yayında</span>
                                <span className="text-slate-300">|</span>
                                <span className="text-orange-600 font-bold">{stats.draft_posts} Taslak</span>
                            </span>
                        }
                    />
                    <StatCard
                        title="Toplam İş İlanı"
                        value={stats.total_jobs}
                        icon={Zap}
                        bg="from-amber-500 to-amber-600"
                        color="text-amber-600"
                    />
                    <StatCard
                        title="Aktif İşveren"
                        value={stats.total_employers}
                        icon={Building}
                        bg="from-purple-500 to-purple-600"
                        color="text-purple-600"
                    />
                    <StatCard
                        title="Toplam Ziyaret"
                        value={stats.analytics.total_pageviews}
                        icon={Users}
                        bg="from-emerald-500 to-emerald-600"
                        color="text-emerald-600"
                        difference={
                            <div className="flex items-center gap-1 text-[10px]">
                                <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                                <span className="text-slate-500">
                                    Masaüstü: <b>{stats.analytics.device_stats?.desktop ?? 0}</b>
                                </span>
                                <span className="w-2 h-2 rounded-full bg-slate-800 ml-1"></span>
                                <span className="text-slate-500">
                                    Mobil: <b>{stats.analytics.device_stats?.mobile ?? 0}</b>
                                </span>
                            </div>
                        }
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Live Activity Feed */}
                    <Card className="lg:col-span-2 border-slate-200 shadow-lg">
                        <CardHeader className="flex flex-row items-center justify-between pb-6 border-b border-slate-100">
                            <div>
                                <CardTitle className="flex items-center gap-2 text-xl font-black">
                                    <Activity className="w-5 h-5 text-orange-600" />
                                    Canlı Etkinlik Akışı
                                </CardTitle>
                                <CardDescription>Sitedeki kullanıcı hareketleri anlık olarak izleniyor.</CardDescription>
                            </div>
                            <div className="flex items-center gap-3">
                                <Badge className="bg-red-50 text-red-600 border-red-100 animate-pulse px-3 py-1">
                                    ● CANLI
                                </Badge>
                                <Link href="/admin/analytics">
                                    <Button variant="outline" size="sm" className="hidden sm:flex group">
                                        Tümünü İncele
                                        <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="p-4 space-y-2">
                                {stats.analytics.latest_events?.length > 0 ? (
                                    stats.analytics.latest_events.map((event, i) => (
                                        <ActivityItem key={i} event={event} />
                                    ))
                                ) : (
                                    <div className="text-center py-12">
                                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Activity className="w-8 h-8 text-slate-300" />
                                        </div>
                                        <p className="text-slate-500 font-medium">Henüz etkinlik kaydedilmedi.</p>
                                    </div>
                                )}
                            </div>
                            <div className="p-4 border-t border-slate-100 bg-slate-50/50 rounded-b-xl flex justify-center lg:hidden">
                                <Link href="/admin/analytics" className="w-full">
                                    <Button variant="outline" className="w-full">Tümünü İncele</Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Popular Searches & Top Pages */}
                    <div className="space-y-6">
                        {/* Popular Searches */}
                        <Card className="border-slate-200 shadow-lg overflow-hidden">
                            <CardHeader className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-4">
                                <CardTitle className="text-sm font-bold flex items-center gap-2">
                                    <Search className="w-4 h-4 text-orange-400" />
                                    Popüler Aramalar
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="divide-y divide-slate-100">
                                    {stats.analytics.popular_searches?.length > 0 ? (
                                        stats.analytics.popular_searches.map((item, i) => (
                                            <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-xs font-bold text-slate-400 w-4">{i + 1}</span>
                                                    <span className="text-xs font-medium text-slate-700">{item.search_term}</span>
                                                </div>
                                                <Badge variant="secondary" className="bg-slate-100 text-slate-600 text-[10px]">
                                                    {item.count}
                                                </Badge>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-6 text-center text-slate-500 text-xs">Veri yok.</div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Top Pages */}
                        <Card className="border-slate-200 shadow-lg overflow-hidden">
                            <CardHeader className="bg-white border-b border-slate-100 py-4">
                                <CardTitle className="text-sm font-bold flex items-center gap-2 text-slate-800">
                                    <FileText className="w-4 h-4 text-emerald-500" />
                                    En Çok Gezilen Sayfalar
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="divide-y divide-slate-100">
                                    {stats.analytics.top_pages?.length > 0 ? (
                                        stats.analytics.top_pages.map((page, i) => (
                                            <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 transition-colors">
                                                <div className="flex items-center gap-3 overflow-hidden">
                                                    <span className="text-xs font-bold text-slate-400 w-4 shrink-0">{i + 1}</span>
                                                    <span className="text-xs font-medium text-slate-600 truncate max-w-[150px]" title={page.page_path}>
                                                        {page.page_path}
                                                    </span>
                                                </div>
                                                <Badge variant="secondary" className="bg-emerald-50 text-emerald-600 text-[10px]">
                                                    {page.count}
                                                </Badge>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-6 text-center text-slate-500 text-xs">Veri yok.</div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
