import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Badge } from "@/Components/ui/badge";
import { 
    Plus, Edit3, Trash2, Eye, EyeOff, Save, X, Zap, CheckCircle2, Smartphone, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PromoCardsIndex({ auth, promoCards, flash }) {
    const [editingId, setEditingId] = useState(null);
    const [isCreating, setIsCreating] = useState(false);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        type: 'custom',
        title: '',
        description: '',
        image_url: '',
        button_text: '',
        button_url: '',
        is_active: true,
        display_frequency: 3,
        order: 0
    });

    const handleCreate = (e) => {
        e.preventDefault();
        post(route('admin.promo-cards.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setIsCreating(false);
            }
        });
    };

    const handleUpdate = (e, id) => {
        e.preventDefault();
        router.post(route('admin.promo-cards.update', id), {
            ...data,
            _method: 'PUT'
        }, {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setEditingId(null);
            }
        });
    };

    const handleDelete = (id) => {
        if (confirm('Bu promo kartını silmek istediğinizden emin misiniz?')) {
            router.delete(route('admin.promo-cards.destroy', id), {
                preserveScroll: true
            });
        }
    };

    const handleToggleActive = (id) => {
        router.post(route('admin.promo-cards.toggle-active', id), {}, {
            preserveScroll: true
        });
    };

    const startEdit = (card) => {
        setData({
            type: card.type,
            title: card.title,
            description: card.description,
            image_url: card.image_url || '',
            button_text: card.button_text || '',
            button_url: card.button_url || '',
            is_active: card.is_active,
            display_frequency: card.display_frequency,
            order: card.order
        });
        setEditingId(card.id);
        setIsCreating(false);
    };

    const cancelEdit = () => {
        reset();
        setEditingId(null);
        setIsCreating(false);
    };

    const getTypeIcon = (type) => {
        switch(type) {
            case 'mobile_app': return <Smartphone className="w-5 h-5" />;
            case 'popup': return <Sparkles className="w-5 h-5" />;
            default: return <Zap className="w-5 h-5" />;
        }
    };

    const getTypeName = (type) => {
        switch(type) {
            case 'mobile_app': return 'Mobil Uygulama';
            case 'popup': return 'Popup';
            default: return 'Özel';
        }
    };

    return (
        <AdminLayout user={auth.user} title="Promo Kartları">
            <Head title="Promo Kartları" />

            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
                            Promo Kartları
                        </h1>
                        <p className="text-slate-500 font-medium mt-2">
                            İlanlar arasında ve popup olarak gösterilecek promo kartlarını yönetin
                        </p>
                    </div>
                    <Button
                        onClick={() => {
                            setIsCreating(true);
                            setEditingId(null);
                            reset();
                        }}
                        className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-xl"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        Yeni Promo Kartı
                    </Button>
                </div>

                {/* Success Message */}
                {flash?.success && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-green-50 border border-green-200 rounded-2xl flex items-center gap-3"
                    >
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <p className="text-green-800 font-semibold">{flash.success}</p>
                    </motion.div>
                )}

                {/* Create/Edit Form */}
                <AnimatePresence>
                    {(isCreating || editingId) && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <Card className="border-2 border-orange-200 shadow-xl">
                                <CardHeader className="bg-gradient-to-r from-orange-50 to-white">
                                    <CardTitle className="flex items-center gap-2">
                                        <Zap className="w-5 h-5 text-orange-600" />
                                        {isCreating ? 'Yeni Promo Kartı Ekle' : 'Promo Kartını Düzenle'}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <form onSubmit={isCreating ? handleCreate : (e) => handleUpdate(e, editingId)} className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                    Tip
                                                </label>
                                                <select
                                                    value={data.type}
                                                    onChange={e => setData('type', e.target.value)}
                                                    className="w-full h-12 px-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                                    required
                                                >
                                                    <option value="custom">Özel (İlanlar Arası)</option>
                                                    <option value="mobile_app">Mobil Uygulama</option>
                                                    <option value="popup">Popup</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                    Gösterim Sıklığı (Her X ilandan sonra)
                                                </label>
                                                <Input
                                                    type="number"
                                                    value={data.display_frequency}
                                                    onChange={e => setData('display_frequency', parseInt(e.target.value))}
                                                    min="1"
                                                    max="10"
                                                    className="h-12"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                Başlık
                                            </label>
                                            <Input
                                                value={data.title}
                                                onChange={e => setData('title', e.target.value)}
                                                placeholder="Örn: Mobil Uygulamamız Çok Yakında!"
                                                className="h-12"
                                                required
                                            />
                                            {errors.title && (
                                                <p className="text-red-500 text-sm mt-1">{errors.title}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                Açıklama
                                            </label>
                                            <textarea
                                                value={data.description}
                                                onChange={e => setData('description', e.target.value)}
                                                placeholder="Detaylı açıklama..."
                                                className="w-full h-24 p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                                required
                                            />
                                            {errors.description && (
                                                <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                    Görsel URL (Opsiyonel)
                                                </label>
                                                <Input
                                                    value={data.image_url}
                                                    onChange={e => setData('image_url', e.target.value)}
                                                    placeholder="/assets/footer/telefon3.png"
                                                    className="h-12"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                    Sıra
                                                </label>
                                                <Input
                                                    type="number"
                                                    value={data.order}
                                                    onChange={e => setData('order', parseInt(e.target.value))}
                                                    min="0"
                                                    className="h-12"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                    Buton Metni (Opsiyonel)
                                                </label>
                                                <Input
                                                    value={data.button_text}
                                                    onChange={e => setData('button_text', e.target.value)}
                                                    placeholder="Daha Fazla Bilgi"
                                                    className="h-12"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                    Buton URL (Opsiyonel)
                                                </label>
                                                <Input
                                                    value={data.button_url}
                                                    onChange={e => setData('button_url', e.target.value)}
                                                    placeholder="https://..."
                                                    className="h-12"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3">
                                            <input
                                                type="checkbox"
                                                checked={data.is_active}
                                                onChange={e => setData('is_active', e.target.checked)}
                                                className="w-5 h-5 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                                            />
                                            <label className="text-sm font-bold text-slate-700">
                                                Aktif
                                            </label>
                                        </div>

                                        <div className="flex gap-3">
                                            <Button
                                                type="submit"
                                                disabled={processing}
                                                className="bg-orange-600 hover:bg-orange-700"
                                            >
                                                <Save className="w-4 h-4 mr-2" />
                                                {isCreating ? 'Kaydet' : 'Güncelle'}
                                            </Button>
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={cancelEdit}
                                            >
                                                <X className="w-4 h-4 mr-2" />
                                                İptal
                                            </Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Promo Cards List */}
                <div className="space-y-4">
                    {promoCards.map((card, index) => (
                        <motion.div
                            key={card.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <Card className={`border shadow-sm hover:shadow-xl transition-all ${!card.is_active ? 'opacity-50' : ''}`}>
                                <CardContent className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="flex items-center gap-2 shrink-0">
                                            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                                                {getTypeIcon(card.type)}
                                            </div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <h3 className="text-lg font-bold text-slate-900">
                                                    {card.title}
                                                </h3>
                                                <Badge variant="outline" className="text-xs">
                                                    {getTypeName(card.type)}
                                                </Badge>
                                            </div>
                                            <p className="text-slate-600 leading-relaxed mb-3">
                                                {card.description}
                                            </p>
                                            <div className="flex items-center gap-3 flex-wrap">
                                                <Badge variant="outline" className="text-xs">
                                                    Her {card.display_frequency} ilandan sonra
                                                </Badge>
                                                <Badge variant="outline" className="text-xs">
                                                    Sıra: {card.order}
                                                </Badge>
                                                {card.is_active ? (
                                                    <Badge className="bg-green-100 text-green-700">Aktif</Badge>
                                                ) : (
                                                    <Badge className="bg-slate-100 text-slate-500">Pasif</Badge>
                                                )}
                                                {card.button_text && (
                                                    <Badge variant="outline" className="text-xs">
                                                        Buton: {card.button_text}
                                                    </Badge>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleToggleActive(card.id)}
                                                className="hover:bg-slate-100"
                                            >
                                                {card.is_active ? (
                                                    <Eye className="w-4 h-4" />
                                                ) : (
                                                    <EyeOff className="w-4 h-4" />
                                                )}
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => startEdit(card)}
                                                className="hover:bg-blue-50 hover:text-blue-600"
                                            >
                                                <Edit3 className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleDelete(card.id)}
                                                className="hover:bg-red-50 hover:text-red-600"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}

                    {promoCards.length === 0 && (
                        <Card className="border-2 border-dashed border-slate-200">
                            <CardContent className="p-12 text-center">
                                <Zap className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-slate-900 mb-2">
                                    Henüz promo kartı eklenmemiş
                                </h3>
                                <p className="text-slate-500 mb-6">
                                    İlk promo kartınızı ekleyerek başlayın
                                </p>
                                <Button
                                    onClick={() => setIsCreating(true)}
                                    className="bg-orange-600 hover:bg-orange-700"
                                >
                                    <Plus className="w-5 h-5 mr-2" />
                                    İlk Promo Kartını Ekle
                                </Button>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
