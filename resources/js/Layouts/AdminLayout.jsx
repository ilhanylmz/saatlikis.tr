import React, { useEffect, useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import {
    LayoutDashboard,
    FileText,
    Target,
    Mail,
    Megaphone,
    Settings,
    Bell,
    TrendingUp,
    Sparkles,
    ArrowRight,
    Activity,
    Briefcase,
    MessageSquare,
    HelpCircle,
    Zap,
    Footprints,
    Shield,
    Users,
    Eye,
    Phone
} from 'lucide-react';

const QuickActionCard = ({ icon: Icon, title, description, href, color, gradient }) => (
    <Link href={href}>
        <Card className={`group hover:shadow-xl transition-all duration-300 border-none ${gradient} overflow-hidden relative cursor-pointer`}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
            <CardHeader className="relative z-10">
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-white text-lg">{title}</CardTitle>
                <CardDescription className="text-white/80 text-sm">{description}</CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
                <div className="flex items-center text-white/90 text-sm font-medium group-hover:translate-x-2 transition-transform">
                    Aç <ArrowRight className="w-4 h-4 ml-1" />
                </div>
            </CardContent>
        </Card>
    </Link>
);

const StatCard = ({ label, value, change, icon: Icon, trend }) => (
    <Card className="border-slate-200 hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-600">{label}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-2">{value}</p>
                    {change && (
                        <p className={`text-sm mt-2 flex items-center gap-1 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                            <TrendingUp className={`w-4 h-4 ${trend === 'down' && 'rotate-180'}`} />
                            {change}
                        </p>
                    )}
                </div>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-white" />
                </div>
            </div>
        </CardContent>
    </Card>
);

export default function AdminLayout({ user, title, children }) {
    const { flash } = usePage().props;
    const [showFlash, setShowFlash] = useState(false);
    const [flashMessage, setFlashMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (flash?.success) {
            setFlashMessage({ type: 'success', text: flash.success });
            setShowFlash(true);
            const timer = setTimeout(() => setShowFlash(false), 4000);
            return () => clearTimeout(timer);
        }
        if (flash?.error) {
            setFlashMessage({ type: 'error', text: flash.error });
            setShowFlash(true);
            const timer = setTimeout(() => setShowFlash(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [flash?.success, flash?.error]);

    const navigation = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard, badge: null },
        { name: 'Gelişmiş Analiz', href: '/admin/analytics/advanced', icon: Activity, badge: 'YENİ' },
        { name: 'API Ayarları', href: '/admin/jobs/settings', icon: Briefcase, badge: null },
        { name: 'Blog Yönetimi', href: '/admin/blog', icon: FileText, badge: null },
        { name: 'FAQ Yönetimi', href: '/admin/faq', icon: HelpCircle, badge: 'Dinamik' },
        { name: 'Promo Kartları', href: '/admin/promo-cards', icon: Zap, badge: null },
        { name: 'AI Rakip Analizi', href: '/admin/analysis', icon: Target, badge: 'AI' },
        { name: 'E-posta Yönetimi', href: '/admin/email', icon: Mail, badge: 'Tümü' },
        { name: 'WhatsApp Yönetimi', href: '/admin/whatsapp/contacts', icon: Phone, badge: 'YENİ' },
        { name: 'İletişim Mesajları', href: '/admin/contact', icon: MessageSquare, badge: null },
        { name: 'Blog Hatırlatıcı', href: '/admin/blog-reminder', icon: Bell, badge: null },
        { name: 'Yedekleme', href: '/admin/backup', icon: Shield, badge: 'YENİ' },
        { name: 'Footer Ayarları', href: '/admin/footer', icon: Footprints, badge: null },
        { name: 'Site Ayarları', href: '/admin/settings', icon: Settings, badge: null },
    ];

    return (
        <>
            <Head title={title} />

            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
                {/* Flash Messages */}
                {showFlash && (
                    <div className={`fixed top-4 right-4 z-[100] max-w-md px-6 py-4 rounded-2xl shadow-2xl border transition-all duration-300 ${
                        flashMessage.type === 'success'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                            : 'bg-red-50 border-red-200 text-red-800'
                    }`}>
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                flashMessage.type === 'success' ? 'bg-emerald-500' : 'bg-red-500'
                            }`}>
                                <span className="text-white text-sm font-bold">
                                    {flashMessage.type === 'success' ? '✓' : '✕'}
                                </span>
                            </div>
                            <p className="text-sm font-bold flex-1">{flashMessage.text}</p>
                            <button onClick={() => setShowFlash(false)} className="text-slate-400 hover:text-slate-600">
                                ✕
                            </button>
                        </div>
                    </div>
                )}
                {/* Premium Navbar */}
                <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 backdrop-blur-xl bg-white/80">
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center h-16">
                            <Link href="/admin/dashboard" className="flex items-center gap-3 group">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                                        Saatlik İş
                                    </h1>
                                    <p className="text-xs text-slate-500">Admin Panel</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </nav>

                <div className="flex">
                    {/* Premium Sidebar */}
                    <aside className="hidden lg:flex lg:flex-col w-72 bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)] sticky top-16">
                        <div className="flex-1 p-6 space-y-2">
                            {navigation.map((item) => {
                                const Icon = item.icon;
                                const isActive = window.location.pathname === item.href;

                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${isActive
                                            ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/25'
                                            : 'text-slate-700 hover:bg-slate-100'
                                            }`}
                                    >
                                        <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-orange-600'}`} />
                                        <span className="font-medium flex-1">{item.name}</span>
                                        {item.badge && (
                                            <Badge 
                                                variant={isActive ? "secondary" : "outline"} 
                                                className={`text-xs ${isActive ? 'bg-white/20 text-white border-white/30' : 'bg-orange-50 text-orange-600 border-orange-200'}`}
                                            >
                                                {item.badge}
                                            </Badge>
                                        )}
                                        {isActive && !item.badge && (
                                            <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>

                        {/* User Info & Logout at Bottom */}
                        <div className="p-6 border-t border-slate-200 bg-gradient-to-br from-slate-50 to-white">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                                    <span className="text-white text-sm font-bold">A</span>
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-slate-900">Admin</p>
                                    <p className="text-xs text-slate-500">Yönetici</p>
                                </div>
                            </div>
                            <Link
                                href="/admin/logout"
                                method="post"
                                as="button"
                                className="w-full px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-white bg-slate-100 hover:bg-gradient-to-r hover:from-orange-500 hover:to-orange-600 rounded-lg transition-all"
                            >
                                Çıkış Yap
                            </Link>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 p-8">
                        <div className="max-w-7xl mx-auto">
                            {/* Page Header */}
                            <div className="mb-8">
                                <h1 className="text-3xl font-bold text-slate-900 mb-2">{title}</h1>
                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <Link href="/admin/dashboard" className="hover:text-orange-600 transition-colors">
                                        Ana Sayfa
                                    </Link>
                                    <span>/</span>
                                    <span className="text-slate-900 font-medium">{title}</span>
                                </div>
                            </div>

                            {/* Page Content */}
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
}

export { QuickActionCard, StatCard };
