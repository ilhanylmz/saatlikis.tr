import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Plus, Edit, Trash2, Eye, EyeOff, Save, X, Zap } from 'lucide-react';

export default function PromoCardsIndex({ promoCards }) {
    const cards = Array.isArray(promoCards) ? promoCards : [];
    const [editingCard, setEditingCard] = useState(null);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [formData, setFormData] = useState({
        type: 'listing',
        title: '',
        description: '',
        image_url: '',
        button_text: '',
        button_url: '',
        is_active: true,
        display_frequency: 5,
        order: 0,
    });

    const handleCreate = () => {
        router.post('/admin/promo-cards', formData, {
            onSuccess: () => {
                setShowCreateForm(false);
                setFormData({
                    type: 'listing',
                    title: '',
                    description: '',
                    image_url: '',
                    button_text: '',
                    button_url: '',
                    is_active: true,
                    display_frequency: 5,
                    order: 0,
                });
                alert('Promo kart oluşturuldu!');
            }
        });
    };

    const handleUpdate = (id) => {
        router.put(`/admin/promo-cards/${id}`, editingCard, {
            onSuccess: () => {
                setEditingCard(null);
                alert('Promo kart güncellendi!');
            }
        });
    };

    const handleDelete = (id) => {
        if (confirm('Bu promo kartı silmek istediğinize emin misiniz?')) {
            router.delete(`/admin/promo-cards/${id}`, {
                onSuccess: () => alert('Promo kart silindi!')
            });
        }
    };

    const handleToggleActive = (id) => {
        router.post(`/admin/promo-cards/${id}/toggle-active`);
    };

    const startEdit = (card) => {
        setEditingCard({ ...card });
    };

    const cancelEdit = () => {
        setEditingCard(null);
    };

    return (
        <AdminLayout title="Promo Kartlar">
            <Head title="Promo Kartlar" />

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-6">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <p className="text-sm font-bold text-slate-600 mb-2">Toplam Kart</p>
                    <p className="text-4xl font-black text-blue-700">{cards.length}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <p className="text-sm font-bold text-slate-600 mb-2">Aktif</p>
                    <p className="text-4xl font-black text-green-700">{cards.filter(c => c.is_active).length}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <p className="text-sm font-bold text-slate-600 mb-2">Pasif</p>
                    <p className="text-4xl font-black text-orange-700">{cards.filter(c => !c.is_active).length}</p>
                </div>
            </div>

            {/* Toolbar */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 mb-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-black text-slate-900">Tüm Promo Kartlar</h2>
                    <button
                        onClick={() => setShowCreateForm(true)}
                        className="px-6 py-3 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700 flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Yeni Promo Kart
                    </button>
                </div>
            </div>

            {/* Create Form Modal */}
            {showCreateForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-slate-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-black text-slate-900">Yeni Promo Kart</h2>
                                <button onClick={() => setShowCreateForm(false)} className="text-slate-400 hover:text-slate-600">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Tip</label>
                                <select
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg font-medium"
                                >
                                    <option value="listing">İlan Listesi</option>
                                    <option value="mobile_app">Mobil Uygulama</option>
                                    <option value="footer">Footer CTA</option>
                                    <option value="custom">Özel</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Başlık</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg font-medium"
                                    placeholder="Promo başlığı"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Açıklama</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    rows={3}
                                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg font-medium"
                                    placeholder="Kısa açıklama"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Görsel URL</label>
                                <input
                                    type="text"
                                    value={formData.image_url}
                                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg font-medium"
                                    placeholder="https://..."
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Buton Metni</label>
                                    <input
                                        type="text"
                                        value={formData.button_text}
                                        onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg font-medium"
                                        placeholder="Şimdi İncele"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Buton URL</label>
                                    <input
                                        type="text"
                                        value={formData.button_url}
                                        onChange={(e) => setFormData({ ...formData, button_url: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg font-medium"
                                        placeholder="/ilanlar"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Gösterim Sıklığı</label>
                                    <input
                                        type="number"
                                        value={formData.display_frequency}
                                        onChange={(e) => setFormData({ ...formData, display_frequency: parseInt(e.target.value) })}
                                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg font-medium"
                                        min="1"
                                    />
                                    <p className="text-xs text-slate-500 mt-1">Her X ilanda bir göster</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">Sıra</label>
                                    <input
                                        type="number"
                                        value={formData.order}
                                        onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg font-medium"
                                        min="0"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={formData.is_active}
                                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                                    className="w-5 h-5"
                                />
                                <label className="text-sm font-bold text-slate-700">Aktif</label>
                            </div>
                            <div className="flex gap-3 pt-4">
                                <button
                                    onClick={handleCreate}
                                    className="flex-1 bg-orange-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700"
                                >
                                    Oluştur
                                </button>
                                <button
                                    onClick={() => setShowCreateForm(false)}
                                    className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg font-bold hover:bg-slate-300"
                                >
                                    İptal
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Cards Grid */}
            <div className="grid grid-cols-2 gap-6">
                {cards.length === 0 ? (
                    <div className="col-span-2 text-center py-20 bg-white rounded-lg border border-slate-200">
                        <Zap className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                        <p className="text-xl font-bold text-slate-500 mb-4">Henüz promo kart yok</p>
                        <button
                            onClick={() => setShowCreateForm(true)}
                            className="px-6 py-3 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700"
                        >
                            İlk Kartı Oluştur
                        </button>
                    </div>
                ) : (
                    cards.map(card => (
                        <div key={card.id} className={`bg-white rounded-lg border-2 p-6 ${card.is_active ? 'border-green-200' : 'border-slate-200'}`}>
                            {editingCard?.id === card.id ? (
                                <div className="space-y-4">
                                    <input
                                        type="text"
                                        value={editingCard.title}
                                        onChange={(e) => setEditingCard({ ...editingCard, title: e.target.value })}
                                        className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg font-bold"
                                    />
                                    <textarea
                                        value={editingCard.description}
                                        onChange={(e) => setEditingCard({ ...editingCard, description: e.target.value })}
                                        rows={2}
                                        className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg"
                                    />
                                    <input
                                        type="text"
                                        value={editingCard.image_url || ''}
                                        onChange={(e) => setEditingCard({ ...editingCard, image_url: e.target.value })}
                                        className="w-full px-4 py-2 border-2 border-slate-300 rounded-lg"
                                        placeholder="Görsel URL"
                                    />
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            value={editingCard.button_text || ''}
                                            onChange={(e) => setEditingCard({ ...editingCard, button_text: e.target.value })}
                                            className="px-4 py-2 border-2 border-slate-300 rounded-lg"
                                            placeholder="Buton metni"
                                        />
                                        <input
                                            type="text"
                                            value={editingCard.button_url || ''}
                                            onChange={(e) => setEditingCard({ ...editingCard, button_url: e.target.value })}
                                            className="px-4 py-2 border-2 border-slate-300 rounded-lg"
                                            placeholder="Buton URL"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input
                                            type="number"
                                            value={editingCard.display_frequency}
                                            onChange={(e) => setEditingCard({ ...editingCard, display_frequency: parseInt(e.target.value) })}
                                            className="px-4 py-2 border-2 border-slate-300 rounded-lg"
                                            placeholder="Sıklık"
                                        />
                                        <input
                                            type="number"
                                            value={editingCard.order}
                                            onChange={(e) => setEditingCard({ ...editingCard, order: parseInt(e.target.value) })}
                                            className="px-4 py-2 border-2 border-slate-300 rounded-lg"
                                            placeholder="Sıra"
                                        />
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleUpdate(card.id)}
                                            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-700 flex items-center justify-center gap-2"
                                        >
                                            <Save className="w-4 h-4" />
                                            Kaydet
                                        </button>
                                        <button
                                            onClick={cancelEdit}
                                            className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg font-bold hover:bg-slate-300"
                                        >
                                            İptal
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                                                card.type === 'listing' ? 'bg-blue-100 text-blue-700' :
                                                card.type === 'mobile_app' ? 'bg-purple-100 text-purple-700' :
                                                card.type === 'footer' ? 'bg-green-100 text-green-700' :
                                                'bg-slate-100 text-slate-700'
                                            }`}>
                                                {card.type}
                                            </span>
                                        </div>
                                        <span className={`px-3 py-1 rounded-lg text-xs font-bold ${card.is_active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}`}>
                                            {card.is_active ? 'Aktif' : 'Pasif'}
                                        </span>
                                    </div>
                                    <h3 className="font-black text-lg mb-2 text-slate-900">{card.title}</h3>
                                    <p className="text-sm text-slate-600 mb-4 line-clamp-2">{card.description}</p>
                                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                                        <span>Sıklık: {card.display_frequency}</span>
                                        <span>•</span>
                                        <span>Sıra: {card.order}</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        <button
                                            onClick={() => startEdit(card)}
                                            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 flex items-center justify-center gap-2"
                                        >
                                            <Edit className="w-4 h-4" />
                                            Düzenle
                                        </button>
                                        <button
                                            onClick={() => handleToggleActive(card.id)}
                                            className={`px-4 py-2 rounded-lg font-bold flex items-center justify-center gap-2 ${card.is_active ? 'bg-orange-600 text-white hover:bg-orange-700' : 'bg-green-600 text-white hover:bg-green-700'}`}
                                        >
                                            {card.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                            {card.is_active ? 'Gizle' : 'Aktif'}
                                        </button>
                                        <button
                                            onClick={() => handleDelete(card.id)}
                                            className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 flex items-center justify-center gap-2"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                            Sil
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))
                )}
            </div>
        </AdminLayout>
    );
}
