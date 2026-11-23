import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Send, Eye, Save, ArrowLeft, Mail, Users, Sparkles, Code, X, Check } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Card, CardContent } from '@/Components/ui/card';

export default function CampaignEditor({ campaign, recipients = [], templates = [], groups = [] }) {
    const [formData, setFormData] = useState({
        name: campaign?.name || '',
        subject: campaign?.subject || '',
        html_content: campaign?.html_content || '',
        from_email: campaign?.from_email || '',
        from_name: campaign?.from_name || 'Saatlik İş',
        reply_to: campaign?.reply_to || '',
        selected_recipients: campaign?.selected_recipients || [],
        selected_groups: campaign?.selected_groups || [],
    });

    const [showPreview, setShowPreview] = useState(false);
    const [testEmail, setTestEmail] = useState('');
    const [showTestModal, setShowTestModal] = useState(false);
    const [editorMode, setEditorMode] = useState('html');
    const [recipientSearch, setRecipientSearch] = useState('');
    const [spamScore, setSpamScore] = useState(null);

    // Spam skoru hesapla (basit frontend versiyonu)
    const calculateSpamScore = () => {
        let score = 0;
        const issues = [];

        // Konu kontrolü
        if (formData.subject.length > 70) {
            score += 5;
            issues.push('Konu çok uzun');
        }
        if (/[A-Z]{5,}/.test(formData.subject)) {
            score += 10;
            issues.push('Konuda çok fazla BÜYÜK HARF');
        }
        if (/!{2,}/.test(formData.subject)) {
            score += 10;
            issues.push('Çok fazla ünlem işareti');
        }

        // Unsubscribe link kontrolü
        if (!formData.html_content.includes('unsubscribe') && 
            !formData.html_content.includes('{{unsubscribe_link}}')) {
            score += 25;
            issues.push('Abonelik iptali linki YOK! (ÇOK ÖNEMLİ)');
        }

        // Link sayısı
        const linkCount = (formData.html_content.match(/<a href/g) || []).length;
        if (linkCount > 10) {
            score += 10;
            issues.push(`Çok fazla link (${linkCount})`);
        }

        const level = score < 20 ? 'Mükemmel' : score < 40 ? 'İyi' : score < 60 ? 'Orta' : 'Kötü';
        const color = score < 20 ? 'green' : score < 40 ? 'blue' : score < 60 ? 'orange' : 'red';

        setSpamScore({ score, level, color, issues });
    };

    // İçerik değiştiğinde spam skorunu güncelle
    React.useEffect(() => {
        if (formData.subject || formData.html_content) {
            calculateSpamScore();
        }
    }, [formData.subject, formData.html_content]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (campaign) {
            router.post(`/admin/email/campaigns/${campaign.id}`, formData);
        } else {
            router.post('/admin/email/campaigns', formData);
        }
    };

    const handleSendTest = () => {
        if (!testEmail) return;
        router.post(`/admin/email/campaigns/${campaign.id}/test`, { test_email: testEmail }, {
            onSuccess: () => {
                alert('Test emaili gönderildi!');
                setShowTestModal(false);
                setTestEmail('');
            }
        });
    };

    const toggleRecipient = (id) => {
        setFormData(prev => ({
            ...prev,
            selected_recipients: prev.selected_recipients.includes(id)
                ? prev.selected_recipients.filter(r => r !== id)
                : [...prev.selected_recipients, id]
        }));
    };

    const toggleGroup = (id) => {
        setFormData(prev => ({
            ...prev,
            selected_groups: prev.selected_groups.includes(id)
                ? prev.selected_groups.filter(g => g !== id)
                : [...prev.selected_groups, id]
        }));
    };

    const selectAll = () => {
        setFormData(prev => ({
            ...prev,
            selected_recipients: recipients.map(r => r.id)
        }));
    };

    const deselectAll = () => {
        setFormData(prev => ({
            ...prev,
            selected_recipients: [],
            selected_groups: []
        }));
    };

    const insertVariable = (variable) => {
        const textarea = document.getElementById('html-editor');
        if (textarea) {
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const text = formData.html_content;
            const before = text.substring(0, start);
            const after = text.substring(end);
            setFormData({
                ...formData,
                html_content: before + `{{${variable}}}` + after
            });
            setTimeout(() => {
                textarea.focus();
                textarea.setSelectionRange(start + variable.length + 4, start + variable.length + 4);
            }, 0);
        }
    };

    const variables = [
        { name: 'recipient_name', label: 'Alıcı Adı' },
        { name: 'recipient_email', label: 'Alıcı Email' },
        { name: 'unsubscribe_link', label: 'Abonelik İptal' },
    ];

    const totalSelected = formData.selected_recipients.length + 
        formData.selected_groups.reduce((sum, gId) => {
            const group = groups.find(g => g.id === gId);
            return sum + (group?.recipients_count || 0);
        }, 0);

    // Filter recipients based on search
    const filteredRecipients = recipients
        .filter(r => !r.is_unsubscribed) // Mail istemeyenleri gösterme
        .filter(r => 
            r.email.toLowerCase().includes(recipientSearch.toLowerCase()) ||
            (r.name && r.name.toLowerCase().includes(recipientSearch.toLowerCase()))
        );

    return (
        <>
            <Head title={campaign ? 'Kampanya Düzenle' : 'Yeni Kampanya'} />
            
            <div className="min-h-screen bg-slate-50">
                {/* Minimal Header */}
                <div className="bg-white border-b sticky top-0 z-10">
                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Button variant="ghost" size="sm" onClick={() => router.visit('/admin/email')}>
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Geri
                                </Button>
                                <div>
                                    <h1 className="text-2xl font-black">{campaign ? 'Düzenle' : 'Yeni Kampanya'}</h1>
                                    <p className="text-sm text-slate-600">{totalSelected} alıcı seçildi</p>
                                </div>
                            </div>
                            <div className="flex gap-2 items-center">
                                {/* Spam Skoru Göstergesi */}
                                {spamScore && (
                                    <div className={`px-4 py-2 rounded-lg border-2 ${
                                        spamScore.color === 'green' ? 'bg-green-50 border-green-500' :
                                        spamScore.color === 'blue' ? 'bg-blue-50 border-blue-500' :
                                        spamScore.color === 'orange' ? 'bg-orange-50 border-orange-500' :
                                        'bg-red-50 border-red-500'
                                    }`}>
                                        <div className="flex items-center gap-2">
                                            <div>
                                                <p className="text-xs font-bold text-slate-600">SPAM SKORU</p>
                                                <p className={`text-2xl font-black ${
                                                    spamScore.color === 'green' ? 'text-green-600' :
                                                    spamScore.color === 'blue' ? 'text-blue-600' :
                                                    spamScore.color === 'orange' ? 'text-orange-600' :
                                                    'text-red-600'
                                                }`}>{spamScore.score}/100</p>
                                                <p className="text-xs font-medium text-slate-600">{spamScore.level}</p>
                                            </div>
                                            {spamScore.issues.length > 0 && (
                                                <div className="ml-2">
                                                    <button 
                                                        className="text-xs underline"
                                                        onClick={() => alert(spamScore.issues.join('\n'))}
                                                    >
                                                        {spamScore.issues.length} sorun
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                                <Button variant="outline" onClick={() => setShowPreview(true)}>
                                    <Eye className="w-4 h-4 mr-2" />
                                    Önizle
                                </Button>
                                {campaign && (
                                    <Button variant="outline" onClick={() => setShowTestModal(true)}>
                                        <Mail className="w-4 h-4 mr-2" />
                                        Test
                                    </Button>
                                )}
                                <Button onClick={handleSubmit} className="bg-green-500">
                                    <Save className="w-4 h-4 mr-2" />
                                    Kaydet
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto p-6">
                    <div className="grid grid-cols-3 gap-6">
                        {/* Main Editor - 2 columns */}
                        <div className="col-span-2 space-y-4">
                            {/* Basic Info */}
                            <Card className="border-0 shadow-sm">
                                <CardContent className="p-6 space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Kampanya Adı *</label>
                                        <Input
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="Örn: Yaz İndirimleri 2026"
                                            className="text-lg"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2">Email Konusu *</label>
                                        <Input
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            placeholder="Alıcının göreceği konu"
                                            required
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold mb-2">Gönderici Adı</label>
                                            <Input
                                                value={formData.from_name}
                                                onChange={(e) => setFormData({ ...formData, from_name: e.target.value })}
                                                placeholder="Saatlik İş"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-2">Gönderici Email</label>
                                            <Input
                                                type="email"
                                                value={formData.from_email}
                                                onChange={(e) => setFormData({ ...formData, from_email: e.target.value })}
                                                placeholder="noreply@saatlikis.tr"
                                            />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* HTML Editor */}
                            <Card className="border-0 shadow-sm">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-bold">Email İçeriği</h3>
                                        <div className="flex gap-2">
                                            {variables.map(v => (
                                                <button
                                                    key={v.name}
                                                    onClick={() => insertVariable(v.name)}
                                                    className="px-3 py-1 bg-orange-50 text-orange-700 rounded-lg text-xs font-medium hover:bg-orange-100"
                                                    title={v.label}
                                                >
                                                    {v.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <textarea
                                        id="html-editor"
                                        value={formData.html_content}
                                        onChange={(e) => setFormData({ ...formData, html_content: e.target.value })}
                                        className="w-full h-[500px] px-4 py-3 border rounded-lg font-mono text-sm"
                                        placeholder="<!DOCTYPE html>&#10;<html>&#10;<body>&#10;  <h1>Merhaba {{recipient_name}}!</h1>&#10;</body>&#10;</html>"
                                        required
                                    />
                                </CardContent>
                            </Card>
                        </div>

                        {/* Sidebar - Recipients & Templates */}
                        <div className="space-y-4">
                            {/* Saved Templates */}
                            {templates && templates.length > 0 && (
                                <Card className="border-0 shadow-sm">
                                    <CardContent className="p-4">
                                        <h3 className="font-bold mb-3 flex items-center gap-2">
                                            <Sparkles className="w-4 h-4 text-orange-500" />
                                            Şablonlar
                                        </h3>
                                        <div className="space-y-2 max-h-64 overflow-y-auto">
                                            {templates.map((template) => (
                                                <button
                                                    key={template.id}
                                                    onClick={() => setFormData({ ...formData, html_content: template.html_content, subject: template.subject })}
                                                    className="w-full text-left px-3 py-2 rounded-lg border hover:border-orange-500 hover:bg-orange-50 transition-all"
                                                >
                                                    <p className="font-bold text-sm">{template.name}</p>
                                                    <p className="text-xs text-slate-500 truncate">{template.subject}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Recipient Selection */}
                            <Card className="border-0 shadow-sm">
                                <CardContent className="p-4">
                                    <div className="flex items-center justify-between mb-3">
                                        <h3 className="font-bold flex items-center gap-2">
                                            <Users className="w-4 h-4 text-blue-500" />
                                            Alıcılar ({totalSelected})
                                        </h3>
                                        <div className="flex gap-1">
                                            <button onClick={selectAll} className="text-xs text-blue-600 hover:underline">Tümü</button>
                                            <span className="text-xs text-slate-400">|</span>
                                            <button onClick={deselectAll} className="text-xs text-red-600 hover:underline">Temizle</button>
                                        </div>
                                    </div>

                                    {/* Groups */}
                                    {groups && groups.length > 0 && (
                                        <div className="mb-4">
                                            <p className="text-xs font-bold text-slate-600 mb-2">GRUPLAR</p>
                                            <div className="space-y-1">
                                                {groups.map(group => (
                                                    <label
                                                        key={group.id}
                                                        className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${
                                                            formData.selected_groups.includes(group.id)
                                                                ? 'bg-orange-50 border-2 border-orange-500'
                                                                : 'border-2 border-transparent hover:bg-slate-50'
                                                        }`}
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={formData.selected_groups.includes(group.id)}
                                                            onChange={() => toggleGroup(group.id)}
                                                            className="w-4 h-4"
                                                        />
                                                        <div 
                                                            className="w-3 h-3 rounded-full" 
                                                            style={{ backgroundColor: group.color }}
                                                        />
                                                        <span className="text-sm font-medium flex-1">{group.name}</span>
                                                        <Badge variant="secondary" className="text-xs">{group.recipients_count || 0}</Badge>
                                                    </label>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Individual Recipients */}
                                    <div>
                                        <p className="text-xs font-bold text-slate-600 mb-2">BİREYSEL</p>
                                        {/* Search Input */}
                                        <Input
                                            type="text"
                                            placeholder="Email veya isim ara..."
                                            value={recipientSearch}
                                            onChange={(e) => setRecipientSearch(e.target.value)}
                                            className="mb-2"
                                        />
                                        <div className="space-y-1 max-h-96 overflow-y-auto">
                                            {filteredRecipients.length > 0 ? filteredRecipients.map(recipient => (
                                                <label
                                                    key={recipient.id}
                                                    className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all ${
                                                        formData.selected_recipients.includes(recipient.id)
                                                            ? 'bg-blue-50 border-2 border-blue-500'
                                                            : 'border-2 border-transparent hover:bg-slate-50'
                                                    }`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={formData.selected_recipients.includes(recipient.id)}
                                                        onChange={() => toggleRecipient(recipient.id)}
                                                        className="w-4 h-4"
                                                    />
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium truncate">{recipient.email}</p>
                                                        {recipient.name && (
                                                            <p className="text-xs text-slate-500 truncate">{recipient.name}</p>
                                                        )}
                                                    </div>
                                                    {formData.selected_recipients.includes(recipient.id) && (
                                                        <Check className="w-4 h-4 text-blue-600" />
                                                    )}
                                                </label>
                                            )) : (
                                                <p className="text-sm text-slate-500 text-center py-4">Sonuç bulunamadı</p>
                                            )}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>

            {/* Test Modal */}
            {showTestModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="w-full max-w-md">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold">Test Gönder</h2>
                                <button onClick={() => setShowTestModal(false)}>
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            <Input
                                type="email"
                                value={testEmail}
                                onChange={(e) => setTestEmail(e.target.value)}
                                placeholder="test@example.com"
                                className="mb-4"
                            />
                            <div className="flex gap-2">
                                <Button onClick={handleSendTest} className="flex-1">
                                    <Send className="w-4 h-4 mr-2" />
                                    Gönder
                                </Button>
                                <Button variant="outline" onClick={() => setShowTestModal(false)}>İptal</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Preview Modal */}
            {showPreview && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
                        <div className="p-6 border-b flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold">Önizleme</h2>
                                <p className="text-sm text-slate-600">Konu: {formData.subject}</p>
                            </div>
                            <button onClick={() => setShowPreview(false)}>
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="flex-1 overflow-auto p-6 bg-slate-50">
                            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg">
                                <iframe
                                    srcDoc={formData.html_content}
                                    className="w-full h-[600px]"
                                    title="Preview"
                                />
                            </div>
                        </div>
                    </Card>
                </div>
            )}
        </>
    );
}
