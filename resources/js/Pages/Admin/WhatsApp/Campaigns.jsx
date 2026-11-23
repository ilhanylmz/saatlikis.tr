import { Head, router, Link } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';
import { Card } from '@/Components/ui/card';
import { 
    Send, 
    Plus, 
    Eye,
    Trash2,
    Clock,
    CheckCircle,
    XCircle,
    Users,
    MessageSquare,
    FileText
} from 'lucide-react';

const WhatsAppTabs = ({ active }) => {
    const tabs = [
        { name: 'Kişiler', href: '/admin/whatsapp/contacts', icon: Users, key: 'contacts' },
        { name: 'Şablonlar', href: '/admin/whatsapp/templates', icon: FileText, key: 'templates' },
        { name: 'Kampanyalar', href: '/admin/whatsapp/campaigns', icon: MessageSquare, key: 'campaigns' },
        { name: 'Loglar', href: '/admin/whatsapp/logs', icon: Eye, key: 'logs' },
    ];

    return (
        <div className="flex gap-2 mb-6 border-b pb-4">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = active === tab.key;
                return (
                    <Link
                        key={tab.key}
                        href={tab.href}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                            isActive
                                ? 'bg-green-600 text-white shadow-lg'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        <Icon className="w-4 h-4" />
                        {tab.name}
                    </Link>
                );
            })}
        </div>
    );
};

export default function Campaigns({ campaigns, stats }) {
    const handleDelete = (id) => {
        if (confirm('Bu kampanyayı silmek istediğinizden emin misiniz?')) {
            router.delete(`/admin/whatsapp/campaigns/${id}`);
        }
    };

    const handleSend = (id) => {
        if (confirm('Kampanyayı şimdi göndermek istediğinizden emin misiniz?')) {
            router.post(`/admin/whatsapp/campaigns/${id}/send`);
        }
    };

    const statusColors = {
        draft: 'secondary',
        scheduled: 'warning',
        sending: 'info',
        sent: 'success',
        failed: 'destructive'
    };

    const statusLabels = {
        draft: 'Taslak',
        scheduled: 'Zamanlanmış',
        sending: 'Gönderiliyor',
        sent: 'Gönderildi',
        failed: 'Başarısız'
    };

    return (
        <AdminLayout>
            <Head title="WhatsApp Kampanyalar" />

            <div className="space-y-6">
                <WhatsAppTabs active="campaigns" />

                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">WhatsApp Kampanyalar</h1>
                        <p className="text-gray-600 mt-1">
                            Toplu mesaj kampanyalarınızı yönetin
                        </p>
                    </div>
                    <Button onClick={() => router.get('/admin/whatsapp/campaigns/create')}>
                        <Plus className="w-4 h-4 mr-2" />
                        Yeni Kampanya
                    </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Toplam Kampanya</p>
                                <p className="text-2xl font-bold">{stats.total}</p>
                            </div>
                            <MessageSquare className="w-8 h-8 text-blue-500" />
                        </div>
                    </Card>
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Gönderildi</p>
                                <p className="text-2xl font-bold text-green-600">{stats.sent}</p>
                            </div>
                            <CheckCircle className="w-8 h-8 text-green-500" />
                        </div>
                    </Card>
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Zamanlanmış</p>
                                <p className="text-2xl font-bold text-yellow-600">{stats.scheduled}</p>
                            </div>
                            <Clock className="w-8 h-8 text-yellow-500" />
                        </div>
                    </Card>
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Toplam Alıcı</p>
                                <p className="text-2xl font-bold text-blue-600">{stats.total_recipients}</p>
                            </div>
                            <Users className="w-8 h-8 text-blue-500" />
                        </div>
                    </Card>
                </div>

                {/* Campaigns List */}
                <div className="space-y-4">
                    {campaigns.map((campaign) => (
                        <Card key={campaign.id} className="p-6">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-xl font-semibold">{campaign.name}</h3>
                                        <Badge variant={statusColors[campaign.status]}>
                                            {statusLabels[campaign.status]}
                                        </Badge>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                                        <div>
                                            <p className="text-sm text-gray-600">Şablon</p>
                                            <p className="font-medium">{campaign.template?.name || '-'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Toplam Alıcı</p>
                                            <p className="font-medium">{campaign.total_recipients}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Gönderilen</p>
                                            <p className="font-medium text-blue-600">{campaign.sent_count}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-600">Teslim Edilen</p>
                                            <p className="font-medium text-green-600">{campaign.delivered_count}</p>
                                        </div>
                                    </div>

                                    {campaign.status === 'sent' && (
                                        <div className="mt-4 p-3 bg-gray-50 rounded">
                                            <div className="flex gap-6 text-sm">
                                                <div>
                                                    <span className="text-gray-600">Başarı Oranı: </span>
                                                    <span className="font-semibold text-green-600">
                                                        {campaign.total_recipients > 0 
                                                            ? Math.round((campaign.delivered_count / campaign.total_recipients) * 100)
                                                            : 0}%
                                                    </span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-600">Okunma: </span>
                                                    <span className="font-semibold">{campaign.read_count}</span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-600">Başarısız: </span>
                                                    <span className="font-semibold text-red-600">{campaign.failed_count}</span>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div className="mt-3 text-sm text-gray-500">
                                        {campaign.scheduled_at && (
                                            <span>Zamanlanma: {new Date(campaign.scheduled_at).toLocaleString('tr-TR')}</span>
                                        )}
                                        {campaign.sent_at && (
                                            <span className="ml-4">Gönderilme: {new Date(campaign.sent_at).toLocaleString('tr-TR')}</span>
                                        )}
                                    </div>
                                </div>

                                <div className="flex gap-2 ml-4">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => router.get(`/admin/whatsapp/campaigns/${campaign.id}`)}
                                    >
                                        <Eye className="w-4 h-4" />
                                    </Button>
                                    {campaign.status === 'draft' && (
                                        <Button
                                            variant="default"
                                            size="sm"
                                            onClick={() => handleSend(campaign.id)}
                                        >
                                            <Send className="w-4 h-4" />
                                        </Button>
                                    )}
                                    {['draft', 'failed'].includes(campaign.status) && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDelete(campaign.id)}
                                        >
                                            <Trash2 className="w-4 h-4 text-red-600" />
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}

                    {campaigns.length === 0 && (
                        <Card className="p-12 text-center">
                            <MessageSquare className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                            <h3 className="text-lg font-semibold mb-2">Henüz kampanya yok</h3>
                            <p className="text-gray-600 mb-4">
                                İlk WhatsApp kampanyanızı oluşturun
                            </p>
                            <Button onClick={() => router.get('/admin/whatsapp/campaigns/create')}>
                                <Plus className="w-4 h-4 mr-2" />
                                Kampanya Oluştur
                            </Button>
                        </Card>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
