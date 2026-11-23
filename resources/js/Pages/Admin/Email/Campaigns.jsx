import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Plus, Send, Edit2, Trash2, Mail, Clock, CheckCircle, XCircle, Eye, AlertTriangle, StopCircle } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Badge } from '@/Components/ui/badge';

export default function Campaigns({ campaigns }) {
    const [showSendModal, setShowSendModal] = useState(false);
    const [selectedCampaign, setSelectedCampaign] = useState(null);
    const [confirmStep, setConfirmStep] = useState(1);
    const [confirmText, setConfirmText] = useState('');

    const handleDelete = (id) => {
        if (confirm('Bu kampanyayı silmek istediğinizden emin misiniz?')) {
            router.delete(`/admin/email/campaigns/${id}`);
        }
    };

    const handleSendClick = (campaign) => {
        setSelectedCampaign(campaign);
        setConfirmStep(1);
        setConfirmText('');
        setShowSendModal(true);
    };

    const handleSendConfirm = () => {
        if (confirmStep === 1) {
            setConfirmStep(2);
        } else if (confirmStep === 2) {
            setConfirmStep(3);
        } else if (confirmStep === 3) {
            if (confirmText.toUpperCase() === 'GÖNDER') {
                router.post(`/admin/email/campaigns/${selectedCampaign.id}/send`, {}, {
                    onSuccess: () => {
                        setShowSendModal(false);
                        setSelectedCampaign(null);
                        setConfirmStep(1);
                        setConfirmText('');
                    }
                });
            }
        }
    };

    const handleCancelCampaign = (id) => {
        if (confirm('Bu kampanyayı iptal etmek istediğinizden emin misiniz? Gönderim durdurulacak.')) {
            router.post(`/admin/email/campaigns/${id}/cancel`);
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
                                        {/* Gönderiliyorsa İPTAL butonu göster */}
                                        {campaign.status === 'sending' && (
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="border-red-500 text-red-600 hover:bg-red-50"
                                                onClick={() => handleCancelCampaign(campaign.id)}
                                            >
                                                <StopCircle className="w-4 h-4 mr-1" />
                                                İptal Et
                                            </Button>
                                        )}
                                        
                                        {/* HER ZAMAN Düzenle butonu göster */}
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => router.visit(`/admin/email/campaigns/${campaign.id}/edit`)}
                                            disabled={campaign.status === 'sending'}
                                        >
                                            <Edit2 className="w-4 h-4 mr-1" />
                                            Düzenle
                                        </Button>
                                        
                                        {/* HER ZAMAN Gönder/Tekrar Gönder butonu göster */}
                                        <Button
                                            size="sm"
                                            onClick={() => handleSendClick(campaign)}
                                            className="bg-emerald-600 hover:bg-emerald-700"
                                            disabled={campaign.status === 'sending'}
                                        >
                                            <Send className="w-4 h-4 mr-1" />
                                            {campaign.status === 'sent' ? 'Tekrar Gönder' : 'Gönder'}
                                        </Button>
                                        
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

            {/* 3 AŞAMALI ONAY MODALI */}
            {showSendModal && selectedCampaign && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl">
                        {/* Adım 1 */}
                        {confirmStep === 1 && (
                            <div className="text-center">
                                <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <AlertTriangle className="w-10 h-10 text-yellow-600" />
                                </div>
                                <h2 className="text-3xl font-black text-slate-900 mb-4">
                                    EMİN MİSİNİZ?
                                </h2>
                                <p className="text-lg text-slate-600 mb-6">
                                    <strong>{selectedCampaign.name}</strong> kampanyasını göndermek üzeresiniz.
                                </p>
                                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
                                    <p className="text-blue-900 font-bold text-xl mb-2">
                                        📧 {selectedCampaign.total_recipients || 'Seçilen'} kişiye gönderilecek
                                    </p>
                                    <p className="text-blue-700">
                                        Konu: {selectedCampaign.subject}
                                    </p>
                                </div>
                                <div className="flex gap-4">
                                    <Button
                                        onClick={() => setShowSendModal(false)}
                                        variant="outline"
                                        className="flex-1 h-14 text-lg"
                                    >
                                        İptal
                                    </Button>
                                    <Button
                                        onClick={handleSendConfirm}
                                        className="flex-1 h-14 text-lg bg-yellow-500 hover:bg-yellow-600"
                                    >
                                        Devam Et
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Adım 2 */}
                        {confirmStep === 2 && (
                            <div className="text-center">
                                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <AlertTriangle className="w-10 h-10 text-orange-600" />
                                </div>
                                <h2 className="text-3xl font-black text-slate-900 mb-4">
                                    GERÇEKTEN EMİN MİSİNİZ?
                                </h2>
                                <p className="text-lg text-slate-600 mb-6">
                                    Bu işlem <strong className="text-red-600">GERİ ALINAMAZ!</strong>
                                </p>
                                <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
                                    <p className="text-red-900 font-bold text-lg mb-3">
                                        ⚠️ DİKKAT!
                                    </p>
                                    <ul className="text-left text-red-800 space-y-2">
                                        <li>✓ Alıcıları kontrol ettiniz mi?</li>
                                        <li>✓ Email içeriğini kontrol ettiniz mi?</li>
                                        <li>✓ Unsubscribe linki var mı?</li>
                                        <li>✓ Test emaili gönderdiniz mi?</li>
                                    </ul>
                                </div>
                                <div className="flex gap-4">
                                    <Button
                                        onClick={() => setShowSendModal(false)}
                                        variant="outline"
                                        className="flex-1 h-14 text-lg"
                                    >
                                        İptal
                                    </Button>
                                    <Button
                                        onClick={handleSendConfirm}
                                        className="flex-1 h-14 text-lg bg-orange-500 hover:bg-orange-600"
                                    >
                                        Evet, Eminim
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Adım 3 - Final Onay */}
                        {confirmStep === 3 && (
                            <div className="text-center">
                                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <AlertTriangle className="w-10 h-10 text-red-600" />
                                </div>
                                <h2 className="text-3xl font-black text-red-600 mb-4">
                                    SON ONAY!
                                </h2>
                                <p className="text-lg text-slate-600 mb-6">
                                    Devam etmek için aşağıya <strong className="text-red-600">"GÖNDER"</strong> yazın
                                </p>
                                <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 mb-6">
                                    <p className="text-red-900 font-black text-2xl mb-4">
                                        🚨 SON UYARI 🚨
                                    </p>
                                    <p className="text-red-800 text-lg">
                                        <strong>{selectedCampaign.total_recipients || 'X'}</strong> kişiye email gönderilecek!
                                    </p>
                                    <p className="text-red-700 mt-2">
                                        Bu işlem geri alınamaz!
                                    </p>
                                </div>
                                <input
                                    type="text"
                                    value={confirmText}
                                    onChange={(e) => setConfirmText(e.target.value)}
                                    placeholder='Buraya "GÖNDER" yazın'
                                    className="w-full h-16 px-6 text-center text-2xl font-bold border-2 border-red-300 rounded-xl mb-6 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                                    autoFocus
                                />
                                <div className="flex gap-4">
                                    <Button
                                        onClick={() => setShowSendModal(false)}
                                        variant="outline"
                                        className="flex-1 h-14 text-lg"
                                    >
                                        İptal
                                    </Button>
                                    <Button
                                        onClick={handleSendConfirm}
                                        disabled={confirmText.toUpperCase() !== 'GÖNDER'}
                                        className="flex-1 h-14 text-lg bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {confirmText.toUpperCase() === 'GÖNDER' ? '✓ GÖNDER' : 'Lütfen "GÖNDER" yazın'}
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
