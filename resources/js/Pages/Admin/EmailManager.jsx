import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Mail, Users, FileText, Send, Plus, Trash2, Eye, Upload, Copy, Folder, Grid, List, Sparkles, Edit, X, Search, MailX, AlertTriangle } from 'lucide-react';

export default function EmailManager({ 
    recipients = [], 
    templates = [], 
    campaigns = [], 
    logs = [],
    groups = [],
    stats = {}
}) {
    const [activeTab, setActiveTab] = useState('campaigns');
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState('');
    const [selectedRecipients, setSelectedRecipients] = useState([]);
    const [bulkEmails, setBulkEmails] = useState('');
    const [draggedRecipient, setDraggedRecipient] = useState(null);
    const [viewMode, setViewMode] = useState('groups');
    const [selectedGroup, setSelectedGroup] = useState(null);
    const [editingRecipient, setEditingRecipient] = useState(null);
    const [previewTemplate, setPreviewTemplate] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [groupSearchTerm, setGroupSearchTerm] = useState('');
    
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        group_name: '',
        group_color: '#3b82f6',
        group_description: '',
        template_name: '',
        template_subject: '',
        template_html: '',
        template_category: 'general',
    });

    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

    // Handlers
    const handleSendCampaign = (id) => {
        if (confirm('Kampanyayı göndermek istediğinize emin misiniz?')) {
            router.post(`/admin/email/campaigns/${id}/send`, {}, {
                onSuccess: () => alert('Kampanya gönderiliyor!'),
            });
        }
    };

    const handleDuplicateCampaign = (id) => {
        router.post(`/admin/email/campaigns/${id}/duplicate`, {}, {
            onSuccess: () => alert('Kampanya kopyalandı!'),
        });
    };

    const handleDelete = (type, id) => {
        if (confirm('Silmek istediğinize emin misiniz?')) {
            router.delete(`/admin/email/${type}/${id}`, {
                onSuccess: () => alert('Silindi!'),
            });
        }
    };

    const handleAddRecipient = (e) => {
        e.preventDefault();
        router.post('/admin/email/recipients', {
            email: formData.email,
            name: formData.name,
        }, {
            onSuccess: () => {
                alert('Alıcı eklendi!');
                setFormData({ ...formData, name: '', email: '' });
                setShowModal(false);
            },
            onError: (errors) => {
                if (errors.email) {
                    alert('Hata: ' + errors.email);
                } else {
                    alert('Hata: Bilinmeyen hata');
                }
            }
        });
    };

    const handleBulkAdd = (e) => {
        e.preventDefault();
        router.post('/admin/email/recipients/bulk-import', { emails: bulkEmails }, {
            onSuccess: () => {
                alert('Alıcılar eklendi!');
                setBulkEmails('');
                setShowModal(false);
            }
        });
    };

    const handleCreateGroup = (e) => {
        e.preventDefault();
        router.post('/admin/email/groups', {
            name: formData.group_name,
            color: formData.group_color,
            description: formData.group_description,
        }, {
            onSuccess: () => {
                alert('Grup oluşturuldu!');
                setFormData({ ...formData, group_name: '', group_color: '#3b82f6', group_description: '' });
                setShowModal(false);
            },
            onError: (errors) => {
                alert('Hata: ' + (errors.name || 'Bilinmeyen hata'));
            }
        });
    };

    const handleDrop = (e, groupId) => {
        e.preventDefault();
        if (!draggedRecipient) return;
        router.post(`/admin/email/groups/${groupId}/recipients`, {
            recipient_ids: [draggedRecipient.id]
        }, {
            onSuccess: () => setDraggedRecipient(null)
        });
    };

    const handleAddSelectedToGroup = (groupId) => {
        if (selectedRecipients.length === 0) {
            alert('Lütfen alıcı seçin!');
            return;
        }
        router.post(`/admin/email/groups/${groupId}/recipients`, {
            recipient_ids: selectedRecipients
        }, {
            onSuccess: () => {
                alert('Alıcılar gruba eklendi!');
                setSelectedRecipients([]);
            }
        });
    };

    const handleRemoveFromGroup = (groupId, recipientId) => {
        if (confirm('Bu alıcıyı gruptan çıkartmak istediğinize emin misiniz?')) {
            router.delete(`/admin/email/groups/${groupId}/recipients/${recipientId}`, {
                onSuccess: () => alert('Alıcı gruptan çıkartıldı!')
            });
        }
    };

    const handleEditRecipient = (recipient) => {
        setEditingRecipient(recipient);
        setFormData({
            ...formData,
            name: recipient.name || '',
            email: recipient.email
        });
        setModalType('edit-recipient');
        setShowModal(true);
    };

    const handleUpdateRecipient = (e) => {
        e.preventDefault();
        router.post(`/admin/email/recipients/${editingRecipient.id}`, {
            email: formData.email,
            name: formData.name,
        }, {
            onSuccess: () => {
                alert('Alıcı güncellendi!');
                setShowModal(false);
                setEditingRecipient(null);
            },
            onError: (errors) => {
                alert('Hata: ' + (errors.email || 'Bilinmeyen hata'));
            }
        });
    };

    const handleViewGroup = (group) => {
        setSelectedGroup(group);
        setModalType('view-group');
        setShowModal(true);
    };

    const handlePreviewTemplate = (template) => {
        setPreviewTemplate(template);
        setModalType('preview-template');
        setShowModal(true);
    };

    const handleUseTemplate = (templateId) => {
        router.visit(`/admin/email/campaigns/create?template_id=${templateId}`);
    };

    const handleCreateTemplate = (e) => {
        e.preventDefault();
        router.post('/admin/email/templates', {
            name: formData.template_name,
            subject: formData.template_subject,
            html_content: formData.template_html,
            category: formData.template_category || 'general',
        }, {
            onSuccess: () => {
                alert('Şablon oluşturuldu!');
                setFormData({ 
                    ...formData, 
                    template_name: '', 
                    template_subject: '', 
                    template_html: '',
                    template_category: 'general'
                });
                setShowModal(false);
            },
            onError: (errors) => {
                alert('Hata: ' + (errors.name || errors.html_content || 'Bilinmeyen hata'));
            }
        });
    };

    const toggleRecipient = (id) => {
        setSelectedRecipients(prev => 
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    // Filter recipients based on search
    const filteredRecipients = recipients.filter(recipient => {
        if (!searchTerm) return true;
        const search = searchTerm.toLowerCase();
        return (
            recipient.email?.toLowerCase().includes(search) ||
            recipient.name?.toLowerCase().includes(search)
        );
    });

    // Filter groups based on search
    const filteredGroups = groups.filter(group => {
        if (!groupSearchTerm) return true;
        const search = groupSearchTerm.toLowerCase();
        return (
            group.name?.toLowerCase().includes(search) ||
            group.description?.toLowerCase().includes(search)
        );
    });

    return (
        <AdminLayout title="E-posta Yönetimi">
            <Head title="E-posta Yönetimi" />

            {/* Minimal Stats */}
            <div className="grid grid-cols-6 gap-4 mb-6">
                {[
                    { icon: Users, label: 'Alıcılar', value: stats.totalRecipients || 0, color: 'blue' },
                    { icon: Folder, label: 'Gruplar', value: stats.totalGroups || 0, color: 'purple' },
                    { icon: FileText, label: 'Şablonlar', value: stats.totalTemplates || 0, color: 'green' },
                    { icon: Mail, label: 'Kampanyalar', value: stats.totalCampaigns || 0, color: 'orange' },
                    { icon: Sparkles, label: 'Başarı', value: `${stats.deliveryRate || 0}%`, color: 'emerald' },
                    { icon: MailX, label: 'Mail İstemiyor', value: stats.unsubscribed || 0, color: 'red', special: true },
                ].map((stat, i) => (
                    <Card key={i} className={`border-0 shadow-sm hover:shadow-md transition-shadow ${
                        stat.special ? 'bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200' : ''
                    }`}>
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className={`text-sm mb-1 font-semibold ${
                                        stat.special ? 'text-red-700' : 'text-slate-600'
                                    }`}>{stat.label}</p>
                                    <p className={`text-3xl font-bold ${
                                        stat.special ? 'text-red-600' : 'text-slate-900'
                                    }`}>{stat.value}</p>
                                </div>
                                <stat.icon className={`w-10 h-10 ${
                                    stat.special ? 'text-red-500 opacity-30' : `text-${stat.color}-500 opacity-20`
                                }`} />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Minimal Tabs */}
            <div className="flex gap-2 mb-6">
                {[
                    { id: 'campaigns', icon: Mail, label: 'Kampanyalar' },
                    { id: 'recipients', icon: Users, label: 'Alıcılar & Gruplar' },
                    { id: 'templates', icon: FileText, label: 'Şablonlar' },
                    { id: 'logs', icon: Eye, label: 'Loglar' },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                            activeTab === tab.id
                                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                                : 'bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                        <tab.icon className="w-5 h-5" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Campaigns Tab */}
            {activeTab === 'campaigns' && (
                <Card className="border-0 shadow-sm">
                    <CardHeader className="border-b bg-slate-50">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-2xl">Kampanyalar</CardTitle>
                            <Button onClick={() => router.visit('/admin/email/campaigns/create')} className="bg-green-500 hover:bg-green-600">
                                <Plus className="w-4 h-4 mr-2" />
                                Yeni Kampanya
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        {campaigns.length === 0 ? (
                            <div className="text-center py-20">
                                <Mail className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                                <p className="text-xl text-slate-500">Henüz kampanya yok</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {campaigns.map(campaign => (
                                    <Card key={campaign.id} className="border hover:shadow-md transition-shadow">
                                        <CardContent className="p-4">
                                        <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-lg font-bold">{campaign.name}</h3>
                                                    <Badge variant={campaign.status === 'sent' ? 'success' : 'secondary'}>
                                                        {campaign.status === 'sent' ? 'Gönderildi' : 'Taslak'}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm text-slate-600">{campaign.subject}</p>
                                                <p className="text-xs text-slate-500 mt-1">
                                                    {campaign.total_recipients || 0} alıcı • {campaign.sent_count || 0} gönderildi
                                                </p>
                                            </div>
                                            <div className="flex gap-2">
                                                {campaign.status === 'draft' && (
                                                    <>
                                                        <Button 
                                                            size="sm" 
                                                            variant="outline"
                                                            onClick={() => router.visit(`/admin/email/campaigns/${campaign.id}/edit`)}
                                                            title="Düzenle"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </Button>
                                                        <Button size="sm" onClick={() => handleSendCampaign(campaign.id)} className="bg-green-500">
                                                            <Send className="w-4 h-4" />
                                                        </Button>
                                                    </>
                                                )}
                                                {campaign.status === 'sent' && (
                                                    <>
                                                        <Button 
                                                            size="sm" 
                                                            variant="outline" 
                                                            onClick={() => router.visit(`/admin/email/campaigns/${campaign.id}/analytics`)}
                                                            title="İstatistikler"
                                                        >
                                                            <Eye className="w-4 h-4" />
                                                        </Button>
                                                        <Button size="sm" variant="outline" onClick={() => handleDuplicateCampaign(campaign.id)}>
                                                            <Copy className="w-4 h-4" />
                                                        </Button>
                                                    </>
                                                )}
                                                <Button 
                                                    size="sm" 
                                                    variant="outline" 
                                                    onClick={() => handleDelete('campaigns', campaign.id)} 
                                                    className="text-red-600 hover:bg-red-50"
                                                    title="Sil"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

            {/* Recipients & Groups Tab */}
            {activeTab === 'recipients' && (
                <div className="space-y-4">
                    {/* Toolbar */}
                    <Card className="border-0 shadow-sm">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex gap-2">
                                    <Button
                                        onClick={() => setViewMode('groups')}
                                        variant={viewMode === 'groups' ? 'default' : 'outline'}
                                        size="sm"
                                    >
                                        <Grid className="w-4 h-4 mr-2" />
                                        Gruplar
                                    </Button>
                                    <Button
                                        onClick={() => setViewMode('list')}
                                        variant={viewMode === 'list' ? 'default' : 'outline'}
                                        size="sm"
                                    >
                                        <List className="w-4 h-4 mr-2" />
                                        Liste
                                    </Button>
                                </div>
                                
                                {/* Search Input */}
                                <div className="flex-1 max-w-md">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            placeholder="Alıcı ara (e-posta veya isim)..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full px-4 py-2 pl-10 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        />
                                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    {selectedRecipients.length > 0 && (
                                        <Badge className="px-4 py-2">{selectedRecipients.length} seçili</Badge>
                                    )}
                                    <Button size="sm" variant="outline" onClick={() => { setModalType('group'); setShowModal(true); }}>
                                        <Folder className="w-4 h-4 mr-2" />
                                        Grup
                                    </Button>
                                    <Button size="sm" variant="outline" onClick={() => { setModalType('bulk'); setShowModal(true); }}>
                                        <Upload className="w-4 h-4 mr-2" />
                                        Toplu
                                    </Button>
                                    <Button size="sm" className="bg-green-500" onClick={() => { setModalType('recipient'); setShowModal(true); }}>
                                        <Plus className="w-4 h-4 mr-2" />
                                        Ekle
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Groups View */}
                    {viewMode === 'groups' && (
                        <div className="grid grid-cols-4 gap-4">
                            {/* Groups Column */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-lg font-bold text-slate-900">Gruplar</h3>
                                </div>
                                
                                {/* Group Search */}
                                <div className="relative mb-3">
                                    <input
                                        type="text"
                                        placeholder="Grup ara..."
                                        value={groupSearchTerm}
                                        onChange={(e) => setGroupSearchTerm(e.target.value)}
                                        className="w-full px-3 py-2 pl-9 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    />
                                    <Folder className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                                </div>

                                {filteredGroups.length === 0 ? (
                                    <Card className="border-2 border-dashed">
                                        <CardContent className="p-6 text-center">
                                            <Folder className="w-12 h-12 mx-auto mb-2 text-slate-300" />
                                            <p className="text-sm text-slate-500">
                                                {groupSearchTerm ? 'Grup bulunamadı' : 'Grup yok'}
                                            </p>
                                        </CardContent>
                                    </Card>
                                ) : (
                                    filteredGroups.map(group => (
                                        <Card
                                            key={group.id}
                                            className="border-2 hover:shadow-md transition-all cursor-pointer"
                                            style={{ borderColor: group.color }}
                                            onDragOver={(e) => e.preventDefault()}
                                            onDrop={(e) => handleDrop(e, group.id)}
                                        >
                                            <CardContent className="p-4">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: group.color + '20' }}>
                                                        <Folder className="w-4 h-4" style={{ color: group.color }} />
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="font-bold text-sm">{group.name}</h4>
                                                        <p className="text-xs text-slate-500">{group.recipients_count || 0} alıcı</p>
                                                    </div>
                                                    <div className="flex gap-1">
                                                        <Button 
                                                            size="sm" 
                                                            variant="ghost" 
                                                            onClick={() => handleViewGroup(group)}
                                                            className="text-blue-600 hover:bg-blue-50"
                                                            title="Detaylar"
                                                        >
                                                            <Eye className="w-3 h-3" />
                                                        </Button>
                                                        <Button 
                                                            size="sm" 
                                                            variant="ghost" 
                                                            onClick={() => handleDelete('groups', group.id)}
                                                            className="text-red-600 hover:bg-red-50"
                                                            title="Grubu Sil"
                                                        >
                                                            <Trash2 className="w-3 h-3" />
                                                        </Button>
                                                    </div>
                                                </div>
                                                {selectedRecipients.length > 0 && (
                                                    <Button
                                                        size="sm"
                                                        className="w-full"
                                                        style={{ backgroundColor: group.color }}
                                                        onClick={() => handleAddSelectedToGroup(group.id)}
                                                    >
                                                        Seçilenleri Ekle
                                                    </Button>
                                                )}
                                            </CardContent>
                                        </Card>
                                    ))
                                )}
                            </div>

                            {/* Recipients Column */}
                            <div className="col-span-3">
                                <h3 className="text-lg font-bold text-slate-900 mb-3">
                                    Alıcılar {searchTerm && `(${filteredRecipients.length} sonuç)`}
                                </h3>
                                <div className="grid grid-cols-3 gap-3">
                                    {filteredRecipients.length === 0 ? (
                                        <div className="col-span-3 text-center py-20">
                                            <Users className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                                            <p className="text-xl text-slate-500">
                                                {searchTerm ? 'Alıcı bulunamadı' : 'Henüz alıcı yok'}
                                            </p>
                                        </div>
                                    ) : (
                                        filteredRecipients.map(recipient => (
                                            <Card
                                                key={recipient.id}
                                                draggable={!recipient.is_unsubscribed}
                                                onDragStart={() => !recipient.is_unsubscribed && setDraggedRecipient(recipient)}
                                                onDragEnd={() => setDraggedRecipient(null)}
                                                className={`border transition-all ${
                                                    recipient.is_unsubscribed 
                                                        ? 'bg-red-50 border-red-300 border-2 cursor-not-allowed opacity-75' 
                                                        : `cursor-move hover:shadow-md ${
                                                            selectedRecipients.includes(recipient.id) ? 'border-orange-500 bg-orange-50' : ''
                                                        } ${draggedRecipient?.id === recipient.id ? 'opacity-50' : ''}`
                                                }`}
                                            >
                                                <CardContent className="p-3">
                                                    <div className="flex items-start gap-2">
                                                        <input
                                                            type="checkbox"
                                                            checked={selectedRecipients.includes(recipient.id)}
                                                            onChange={() => toggleRecipient(recipient.id)}
                                                            disabled={recipient.is_unsubscribed}
                                                            className={`mt-1 ${recipient.is_unsubscribed ? 'cursor-not-allowed opacity-50' : ''}`}
                                                        />
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex items-center gap-1 mb-1">
                                                                {recipient.is_unsubscribed ? (
                                                                    <MailX className="w-3 h-3 text-red-500 flex-shrink-0" />
                                                                ) : (
                                                                    <Mail className="w-3 h-3 text-slate-400 flex-shrink-0" />
                                                                )}
                                                                <p className={`text-sm font-bold truncate ${
                                                                    recipient.is_unsubscribed ? 'text-red-700' : 'text-slate-900'
                                                                }`}>
                                                                    {recipient.email}
                                                                </p>
                                                            </div>
                                                            <p className={`text-xs truncate ${
                                                                recipient.is_unsubscribed ? 'text-red-600' : 'text-slate-500'
                                                            }`}>
                                                                {recipient.name || 'İsimsiz'}
                                                            </p>
                                                            {recipient.is_unsubscribed && (
                                                                <div className="flex items-center gap-1 mt-1">
                                                                    <AlertTriangle className="w-3 h-3 text-red-500" />
                                                                    <span className="text-xs font-bold text-red-600">Mail İstemiyor</span>
                                                                </div>
                                                            )}
                                                            {recipient.groups && recipient.groups.length > 0 && (
                                                                <div className="flex gap-1 mt-1 flex-wrap">
                                                                    {recipient.groups.map(g => (
                                                                        <span
                                                                            key={g.id}
                                                                            className="text-xs px-2 py-0.5 rounded flex items-center gap-1"
                                                                            style={{ backgroundColor: g.color + '20', color: g.color }}
                                                                        >
                                                                            {g.name}
                                                                            {!recipient.is_unsubscribed && (
                                                                                <button
                                                                                    onClick={(e) => {
                                                                                        e.stopPropagation();
                                                                                        handleRemoveFromGroup(g.id, recipient.id);
                                                                                    }}
                                                                                    className="hover:bg-black/10 rounded-full p-0.5"
                                                                                    title="Gruptan çıkart"
                                                                                >
                                                                                    <X className="w-2 h-2" />
                                                                                </button>
                                                                            )}
                                                                        </span>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="flex gap-1">
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                onClick={() => handleEditRecipient(recipient)}
                                                                disabled={recipient.is_unsubscribed}
                                                                className={`text-blue-600 hover:bg-blue-50 ${
                                                                    recipient.is_unsubscribed ? 'opacity-50 cursor-not-allowed' : ''
                                                                }`}
                                                                title={recipient.is_unsubscribed ? 'Mail istemeyenler düzenlenemez' : 'Düzenle'}
                                                            >
                                                                <Edit className="w-3 h-3" />
                                                            </Button>
                                                            <Button 
                                                                size="sm" 
                                                                variant="ghost" 
                                                                onClick={() => handleDelete('recipients', recipient.id)}
                                                                className="text-red-600 hover:bg-red-50"
                                                                title="Sil"
                                                            >
                                                                <Trash2 className="w-3 h-3" />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* List View */}
                    {viewMode === 'list' && (
                        <Card className="border-0 shadow-sm">
                            <CardContent className="p-4">
                                <div className="space-y-2">
                                    {filteredRecipients.length === 0 ? (
                                        <div className="text-center py-20">
                                            <Users className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                                            <p className="text-xl text-slate-500">
                                                {searchTerm ? 'Alıcı bulunamadı' : 'Henüz alıcı yok'}
                                            </p>
                                        </div>
                                    ) : (
                                        filteredRecipients.map(recipient => (
                                        <div 
                                            key={recipient.id} 
                                            className={`flex items-center gap-3 p-3 border rounded-lg transition-all ${
                                                recipient.is_unsubscribed 
                                                    ? 'bg-red-50 border-red-300 border-2 opacity-75' 
                                                    : 'hover:bg-slate-50'
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedRecipients.includes(recipient.id)}
                                                onChange={() => toggleRecipient(recipient.id)}
                                                disabled={recipient.is_unsubscribed}
                                                className={recipient.is_unsubscribed ? 'cursor-not-allowed opacity-50' : ''}
                                            />
                                            <div className="flex items-center gap-2 flex-1">
                                                {recipient.is_unsubscribed ? (
                                                    <MailX className="w-4 h-4 text-red-500" />
                                                ) : (
                                                    <Mail className="w-4 h-4 text-slate-400" />
                                                )}
                                                <div className="flex-1">
                                                    <p className={`font-bold ${
                                                        recipient.is_unsubscribed ? 'text-red-700' : 'text-slate-900'
                                                    }`}>
                                                        {recipient.email}
                                                    </p>
                                                    <p className={`text-sm ${
                                                        recipient.is_unsubscribed ? 'text-red-600' : 'text-slate-600'
                                                    }`}>
                                                        {recipient.name}
                                                    </p>
                                                    {recipient.is_unsubscribed && (
                                                        <div className="flex items-center gap-1 mt-1">
                                                            <AlertTriangle className="w-3 h-3 text-red-500" />
                                                            <span className="text-xs font-bold text-red-600">Mail İstemiyor</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <Button 
                                                size="sm" 
                                                variant="ghost" 
                                                onClick={() => handleDelete('recipients', recipient.id)}
                                                className="text-red-600 hover:bg-red-50"
                                                title="Alıcıyı Sil"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    ))
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </div>
            )}

            {/* Templates Tab */}
            {activeTab === 'templates' && (
                <Card className="border-0 shadow-sm">
                    <CardHeader className="border-b bg-slate-50">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-2xl">Şablonlar</CardTitle>
                            <Button onClick={() => { setModalType('create-template'); setShowModal(true); }} className="bg-green-500 hover:bg-green-600">
                                <Plus className="w-4 h-4 mr-2" />
                                Yeni Şablon
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="grid grid-cols-2 gap-4">
                            {templates.length === 0 ? (
                                <div className="col-span-2 text-center py-20">
                                    <FileText className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                                    <p className="text-xl text-slate-500">Henüz şablon yok</p>
                                </div>
                            ) : (
                                templates.map(template => (
                                    <Card key={template.id} className="border hover:shadow-md transition-shadow">
                                        <CardContent className="p-4">
                                            <h3 className="font-bold mb-2">{template.name}</h3>
                                            <p className="text-sm text-slate-600 mb-3">{template.subject}</p>
                                            <div className="border rounded-lg overflow-hidden mb-3 bg-slate-50" style={{ height: '150px' }}>
                                                <div 
                                                    className="w-full h-full flex items-center justify-center cursor-pointer hover:bg-slate-100"
                                                    onClick={() => handlePreviewTemplate(template)}
                                                >
                                                    <Eye className="w-8 h-8 text-slate-400" />
                                                    <span className="ml-2 text-slate-600">Önizle</span>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    className="flex-1 bg-green-500"
                                                    onClick={() => handleUseTemplate(template.id)}
                                                >
                                                    Kullan
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => handleDelete('templates', template.id)}
                                                    className="text-red-600 hover:bg-red-50"
                                                    title="Sil"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Logs Tab */}
            {activeTab === 'logs' && (
                <Card className="border-0 shadow-sm">
                    <CardHeader className="border-b bg-slate-50">
                        <CardTitle className="text-2xl">Gönderim Logları</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                        {logs.length === 0 ? (
                            <div className="text-center py-20">
                                <Eye className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                                <p className="text-xl text-slate-500">Henüz log yok</p>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {logs.map(log => (
                                    <div key={log.id} className="flex items-center justify-between p-3 border rounded-lg">
                                        <div>
                                            <p className="font-bold">{log.recipient_email}</p>
                                            <p className="text-sm text-slate-600">{log.subject}</p>
                                            <p className="text-xs text-slate-500">{log.sent_at}</p>
                                        </div>
                                        <Badge variant={log.status === 'sent' ? 'success' : 'destructive'}>
                                            {log.status === 'sent' ? 'Gönderildi' : 'Başarısız'}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

            {/* Modals */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="w-full max-w-lg">
                        <CardHeader className="border-b">
                            <div className="flex items-center justify-between">
                                <CardTitle>
                                    {modalType === 'recipient' && 'Yeni Alıcı'}
                                    {modalType === 'edit-recipient' && 'Alıcı Düzenle'}
                                    {modalType === 'bulk' && 'Toplu Alıcı Ekle'}
                                    {modalType === 'group' && 'Yeni Grup'}
                                    {modalType === 'view-group' && 'Grup Detayları'}
                                    {modalType === 'preview-template' && 'Şablon Önizleme'}
                                    {modalType === 'create-template' && 'Yeni Şablon Oluştur'}
                                </CardTitle>
                                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            {modalType === 'recipient' && (
                                <form onSubmit={handleAddRecipient} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">E-posta *</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Ad Soyad</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button type="submit" className="flex-1">Ekle</Button>
                                        <Button type="button" variant="outline" onClick={() => setShowModal(false)} className="flex-1">İptal</Button>
                                    </div>
                                </form>
                            )}

                            {modalType === 'edit-recipient' && (
                                <form onSubmit={handleUpdateRecipient} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">E-posta *</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Ad Soyad</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button type="submit" className="flex-1">Güncelle</Button>
                                        <Button type="button" variant="outline" onClick={() => setShowModal(false)} className="flex-1">İptal</Button>
                                    </div>
                                </form>
                            )}

                            {modalType === 'bulk' && (
                                <form onSubmit={handleBulkAdd} className="space-y-4">
                                    <textarea
                                        value={bulkEmails}
                                        onChange={e => setBulkEmails(e.target.value)}
                                        className="w-full px-4 py-2 border rounded-lg"
                                        rows="8"
                                        placeholder="email1@example.com&#10;email2@example.com"
                                        required
                                    />
                                    <div className="flex gap-2">
                                        <Button type="submit" className="flex-1">Ekle</Button>
                                        <Button type="button" variant="outline" onClick={() => setShowModal(false)} className="flex-1">İptal</Button>
                                    </div>
                                </form>
                            )}

                            {modalType === 'group' && (
                                <form onSubmit={handleCreateGroup} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Grup Adı *</label>
                                        <input
                                            type="text"
                                            value={formData.group_name}
                                            onChange={e => setFormData({ ...formData, group_name: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Renk</label>
                                        <div className="flex gap-2">
                                            {colors.map(color => (
                                                <button
                                                    key={color}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, group_color: color })}
                                                    className={`w-8 h-8 rounded-lg border-2 ${formData.group_color === color ? 'border-slate-900' : 'border-transparent'}`}
                                                    style={{ backgroundColor: color }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Açıklama</label>
                                        <textarea
                                            value={formData.group_description}
                                            onChange={e => setFormData({ ...formData, group_description: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg"
                                            rows="3"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button type="submit" className="flex-1">Oluştur</Button>
                                        <Button type="button" variant="outline" onClick={() => setShowModal(false)} className="flex-1">İptal</Button>
                                    </div>
                                </form>
                            )}

                            {modalType === 'view-group' && selectedGroup && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 p-4 rounded-lg" style={{ backgroundColor: selectedGroup.color + '20' }}>
                                        <Folder className="w-8 h-8" style={{ color: selectedGroup.color }} />
                                        <div>
                                            <h3 className="font-bold text-lg">{selectedGroup.name}</h3>
                                            <p className="text-sm text-slate-600">{selectedGroup.description || 'Açıklama yok'}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-bold mb-2">Alıcılar ({selectedGroup.recipients_count || 0})</h4>
                                        <div className="max-h-64 overflow-y-auto space-y-2">
                                            {recipients.filter(r => r.groups?.some(g => g.id === selectedGroup.id)).map(recipient => (
                                                <div key={recipient.id} className="flex items-center justify-between p-2 border rounded">
                                                    <span className="text-sm">{recipient.email}</span>
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => handleRemoveFromGroup(selectedGroup.id, recipient.id)}
                                                        className="text-red-600"
                                                    >
                                                        <X className="w-3 h-3" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <Button variant="outline" onClick={() => setShowModal(false)} className="w-full">Kapat</Button>
                                </div>
                            )}

                            {modalType === 'preview-template' && previewTemplate && (
                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">{previewTemplate.name}</h3>
                                        <p className="text-sm text-slate-600 mb-4">{previewTemplate.subject}</p>
                                    </div>
                                    <div className="border rounded-lg overflow-hidden" style={{ height: '500px' }}>
                                        <iframe
                                            srcDoc={previewTemplate.html_content}
                                            className="w-full h-full"
                                            title="Template Preview"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button onClick={() => handleUseTemplate(previewTemplate.id)} className="flex-1 bg-green-500">
                                            Kullan
                                        </Button>
                                        <Button variant="outline" onClick={() => setShowModal(false)} className="flex-1">Kapat</Button>
                                    </div>
                                </div>
                            )}

                            {modalType === 'create-template' && (
                                <form onSubmit={handleCreateTemplate} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Şablon Adı *</label>
                                        <input
                                            type="text"
                                            value={formData.template_name}
                                            onChange={e => setFormData({ ...formData, template_name: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg"
                                            placeholder="Örn: Hoş Geldiniz Emaili"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Email Konusu *</label>
                                        <input
                                            type="text"
                                            value={formData.template_subject}
                                            onChange={e => setFormData({ ...formData, template_subject: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg"
                                            placeholder="Örn: Saatlik İş'e Hoş Geldiniz!"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Kategori</label>
                                        <select
                                            value={formData.template_category}
                                            onChange={e => setFormData({ ...formData, template_category: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg"
                                        >
                                            <option value="general">Genel</option>
                                            <option value="marketing">Pazarlama</option>
                                            <option value="transactional">İşlemsel</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">HTML İçerik *</label>
                                        <textarea
                                            value={formData.template_html}
                                            onChange={e => setFormData({ ...formData, template_html: e.target.value })}
                                            className="w-full px-4 py-2 border rounded-lg font-mono text-sm"
                                            rows="12"
                                            placeholder="<!DOCTYPE html>&#10;<html>&#10;<body>&#10;  <h1>Merhaba {{recipient_name}}!</h1>&#10;</body>&#10;</html>"
                                            required
                                        />
                                        <p className="text-xs text-slate-500 mt-1">
                                            Değişkenler: {'{'}{'{'} recipient_name {'}'}{'}'}, {'{'}{'{'} unsubscribe_link {'}'}{'}'}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button type="submit" className="flex-1">Oluştur</Button>
                                        <Button type="button" variant="outline" onClick={() => setShowModal(false)} className="flex-1">İptal</Button>
                                    </div>
                                </form>
                            )}
                        </CardContent>
                    </Card>
                </div>
            )}
        </AdminLayout>
    );
}
