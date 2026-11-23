import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout, { QuickActionCard, StatCard } from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import {
    FileText,
    Target,
    Mail,
    Megaphone,
    TrendingUp,
    Users,
    Eye,
    MessageSquare,
    Briefcase,
    HelpCircle,
    Zap,
    Footprints,
    Activity,
    Clock,
    CheckCircle
} from 'lucide-react';

export default function Dashboard({ stats = {}, recentActivities = [] }) {
    const quickActions = [
        {
            icon: FileText,
            title: 'Blog Yazısı Ekle',
            description: 'AI destekli blog yazısı oluştur',
            href: '/admin/blog/create',
            color: 'bg-blue-600',
            gradient: 'bg-gradient-to-br from-blue-500 to-blue-700'
        },
        {
            icon: Activity,
            title: 'Gelişmiş Analiz',
            description: 'Detaylı istatistikler ve grafikler',
            href: '/admin/analytics/advanced',
            color: 'bg-indigo-600',
            gradient: 'bg-gradient-to-br from-indigo-500 to-indigo-700'
        },
        {
            icon: Briefcase,
            title: 'İlan Ayarları',
            description: 'API ve ilan yönetimi',
            href: '/admin/jobs/settings',
            color: 'bg-purple-600',
            gradient: 'bg-gradient-to-br from-purple-500 to-purple-700'
        },
        {
            icon: Target,
            title: 'Rakip Analizi',
            description: 'AI ile rakip analizi yap',
            href: '/admin/analysis',
            color: 'bg-green-600',
            gradient: 'bg-gradient-to-br from-green-500 to-green-700'
        },
    ];

    const eventTypeMap = {
        page_view: { icon: Eye, text: 'Sayfa görüntülendi', color: 'text-blue-600' },
        search: { icon: TrendingUp, text: 'Arama yapıldı', color: 'text-purple-600' },
        click: { icon: Zap, text: 'Tıklama', color: 'text-green-600' },
    };

    const activityItems = recentActivities.map((a, i) => {
        const config = eventTypeMap[a.type] || eventTypeMap.page_view;
        let text = config.text;
        if (a.type === 'search' && a.search_term) text = `"${a.search_term}" araması yapıldı`;
        else if (a.type === 'page_view' && a.path) text = `${a.path} görüntülendi`;
        return { icon: config.icon, text, time: a.time, color: config.color };
    });

    return (
        <AdminLayout title="Dashboard">
            <Head title="Dashboard" />

            <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        label="Toplam İlanlar"
                        value={stats.totalJobs || '0'}
                        change={`${stats.todayUniqueVisitors || 0} bugün tekil ziyaretçi`}
                        icon={Briefcase}
                        trend="up"
                    />
                    <StatCard
                        label="Blog Yazıları"
                        value={`${stats.publishedBlogs || 0}/${stats.totalBlogs || 0}`}
                        change="yayında/toplam"
                        icon={FileText}
                        trend="up"
                    />
                    <StatCard
                        label="Newsletter Aboneleri"
                        value={stats.totalSubscribers || '0'}
                        change={`${stats.totalCampaigns || 0} kampanya`}
                        icon={Mail}
                        trend="up"
                    />
                    <StatCard
                        label="Okunmamış Mesajlar"
                        value={stats.totalMessages || '0'}
                        change={`${stats.totalFaqs || 0} SSS`}
                        icon={MessageSquare}
                        trend={stats.totalMessages > 0 ? "up" : "neutral"}
                    />
                </div>

                {/* Quick Actions */}
                <div>
                    <h2 className="text-xl font-bold text-slate-900 mb-4">Hızlı İşlemler</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {quickActions.map((action, index) => (
                            <QuickActionCard key={index} {...action} />
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Activity */}
                    <Card className="lg:col-span-2 border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Activity className="w-5 h-5 text-orange-600" />
                                Son Aktiviteler
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {activityItems.length > 0 ? activityItems.map((activity, index) => {
                                    const Icon = activity.icon;
                                    return (
                                        <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                            <div className={`w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center ${activity.color}`}>
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-slate-900">{activity.text}</p>
                                                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                                                    <Clock className="w-3 h-3" />
                                                    {activity.time}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                }) : (
                                    <p className="text-sm text-slate-500 text-center py-8">Henüz aktivite yok</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Links */}
                    <Card className="border-slate-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Zap className="w-5 h-5 text-orange-600" />
                                Yönetim Paneli
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <Link
                                    href="/admin/faq"
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        <HelpCircle className="w-5 h-5 text-slate-400 group-hover:text-orange-600 transition-colors" />
                                        <span className="text-sm font-medium text-slate-700">FAQ Yönetimi</span>
                                    </div>
                                    <Badge variant="outline" className="bg-orange-50 text-orange-600 border-orange-200">
                                        Dinamik
                                    </Badge>
                                </Link>

                                <Link
                                    href="/admin/promo-cards"
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        <Zap className="w-5 h-5 text-slate-400 group-hover:text-orange-600 transition-colors" />
                                        <span className="text-sm font-medium text-slate-700">Promo Kartları</span>
                                    </div>
                                </Link>

                                <Link
                                    href="/admin/footer"
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        <Footprints className="w-5 h-5 text-slate-400 group-hover:text-orange-600 transition-colors" />
                                        <span className="text-sm font-medium text-slate-700">Footer Ayarları</span>
                                    </div>
                                    <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200">
                                        YENİ
                                    </Badge>
                                </Link>

                                <Link
                                    href="/admin/settings"
                                    className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                                >
                                    <div className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-slate-400 group-hover:text-orange-600 transition-colors" />
                                        <span className="text-sm font-medium text-slate-700">Site Ayarları</span>
                                    </div>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* System Status */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="border-green-200 bg-green-50">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-green-600 flex items-center justify-center">
                                    <CheckCircle className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-green-900">Sistem Durumu: Normal</h3>
                                    <p className="text-sm text-green-700">Tüm sistemler çalışıyor</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-blue-200 bg-blue-50">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                                    <Eye className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-blue-900">Haftalık Görüntülenme</h3>
                                    <p className="text-sm text-blue-700">{stats.weeklyUniqueVisitors || 0} tekil ziyaretçi · {stats.weeklyPageViews || 0} görüntülenme</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-orange-200 bg-orange-50">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-orange-600 flex items-center justify-center">
                                    <Zap className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-orange-900">Promo Kartları</h3>
                                    <p className="text-sm text-orange-700">{stats.totalPromoCards || 0} aktif kart</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
