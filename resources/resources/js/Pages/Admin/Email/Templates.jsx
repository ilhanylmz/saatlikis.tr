import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Plus, Edit2, Trash2, Eye, Copy, FileText } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';

export default function Templates({ templates }) {
    const [showModal, setShowModal] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [previewContent, setPreviewContent] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        subject: '',
        html_content: '',
        plain_content: '',
        category: 'general',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            router.put(`/admin/email/templates/${editingId}`, formData, {
                onSuccess: () => {
                    setShowModal(false);
                    resetForm();
                }
            });
        } else {
            router.post('/admin/email/templates', formData, {
                onSuccess: () => {
                    setShowModal(false);
                    resetForm();
                }
            });
        }
    };

    const handleEdit = (template) => {
        setFormData({
            name: template.name,
            subject: template.subject,
            html_content: template.html_content,
            plain_content: template.plain_content || '',
            category: template.category,
        });
        setEditingId(template.id);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        if (confirm('Bu şablonu silmek istediğinizden emin misiniz?')) {
            router.delete(`/admin/email/templates/${id}`);
        }
    };

    const handlePreview = (content) => {
        setPreviewContent(content);
        setShowPreview(true);
    };

    const resetForm = () => {
        setFormData({
            name: '',
            subject: '',
            html_content: '',
            plain_content: '',
            category: 'general',
        });
        setEditingId(null);
    };

    const getCategoryBadge = (category) => {
        const config = {
            general: { label: 'Genel', className: 'bg-slate-100 text-slate-700' },
            marketing: { label: 'Pazarlama', className: 'bg-blue-100 text-blue-700' },
            transactional: { label: 'İşlemsel', className: 'bg-purple-100 text-purple-700' },
        };
        const cat = config[category] || config.general;
        return <Badge className={cat.className}>{cat.label}</Badge>;
    };

    return (
        <>
            <Head title="Email Şablonları - Admin" />
            
            <div className="p-6 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 mb-2">Email Şablonları</h1>
                        <p className="text-slate-600">Yeniden kullanılabilir email şablonlarınızı yönetin</p>
                    </div>
                    <Button onClick={() => { resetForm(); setShowModal(true); }}>
                        <Plus className="w-4 h-4 mr-2" />
                        Yeni Şablon
                    </Button>
                </div>

                {/* Templates Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {templates.length === 0 ? (
                        <div className="col-span-full bg-white rounded-xl border border-slate-200 p-12 text-center">
                            <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Henüz şablon yok</h3>
                            <p className="text-slate-600 mb-6">İlk email şablonunuzu oluşturun</p>
                            <Button onClick={() => { resetForm(); setShowModal(true); }}>
                                <Plus className="w-4 h-4 mr-2" />
                                Şablon Oluştur
                            </Button>
                        </div>
                    ) : (
                        templates.map((template) => (
                            <div key={template.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="aspect-video bg-slate-100 relative overflow-hidden">
                                    <iframe
                                        srcDoc={template.html_content}
                                        className="w-full h-full pointer-events-none scale-50 origin-top-left"
                                        style={{ width: '200%', height: '200%' }}
                                        title={template.name}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                    <button
                                        onClick={() => handlePreview(template.html_content)}
                                        className="absolute top-2 right-2 p-2 bg-white rounded-lg shadow-lg hover:bg-slate-50 transition-colors"
                                    >
                                        <Eye className="w-4 h-4 text-slate-700" />
                                    </button>
                                </div>
                                <div className="p-4">
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1">
                                            <h3 className="font-black text-slate-900 mb-1">{template.name}</h3>
                                            <p className="text-sm text-slate-600 line-clamp-1">{template.subject}</p>
                                        </div>
                                        {getCategoryBadge(template.category)}
                                    </div>
                                    <div className="flex items-center gap-2 mt-4">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleEdit(template)}
                                            className="flex-1"
                                        >
                                            <Edit2 className="w-3 h-3 mr-1" />
                                            Düzenle
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                            onClick={() => handleDelete(template.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
                    <div className="bg-white rounded-2xl max-w-4xl w-full my-8">
                        <div className="p-6 border-b border-slate-200">
                            <h2 className="text-2xl font-black text-slate-900">
                                {editingId ? 'Şablonu Düzenle' : 'Yeni Şablon Oluştur'}
                            </h2>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Şablon Adı *</label>
                                    <Input
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Örn: Hoş Geldin Emaili"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Kategori *</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                                        required
                                    >
                                        <option value="general">Genel</option>
                                        <option value="marketing">Pazarlama</option>
                                        <option value="transactional">İşlemsel</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Email Konusu *</label>
                                <Input
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    placeholder="Email konu satırı"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">HTML İçerik *</label>
                                <textarea
                                    value={formData.html_content}
                                    onChange={(e) => setFormData({ ...formData, html_content: e.target.value })}
                                    className="w-full h-64 px-4 py-3 border border-slate-300 rounded-lg font-mono text-sm"
                                    placeholder="HTML içeriğinizi buraya yazın..."
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Düz Metin (Opsiyonel)</label>
                                <textarea
                                    value={formData.plain_content}
                                    onChange={(e) => setFormData({ ...formData, plain_content: e.target.value })}
                                    className="w-full h-32 px-4 py-3 border border-slate-300 rounded-lg text-sm"
                                    placeholder="HTML desteklemeyen istemciler için düz metin versiyonu"
                                />
                            </div>
                            <div className="flex gap-2 pt-4">
                                <Button type="submit" className="flex-1">
                                    {editingId ? 'Güncelle' : 'Oluştur'}
                                </Button>
                                <Button type="button" variant="outline" onClick={() => { setShowModal(false); resetForm(); }}>
                                    İptal
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Preview Modal */}
            {showPreview && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                            <h2 className="text-2xl font-black text-slate-900">Şablon Önizleme</h2>
                            <Button variant="outline" onClick={() => setShowPreview(false)}>
                                Kapat
                            </Button>
                        </div>
                        <div className="flex-1 overflow-auto p-6 bg-slate-50">
                            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
                                <iframe
                                    srcDoc={previewContent}
                                    className="w-full h-[600px]"
                                    title="Template Preview"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
