import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Users, Plus, Upload, Mail, Tag, Trash2, Edit2, Check, X, Search, MailX, AlertTriangle } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';

export default function Recipients({ recipients, stats }) {
    const [showAddModal, setShowAddModal] = useState(false);
    const [showBulkModal, setShowBulkModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({
        email: '',
        name: '',
        tags: [],
        notes: '',
    });
    const [bulkEmails, setBulkEmails] = useState('');
    const [bulkTags, setBulkTags] = useState([]);
    const [newTag, setNewTag] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingId) {
            router.post(`/admin/email/recipients/${editingId}`, {
                ...formData,
                _method: 'PUT',
            }, {
                onSuccess: () => {
                    setShowAddModal(false);
                    setEditingId(null);
                    resetForm();
                }
            });
        } else {
            router.post('/admin/email/recipients', formData, {
                onSuccess: () => {
                    setShowAddModal(false);
                    resetForm();
                }
            });
        }
    };

    const handleBulkImport = (e) => {
        e.preventDefault();
        router.post('/admin/email/recipients/bulk-import', {
            emails: bulkEmails,
            tags: bulkTags,
        }, {
            onSuccess: () => {
                setShowBulkModal(false);
                setBulkEmails('');
                setBulkTags([]);
            }
        });
    };

    const handleDelete = (id) => {
        if (confirm('Bu alıcıyı silmek istediğinizden emin misiniz?')) {
            router.delete(`/admin/email/recipients/${id}`);
        }
    };

    const handleEdit = (recipient) => {
        setFormData({
            email: recipient.email,
            name: recipient.name || '',
            tags: recipient.tags || [],
            notes: recipient.notes || '',
        });
        setEditingId(recipient.id);
        setShowAddModal(true);
    };

    const resetForm = () => {
        setFormData({ email: '', name: '', tags: [], notes: '' });
        setEditingId(null);
    };

    const addTag = () => {
        if (newTag && !formData.tags.includes(newTag)) {
            setFormData({ ...formData, tags: [...formData.tags, newTag] });
            setNewTag('');
        }
    };

    const removeTag = (tag) => {
        setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
    };

    const addBulkTag = () => {
        if (newTag && !bulkTags.includes(newTag)) {
            setBulkTags([...bulkTags, newTag]);
            setNewTag('');
        }
    };

    const removeBulkTag = (tag) => {
        setBulkTags(bulkTags.filter(t => t !== tag));
    };

    const filteredRecipients = recipients.data.filter(r =>
        r.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (r.name && r.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <>
            <Head title="Email Alıcıları - Admin" />
            
            <div className="p-6 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-black text-slate-900 mb-2">Email Alıcıları</h1>
                    <p className="text-slate-600">Email kampanyalarınız için alıcı listesini yönetin</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-xl p-6 border border-slate-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-600 mb-1">Toplam Alıcı</p>
                                <p className="text-3xl font-black text-slate-900">{stats.total}</p>
                            </div>
                            <Users className="w-12 h-12 text-blue-500 opacity-20" />
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-6 border border-slate-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-600 mb-1">Aktif</p>
                                <p className="text-3xl font-black text-emerald-600">{stats.active}</p>
                            </div>
                            <Check className="w-12 h-12 text-emerald-500 opacity-20" />
                        </div>
                    </div>
                    <div className="bg-white rounded-xl p-6 border border-slate-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-600 mb-1">Pasif</p>
                                <p className="text-3xl font-black text-slate-400">{stats.inactive}</p>
                            </div>
                            <X className="w-12 h-12 text-slate-400 opacity-20" />
                        </div>
                    </div>
                    <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-red-700 mb-1 font-semibold">Mail İstemiyor</p>
                                <p className="text-3xl font-black text-red-600">{stats.unsubscribed || 0}</p>
                            </div>
                            <MailX className="w-12 h-12 text-red-500 opacity-30" />
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6">
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                        <div className="relative flex-1 w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <Input
                                type="text"
                                placeholder="Email veya isim ara..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <div className="flex gap-2 w-full md:w-auto">
                            <Button onClick={() => setShowBulkModal(true)} variant="outline" className="flex-1 md:flex-none">
                                <Upload className="w-4 h-4 mr-2" />
                                Toplu İçe Aktar
                            </Button>
                            <Button onClick={() => { resetForm(); setShowAddModal(true); }} className="flex-1 md:flex-none">
                                <Plus className="w-4 h-4 mr-2" />
                                Yeni Alıcı
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Recipients Table */}
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase">Email</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase">İsim</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase">Etiketler</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase">Durum</th>
                                    <th className="px-6 py-4 text-right text-xs font-bold text-slate-600 uppercase">İşlemler</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {filteredRecipients.map((recipient) => (
                                    <tr 
                                        key={recipient.id} 
                                        className={`transition-colors ${
                                            recipient.is_unsubscribed 
                                                ? 'bg-red-50 hover:bg-red-100 border-l-4 border-l-red-500' 
                                                : 'hover:bg-slate-50'
                                        }`}
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                {recipient.is_unsubscribed ? (
                                                    <MailX className="w-4 h-4 text-red-500" />
                                                ) : (
                                                    <Mail className="w-4 h-4 text-slate-400" />
                                                )}
                                                <span className={`font-medium ${
                                                    recipient.is_unsubscribed ? 'text-red-900' : 'text-slate-900'
                                                }`}>
                                                    {recipient.email}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={recipient.is_unsubscribed ? 'text-red-700' : 'text-slate-600'}>
                                                {recipient.name || '-'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {recipient.tags && recipient.tags.length > 0 ? (
                                                    recipient.tags.map((tag, idx) => (
                                                        <Badge key={idx} variant="secondary" className="text-xs">
                                                            {tag}
                                                        </Badge>
                                                    ))
                                                ) : (
                                                    <span className="text-slate-400 text-sm">-</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {recipient.is_unsubscribed ? (
                                                <div className="flex items-center gap-2">
                                                    <Badge className="bg-red-100 text-red-700 border border-red-300 font-bold">
                                                        <MailX className="w-3 h-3 mr-1" />
                                                        Mail İstemiyor
                                                    </Badge>
                                                    <AlertTriangle className="w-4 h-4 text-red-500" title="Bu kişiye mail gönderilemez" />
                                                </div>
                                            ) : recipient.is_active ? (
                                                <Badge className="bg-emerald-100 text-emerald-700">Aktif</Badge>
                                            ) : (
                                                <Badge variant="secondary">Pasif</Badge>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => handleEdit(recipient)}
                                                    disabled={recipient.is_unsubscribed}
                                                    className={recipient.is_unsubscribed ? 'opacity-50 cursor-not-allowed' : ''}
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                    onClick={() => handleDelete(recipient.id)}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Add/Edit Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-slate-200">
                            <h2 className="text-2xl font-black text-slate-900">
                                {editingId ? 'Alıcıyı Düzenle' : 'Yeni Alıcı Ekle'}
                            </h2>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Email *</label>
                                <Input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                    placeholder="ornek@email.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">İsim</label>
                                <Input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Alıcı adı"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Etiketler</label>
                                <div className="flex gap-2 mb-2">
                                    <Input
                                        type="text"
                                        value={newTag}
                                        onChange={(e) => setNewTag(e.target.value)}
                                        placeholder="Etiket ekle"
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                    />
                                    <Button type="button" onClick={addTag}>Ekle</Button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.tags.map((tag, idx) => (
                                        <Badge key={idx} className="flex items-center gap-1">
                                            {tag}
                                            <X className="w-3 h-3 cursor-pointer" onClick={() => removeTag(tag)} />
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Notlar</label>
                                <textarea
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                                    rows="3"
                                    placeholder="Alıcı hakkında notlar..."
                                />
                            </div>
                            <div className="flex gap-2 pt-4">
                                <Button type="submit" className="flex-1">
                                    {editingId ? 'Güncelle' : 'Ekle'}
                                </Button>
                                <Button type="button" variant="outline" onClick={() => { setShowAddModal(false); resetForm(); }}>
                                    İptal
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Bulk Import Modal */}
            {showBulkModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full">
                        <div className="p-6 border-b border-slate-200">
                            <h2 className="text-2xl font-black text-slate-900">Toplu Email İçe Aktar</h2>
                            <p className="text-sm text-slate-600 mt-1">Her satıra bir email adresi yazın</p>
                        </div>
                        <form onSubmit={handleBulkImport} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Email Adresleri *</label>
                                <textarea
                                    value={bulkEmails}
                                    onChange={(e) => setBulkEmails(e.target.value)}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm"
                                    rows="10"
                                    placeholder="email1@example.com&#10;email2@example.com&#10;email3@example.com"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Etiketler (Opsiyonel)</label>
                                <div className="flex gap-2 mb-2">
                                    <Input
                                        type="text"
                                        value={newTag}
                                        onChange={(e) => setNewTag(e.target.value)}
                                        placeholder="Etiket ekle"
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addBulkTag())}
                                    />
                                    <Button type="button" onClick={addBulkTag}>Ekle</Button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {bulkTags.map((tag, idx) => (
                                        <Badge key={idx} className="flex items-center gap-1">
                                            {tag}
                                            <X className="w-3 h-3 cursor-pointer" onClick={() => removeBulkTag(tag)} />
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-2 pt-4">
                                <Button type="submit" className="flex-1">
                                    <Upload className="w-4 h-4 mr-2" />
                                    İçe Aktar
                                </Button>
                                <Button type="button" variant="outline" onClick={() => setShowBulkModal(false)}>
                                    İptal
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
