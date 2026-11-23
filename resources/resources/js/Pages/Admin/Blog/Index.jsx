import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Plus, Edit, Trash2, Eye, Star, Sparkles, Image as ImageIcon, X } from 'lucide-react';

const PROMPT_TEMPLATES = [
    { title: 'Profesyonel', prompt: 'Profesyonel ve bilgilendirici bir ton kullan' },
    { title: 'Samimi', prompt: 'Samimi ve arkadaşça bir dil kullan' },
    { title: 'Teknik', prompt: 'Teknik detaylara odaklan' },
    { title: 'Hikaye', prompt: 'Hikaye anlatımı tarzında yaz' },
];

export default function BlogIndex({ posts }) {
    const blogPosts = Array.isArray(posts) ? posts : (posts?.data || []);
    const [selectedPosts, setSelectedPosts] = useState([]);
    const [showAIModal, setShowAIModal] = useState(false);
    const [aiTopic, setAiTopic] = useState('');
    const [selectedStyle, setSelectedStyle] = useState(PROMPT_TEMPLATES[0]);
    const [imageCount, setImageCount] = useState(1);
    const [isGenerating, setIsGenerating] = useState(false);

    const togglePost = (id) => {
        setSelectedPosts(prev => 
            prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
        );
    };

    const selectAll = () => setSelectedPosts(blogPosts.map(p => p.id));
    const deselectAll = () => setSelectedPosts([]);

    const handleBulkDelete = () => {
        if (selectedPosts.length === 0) return;
        if (confirm(`${selectedPosts.length} yazıyı silmek istediğinize emin misiniz?`)) {
            router.post('/admin/blog/bulk-delete', { ids: selectedPosts }, {
                onSuccess: () => {
                    setSelectedPosts([]);
                    alert('Yazılar silindi!');
                }
            });
        }
    };

    const handleToggleFeatured = (id) => {
        router.post(`/admin/blog/${id}/toggle-featured`);
    };

    const handleTogglePublish = (id) => {
        router.post(`/admin/blog/${id}/toggle-publish`);
    };

    const handleDelete = (id) => {
        if (confirm('Bu yazıyı silmek istediğinize emin misiniz?')) {
            router.delete(`/admin/blog/${id}`, {
                onSuccess: () => alert('Yazı silindi!')
            });
        }
    };

    const handleAIGenerate = async (e) => {
        e.preventDefault();
        setIsGenerating(true);
        
        try {
            const axios = (await import('axios')).default;
            const response = await axios.post('/admin/ai/generate-post', {
                topic: aiTopic,
                style: selectedStyle.prompt,
                image_count: imageCount
            });
            
            sessionStorage.setItem('ai_blog_draft', JSON.stringify(response.data));
            router.visit('/admin/blog/create');
        } catch (error) {
            alert('Hata: ' + (error.response?.data?.error || 'Bilinmeyen hata'));
            setIsGenerating(false);
        }
    };

    return (
        <AdminLayout title="Blog Yönetimi">
            <Head title="Blog Yönetimi" />

            {/* Stats */}
            <div className="grid grid-cols-4 gap-6 mb-6">
                {[
                    { label: 'Toplam', value: blogPosts.length, color: 'bg-blue-100 text-blue-700' },
                    { label: 'Yayında', value: blogPosts.filter(p => p.is_published).length, color: 'bg-green-100 text-green-700' },
                    { label: 'Taslak', value: blogPosts.filter(p => !p.is_published).length, color: 'bg-orange-100 text-orange-700' },
                    { label: 'Öne Çıkan', value: blogPosts.filter(p => p.is_featured).length, color: 'bg-purple-100 text-purple-700' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <p className="text-sm font-bold text-slate-600 mb-2">{stat.label}</p>
                        <p className={`text-4xl font-black ${stat.color}`}>{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Toolbar */}
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 mb-6">
                <div className="flex items-center justify-between">
                    <div className="flex gap-3">
                        {selectedPosts.length > 0 ? (
                            <>
                                <span className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg font-bold">{selectedPosts.length} seçili</span>
                                <button onClick={deselectAll} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-bold hover:bg-slate-200">Temizle</button>
                                <button onClick={handleBulkDelete} className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 flex items-center gap-2">
                                    <Trash2 className="w-4 h-4" />
                                    Toplu Sil
                                </button>
                            </>
                        ) : (
                            <button onClick={selectAll} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg font-bold hover:bg-slate-200">Tümünü Seç</button>
                        )}
                    </div>
                    <div className="flex gap-3">
                        <button onClick={() => setShowAIModal(true)} className="px-6 py-3 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 flex items-center gap-2">
                            <Sparkles className="w-5 h-5" />
                            AI ile Oluştur
                        </button>
                        <button onClick={() => router.visit('/admin/blog/create')} className="px-6 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 flex items-center gap-2">
                            <Plus className="w-5 h-5" />
                            Yeni Yazı
                        </button>
                    </div>
                </div>
            </div>

            {/* Blog Grid */}
            <div className="grid grid-cols-3 gap-6">
                {blogPosts.length === 0 ? (
                    <div className="col-span-3 text-center py-20 bg-white rounded-lg border border-slate-200">
                        <ImageIcon className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                        <p className="text-xl font-bold text-slate-500 mb-4">Henüz blog yazısı yok</p>
                        <button onClick={() => router.visit('/admin/blog/create')} className="px-6 py-3 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700">
                            İlk Yazıyı Oluştur
                        </button>
                    </div>
                ) : (
                    blogPosts.map(post => (
                        <div key={post.id} className={`bg-white rounded-lg border-2 hover:shadow-xl transition-all ${selectedPosts.includes(post.id) ? 'border-orange-500 bg-orange-50' : 'border-slate-200'}`}>
                            {/* Image */}
                            <div className="relative h-48 bg-slate-100 overflow-hidden rounded-t-lg">
                                {post.featured_image ? (
                                    <img src={post.featured_image} alt={post.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <ImageIcon className="w-12 h-12 text-slate-300" />
                                    </div>
                                )}
                                <div className="absolute top-3 left-3">
                                    <input
                                        type="checkbox"
                                        checked={selectedPosts.includes(post.id)}
                                        onChange={() => togglePost(post.id)}
                                        className="w-6 h-6 rounded"
                                    />
                                </div>
                                <div className="absolute top-3 right-3 flex gap-2">
                                    {post.is_published && (
                                        <span className="px-3 py-1 bg-green-600 text-white text-xs font-bold rounded-lg">Yayında</span>
                                    )}
                                    {!post.is_published && (
                                        <span className="px-3 py-1 bg-slate-600 text-white text-xs font-bold rounded-lg">Taslak</span>
                                    )}
                                    {post.is_featured && (
                                        <span className="px-2 py-1 bg-yellow-500 text-white rounded-lg">
                                            <Star className="w-4 h-4" />
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5">
                                <h3 className="font-black text-lg mb-2 line-clamp-2 text-slate-900">{post.title}</h3>
                                <p className="text-sm text-slate-600 mb-4 line-clamp-2">{post.excerpt}</p>
                                
                                {/* Meta */}
                                <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
                                    <Eye className="w-4 h-4" />
                                    <span className="font-bold">{post.views || 0} görüntülenme</span>
                                </div>

                                {/* Actions */}
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => router.visit(`/admin/blog/${post.id}/edit`)}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 flex items-center justify-center gap-2"
                                    >
                                        <Edit className="w-4 h-4" />
                                        Düzenle
                                    </button>
                                    <button
                                        onClick={() => handleTogglePublish(post.id)}
                                        className={`px-4 py-2 rounded-lg font-bold flex items-center justify-center ${post.is_published ? 'bg-orange-600 text-white hover:bg-orange-700' : 'bg-green-600 text-white hover:bg-green-700'}`}
                                    >
                                        {post.is_published ? 'Gizle' : 'Yayınla'}
                                    </button>
                                    <button
                                        onClick={() => handleToggleFeatured(post.id)}
                                        className="px-4 py-2 bg-yellow-500 text-white rounded-lg font-bold hover:bg-yellow-600 flex items-center justify-center gap-2"
                                    >
                                        <Star className="w-4 h-4" />
                                        Öne Çıkar
                                    </button>
                                    <button
                                        onClick={() => handleDelete(post.id)}
                                        className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 flex items-center justify-center gap-2"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        Sil
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* AI Modal */}
            {showAIModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-slate-200">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                                    <Sparkles className="w-6 h-6 text-purple-500" />
                                    AI ile Blog Oluştur - SINIRSIZ
                                </h2>
                                <button onClick={() => setShowAIModal(false)} className="text-slate-400 hover:text-slate-600">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                        </div>
                        <div className="p-6">
                            {!isGenerating ? (
                                <form onSubmit={handleAIGenerate} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Konu *</label>
                                        <input
                                            type="text"
                                            value={aiTopic}
                                            onChange={(e) => setAiTopic(e.target.value)}
                                            className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg text-lg font-medium focus:border-purple-500 focus:ring-2 focus:ring-purple-500"
                                            placeholder="Örn: Saatlik işlerde başarılı olmanın 10 yolu"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-3">Yazım Stili</label>
                                        <div className="grid grid-cols-2 gap-3">
                                            {PROMPT_TEMPLATES.map((style, i) => (
                                                <button
                                                    key={i}
                                                    type="button"
                                                    onClick={() => setSelectedStyle(style)}
                                                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                                                        selectedStyle.title === style.title
                                                            ? 'border-purple-500 bg-purple-50'
                                                            : 'border-slate-200 hover:border-purple-300'
                                                    }`}
                                                >
                                                    <p className="font-bold text-sm mb-1">{style.title}</p>
                                                    <p className="text-xs text-slate-600">{style.prompt}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">Görsel Sayısı</label>
                                        <select
                                            value={imageCount}
                                            onChange={(e) => setImageCount(Number(e.target.value))}
                                            className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg font-medium focus:border-purple-500"
                                        >
                                            <option value="0">Görselsiz</option>
                                            <option value="1">1 Görsel</option>
                                            <option value="2">2 Görsel</option>
                                            <option value="3">3 Görsel</option>
                                            <option value="5">5 Görsel</option>
                                            <option value="10">10 Görsel</option>
                                        </select>
                                    </div>
                                    <div className="flex gap-3">
                                        <button type="submit" className="flex-1 bg-purple-600 text-white px-6 py-4 rounded-lg font-bold text-lg hover:bg-purple-700 flex items-center justify-center gap-2">
                                            <Sparkles className="w-5 h-5" />
                                            Oluştur
                                        </button>
                                        <button type="button" onClick={() => setShowAIModal(false)} className="px-6 py-4 bg-slate-200 text-slate-700 rounded-lg font-bold hover:bg-slate-300">
                                            İptal
                                        </button>
                                    </div>
                                </form>
                            ) : (
                                <div className="text-center py-12">
                                    <Sparkles className="w-16 h-16 mx-auto mb-4 text-purple-500 animate-pulse" />
                                    <p className="text-xl font-bold mb-2">AI Blog Oluşturuyor...</p>
                                    <p className="text-sm text-slate-600">Bu işlem 30-60 saniye sürebilir</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
