import { Head, router, Link } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Card } from '@/Components/ui/card';
import { 
    Search, 
    Phone,
    CheckCircle,
    XCircle,
    Clock,
    Eye,
    MessageSquare,
    Send,
    CheckCheck,
    Users,
    FileText,
    Webhook,
    Info,
    Copy,
    CheckCircle2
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

export default function Logs({ logs, stats, filters, webhookInfo }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [statusFilter, setStatusFilter] = useState(filters?.status || 'all');
    const [showWebhookInfo, setShowWebhookInfo] = useState(false);

    const handleFilter = () => {
        router.get('/admin/whatsapp/logs', {
            search,
            status: statusFilter !== 'all' ? statusFilter : undefined
        }, {
            preserveState: true
        });
    };

    const statusColors = {
        sent: 'info',
        delivered: 'success',
        read: 'success',
        failed: 'destructive',
        pending: 'warning'
    };

    const statusIcons = {
        sent: Send,
        delivered: CheckCircle,
        read: CheckCheck,
        failed: XCircle,
        pending: Clock
    };

    const statusLabels = {
        sent: 'Gönderildi',
        delivered: 'Teslim Edildi',
        read: 'Okundu',
        failed: 'Başarısız',
        pending: 'Bekliyor'
    };

    return (
        <AdminLayout>
            <Head title="WhatsApp Logları" />

            <div className="space-y-6">
                <WhatsAppTabs active="logs" />

                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold">WhatsApp Mesaj Logları</h1>
                    <p className="text-gray-600 mt-1">
                        Gönderilen tüm WhatsApp mesajlarını görüntüleyin
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Toplam</p>
                                <p className="text-2xl font-bold">{stats.total}</p>
                            </div>
                            <MessageSquare className="w-8 h-8 text-blue-500" />
                        </div>
                    </Card>
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Gönderildi</p>
                                <p className="text-2xl font-bold text-blue-600">{stats.sent}</p>
                            </div>
                            <Send className="w-8 h-8 text-blue-500" />
                        </div>
                    </Card>
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Teslim Edildi</p>
                                <p className="text-2xl font-bold text-green-600">{stats.delivered}</p>
                            </div>
                            <CheckCircle className="w-8 h-8 text-green-500" />
                        </div>
                    </Card>
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Okundu</p>
                                <p className="text-2xl font-bold text-green-600">{stats.read}</p>
                            </div>
                            <CheckCheck className="w-8 h-8 text-green-500" />
                        </div>
                    </Card>
                    <Card className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Başarısız</p>
                                <p className="text-2xl font-bold text-red-600">{stats.failed}</p>
                            </div>
                            <XCircle className="w-8 h-8 text-red-500" />
                        </div>
                    </Card>
                </div>

                {/* Filters */}
                <Card className="p-4">
                    <div className="flex gap-4 items-center">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <Input
                                type="text"
                                placeholder="Telefon numarası ara..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleFilter()}
                                className="pl-10"
                            />
                        </div>
                        <select
                            className="border rounded-md px-4"
                            value={statusFilter}
                            onChange={(e) => {
                                setStatusFilter(e.target.value);
                                setTimeout(handleFilter, 100);
                            }}
                        >
                            <option value="all">Tüm Durumlar</option>
                            <option value="sent">Gönderildi</option>
                            <option value="delivered">Teslim Edildi</option>
                            <option value="read">Okundu</option>
                            <option value="failed">Başarısız</option>
                            <option value="pending">Bekliyor</option>
                        </select>
                        <button
                            onClick={() => setShowWebhookInfo(!showWebhookInfo)}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <Webhook className="w-4 h-4" />
                            Webhook Bilgisi
                        </button>
                    </div>
                </Card>

                {/* Webhook Info */}
                {showWebhookInfo && webhookInfo && (
                    <Card className="p-6 bg-blue-50 border-blue-200">
                        <div className="flex items-start gap-3 mb-4">
                            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg mb-2">Webhook Kurulum Bilgisi</h3>
                                <p className="text-sm text-gray-600 mb-4">
                                    Mesaj teslim durumlarının otomatik güncellenmesi için bu webhook URL'ini Maytapi console'a eklemelisiniz.
                                </p>
                                
                                <div className="bg-white rounded-lg p-4 mb-4">
                                    <label className="text-xs font-medium text-gray-500 mb-2 block">Webhook URL</label>
                                    <div className="flex items-center gap-2">
                                        <code className="flex-1 bg-gray-100 px-3 py-2 rounded text-sm font-mono">
                                            {webhookInfo.url}
                                        </code>
                                        <button
                                            onClick={() => {
                                                navigator.clipboard.writeText(webhookInfo.url);
                                                alert('Webhook URL kopyalandı!');
                                            }}
                                            className="p-2 hover:bg-gray-100 rounded transition-colors"
                                            title="Kopyala"
                                        >
                                            <Copy className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center gap-2 text-sm">
                                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                                        <span>CSRF korumasından muaf</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                                        <span>Çoklu webhook formatı desteği</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                                        <span>Otomatik durum güncelleme</span>
                                    </div>
                                </div>

                                {webhookInfo.recent_webhooks && webhookInfo.recent_webhooks.length > 0 && (
                                    <div className="bg-white rounded-lg p-4">
                                        <h4 className="font-medium text-sm mb-2">Son Webhook Çağrıları ({webhookInfo.recent_webhooks.length})</h4>
                                        <div className="space-y-1 max-h-40 overflow-y-auto">
                                            {webhookInfo.recent_webhooks.map((webhook, index) => (
                                                <div key={index} className="text-xs font-mono text-gray-600 bg-gray-50 p-2 rounded">
                                                    <span className="text-blue-600">{webhook.time}</span> - {webhook.line.substring(0, 100)}...
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {(!webhookInfo.recent_webhooks || webhookInfo.recent_webhooks.length === 0) && (
                                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                        <div className="flex items-start gap-2">
                                            <Info className="w-4 h-4 text-yellow-600 mt-0.5" />
                                            <div className="text-sm text-yellow-800">
                                                <p className="font-medium mb-1">Henüz webhook çağrısı alınmadı</p>
                                                <p>Maytapi console'da webhook URL'ini ayarladıysanız, bir test mesajı göndererek kontrol edin.</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="mt-4 pt-4 border-t">
                                    <p className="text-xs text-gray-500">
                                        Detaylı kurulum için <code className="bg-gray-100 px-2 py-1 rounded">WHATSAPP_WEBHOOK_FIX.md</code> dosyasına bakın.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Card>
                )}

                {/* Logs Table */}
                <Card>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Telefon
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Kampanya
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Şablon
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Durum
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Gönderilme
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Teslim
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Okunma
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {logs.data?.map((log) => {
                                    const StatusIcon = statusIcons[log.status];
                                    return (
                                        <tr key={log.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <Phone className="w-4 h-4 mr-2 text-green-600" />
                                                    <span className="font-mono text-sm">{log.phone}</span>
                                                </div>
                                                {log.contact && (
                                                    <div className="text-xs text-gray-500 mt-1">
                                                        {log.contact.name}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                {log.campaign ? (
                                                    <span className="text-sm">{log.campaign.name}</span>
                                                ) : (
                                                    <span className="text-gray-400 text-sm">-</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                {log.template ? (
                                                    <span className="text-sm">{log.template.name}</span>
                                                ) : (
                                                    <span className="text-gray-400 text-sm">-</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge variant={statusColors[log.status]}>
                                                    <StatusIcon className="w-3 h-3 mr-1" />
                                                    {statusLabels[log.status]}
                                                </Badge>
                                                {log.error_message && (
                                                    <div className="text-xs text-red-600 mt-1">
                                                        {log.error_message}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {log.sent_at 
                                                    ? new Date(log.sent_at).toLocaleString('tr-TR', {
                                                        day: '2-digit',
                                                        month: '2-digit',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })
                                                    : '-'
                                                }
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {log.delivered_at 
                                                    ? new Date(log.delivered_at).toLocaleString('tr-TR', {
                                                        day: '2-digit',
                                                        month: '2-digit',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })
                                                    : '-'
                                                }
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {log.read_at 
                                                    ? new Date(log.read_at).toLocaleString('tr-TR', {
                                                        day: '2-digit',
                                                        month: '2-digit',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })
                                                    : '-'
                                                }
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {logs.links && (
                        <div className="px-6 py-4 border-t flex justify-between items-center">
                            <div className="text-sm text-gray-600">
                                {logs.from}-{logs.to} / {logs.total} kayıt
                            </div>
                            <div className="flex gap-2">
                                {logs.links.map((link, index) => (
                                    <button
                                        key={index}
                                        onClick={() => link.url && router.get(link.url)}
                                        disabled={!link.url}
                                        className={`px-3 py-1 rounded ${
                                            link.active
                                                ? 'bg-blue-600 text-white'
                                                : link.url
                                                ? 'bg-gray-100 hover:bg-gray-200'
                                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </AdminLayout>
    );
}
