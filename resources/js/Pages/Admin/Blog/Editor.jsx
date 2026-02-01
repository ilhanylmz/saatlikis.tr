import React, { useState, useEffect } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import {
    ArrowLeft, Save, Eye, Hash, Image as ImageIcon, Layout,
    User, Calendar, ExternalLink, Globe, Sparkles, Loader2,
    Wand2, ChevronRight, Settings, Search, Info, Edit3, Star
} from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import { motion } from 'framer-motion';
import axios from 'axios';

export default function Editor({ post }) {
    const isEditing = !!post;

    const { data, setData, post: submit, processing, errors } = useForm({
        title: post?.title || '',
        slug: post?.slug || '',
        content: post?.content || '',
        excerpt: post?.excerpt || '',
        category: post?.category || 'İş Arama Rehberi',
        image: post?.image || '',
        author: post?.author || 'Saatlikİş Admin',
        tags: post?.tags || [],
        is_published: post?.is_published || false,
        is_featured: post?.is_featured || false,
        published_at: post?.published_at || '',
        seo_title: post?.seo_title || '',
        seo_description: post?.seo_description || '',
        meta_keywords: post?.meta_keywords || [],
    });

    const [activeTab, setActiveTab] = useState('content'); // content, settings, seo, preview
    const [refiningField, setRefiningField] = useState(null);
    const [regeneratingImage, setRegeneratingImage] = useState(false);

    useEffect(() => {
        if (!isEditing) {
            const draft = sessionStorage.getItem('ai_blog_draft');
            if (draft) {
                const parsed = JSON.parse(draft);
                setData({
                    ...data,
                    title: parsed.title || '',
                    slug: parsed.slug || '',
                    content: parsed.content || '',
                    excerpt: parsed.excerpt || '',
                    category: parsed.category || 'İş Arama Rehberi',
                    tags: parsed.tags || [],
                    image: parsed.image || '',
                    seo_title: parsed.seo_title || '',
                    seo_description: parsed.seo_description || '',
                    meta_keywords: parsed.meta_keywords || [],
                });
                sessionStorage.removeItem('ai_blog_draft');
            }
        }
    }, []);

    const handleRefine = async (field) => {
        const instruction = prompt(`${field} alanını nasıl düzenleyelim? (Örn: Daha profesyonel yap, kısalt, ilgi çekici hale getir...)`);
        if (!instruction) return;

        setRefiningField(field);
        try {
            const response = await axios.post(route('admin.ai.refine-field'), {
                field,
                value: data[field.toLowerCase()],
                instruction
            });
            setData(field.toLowerCase(), response.data.result);
        } catch (error) {
            alert('AI düzenleme yaparken hata oluştu.');
        } finally {
            setRefiningField(null);
        }
    };

    const handleRegenerateImage = async () => {
        if (!data.title && !data.excerpt) {
            alert('Lütfen önce başlık veya özet girin.');
            return;
        }

        setRegeneratingImage(true);
        try {
            const response = await axios.post(route('admin.ai.generate-image'), {
                title: data.title,
                excerpt: data.excerpt,
                category: data.category
            });
            setData('image', response.data.image);
        } catch (error) {
            alert('Görsel oluşturulurken hata oluştu.');
        } finally {
            setRegeneratingImage(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            router.post(`/admin/blog/${post.id}`, {
                ...data,
                _method: 'POST'
            });
        } else {
            submit('/admin/blog');
        }
    };

    const handleTagChange = (e) => {
        const val = e.target.value;
        if (e.key === 'Enter' && val.trim()) {
            e.preventDefault();
            if (!data.tags.includes(val.trim())) {
                setData('tags', [...data.tags, val.trim()]);
            }
            e.target.value = '';
        }
    };

    const removeTag = (tagToRemove) => {
        setData('tags', data.tags.filter(tag => tag !== tagToRemove));
    };

    return (
        <AdminLayout title={isEditing ? 'Yazıyı Düzenle' : 'Yeni Yazı Oluştur'}>
            <Head title={isEditing ? 'Düzenle' : 'Yeni Yazı'} />

            <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-8 pb-20">
                {/* Header Action Bar */}
                <div className="flex justify-between items-center bg-white/50 backdrop-blur-xl p-6 rounded-[2rem] border border-white shadow-sm sticky top-6 z-40">
                    <Link
                        href="/admin/blog"
                        className="flex items-center gap-2 text-slate-400 hover:text-slate-900 font-black text-[10px] uppercase tracking-widest transition-all"
                    >
                        <ArrowLeft size={16} /> Panole Geri Dön
                    </Link>
                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex items-center gap-2 px-10 py-3.5 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-slate-900/20 hover:bg-orange-600 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                        >
                            <Save size={16} /> {isEditing ? 'Güncellemeleri Kaydet' : 'Yayına Al'}
                        </button>
                    </div>
                </div>

                {/* Main Navigation Tabs */}
                <div className="flex gap-10 border-b border-slate-200 px-4">
                    {[
                        { id: 'content', label: 'Ana İçerik', icon: <Edit3 size={16} /> },
                        { id: 'settings', label: 'Ayarlar & Görsel', icon: <Settings size={16} /> },
                        { id: 'seo', label: 'SEO Optimizasyonu', icon: <Search size={16} /> },
                        { id: 'preview', label: 'Canlı Önizleme', icon: <Eye size={16} /> }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`pb-5 px-4 text-[10px] font-black uppercase tracking-widest transition-all relative flex items-center gap-2 ${activeTab === tab.id ? 'text-orange-600' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            {tab.label}
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="tab-active"
                                    className="absolute bottom-0 left-0 right-0 h-1 bg-orange-600 rounded-full shadow-[0_0_10px_rgba(234,88,12,0.5)]"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Tab Contents */}
                <div className="min-h-[60vh]">
                    {/* WYSIWYG Live Editor - Click to Edit */}
                    {activeTab === 'preview' && (
                        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                            <div className="bg-gradient-to-br from-slate-50 to-white rounded-3xl border-2 border-slate-200 shadow-2xl overflow-hidden">
                                {/* Editor Header */}
                                <div className="bg-gradient-to-r from-orange-500 to-red-500 px-8 py-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3 text-white">
                                        <Eye size={20} />
                                        <div>
                                            <span className="text-sm font-black uppercase tracking-wider">Canlı Editör</span>
                                            <p className="text-xs opacity-80 font-medium">Tıklayarak düzenleyin</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl">
                                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                        <span className="text-xs font-bold text-white">Canlı</span>
                                    </div>
                                </div>
                                
                                <div className="p-12 max-w-4xl mx-auto">
                                    {/* Editable Image */}
                                    {data.image ? (
                                        <div className="relative group mb-8">
                                            <img 
                                                src={data.image} 
                                                alt="Cover" 
                                                className="w-full h-64 object-cover rounded-2xl"
                                            />
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center">
                                                <button
                                                    type="button"
                                                    onClick={handleRegenerateImage}
                                                    disabled={regeneratingImage}
                                                    className="px-6 py-3 bg-white text-slate-900 rounded-xl font-bold text-sm flex items-center gap-2 hover:scale-105 transition-transform"
                                                >
                                                    {regeneratingImage ? <Loader2 size={16} className="animate-spin" /> : <ImageIcon size={16} />}
                                                    Görseli Değiştir
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleRegenerateImage}
                                            disabled={regeneratingImage}
                                            className="w-full h-64 border-2 border-dashed border-slate-300 rounded-2xl flex flex-col items-center justify-center gap-3 hover:border-orange-500 hover:bg-orange-50 transition-all mb-8"
                                        >
                                            {regeneratingImage ? (
                                                <Loader2 size={32} className="animate-spin text-orange-500" />
                                            ) : (
                                                <>
                                                    <ImageIcon size={32} className="text-slate-400" />
                                                    <span className="text-sm font-bold text-slate-600">Kapak Görseli Ekle</span>
                                                </>
                                            )}
                                        </button>
                                    )}

                                    {/* Editable Category & Date */}
                                    <div className="flex items-center gap-3 mb-6">
                                        <select
                                            value={data.category}
                                            onChange={e => setData('category', e.target.value)}
                                            className="px-4 py-2 bg-orange-100 text-orange-600 text-sm font-bold rounded-xl border-2 border-transparent hover:border-orange-300 focus:border-orange-500 focus:ring-0 cursor-pointer transition-all"
                                        >
                                            <option>İş Arama Rehberi</option>
                                            <option>Kariyer Gelişimi</option>
                                            <option>İş Hayatı İpuçları</option>
                                            <option>Çalışma Hakları</option>
                                        </select>
                                        <span className="text-sm text-slate-400 font-medium">
                                            {new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </span>
                                    </div>

                                    {/* Editable Title */}
                                    <div 
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={(e) => setData('title', e.currentTarget.textContent)}
                                        className="text-5xl font-black text-slate-900 mb-6 leading-tight outline-none focus:text-orange-600 transition-colors cursor-text hover:bg-orange-50/50 rounded-xl p-2 -m-2"
                                        style={{ minHeight: '1.2em' }}
                                    >
                                        {data.title || 'Başlığınızı buraya yazın...'}
                                    </div>

                                    {/* Editable Excerpt */}
                                    <div 
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={(e) => setData('excerpt', e.currentTarget.textContent)}
                                        className="text-xl text-slate-600 mb-8 leading-relaxed italic outline-none focus:text-slate-900 cursor-text hover:bg-slate-50 rounded-xl p-3 -m-3"
                                        style={{ minHeight: '2em' }}
                                    >
                                        {data.excerpt || 'Özetinizi buraya yazın...'}
                                    </div>

                                    {/* Divider */}
                                    <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent mb-8" />

                                    {/* Editable Content */}
                                    <div 
                                        contentEditable
                                        suppressContentEditableWarning
                                        onBlur={(e) => setData('content', e.currentTarget.innerHTML)}
                                        className="prose prose-lg prose-slate max-w-none outline-none cursor-text hover:bg-slate-50/50 rounded-xl p-4 -m-4 transition-colors"
                                        style={{ minHeight: '300px' }}
                                        dangerouslySetInnerHTML={{ 
                                            __html: data.content || '<p class="text-slate-400 italic">İçeriğinizi buraya yazın... (Enter ile yeni paragraf, Ctrl+B ile kalın)</p>'
                                        }}
                                    />

                                    {/* Editable Tags */}
                                    <div className="mt-12 pt-8 border-t border-slate-200">
                                        <div className="flex items-center gap-2 mb-4">
                                            <Hash size={16} className="text-slate-400" />
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Etiketler</span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {data.tags.map((tag, i) => (
                                                <div key={i} className="group flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 text-sm font-bold rounded-xl transition-all">
                                                    <span>#{tag}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeTag(tag)}
                                                        className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
                                                    >
                                                        ×
                                                    </button>
                                                </div>
                                            ))}
                                            <input
                                                type="text"
                                                placeholder="+ Etiket ekle (Enter)"
                                                onKeyDown={handleTagChange}
                                                className="px-4 py-2 bg-slate-50 border-2 border-dashed border-slate-200 hover:border-orange-300 focus:border-orange-500 text-sm font-bold rounded-xl outline-none transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Author Info */}
                                    <div className="mt-12 pt-8 border-t border-slate-200 flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-black text-lg">
                                            {data.author?.[0] || 'S'}
                                        </div>
                                        <div>
                                            <input
                                                type="text"
                                                value={data.author}
                                                onChange={e => setData('author', e.target.value)}
                                                className="text-base font-bold text-slate-900 border-none p-0 focus:ring-0 bg-transparent hover:bg-slate-50 rounded px-2 -mx-2"
                                            />
                                            <p className="text-sm text-slate-500">Yazar</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Helper Tips */}
                            <div className="mt-6 p-6 bg-blue-50 border border-blue-200 rounded-2xl">
                                <div className="flex items-start gap-3">
                                    <Info size={20} className="text-blue-600 shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="text-sm font-black text-blue-900 mb-2">💡 Hızlı İpuçları</h4>
                                        <ul className="text-xs text-blue-700 space-y-1 font-medium">
                                            <li>• Başlık, özet ve içeriğe <strong>tıklayarak</strong> düzenleyin</li>
                                            <li>• <strong>Enter</strong> ile yeni paragraf, <strong>Ctrl+B</strong> ile kalın yazı</li>
                                            <li>• Etiket eklemek için kutucuğa yazıp <strong>Enter</strong> basın</li>
                                            <li>• Görseli değiştirmek için üzerine gelin ve butona tıklayın</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'content' && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                            {/* Title Field */}
                            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6 group/field">
                                <div className="flex justify-between items-center">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Yazı Başlığı</label>
                                    <button
                                        type="button"
                                        onClick={() => handleRefine('Title')}
                                        disabled={refiningField === 'Title'}
                                        className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-500 rounded-xl hover:bg-orange-600 hover:text-white transition-all opacity-0 group-hover/field:opacity-100 disabled:opacity-50 border border-slate-100 shadow-sm"
                                    >
                                        {refiningField === 'Title' ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                                        AI Güzelleştir
                                    </button>
                                </div>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    placeholder="Dikkat çekici başlık..."
                                    className="w-full text-4xl font-black text-slate-900 border-none p-0 focus:ring-0 placeholder:text-slate-200"
                                />
                                {errors.title && <p className="text-red-500 text-[10px] font-black uppercase tracking-tighter">{errors.title}</p>}
                            </div>

                            {/* Excerpt Field */}
                            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6 group/field">
                                <div className="flex justify-between items-center">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Kısa Özet (Meta Text)</label>
                                    <button
                                        type="button"
                                        onClick={() => handleRefine('Excerpt')}
                                        disabled={refiningField === 'Excerpt'}
                                        className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-500 rounded-xl hover:bg-orange-600 hover:text-white transition-all opacity-0 group-hover/field:opacity-100 border border-slate-100 shadow-sm"
                                    >
                                        {refiningField === 'Excerpt' ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                                        AI İyileştir
                                    </button>
                                </div>
                                <textarea
                                    value={data.excerpt}
                                    onChange={e => setData('excerpt', e.target.value)}
                                    placeholder="Yazının giriş paragrafı..."
                                    className="w-full h-24 text-lg font-medium text-slate-500 border-none p-0 focus:ring-0 placeholder:text-slate-200 resize-none italic leading-relaxed"
                                />
                            </div>

                            {/* Main Content Editor */}
                            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8 group/field">
                                <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-2 h-2 rounded-full bg-orange-600 animate-pulse" />
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Makale Gövdesi</label>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100 gap-1">
                                            {[
                                                { label: 'H2', tag: '<h2>', endTag: '</h2>' },
                                                { label: 'H3', tag: '<h3>', endTag: '</h3>' },
                                                { label: 'YAZI', tag: '<strong>', endTag: '</strong>' },
                                                { label: 'LİSTE', tag: '<ul>\n  <li>', endTag: '</li>\n</ul>' }
                                            ].map(tool => (
                                                <button
                                                    key={tool.label}
                                                    type="button"
                                                    onClick={() => {
                                                        const el = document.getElementById('content-textarea');
                                                        const { selectionStart: start, selectionEnd: end } = el;
                                                        setData('content', data.content.substring(0, start) + tool.tag + data.content.substring(start, end) + tool.endTag + data.content.substring(end));
                                                    }}
                                                    className="px-3 py-2 hover:bg-white hover:text-orange-600 text-slate-400 text-[9px] font-black rounded-xl transition-all hover:shadow-sm"
                                                >
                                                    {tool.label}
                                                </button>
                                            ))}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => handleRefine('Content')}
                                            disabled={refiningField === 'Content'}
                                            className="px-4 py-2.5 bg-slate-900 text-orange-400 rounded-2xl font-black text-[9px] uppercase tracking-widest flex items-center gap-2 hover:bg-orange-600 hover:text-white transition-all shadow-xl shadow-slate-900/10"
                                        >
                                            <Wand2 size={12} /> AI Sihirbazı
                                        </button>
                                    </div>
                                </div>
                                <textarea
                                    id="content-textarea"
                                    value={data.content}
                                    onChange={e => setData('content', e.target.value)}
                                    placeholder="Hikayeniz burada başlıyor..."
                                    className="w-full min-h-[500px] font-mono text-sm leading-8 text-slate-700 border-none p-0 focus:ring-0 placeholder:text-slate-100"
                                />
                            </div>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                            <div className="bg-white p-12 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Layout size={14} /> Yayın Kategorisi</label>
                                    <select
                                        value={data.category}
                                        onChange={e => setData('category', e.target.value)}
                                        className="w-full h-16 px-6 bg-slate-50 border-slate-100 rounded-2xl font-black text-sm focus:ring-4 focus:ring-orange-500/10 transition-all outline-none"
                                    >
                                        <option>İş Arama Rehberi</option>
                                        <option>Kariyer Gelişimi</option>
                                        <option>İş Hayatı İpuçları</option>
                                        <option>Çalışma Hakları</option>
                                    </select>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><ImageIcon size={14} /> Kapak Görseli</label>
                                        <button
                                            type="button"
                                            onClick={handleRegenerateImage}
                                            disabled={regeneratingImage}
                                            className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 px-4 py-2 bg-slate-900 text-orange-400 rounded-xl hover:bg-orange-600 hover:text-white transition-all shadow-lg disabled:opacity-50"
                                        >
                                            {regeneratingImage ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                                            AI ile Değiştir
                                        </button>
                                    </div>
                                    <input
                                        type="text"
                                        value={data.image}
                                        onChange={e => setData('image', e.target.value)}
                                        placeholder="Görsel URL'si..."
                                        className="w-full h-16 px-6 bg-slate-50 border-slate-100 rounded-2xl font-black text-sm focus:ring-4 focus:ring-orange-500/10 transition-all"
                                    />
                                    {data.image && (
                                        <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white group">
                                            <img src={data.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                                            {regeneratingImage && (
                                                <div className="absolute inset-0 bg-slate-900/80 flex items-center justify-center backdrop-blur-sm">
                                                    <div className="text-center space-y-3">
                                                        <Loader2 size={40} className="animate-spin text-orange-500 mx-auto" />
                                                        <p className="text-white font-black text-sm uppercase tracking-widest">AI Görsel Üretiyor...</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="bg-white p-12 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-10">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><Hash size={14} /> Etiket Bulutu</label>
                                    <input
                                        type="text"
                                        onKeyDown={handleTagChange}
                                        placeholder="Etiket + Enter..."
                                        className="w-full h-16 px-6 bg-slate-50 border-slate-100 rounded-2xl font-black text-sm focus:ring-4 focus:ring-orange-500/10 transition-all"
                                    />
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {data.tags.map(tag => (
                                            <span key={tag} className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-orange-600/20">
                                                {tag}
                                                <button type="button" onClick={() => removeTag(tag)} className="hover:text-black">×</button>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-10 border-t border-slate-50 flex items-center justify-between">
                                    <div className="space-y-1">
                                        <h4 className="text-sm font-black text-slate-900 uppercase">Yayın Durumu</h4>
                                        <p className="text-[10px] font-medium text-slate-400 italic">Yazı herkes tarafından görülecektir.</p>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={data.is_published}
                                        onChange={e => setData('is_published', e.target.checked)}
                                        className="w-10 h-10 rounded-xl border-slate-200 text-orange-600 focus:ring-0 cursor-pointer shadow-inner"
                                    />
                                </div>

                                <div className="pt-10 border-t border-slate-50 flex items-center justify-between">
                                    <div className="space-y-1">
                                        <h4 className="text-sm font-black text-slate-900 uppercase flex items-center gap-2">
                                            <Star size={16} className="text-yellow-500" /> Öne Çıkan Yazı
                                        </h4>
                                        <p className="text-[10px] font-medium text-slate-400 italic">Ana sayfada ve blog listesinde öne çıkar.</p>
                                    </div>
                                    <input
                                        type="checkbox"
                                        checked={data.is_featured}
                                        onChange={e => setData('is_featured', e.target.checked)}
                                        className="w-10 h-10 rounded-xl border-slate-200 text-yellow-500 focus:ring-0 cursor-pointer shadow-inner"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'seo' && (
                        <div className="bg-white p-12 rounded-[3rem] border border-slate-200 shadow-sm space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Arama Motoru Başlığı</label>
                                        <input
                                            type="text"
                                            value={data.seo_title}
                                            onChange={e => setData('seo_title', e.target.value)}
                                            className="w-full h-16 px-6 bg-slate-50 border-slate-100 rounded-2xl font-black text-sm"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Slug (Ömür Boyu URL)</label>
                                        <div className="flex items-center gap-3 h-16 px-6 bg-slate-50 border-slate-100 rounded-2xl">
                                            <span className="text-[10px] font-black text-slate-400">blog/</span>
                                            <input
                                                type="text"
                                                value={data.slug}
                                                onChange={e => setData('slug', e.target.value)}
                                                className="flex-1 bg-transparent border-none p-0 font-black text-sm focus:ring-0"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Meta Açıklaması</label>
                                    <textarea
                                        value={data.seo_description}
                                        onChange={e => setData('seo_description', e.target.value)}
                                        className="w-full h-[180px] p-8 bg-slate-50 border-slate-100 rounded-[2rem] font-medium text-sm leading-relaxed outline-none"
                                    />
                                </div>
                            </div>

                            {/* Meta Keywords Section */}
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                    <Search size={14} /> SEO Anahtar Kelimeleri
                                </label>
                                <input
                                    type="text"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && e.target.value.trim()) {
                                            e.preventDefault();
                                            if (!data.meta_keywords.includes(e.target.value.trim())) {
                                                setData('meta_keywords', [...data.meta_keywords, e.target.value.trim()]);
                                            }
                                            e.target.value = '';
                                        }
                                    }}
                                    placeholder="Anahtar kelime + Enter..."
                                    className="w-full h-16 px-6 bg-slate-50 border-slate-100 rounded-2xl font-black text-sm focus:ring-4 focus:ring-orange-500/10 transition-all"
                                />
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {data.meta_keywords.map((keyword, index) => (
                                        <span key={index} className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-widest border border-blue-100">
                                            {keyword}
                                            <button 
                                                type="button" 
                                                onClick={() => setData('meta_keywords', data.meta_keywords.filter((_, i) => i !== index))} 
                                                className="hover:text-red-600"
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))}
                                </div>
                                <p className="text-[10px] text-slate-400 italic">Google ve diğer arama motorları için anahtar kelimeler. 5-8 adet önerilir.</p>
                            </div>

                            <div className="p-10 bg-slate-900 rounded-[2.5rem] space-y-4 shadow-2xl">
                                <div className="flex items-center gap-4 text-slate-500 text-[10px] font-black tracking-widest uppercase italic">
                                    <Globe size={14} /> Google Canlı Önizleme Simülasyonu
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-[#8ab4f8] text-2xl font-medium tracking-tight truncate">{data.seo_title || data.title}</h3>
                                    <p className="text-[#99c47f] text-sm italic truncate">saatlikis.tr/blog/{data.slug}</p>
                                    <p className="text-slate-400 text-sm line-clamp-2 pt-2 leading-relaxed">
                                        {data.seo_description || data.excerpt || 'Google için profesyonel bir meta açıklaması kurgulayın...'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'preview' && (
                        <div className="bg-white rounded-[3rem] border border-slate-200 overflow-hidden shadow-2xl animate-in zoom-in duration-700">
                            {/* Browser Header Design */}
                            <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-3.5 h-3.5 rounded-full bg-red-400 shadow-sm" />
                                    <div className="w-3.5 h-3.5 rounded-full bg-yellow-400 shadow-sm" />
                                    <div className="w-3.5 h-3.5 rounded-full bg-green-400 shadow-sm" />
                                    <div className="ml-6 flex items-center gap-2 bg-white px-6 py-2 rounded-full border border-slate-100 shadow-sm">
                                        <Globe size={12} className="text-slate-400" />
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">saatlikis.com / blog / ...</span>
                                    </div>
                                </div>
                            </div>

                            {/* Actual Preview Content */}
                            <div className="p-10 md:p-24 max-w-5xl mx-auto space-y-12">
                                {data.image && (
                                    <motion.div
                                        initial={{ y: 50, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        className="aspect-[21/9] w-full rounded-[3rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.1)] relative"
                                    >
                                        <img src={data.image} className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                                        <div className="absolute bottom-10 left-10 flex items-center gap-3">
                                            <div className="px-5 py-2.5 bg-orange-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                                                {data.category}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                <div className="space-y-8">
                                    <motion.div
                                        initial={{ x: -20, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        className="flex items-center gap-6 text-slate-400 text-xs font-black uppercase tracking-widest"
                                    >
                                        <span className="flex items-center gap-2 italic"><User size={14} className="text-orange-500" /> {data.author}</span>
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                                        <span>{new Date().toLocaleDateString('tr-TR')}</span>
                                    </motion.div>

                                    <h1 className="text-6xl font-black text-slate-900 tracking-tighter leading-[1.1]">
                                        {data.title || 'İçerik Başlığı...'}
                                    </h1>

                                    <div className="h-1 w-24 bg-orange-600 rounded-full" />

                                    <p className="text-2xl text-slate-400 font-medium leading-relaxed italic border-l-8 border-orange-500/20 pl-10 py-2">
                                        {data.excerpt || 'Yazı özeti simülasyonu...'}
                                    </p>
                                </div>

                                <div
                                    className="prose prose-slate prose-2xl max-w-none prose-h2:text-4xl prose-h2:font-black prose-h3:text-3xl prose-h3:font-bold prose-h2:tracking-tight prose-orange prose-img:rounded-[3rem] prose-p:leading-relaxed prose-p:text-slate-600"
                                    dangerouslySetInnerHTML={{ __html: data.content || '<p class="text-slate-300 italic">Zengin içerik oluşturuluyor...</p>' }}
                                />

                                <div className="pt-20 border-t border-slate-100 flex flex-wrap gap-3">
                                    {data.tags.map(tag => (
                                        <span key={tag} className="px-6 py-3 bg-slate-50 text-slate-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-slate-100">
                                            # {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </form>
        </AdminLayout>
    );
}
