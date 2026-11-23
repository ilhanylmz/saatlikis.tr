import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
    FileText,
    Target,
    Activity,
    Briefcase,
    Mail,
    MessageSquare,
    Eye,
    Clock,
    Zap,
    HelpCircle,
    Footprints,
    CheckCircle
} from 'lucide-react';

export default function Dashboard({ stats = {}, recentActivities = [] }) {
    const quickActions = [
        {
            icon: FileText,
            title: 'Blog Yazısı Ekle',
            href: '/admin/blog/create',
            color: 'bg-blue-600'
        },
        {
            icon: Activity,
            title: 'Gelişmiş Analiz',
            href: '/admin/analytics/advanced',
            color: 'bg-indigo-600'
        },
        {
            icon: Briefcase,
            title: 'İlan Ayarları',
            href: '/admin/jobs/settings',
            color: 'bg-purple-600'
        },
        {
            icon: Target,
            title: 'Rakip Analizi',
            href: '/admin/analysis',
            color: 'bg-green-600'
        },
    ];

    const eventTypeMap = {
        page_view: { icon: Eye, text: 'Sayfa görüntülendi', color: 'text-blue-600' },
        search: { icon: Zap, text: 'Arama yapıldı', color: 'text-purple-600' },
        click: { icon: Zap, text: 'Tıklama', color: 'text-green-600' },
    };

    const activityItems = recentActivities.map((a) => {
        const config = eventTypeMap[a.type] || eventTypeMap.page_view;
        let text = config.text;
        if (a.type === 'search' && a.search_term) text = `"${a.search_term}" araması`;
        else if (a.type === 'page_view' && a.path) text = `${a.path} görüntülendi`;
        return { icon: config.icon, text, time: a.time, color: config.color };
    });

    return (
        <AdminLayout title="Dashboard">
            <Head title="Dashboard" />

            <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                                <Briefcase className="w-6 h-6 text-orange-600" />
                            </div>
                            <div>
                                <div className="text-3xl font-black text-slate-900">{stats.totalJobs || '0'}</div>
                                <div className="text-slate-600 text-sm mt-1">Toplam İlanlar</div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                                <FileText className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <div className="text-3xl font-black text-slate-900">{stats.publishedBlogs || 0}/{stats.totalBlogs || 0}</div>
                                <div className="text-slate-600 text-sm mt-1">Blog Yazıları</div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                                <Mail className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <div className="text-3xl font-black text-slate-900">{stats.totalSubscribers || '0'}</div>
                                <div className="text-slate-600 text-sm mt-1">Aboneler</div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                                <MessageSquare className="w-6 h-6 text-purple-600" />
                            </div>
                            <div>
                                <div className="text-3xl font-black text-slate-900">{stats.totalMessages || '0'}</div>
                                <div className="text-slate-600 text-sm mt-1">Mesajlar</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-2xl font-black text-slate-900 mb-6">Hızlı İşlemler</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {quickActions.map((action, index) => {
                            const Icon = action.icon;
                            return (
                                <Link
                                    key={index}
                                    href={action.href}
                                    className={`${action.color} hover:opacity-90 text-white p-6 rounded-lg flex flex-col items-center justify-center gap-3 transition-all`}
                                >
                                    <Icon className="w-8 h-8" />
                                    <span className="font-bold text-center">{action.title}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Activity */}
                    <div className="lg:col-span-2 bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                        <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
                            <Activity className="w-6 h-6 text-orange-600" />
                            Son Aktiviteler
                        </h2>
                        <div className="space-y-3">
                            {activityItems.length > 0 ? activityItems.map((activity, index) => {
                                const Icon = activity.icon;
                                return (
                                    <div key={index} className="flex items-center gap-4 p-4 rounded-lg hover:bg-slate-50 border border-slate-100">
                                        <div className={`w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center ${activity.color}`}>
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-bold text-slate-900">{activity.text}</p>
                                            <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                                                <Clock className="w-4 h-4" />
                                                {activity.time}
                                            </p>
                                        </div>
                                    </div>
                                );
                            }) : (
                                <p className="text-slate-500 text-center py-12 text-lg">Henüz aktivite yok</p>
                            )}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                        <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
                            <Zap className="w-6 h-6 text-orange-600" />
                            Yönetim
                        </h2>
                        <div className="space-y-3">
                            <Link
                                href="/admin/faq"
                                className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-50 border border-slate-100"
                            >
                                <div className="flex items-center gap-3">
                                    <HelpCircle className="w-5 h-5 text-slate-600" />
                                    <span className="font-bold text-slate-900">FAQ</span>
                                </div>
                            </Link>
                            <Link
                                href="/admin/promo-cards"
                                className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-50 border border-slate-100"
                            >
                                <div className="flex items-center gap-3">
                                    <Zap className="w-5 h-5 text-slate-600" />
                                    <span className="font-bold text-slate-900">Promo Kartları</span>
                                </div>
                            </Link>
                            <Link
                                href="/admin/footer"
                                className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-50 border border-slate-100"
                            >
                                <div className="flex items-center gap-3">
                                    <Footprints className="w-5 h-5 text-slate-600" />
                                    <span className="font-bold text-slate-900">Footer</span>
                                </div>
                            </Link>
                            <Link
                                href="/admin/settings"
                                className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-50 border border-slate-100"
                            >
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="w-5 h-5 text-slate-600" />
                                    <span className="font-bold text-slate-900">Ayarlar</span>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* System Status */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-green-50 border border-green-200 p-6 rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-green-600 flex items-center justify-center">
                                <CheckCircle className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-black text-green-900 text-lg">Sistem Normal</h3>
                                <p className="text-sm text-green-700">Tüm sistemler çalışıyor</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center">
                                <Eye className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-black text-blue-900 text-lg">Haftalık</h3>
                                <p className="text-sm text-blue-700">{stats.weeklyUniqueVisitors || 0} ziyaretçi</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-orange-50 border border-orange-200 p-6 rounded-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-lg bg-orange-600 flex items-center justify-center">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-black text-orange-900 text-lg">Promo Kartları</h3>
                                <p className="text-sm text-orange-700">{stats.totalPromoCards || 0} aktif</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
