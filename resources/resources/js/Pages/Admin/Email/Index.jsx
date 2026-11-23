import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/Components/ui/tabs";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import {
    Mail,
    Users,
    FileText,
    Activity,
    Send,
    Plus,
    Trash2,
    Edit,
    Eye,
    Clock,
    CheckCircle,
    XCircle,
    TrendingUp,
    Download,
    Upload,
    Search,
    Filter
} from 'lucide-react';

export default function EmailManagement({ 
    recipients = [], 
    templates = [], 
    campaigns = [], 
    logs = [],
    stats = {}
}) {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [searchTerm, setSearchTerm] = useState('');

    // Dashboard Stats
    const dashboardStats = [
        {
            label: 'Toplam Alıcı',
            value: stats.totalRecipients || 0,
            change: `${stats.activeRecipients || 0} aktif`,
            icon: Users,
            color: 'bg-blue-500'
        },
        {
            label: 'Şablonlar',
            value: stats.totalTemplates || 0,
            change: 'hazır şablon',
            icon: FileText,
            color: 'bg-purple-500'
        },
        {
            label: 'Kampanyalar',
            value: stats.totalCampaigns || 0,
            change: `${stats.sentCampaigns || 0} gönderildi`,
            icon: Mail,
            color: 'bg-green-500'
        },
        {
            label: 'Gönderim Oranı',
            value: `${stats.deliveryRate || 0}%`,
            change: 'başarı oranı',
            icon: TrendingUp,
            color: 'bg-orange-500'
        }
    ];

    return (
        <AdminLayout title="E-posta Yönetimi">
            <Head title="E-posta Yönetimi" />

            <div className="space-y-6">
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-5 bg-white border border-slate-200 p-1 rounded-xl">
                        <TabsTrigger value="dashboard" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                            <Activity className="w-4 h-4 mr-2" />
                            Dashboard
                        </TabsTrigger>
                        <TabsTrigger value="campaigns" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                            <Mail className="w-4 h-4 mr-2" />
                            Kampanyalar
                        </TabsTrigger>
                        <TabsTrigger value="recipients" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                            <Users className="w-4 h-4 mr-2" />
                            Alıcılar
                        </TabsTrigger>
                        <TabsTrigger value="templates" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                            <FileText className="w-4 h-4 mr-2" />
                            Şablonlar
                        </TabsTrigger>
                        <TabsTrigger value="logs" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                            <Eye className="w-4 h-4 mr-2" />
                            Loglar
                        </TabsTrigger>
                    </TabsList>

                    {/* Dashboard Tab */}
                    <TabsContent value="dashboard" className="space-y-6 mt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {dashboardStats.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                    <Card key={index} className="border-slate-200 hover:shadow-lg transition-shadow">
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-slate-600">{stat.label}</p>
                                                    <p className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</p>
                                                    <p className="text-sm text-slate-500 mt-2">{stat.change}</p>
                                                </div>
                                                <div className={`w-14 h-14 rounded-2xl ${stat.color} flex items-center justify-center`}>
                                                    <Icon className="w-7 h-7 text-white" />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="border-slate-200">
                                <CardHeader>
                                    <CardTitle>Son Kampanyalar</CardTitle>
                                    <CardDescription>En son gönderilen e-posta kampanyaları</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {campaigns.slice(0, 5).map((campaign) => (
                                            <div key={campaign.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50">
                                                <div className="flex-1">
                                                    <p className="font-medium text-slate-900">{campaign.subject}</p>
                                                    <p className="text-sm text-slate-500">{campaign.sent_at || 'Henüz gönderilmedi'}</p>
                                                </div>
                                                <Badge variant={campaign.status === 'sent' ? 'success' : 'secondary'}>
                                                    {campaign.status}
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-slate-200">
                                <CardHeader>
                                    <CardTitle>Hızlı İşlemler</CardTitle>
                                    <CardDescription>Sık kullanılan işlemler</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        <Button 
                                            onClick={() => router.visit('/admin/email/campaigns/create')}
                                            className="w-full justify-start bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                                        >
                                            <Plus className="w-4 h-4 mr-2" />
                                            Yeni Kampanya Oluştur
                                        </Button>
                                        <Button 
                                            onClick={() => setActiveTab('recipients')}
                                            variant="outline" 
                                            className="w-full justify-start"
                                        >
                                            <Users className="w-4 h-4 mr-2" />
                                            Alıcı Listesini Yönet
                                        </Button>
                                        <Button 
                                            onClick={() => setActiveTab('templates')}
                                            variant="outline" 
                                            className="w-full justify-start"
                                        >
                                            <FileText className="w-4 h-4 mr-2" />
                                            Şablon Oluştur
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    {/* Campaigns Tab */}
                    <TabsContent value="campaigns" className="space-y-6 mt-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Kampanya ara..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg w-full focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    />
                                </div>
                            </div>
                            <Button 
                                onClick={() => router.visit('/admin/email/campaigns/create')}
                                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                            >
                                <Plus className="w-4 h-4 mr-2" />
                                Yeni Kampanya
                            </Button>
                        </div>

                        <Card className="border-slate-200">
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-slate-50 border-b border-slate-200">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Konu</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Durum</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Alıcı</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Tarih</th>
                                                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">İşlemler</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-200">
                                            {campaigns.map((campaign) => (
                                                <tr key={campaign.id} className="hover:bg-slate-50">
                                                    <td className="px-6 py-4">
                                                        <p className="font-medium text-slate-900">{campaign.subject}</p>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <Badge variant={
                                                            campaign.status === 'sent' ? 'success' :
                                                            campaign.status === 'scheduled' ? 'warning' :
                                                            'secondary'
                                                        }>
                                                            {campaign.status}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-4 text-slate-600">{campaign.recipient_count || 0}</td>
                                                    <td className="px-6 py-4 text-slate-600">{campaign.created_at}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <Button size="sm" variant="ghost">
                                                                <Eye className="w-4 h-4" />
                                                            </Button>
                                                            <Button size="sm" variant="ghost">
                                                                <Edit className="w-4 h-4" />
                                                            </Button>
                                                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                                                                <Trash2 className="w-4 h-4" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Recipients Tab */}
                    <TabsContent value="recipients" className="space-y-6 mt-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        placeholder="Alıcı ara..."
                                        className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg w-full focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    />
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline">
                                    <Upload className="w-4 h-4 mr-2" />
                                    İçe Aktar
                                </Button>
                                <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700">
                                    <Plus className="w-4 h-4 mr-2" />
                                    Alıcı Ekle
                                </Button>
                            </div>
                        </div>

                        <Card className="border-slate-200">
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-slate-50 border-b border-slate-200">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">E-posta</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Ad Soyad</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Durum</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Kayıt Tarihi</th>
                                                <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">İşlemler</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-200">
                                            {recipients.map((recipient) => (
                                                <tr key={recipient.id} className="hover:bg-slate-50">
                                                    <td className="px-6 py-4 font-medium text-slate-900">{recipient.email}</td>
                                                    <td className="px-6 py-4 text-slate-600">{recipient.name || '-'}</td>
                                                    <td className="px-6 py-4">
                                                        <Badge variant={recipient.is_active ? 'success' : 'secondary'}>
                                                            {recipient.is_active ? 'Aktif' : 'Pasif'}
                                                        </Badge>
                                                    </td>
                                                    <td className="px-6 py-4 text-slate-600">{recipient.created_at}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <Button size="sm" variant="ghost">
                                                                <Edit className="w-4 h-4" />
                                                            </Button>
                                                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                                                                <Trash2 className="w-4 h-4" />
                                                            </Button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Templates Tab */}
                    <TabsContent value="templates" className="space-y-6 mt-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900">E-posta Şablonları</h3>
                            <Button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700">
                                <Plus className="w-4 h-4 mr-2" />
                                Yeni Şablon
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {templates.map((template) => (
                                <Card key={template.id} className="border-slate-200 hover:shadow-lg transition-shadow">
                                    <CardHeader>
                                        <CardTitle className="text-lg">{template.name}</CardTitle>
                                        <CardDescription>{template.description}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center justify-between">
                                            <Badge variant="outline">{template.category}</Badge>
                                            <div className="flex gap-2">
                                                <Button size="sm" variant="ghost">
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                                <Button size="sm" variant="ghost">
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                                <Button size="sm" variant="ghost" className="text-red-600">
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    {/* Logs Tab */}
                    <TabsContent value="logs" className="space-y-6 mt-6">
                        <Card className="border-slate-200">
                            <CardHeader>
                                <CardTitle>E-posta Gönderim Logları</CardTitle>
                                <CardDescription>Tüm e-posta gönderim kayıtları</CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-slate-50 border-b border-slate-200">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Alıcı</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Konu</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Durum</th>
                                                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Tarih</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-200">
                                            {logs.map((log) => (
                                                <tr key={log.id} className="hover:bg-slate-50">
                                                    <td className="px-6 py-4 font-medium text-slate-900">{log.recipient_email}</td>
                                                    <td className="px-6 py-4 text-slate-600">{log.subject}</td>
                                                    <td className="px-6 py-4">
                                                        {log.status === 'sent' ? (
                                                            <Badge variant="success">
                                                                <CheckCircle className="w-3 h-3 mr-1" />
                                                                Gönderildi
                                                            </Badge>
                                                        ) : (
                                                            <Badge variant="destructive">
                                                                <XCircle className="w-3 h-3 mr-1" />
                                                                Başarısız
                                                            </Badge>
                                                        )}
                                                    </td>
                                                    <td className="px-6 py-4 text-slate-600">{log.sent_at}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </AdminLayout>
    );
}
