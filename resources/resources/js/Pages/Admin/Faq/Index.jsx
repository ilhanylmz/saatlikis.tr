import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Badge } from "@/Components/ui/badge";
import { 
    Plus, Edit3, Trash2, Eye, EyeOff, Save, X, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FaqIndex({ auth, faqs, flash }) {
    const [editingId, setEditingId] = useState(null);
    const [isCreating, setIsCreating] = useState(false);
    const [selectedFaqs, setSelectedFaqs] = useState([]);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        question: '',
        answer: '',
        category: 'Genel',
        is_active: true
    });

    const toggleFaq = (id) => {
        setSelectedFaqs(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
    };

    const handleCreate = (e) => {
        e.preventDefault();
        post('/admin/faq', {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setIsCreating(false);
                alert('FAQ eklendi!');
            }
        });
    };

    const handleUpdate = (e, id) => {
        e.preventDefault();
        router.post(`/admin/faq/${id}`, {
            ...data,
            _method: 'PUT'
        }, {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setEditingId(null);
                alert('FAQ güncellendi!');
            }
        });
    };

    const handleDelete = (id) => {
        if (confirm('Bu FAQ\'yi silmek istediğinizden emin misiniz?')) {
            router.delete(`/admin/faq/${id}`, {
                preserveScroll: true,
                onSuccess: () => alert('FAQ silindi!')
            });
        }
    };

    const handleToggleActive = (id) => {
        router.post(`/admin/faq/${id}/toggle-active`, {}, {
            preserveScroll: true
        });
    };

    const handleBulkDelete = () => {
        if (selectedFaqs.length === 0) return;
        if (confirm(`${selectedFaqs.length} FAQ'yi silmek istediğinize emin misiniz?`)) {
            router.post('/admin/faq/bulk-delete', { ids: selectedFaqs }, {
                onSuccess: () => {
                    setSelectedFaqs([]);
                    alert('FAQ\'ler silindi!');
                }
            });
        }
    };

    const startEdit = (faq) => {
        setData({
            question: faq.question,
            answer: faq.answer,
            category: faq.category || 'Genel',
            is_active: faq.is_active
        });
        setEditingId(faq.id);
        setIsCreating(false);
    };

    const cancelEdit = () => {
        reset();
        setEditingId(null);
        setIsCreating(false);
    };

    return (
        <AdminLayout user={auth.user} title="FAQ Yönetimi">
            <Head title="FAQ Yönetimi" />

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                    { label: 'Toplam', value: faqs.length, color: 'blue' },
                    { label: 'Aktif', value: faqs.filter(f => f.is_active).length, color: 'green' },
                    { label: 'Pasif', value: faqs.filter(f => !f.is_active).length, color: 'orange' },
                    { label: 'Kategoriler', value: [...new Set(faqs.map(f => f.category))].length, color: 'purple' },
                ].map((stat, i) => (
                    <Card key={i} className="border-0 shadow-sm">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold">{stat.value}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Toolbar */}
            <Card className="border-0 shadow-sm mb-6">
                <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                            {selectedFaqs.length > 0 && (
                                <>
                                    <Badge className="px-4 py-2">{selectedFaqs.length} seçili</Badge>
                                    <Button size="sm" variant="outline" onClick={() => setSelectedFaqs([])}>Temizle</Button>
                                    <Button size="sm" variant="outline" onClick={handleBulkDelete} className="text-red-600">
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Toplu Sil
                                    </Button>
                                </>
                            )}
                        </div>
                        <Button size="sm" onClick={() => { setIsCreating(true); setEditingId(null); reset(); }} className="bg-green-500">
                            <Plus className="w-4 h-4 mr-2" />
                            Yeni FAQ
                        </Button>
                    </div>
                </CardContent>
            </Card>

                {/* Create/Edit Form */}
                <AnimatePresence>
                    {(isCreating || editingId) && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <Card className="border-2 border-orange-200 shadow-xl mb-6">
                                <CardContent className="p-6">
                                    <form onSubmit={isCreating ? handleCreate : (e) => handleUpdate(e, editingId)} className="space-y-4">
                                        <div>
                                            <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                Soru
                                            </label>
                                            <Input
                                                value={data.question}
                                                onChange={e => setData('question', e.target.value)}
                                                placeholder="Örn: Saatlik iş nedir?"
                                                className="h-12"
                                                required
                                            />
                                            {errors.question && (
                                                <p className="text-red-500 text-sm mt-1">{errors.question}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                Cevap
                                            </label>
                                            <textarea
                                                value={data.answer}
                                                onChange={e => setData('answer', e.target.value)}
                                                placeholder="Detaylı cevap..."
                                                className="w-full h-32 p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                                required
                                            />
                                            {errors.answer && (
                                                <p className="text-red-500 text-sm mt-1">{errors.answer}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                Kategori
                                            </label>
                                            <select
                                                value={data.category}
                                                onChange={e => setData('category', e.target.value)}
                                                className="w-full h-12 px-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                            >
                                                <option value="Genel">Genel</option>
                                                <option value="İş Arayanlar">İş Arayanlar</option>
                                                <option value="İşverenler">İşverenler</option>
                                                <option value="Ödeme & Ücret">Ödeme & Ücret</option>
                                                <option value="Güvenlik">Güvenlik</option>
                                                <option value="Teknik">Teknik</option>
                                            </select>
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

                {/* FAQ Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {faqs.length === 0 ? (
                        <div className="col-span-2 text-center py-20">
                            <HelpCircle className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                            <p className="text-xl text-slate-500">Henüz FAQ yok</p>
                        </div>
                    ) : (
                        faqs.map((faq, index) => (
                            <Card key={faq.id} className={`border hover:shadow-lg transition-all ${selectedFaqs.includes(faq.id) ? 'border-orange-500 bg-orange-50' : ''} ${!faq.is_active ? 'opacity-50' : ''}`}>
                                <CardContent className="p-4">
                                    <div className="flex items-start gap-3 mb-3">
                                        <input
                                            type="checkbox"
                                            checked={selectedFaqs.includes(faq.id)}
                                            onChange={() => toggleFaq(faq.id)}
                                            className="mt-1 w-5 h-5"
                                        />
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-2">
                                                <h3 className="font-bold text-lg">{faq.question}</h3>
                                                <div className="flex gap-1">
                                                    {faq.category && (
                                                        <Badge variant="outline" className="text-xs">
                                                            {faq.category}
                                                        </Badge>
                                                    )}
                                                    <Badge variant={faq.is_active ? 'success' : 'secondary'}>
                                                        {faq.is_active ? 'Aktif' : 'Pasif'}
                                                    </Badge>
                                                </div>
                                            </div>
                                            <p className="text-sm text-slate-600 mb-3">{faq.answer}</p>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => startEdit(faq)}
                                            className="flex-1"
                                        >
                                            <Edit3 className="w-3 h-3 mr-1" />
                                            Düzenle
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleToggleActive(faq.id)}
                                            className={faq.is_active ? 'text-orange-600' : 'text-green-600'}
                                        >
                                            {faq.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleDelete(faq.id)}
                                            className="text-red-600"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
        </AdminLayout>
    );
}
