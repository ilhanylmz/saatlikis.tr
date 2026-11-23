import React from 'react';
import { Head, router } from '@inertiajs/react';
import { Plus, Send, Edit2, Trash2, Mail, Clock, CheckCircle, XCircle, Eye } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';

export default function Campaigns({ campaigns }) {
    const handleDelete = (id) => {
        if (confirm('Bu kampanyayı silmek istediğinizden emin misiniz?')) {
            router.delete(`/admin/email/campaigns/${id}`);
        }
    };

    const handleSend = (id) => {
        if (confirm('Bu kampanyayı şimdi göndermek istediğinizden emin misiniz? Bu işlem geri alınamaz.')) {
            router.post(`/admin/email/campaigns/${id}/send`);
        }
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
            draft: { label: 'Taslak', className: 'bg-slate-100 text-slate-700' },
            scheduled: { label: 'Zamanlanmış', className: 'bg-blue-100 text-blue-700' },
            sending: { label: 'Gönderiliyor', className: 'bg-yellow-100 text-yellow-700' },
            sent: { label: 'Gönderildi', className: 'bg-emerald-100 text-emerald-700' },
            failed: { label: 'Başarısız', className: 'bg-red-100 text-red-700' },
        };
        const config = statusConfig[status] || statusConfig.draft;
        return <Badge className={config.className}>{config.label}</Badge>;
    };

    return (
        <>
            <Head title="Email Kampanyaları - Admin" />
            
            <div className="p-6 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 mb-2">Email Kampanyaları</h1>
                        <p className="text-slate-600">Toplu email gönderimlerinizi yönetin</p>
                    </div>
                    <Button onClick={() => router.visit('/admin/email/campaigns/create')}>
                        <Plus className="w-4 h-4 mr-2" />
                        Yeni Kampanya
                    </Button>
                </div>

                {/* Campaigns List */}
                <div className="space-y-4">
                    {campaigns.data.length === 0 ? (
                        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
                            <Mail className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Henüz kampanya yok</h3>
                            <p className="text-slate-600 mb-6">İlk email kampanyanızı oluşturun</p>
                            <Button onClick={() => router.visit('/admin/email/campaigns/create')}>
                                <Plus className="w-4 h-4 mr-2" />
                                Kampanya Oluştur
                            </Button>
                        </div>
                    ) : (
                        campaigns.data.map((campaign) => (
                            <div key={campaign.id} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-shadow">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-xl font-black text-slate-900">{campaign.name}</h3>
                                            {getStatusBadge(campaign.status)}
                                        </div>
                                        <p className="text-slate-600 mb-4">{campaign.subject}</p>
                                        
                                        <div className="flex flex-wrap gap-4 text-sm">
                                            {campaign.total_recipients > 0 && (
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <Mail className="w-4 h-4" />
                                                    <span>{campaign.total_recipients} alıcı</span>
                                                </div>
                                            )}
                                            {campaign.sent_count > 0 && (
                                                <div className="flex items-center gap-2 text-emerald-600">
                                                    <CheckCircle className="w-4 h-4" />
                                                    <span>{campaign.sent_count} gönderildi</span>
                                                </div>
                                            )}
                                            {campaign.failed_count > 0 && (
                                                <div className="flex items-center gap-2 text-red-600">
                                                    <XCircle className="w-4 h-4" />
                                                    <span>{campaign.failed_count} başarısız</span>
                                                </div>
                                            )}
                                            {campaign.sent_at && (
                                                <div className="flex items-center gap-2 text-slate-600">
                                                    <Clock className="w-4 h-4" />
                                                    <span>{new Date(campaign.sent_at).toLocaleString('tr-TR')}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-2 ml-4">
                                        {campaign.status === 'draft' && (
                                            <>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => router.visit(`/admin/email/campaigns/${campaign.id}/edit`)}
                                                >
                                                    <Edit2 className="w-4 h-4 mr-1" />
                                                    Düzenle
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleSend(campaign.id)}
                                                    className="bg-emerald-600 hover:bg-emerald-700"
                                                >
                                                    <Send className="w-4 h-4 mr-1" />
                                                    Gönder
                                                </Button>
                                            </>
                                        )}
                                        {campaign.status === 'sent' && (
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => router.visit(`/admin/email/campaigns/${campaign.id}/edit`)}
                                            >
                                                <Eye className="w-4 h-4 mr-1" />
                                                Görüntüle
                                            </Button>
                                        )}
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                            onClick={() => handleDelete(campaign.id)}
                                            disabled={campaign.status === 'sending'}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Pagination */}
                {campaigns.last_page > 1 && (
                    <div className="mt-6 flex items-center justify-center gap-2">
                        {campaigns.links.map((link, idx) => (
                            <button
                                key={idx}
                                onClick={() => link.url && router.visit(link.url)}
                                disabled={!link.url}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                    link.active
                                        ? 'bg-orange-600 text-white'
                                        : link.url
                                        ? 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                }`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
