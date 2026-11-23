import { Head, router, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Card } from '@/Components/ui/card';
import { 
    FileText, Plus, Search, Trash2, Edit, Copy,
    CheckCircle, Clock, XCircle, Users, MessageSquare,
    Eye, Image as ImageIcon, Video, Link as LinkIcon, X, Sparkles, Upload
} from 'lucide-react';

const WhatsAppTabs = ({ active }) => {
    const tabs = [
        { name: 'Kişiler', href: '/admin/whatsapp/contacts', icon: Users, key: 'contacts' },
        { name: 'Şablonlar', href: '/admin/whatsapp/templates', icon: FileText, key: 'templates' },
        { name: 'Kampanyalar', href: '/admin/whatsapp/campaigns', icon: MessageSquare, key: 'campaigns' },
        { name: 'Loglar', href: '/admin/whatsapp/logs', icon: Eye, key: 'logs' },
    ];
    return (
        <div className="flex flex-wrap gap-2 mb-6 border-b pb-4">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                    <Link key={tab.key} href={tab.href}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
                            active === tab.key ? 'bg-green-600 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}>
                        <Icon className="w-4 h-4" />{tab.name}
                    </Link>
                );
            })}
        </div>
    );
};

const MediaUploader = ({ mediaPreview, mediaType, onFileChange, onUrlChange, onRemove, mediaUrl, setMediaUrl }) => {
    const [tab, setTab] = useState('file'); // 'file' | 'url'

    return (
        <div className="space-y-3">
            {/* Tab seçici */}
            <div className="flex gap-2 border-b pb-2">
                <button type="button" onClick={() => setTab('file')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${tab === 'file' ? 'bg-green-100 text-green-700' : 'text-gray-500 hover:bg-gray-100'}`}>
                    <Upload className="w-3.5 h-3.5" /> Dosya Yükle
                </button>
                <button type="button" onClick={() => setTab('url')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${tab === 'url' ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'}`}>
                    <LinkIcon className="w-3.5 h-3.5" /> URL ile Ekle
                </button>
            </div>

            {/* Mevcut medya önizleme */}
            {mediaPreview && (
                <div className="relative border rounded-lg p-3 bg-gray-50">
                    {mediaType === 'video' ? (
                        <video src={mediaPreview} controls className="max-h-40 mx-auto rounded" />
                    ) : (
                        <img src={mediaPreview} alt="Preview" className="max-h-40 mx-auto rounded" />
                    )}
                    <button type="button" onClick={onRemove}
                        className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600">
                        <X className="w-3 h-3" />
                    </button>
                    <p className="text-xs text-center text-gray-500 mt-2">
                        {mediaType === 'video' ? '🎥 Video' : '🖼️ Görsel'} yüklendi
                    </p>
                </div>
            )}

            {/* Dosya yükleme */}
            {tab === 'file' && !mediaPreview && (
                <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-green-500 transition-colors">
                    <input type="file" accept="image/*,video/*" onChange={onFileChange}
                        className="hidden" id="media-upload" />
                    <label htmlFor="media-upload" className="cursor-pointer space-y-2 block">
                        <div className="flex justify-center gap-3">
                            <ImageIcon className="w-8 h-8 text-gray-400" />
                            <Video className="w-8 h-8 text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-600 font-medium">Görsel veya Video Yükle</p>
                        <p className="text-xs text-gray-400">JPG, PNG, GIF, MP4 — Maks. 50MB</p>
                    </label>
                </div>
            )}

            {/* URL ile ekleme */}
            {tab === 'url' && !mediaPreview && (
                <div className="space-y-2">
                    <Input
                        type="url"
                        placeholder="https://example.com/video.mp4 veya görsel URL"
                        value={mediaUrl}
                        onChange={(e) => setMediaUrl(e.target.value)}
                    />
                    <div className="flex gap-2">
                        <button type="button"
                            onClick={() => onUrlChange(mediaUrl, 'image')}
                            className="flex-1 py-1.5 text-xs bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors font-medium">
                            🖼️ Görsel olarak ekle
                        </button>
                        <button type="button"
                            onClick={() => onUrlChange(mediaUrl, 'video')}
                            className="flex-1 py-1.5 text-xs bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors font-medium">
                            🎥 Video olarak ekle
                        </button>
                    </div>
                    <p className="text-xs text-gray-400">YouTube, Vimeo veya direkt medya URL'si</p>
                </div>
            )}
        </div>
    );
};

const TemplatePreview = ({ body, footer, variables, mediaUrl, mediaType }) => {
    const [previewText, setPreviewText] = useState('');

    useEffect(() => {
        let text = body;
        variables.forEach((variable) => {
            const sampleValue = variable === 'name' ? 'Ahmet' : variable === 'company' ? 'ABC Şirketi' :
                               variable === 'date' ? '25.03.2024' : variable === 'amount' ? '1.500 TL' : 'Örnek';
            text = text.replace(new RegExp(`\\{\\{${variable}\\}\\}`, 'g'), sampleValue);
        });
        setPreviewText(text);
    }, [body, variables]);

    return (
        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-2xl">
            <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 text-white" />
                </div>
                <div>
                    <p className="font-semibold text-xs">WhatsApp Önizleme</p>
                    <p className="text-xs text-gray-500">Mesajınız böyle görünecek</p>
                </div>
            </div>
            <div className="bg-white rounded-2xl p-3 shadow-lg">
                {mediaUrl && (
                    <div className="mb-3 rounded-lg overflow-hidden">
                        {mediaType === 'video' ? (
                            <video src={mediaUrl} controls className="w-full max-h-40 object-cover" />
                        ) : (
                            <img src={mediaUrl} alt="Preview" className="w-full max-h-40 object-cover" />
                        )}
                    </div>
                )}
                <p className="text-sm whitespace-pre-wrap">{previewText || 'Mesaj içeriğinizi yazın...'}</p>
                {footer && <p className="text-xs text-gray-500 border-t pt-2 mt-2">{footer}</p>}
                <div className="flex justify-end mt-2">
                    <span className="text-xs text-gray-400">{new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
            </div>
        </div>
    );
};

export default function Templates({ templates, stats }) {
    const [search, setSearch] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [mediaFile, setMediaFile] = useState(null);
    const [mediaPreview, setMediaPreview] = useState(null);
    const [mediaType, setMediaType] = useState('image');
    const [mediaUrl, setMediaUrl] = useState('');
    const [detectedVariables, setDetectedVariables] = useState([]);
    const [formData, setFormData] = useState({ name: '', body: '', footer: '', category: 'marketing' });

    const handleBodyChange = (text) => {
        setFormData(f => ({...f, body: text}));
        const matches = text.match(/\{\{(\w+)\}\}/g);
        setDetectedVariables(matches ? [...new Set(matches.map(m => m.replace(/[{}]/g, '')))] : []);
    };

    const insertVariable = (variable) => {
        const textarea = document.getElementById('template-body');
        if (!textarea) return;
        const start = textarea.selectionStart;
        const newText = formData.body.substring(0, start) + `{{${variable}}}` + formData.body.substring(textarea.selectionEnd);
        handleBodyChange(newText);
        setTimeout(() => { textarea.focus(); textarea.setSelectionRange(start + variable.length + 4, start + variable.length + 4); }, 0);
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 50 * 1024 * 1024) { alert('Dosya 50MB\'dan küçük olmalı!'); return; }
        setMediaFile(file);
        setMediaType(file.type.startsWith('video/') ? 'video' : 'image');
        const reader = new FileReader();
        reader.onloadend = () => setMediaPreview(reader.result);
        reader.readAsDataURL(file);
    };

    const handleUrlChange = (url, type) => {
        if (!url) return;
        setMediaPreview(url);
        setMediaType(type);
        setMediaFile(null);
    };

    const handleRemoveMedia = () => { setMediaFile(null); setMediaPreview(null); setMediaUrl(''); };

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('name', formData.name);
        data.append('body', formData.body);
        data.append('footer', formData.footer);
        data.append('category', formData.category);
        if (mediaFile) data.append('media', mediaFile);
        else if (mediaPreview && !mediaFile) data.append('media_url_external', mediaPreview);

        router.post('/admin/whatsapp/templates', data, {
            onSuccess: () => {
                setShowAddModal(false);
                setFormData({ name: '', body: '', footer: '', category: 'marketing' });
                setMediaFile(null); setMediaPreview(null); setMediaUrl(''); setDetectedVariables([]);
            }
        });
    };

    const handleDelete = (id) => { if (confirm('Silmek istediğinizden emin misiniz?')) router.delete(`/admin/whatsapp/templates/${id}`); };

    const filteredTemplates = templates.filter(t =>
        t.name.toLowerCase().includes(search.toLowerCase()) || t.body.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AdminLayout>
            <Head title="WhatsApp Şablonlar" />
            <div className="space-y-6">
                <WhatsAppTabs active="templates" />

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div>
                        <h1 className="text-2xl font-bold">WhatsApp Şablonlar</h1>
                        <p className="text-gray-600 text-sm mt-1">Mesaj şablonlarınızı yönetin</p>
                    </div>
                    <Button onClick={() => setShowAddModal(true)} className="w-full sm:w-auto">
                        <Plus className="w-4 h-4 mr-2" />Yeni Şablon
                    </Button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                        { label: 'Toplam', value: stats.total, icon: FileText, color: 'text-blue-500' },
                        { label: 'Onaylı', value: stats.approved, icon: CheckCircle, color: 'text-green-500' },
                        { label: 'Beklemede', value: stats.pending, icon: Clock, color: 'text-yellow-500' },
                        { label: 'Aktif', value: stats.active, icon: CheckCircle, color: 'text-blue-500' },
                    ].map((s, i) => (
                        <Card key={i} className="p-3">
                            <div className="flex items-center justify-between">
                                <div><p className="text-xs text-gray-500">{s.label}</p><p className="text-xl font-bold">{s.value}</p></div>
                                <s.icon className={`w-6 h-6 ${s.color}`} />
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input placeholder="Şablon ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
                </div>

                {/* Templates Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredTemplates.map((template) => (
                        <Card key={template.id} className="p-4 hover:shadow-lg transition-shadow">
                            <div className="space-y-3">
                                <div className="flex justify-between items-start gap-2">
                                    <div className="min-w-0">
                                        <h3 className="font-semibold truncate">{template.name}</h3>
                                        <Badge variant="secondary" className="mt-1 text-xs">{template.category}</Badge>
                                    </div>
                                    <div className="flex gap-1 shrink-0">
                                        {template.media_url && (
                                            <span title="Medya var" className="text-purple-500">
                                                {template.media_type === 'video' ? <Video className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded text-sm">
                                    <p className="line-clamp-3">{template.body}</p>
                                    {template.footer && <p className="text-gray-500 text-xs mt-2 border-t pt-2">{template.footer}</p>}
                                </div>
                                {template.variables?.length > 0 && (
                                    <div className="flex gap-1 flex-wrap">
                                        {template.variables.map((v, i) => <Badge key={i} variant="outline" className="text-xs">{`{{${v}}}`}</Badge>)}
                                    </div>
                                )}
                                <div className="flex gap-2 pt-2 border-t">
                                    <Button variant="outline" size="sm" className="flex-1"
                                        onClick={() => router.get(`/admin/whatsapp/templates/${template.id}/edit`)}>
                                        <Edit className="w-3.5 h-3.5 mr-1" />Düzenle
                                    </Button>
                                    <Button variant="outline" size="sm" onClick={() => handleDelete(template.id)}>
                                        <Trash2 className="w-3.5 h-3.5 text-red-600" />
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                    {filteredTemplates.length === 0 && (
                        <div className="col-span-full text-center py-12 text-gray-500">Şablon bulunamadı</div>
                    )}
                </div>

                {/* Add Modal */}
                {showAddModal && (
                    <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-4">
                        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl flex flex-col" style={{height: 'min(90vh, 800px)'}}>
                            {/* Header - sabit */}
                            <div className="flex items-center justify-between px-6 py-4 border-b shrink-0">
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-green-600 flex items-center justify-center">
                                        <Sparkles className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold">Yeni Şablon Oluştur</h2>
                                        <p className="text-xs text-gray-500">WhatsApp mesaj şablonu</p>
                                    </div>
                                </div>
                                <button onClick={() => setShowAddModal(false)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-500">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Body - her iki sütun bağımsız scroll */}
                            <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0">
                                <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 min-h-0">
                                    {/* Sol: Form - scroll */}
                                    <div className="overflow-y-auto p-6 space-y-4 border-b lg:border-b-0 lg:border-r">
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-sm font-medium mb-1">Şablon Adı *</label>
                                                <Input value={formData.name} onChange={(e) => setFormData(f => ({...f, name: e.target.value}))}
                                                    placeholder="Hoşgeldin Mesajı" required />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-1">Kategori *</label>
                                                <select className="w-full border rounded-md p-2 text-sm h-10"
                                                    value={formData.category} onChange={(e) => setFormData(f => ({...f, category: e.target.value}))}>
                                                    <option value="marketing">Marketing</option>
                                                    <option value="utility">Utility</option>
                                                    <option value="authentication">Authentication</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-1">Görsel / Video (Opsiyonel)</label>
                                            <MediaUploader
                                                mediaPreview={mediaPreview}
                                                mediaType={mediaType}
                                                onFileChange={handleFileChange}
                                                onUrlChange={handleUrlChange}
                                                onRemove={handleRemoveMedia}
                                                mediaUrl={mediaUrl}
                                                setMediaUrl={setMediaUrl}
                                            />
                                        </div>

                                        <div>
                                            <div className="flex items-center justify-between mb-1">
                                                <label className="text-sm font-medium">Mesaj İçeriği *</label>
                                                <div className="flex gap-1">
                                                    {['name', 'company', 'date'].map(v => (
                                                        <button key={v} type="button" onClick={() => insertVariable(v)}
                                                            className="px-2 py-0.5 text-xs bg-gray-100 hover:bg-gray-200 rounded border text-gray-600">
                                                            +{v === 'name' ? 'İsim' : v === 'company' ? 'Şirket' : 'Tarih'}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <textarea id="template-body" className="w-full border rounded-lg p-3 font-mono text-sm resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                rows="6" value={formData.body} onChange={(e) => handleBodyChange(e.target.value)}
                                                placeholder="Merhaba {{name}},&#10;&#10;Kampanyamızdan haberdar olmak ister misiniz?" required />
                                            {detectedVariables.length > 0 && (
                                                <div className="mt-1 flex gap-1 flex-wrap">
                                                    <span className="text-xs text-gray-400">Değişkenler:</span>
                                                    {detectedVariables.map((v, i) => <Badge key={i} variant="secondary" className="text-xs">{`{{${v}}}`}</Badge>)}
                                                </div>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-1">Alt Bilgi (Footer)</label>
                                            <Input value={formData.footer} onChange={(e) => setFormData(f => ({...f, footer: e.target.value}))}
                                                placeholder="Mesajdan çıkmak için DURDUR yazın" />
                                        </div>
                                    </div>

                                    {/* Sağ: Önizleme - scroll */}
                                    <div className="overflow-y-auto p-6 bg-gray-50">
                                        <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                            <MessageSquare className="w-4 h-4 text-green-600" />
                                            WhatsApp Önizleme
                                        </p>
                                        <div className="bg-[#ECE5DD] rounded-2xl p-4 min-h-[200px]">
                                            <div className="bg-white rounded-xl p-3 shadow-sm max-w-xs ml-auto">
                                                {mediaPreview && (
                                                    <div className="mb-2 rounded-lg overflow-hidden">
                                                        {mediaType === 'video'
                                                            ? <video src={mediaPreview} controls className="w-full max-h-40 object-cover" />
                                                            : <img src={mediaPreview} alt="Preview" className="w-full max-h-40 object-cover rounded-lg" />
                                                        }
                                                    </div>
                                                )}
                                                <p className="text-sm whitespace-pre-wrap text-gray-800">
                                                    {formData.body
                                                        ? formData.body.replace(/\{\{name\}\}/g, 'Ahmet').replace(/\{\{company\}\}/g, 'ABC Şirketi').replace(/\{\{date\}\}/g, '25.03.2024')
                                                        : <span className="text-gray-400 italic text-xs">Mesaj içeriğinizi yazın...</span>
                                                    }
                                                </p>
                                                {formData.footer && (
                                                    <p className="text-xs text-gray-400 border-t border-gray-100 pt-1 mt-2">{formData.footer}</p>
                                                )}
                                                <div className="flex justify-end mt-1">
                                                    <span className="text-[10px] text-gray-400">{new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })} ✓✓</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer - sabit */}
                                <div className="flex gap-3 px-6 py-4 border-t bg-white shrink-0 rounded-b-2xl">
                                    <Button type="button" variant="outline" onClick={() => setShowAddModal(false)} className="flex-1">İptal</Button>
                                    <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                                        <Plus className="w-4 h-4 mr-2" />Şablonu Kaydet
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
