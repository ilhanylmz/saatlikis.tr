import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Users, Briefcase, TrendingUp, Activity, ArrowUpRight, Search, FileText } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { Badge } from "@/Components/ui/badge";

const StatCard = ({ title, value, description, icon: Icon, trend }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
                {title}
            </CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground pt-1 flex items-center gap-1">
                {trend && <span className="text-green-600 font-bold flex items-center">{trend} <ArrowUpRight className="w-3 h-3" /></span>}
                {description}
            </p>
        </CardContent>
    </Card>
);

export default function Dashboard({ auth }) {
    return (
        <AdminLayout user={auth.user} title="Dashboard">
            <Head title="Admin Dashboard" />

            <div className="flex flex-col gap-6">

                {/* Stats Row */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        title="Toplam Ziyaretçi"
                        value="12,345"
                        description="Geçen aydan bu yana"
                        trend="+15%"
                        icon={Users}
                    />
                    <StatCard
                        title="Aktif İlanlar"
                        value="342"
                        description="Şu an yayında olan"
                        icon={Briefcase}
                    />
                    <StatCard
                        title="Başvurular"
                        value="1,203"
                        description="Son 30 gün içinde"
                        trend="+8.2%"
                        icon={Activity}
                    />
                    <StatCard
                        title="Blog Okunma"
                        value="5,678"
                        description="Bu ay toplam görüntülenme"
                        icon={FileText}
                    />
                </div>

                {/* Quick Actions & Recent Activity */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">

                    {/* Main Area (Placeholder for Chart) */}
                    <Card className="col-span-4">
                        <CardHeader>
                            <CardTitle>Ziyaretçi Analizi</CardTitle>
                            <CardDescription>
                                Son 30 günlük site trafiği ve kullanıcı etkileşimi.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pl-2">
                            <div className="h-[200px] flex items-center justify-center bg-slate-50 border border-dashed rounded-md">
                                <span className="text-muted-foreground text-sm font-medium">Grafik Alanı (Recharts Eklenecek)</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Access */}
                    <Card className="col-span-3">
                        <CardHeader>
                            <CardTitle>Hızlı Erişim</CardTitle>
                            <CardDescription>
                                Sık kullanılan yönetim araçları.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4">
                            <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                        <Search size={20} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">Rakip Analizi</p>
                                        <p className="text-xs text-muted-foreground">Yeni bir siteyi analiz et</p>
                                    </div>
                                </div>
                                <Button size="sm" variant="outline" asChild>
                                    <Link href={route('admin.analysis.index')}>Git</Link>
                                </Button>
                            </div>

                            <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">İçerik Editörü</p>
                                        <p className="text-xs text-muted-foreground">Hero alanını düzenle</p>
                                    </div>
                                </div>
                                <Button size="sm" variant="outline" asChild>
                                    <Link href={route('admin.hero.edit')}>Git</Link>
                                </Button>
                            </div>

                            <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">Blog Yönetimi</p>
                                        <p className="text-xs text-muted-foreground">Yeni yazı ekle veya düzenle</p>
                                    </div>
                                </div>
                                <Button size="sm" variant="outline" asChild>
                                    <Link href={route('admin.blog.index')}>Git</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
