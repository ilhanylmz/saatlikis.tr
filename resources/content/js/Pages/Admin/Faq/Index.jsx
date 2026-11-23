import React, { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Badge } from "@/Components/ui/badge";
import { 
    Plus, Edit3, Trash2, Eye, EyeOff, GripVertical, Save, X, HelpCircle, CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    useSortable,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Sortable FAQ Item Component
const SortableFaqItem = ({ faq, onEdit, onDelete, onToggleActive, isEditing }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: faq.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    if (isEditing) {
        return null; // Don't show sortable version when editing
    }

    return (
        <div ref={setNodeRef} style={style}>
            <Card className={`border shadow-sm hover:shadow-xl transition-all ${!faq.is_active ? 'opacity-50' : ''}`}>
                <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex items-center gap-2 shrink-0">
                            <div
                                {...attributes}
                                {...listeners}
                                className="cursor-grab active:cursor-grabbing touch-none"
                            >
                                <GripVertical className="w-5 h-5 text-slate-400 hover:text-slate-600 transition-colors" />
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                                <HelpCircle className="w-5 h-5 text-orange-600" />
                            </div>
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">
                                {faq.question}
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                {faq.answer}
                            </p>
                            <div className="flex items-center gap-2 mt-4">
                                <Badge variant="outline" className="text-xs">
                                    Sıra: {faq.order}
                                </Badge>
                                {faq.category && (
                                    <Badge variant="outline" className="text-xs bg-blue-50 text-blue-600 border-blue-200">
                                        {faq.category}
                                    </Badge>
                                )}
                                {faq.is_active ? (
                                    <Badge className="bg-green-100 text-green-700">Aktif</Badge>
                                ) : (
                                    <Badge className="bg-slate-100 text-slate-500">Pasif</Badge>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onToggleActive(faq.id)}
                                className="hover:bg-slate-100"
                            >
                                {faq.is_active ? (
                                    <Eye className="w-4 h-4" />
                                ) : (
                                    <EyeOff className="w-4 h-4" />
                                )}
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onEdit(faq)}
                                className="hover:bg-blue-50 hover:text-blue-600"
                            >
                                <Edit3 className="w-4 h-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onDelete(faq.id)}
                                className="hover:bg-red-50 hover:text-red-600"
                            >
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default function FaqIndex({ auth, faqs, flash }) {
    const [editingId, setEditingId] = useState(null);
    const [isCreating, setIsCreating] = useState(false);
    const [items, setItems] = useState(faqs);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            setItems((items) => {
                const oldIndex = items.findIndex((item) => item.id === active.id);
                const newIndex = items.findIndex((item) => item.id === over.id);
                
                const newItems = arrayMove(items, oldIndex, newIndex);
                
                // Update order values
                const updatedItems = newItems.map((item, index) => ({
                    ...item,
                    order: index
                }));

                // Send to backend
                router.post(route('admin.faq.reorder'), {
                    faqs: updatedItems.map(item => ({ id: item.id, order: item.order }))
                }, {
                    preserveScroll: true,
                    preserveState: true,
                });

                return updatedItems;
            });
        }
    };

    const { data, setData, post, put, processing, errors, reset } = useForm({
        question: '',
        answer: '',
        category: 'Genel',
        order: 0,
        is_active: true
    });

    const handleCreate = (e) => {
        e.preventDefault();
        post(route('admin.faq.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setIsCreating(false);
            }
        });
    };

    const handleUpdate = (e, id) => {
        e.preventDefault();
        router.post(route('admin.faq.update', id), {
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
        if (confirm('Bu FAQ\'yi silmek istediğinizden emin misiniz?')) {
            router.delete(route('admin.faq.destroy', id), {
                preserveScroll: true
            });
        }
    };

    const handleToggleActive = (id) => {
        router.post(route('admin.faq.toggle-active', id), {}, {
            preserveScroll: true
        });
    };

    const startEdit = (faq) => {
        setData({
            question: faq.question,
            answer: faq.answer,
            category: faq.category || 'Genel',
            order: faq.order,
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

            <div className="space-y-8">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
                            Sıkça Sorulan Sorular
                        </h1>
                        <p className="text-slate-500 font-medium mt-2">
                            Ana sayfada gösterilecek FAQ'leri yönetin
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
                        Yeni FAQ Ekle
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

                {/* Create Form */}
                <AnimatePresence>
                    {isCreating && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                        >
                            <Card className="border-2 border-orange-200 shadow-xl">
                                <CardHeader className="bg-gradient-to-r from-orange-50 to-white">
                                    <CardTitle className="flex items-center gap-2">
                                        <Plus className="w-5 h-5 text-orange-600" />
                                        Yeni FAQ Ekle
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6">
                                    <form onSubmit={handleCreate} className="space-y-4">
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
                                                Kaydet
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

                {/* FAQ List */}
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={items.map(item => item.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <div className="space-y-4">
                            {items.map((faq) => (
                                <React.Fragment key={faq.id}>
                                    {editingId === faq.id ? (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                        >
                                            <Card className="border-2 border-blue-200 shadow-xl">
                                                <CardContent className="p-6">
                                                    <form onSubmit={(e) => handleUpdate(e, faq.id)} className="space-y-4">
                                                        <div>
                                                            <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                                Soru
                                                            </label>
                                                            <Input
                                                                value={data.question}
                                                                onChange={e => setData('question', e.target.value)}
                                                                className="h-12"
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                                Cevap
                                                            </label>
                                                            <textarea
                                                                value={data.answer}
                                                                onChange={e => setData('answer', e.target.value)}
                                                                className="w-full h-32 p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                                                required
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="text-sm font-bold text-slate-700 mb-2 block">
                                                                Kategori
                                                            </label>
                                                            <select
                                                                value={data.category}
                                                                onChange={e => setData('category', e.target.value)}
                                                                className="w-full h-12 px-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                                                                className="bg-blue-600 hover:bg-blue-700"
                                                            >
                                                                <Save className="w-4 h-4 mr-2" />
                                                                Güncelle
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
                                    ) : (
                                        <SortableFaqItem
                                            faq={faq}
                                            onEdit={startEdit}
                                            onDelete={handleDelete}
                                            onToggleActive={handleToggleActive}
                                            isEditing={editingId === faq.id}
                                        />
                                    )}
                                </React.Fragment>
                            ))}

                            {items.length === 0 && (
                                <Card className="border-2 border-dashed border-slate-200">
                                    <CardContent className="p-12 text-center">
                                        <HelpCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">
                                            Henüz FAQ eklenmemiş
                                        </h3>
                                        <p className="text-slate-500 mb-6">
                                            İlk FAQ'nizi ekleyerek başlayın
                                        </p>
                                        <Button
                                            onClick={() => setIsCreating(true)}
                                            className="bg-orange-600 hover:bg-orange-700"
                                        >
                                            <Plus className="w-5 h-5 mr-2" />
                                            İlk FAQ'yi Ekle
                                        </Button>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </SortableContext>
                </DndContext>
            </div>
        </AdminLayout>
    );
}
