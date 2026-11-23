import { Head, router, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { ArrowLeft, Save, Users, FileText, MessageSquare, Eye, Image as ImageIcon, Video, Link as LinkIcon, X, Upload } from 'lucide-react';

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
    const [tab, setTab] = useState('file');
    return (
        <div className="space-y-3">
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
            {mediaPreview && (
                <div className="relative border rounded-lg p-3 bg-gray-50">
                    {mediaType === 'video'
                        ? <video src={mediaPreview} controls className="max-h-40 mx-auto rounded w-full" />
                        : <img src={mediaPreview} alt="Preview" className="max-h-40 mx-auto rounded" />
                    }
                    <button type="button" onClick={onRemove}
                        className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600">
                        <X className="w-3 h-3" />
                    </button>
                    <p className="text-xs text-center text-gray-500 mt-2">{mediaType === 'video' ? '🎥 Video' : '🖼️ Görsel'} yüklendi</p>
                </div>
            )}
            {tab === 'file' && !mediaPreview && (
                <div className="border-2 border-dashed rounded-lg p-5 text-center hover:border-green-500 transition-colors">
                    <input type="file" accept="image/*,video/*" onChange={onFileChange} className="hidden" id="media-upload-edit" />
                    <label htmlFor="media-upload-edit" className="cursor-pointer space-y-2 block">
                        <div className="flex justify-center gap-3">
                            <ImageIcon className="w-7 h-7 text-gray-400" />
                            <Video className="w-7 h-7 text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-600 font-medium">Görsel veya Video Yükle</p>
                        <p className="text-xs text-gray-400">JPG, PNG, GIF, MP4 — Maks. 50MB</p>
                    </label>
                </div>
            )}
            {tab === 'url' && !mediaPreview && (
                <div className="space-y-2">
                    <Input type="url" placeholder="https://example.com/video.mp4 veya görsel URL"
                        value={mediaUrl} onChange={(e) => setMediaUrl(e.target.value)} />
                    <div className="flex gap-2">
                        <button type="button" onClick={() => onUrlChange(mediaUrl, 'image')}
                            className="flex-1 py-1.5 text-xs bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 font-medium">
                            🖼️ Görsel olarak ekle
                        </button>
                        <button type="button" onClick={() => onUrlChange(mediaUrl, 'video')}
                            className="flex-1 py-1.5 text-xs bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 font-medium">
                            🎥 Video olarak ekle
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default function TemplateEdit({ template }) {
    const [mediaFile, setMediaFile] = useState(null);
    const [mediaPreview, setMediaPreview] = useState(template.media_url || null);
    const [mediaType, setMediaType] = useState(template.media_type || 'image');
    const [mediaUrl, setMediaUrl] = useState('');
    const [removeMedia, setRemoveMedia] = useState(false);
    const [detectedVariables, setDetectedVariables] = useState([]);
    const [formData, setFormData] = useState({
        name: template.name || '',
        body: template.body || '',
        footer: template.footer || '',
        category: template.category || 'marketing'
    });

    useEffect(() => {
        const matches = (template.body || '').match(/\{\{(\w+)\}\}/g);
        setDetectedVariables(matches ? [...new Set(matches.map(m => m.replace(/[{}]/g, '')))] : []);
    }, []);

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
        setRemoveMedia(false);
        const reader = new FileReader();
        reader.onloadend = () => setMediaPreview(reader.result);
        reader.readAsDataURL(file);
    };

    const handleUrlChange = (url, type) => {
        if (!url) return;
        setMediaPreview(url); setMediaType(type); setMediaFile(null); setRemoveMedia(false);
    };

    const handleRemoveMedia = () => {
        setMediaFile(null); setMediaPreview(null); setMediaUrl(''); setRemoveMedia(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('name', formData.name);
        data.append('body', formData.body);
        data.append('footer', formData.footer);
        data.append('category', formData.category);
        if (mediaFile) data.append('media', mediaFile);
        else if (mediaPreview && mediaPreview !== template.media_url) data.append('media_url_external', mediaPreview);
        if (removeMedia) data.append('remove_media', '1');
        router.post(`/admin/whatsapp/templates/${template.id}`, data);
    };

    const previewText = formData.body
        ? formData.body.replace(/\{\{name\}\}/g, 'Ahmet').replace(/\{\{company\}\}/g, 'ABC Şirketi').replace(/\{\{date\}\}/g, '25.03.2024')
        : '';

    return (
        <AdminLayout>
            <Head title="Şablon Düzenle" />
            <div className="flex flex-col h-full space-y-4">
                <WhatsAppTabs active="templates" />

                {/* Header */}
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <Link href="/admin/whatsapp/templates">
                        <Button variant="outline" size="sm"><ArrowLeft className="w-4 h-4 mr-1" />Geri</Button>
                    </Link>
                    <div className="flex-1 min-w-0">
                        <h1 className="text-2xl font-bold">Şablon Düzenle</h1>
                        <p className="text-gray-500 text-sm truncate">{template.name}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${template.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {template.is_active ? 'Aktif' : 'Pasif'}
                    </span>
                </div>

                {/* Main - her iki sütun bağımsız scroll */}
                <div className="bg-white rounded-2xl shadow-sm border overflow-hidden flex flex-col flex-1" style={{minHeight: '500px', maxHeight: 'calc(100vh - 240px)'}}>
                    <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0">
                        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 min-h-0">
                            {/* Sol: Form - bağımsız scroll */}
                            <div className="overflow-y-auto p-6 space-y-4 border-b lg:border-b-0 lg:border-r">
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Şablon Adı *</label>
                                        <Input value={formData.name} onChange={(e) => setFormData(f => ({...f, name: e.target.value}))} required />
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
                                    <label className="block text-sm font-medium mb-1">Görsel / Video</label>
                                    <MediaUploader mediaPreview={mediaPreview} mediaType={mediaType}
                                        onFileChange={handleFileChange} onUrlChange={handleUrlChange}
                                        onRemove={handleRemoveMedia} mediaUrl={mediaUrl} setMediaUrl={setMediaUrl} />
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
                                        rows="8" value={formData.body} onChange={(e) => handleBodyChange(e.target.value)} required />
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

                            {/* Sağ: Önizleme - bağımsız scroll */}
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
                                            {previewText || <span className="text-gray-400 italic text-xs">Mesaj içeriğinizi yazın...</span>}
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
                        <div className="flex gap-3 px-6 py-4 border-t bg-white shrink-0">
                            <Link href="/admin/whatsapp/templates" className="flex-1">
                                <Button type="button" variant="outline" className="w-full">İptal</Button>
                            </Link>
                            <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                                <Save className="w-4 h-4 mr-2" />Değişiklikleri Kaydet
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
