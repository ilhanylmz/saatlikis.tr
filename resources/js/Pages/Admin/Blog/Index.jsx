import React, { useState, useEffect } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import {
    X, Sparkles, Loader2, Search, CheckCircle, Globe, Database,
    ArrowRight, ImageIcon, Cpu, Terminal, LayoutDashboard,
    Edit3, Settings, Eye, AlertTriangle, ExternalLink,
    Search as SearchIcon, Trash2, Check, Star, Send
} from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import { motion, AnimatePresence } from 'framer-motion';

const PROMPT_TEMPLATES = [
    { title: 'Kapsamlı Rehber', prompt: 'Detaylı, adım adım anlatan, bilgi verici bir makale.', icon: <LayoutDashboard size={18} /> },
    { title: 'Kariyer Tavsiyesi', prompt: 'Profesyonel, motive edici ve iş hayatına odaklı.', icon: <Edit3 size={18} /> },
    { title: 'Sektörel Analiz', prompt: 'İstatistiki verilere dayalı, ciddi ve teknik analiz.', icon: <SearchIcon size={18} /> },
    { title: 'Öğrenci Dostu', prompt: 'Genç, samimi ve pratik çözümler sunan bir dil.', icon: <Sparkles size={18} /> }
];

// --- FIGMA STYLE CURSOR COMPONENT ---
const FigmaCursor = ({ name, color, x, y }) => (
    <motion.div
        animate={{ x, y }}
        className="fixed top-0 left-0 pointer-events-none z-[100] flex flex-col items-center gap-1"
        transition={{ type: 'spring', damping: 25, stiffness: 120, mass: 0.5 }}
    >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5.6 12.3L16.3 19.3C17.7 20.2 19.4 18.5 18.5 17.1L11.5 6.4C10.5 4.8 8.1 5.3 7.7 7.1L6.5 12.3C6.4 12.7 6.4 13.1 6.5 13.4L7.7 18.7C8.1 20.5 10.5 21 11.5 19.4L18.5 8.7" fill={color} />
        </svg>
        <div className="px-2 py-1 rounded-md text-[10px] font-black text-white shadow-xl flex items-center gap-1" style={{ backgroundColor: color }}>
            <span className="w-1 h-1 bg-white rounded-full animate-pulse" />
            {name}
        </div>
    </motion.div>
);

export default function Index({ posts }) {
    // Handle paginated or non-paginated posts
    const blogPosts = Array.isArray(posts) ? posts : (posts.data || []);

    const [isAIModalOpen, setIsAIModalOpen] = useState(false);
    const [aiTopic, setAiTopic] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [selectedStyle, setSelectedStyle] = useState(PROMPT_TEMPLATES[0]);
    const [imageCount, setImageCount] = useState(1);
    const [generationStep, setGenerationStep] = useState(0);
    const [logs, setLogs] = useState([]);
    const [errorMessage, setErrorMessage] = useState(null);
    const [selectedPosts, setSelectedPosts] = useState([]);
    const [isDeleting, setIsDeleting] = useState(false);
    const [cursors, setCursors] = useState([
        { id: 1, name: 'SEO Botanist', color: '#f59e0b', x: 200, y: 300 },
        { id: 2, name: 'Visual AI', color: '#10b981', x: 500, y: 100 },
        { id: 3, name: 'Copywriter Core', color: '#6366f1', x: 800, y: 500 }
    ]);

    const steps = [
        "Küresel veri ambarında konu taranıyor...",
        "SEO anahtar kelimeleri analiz ediliyor...",
        "İçerik iskeleti ve H etiketleri kurgulanıyor...",
        "Pexels & Unsplash HD görsel motoru hazırlanıyor...",
        "Semantik blog metni yapay zeka ile oluşturuluyor...",
        "SEO meta dataları ve slug yapısı optimize ediliyor...",
        "İçerik yayına hazırlanıyor..."
    ];

    useEffect(() => {
        if (isGenerating) {
            const cursorInterval = setInterval(() => {
                setCursors(prev => prev.map(c => ({
                    ...c,
                    x: Math.random() * (window.innerWidth - 100),
                    y: Math.random() * (window.innerHeight - 100)
                })));
            }, 1200);

            let currentStep = 0;
            const stepInterval = setInterval(() => {
                if (currentStep < steps.length - 1) {
                    currentStep++;
                    setGenerationStep(currentStep);
                    setLogs(prev => [...prev, {
                        id: Date.now(),
                        text: steps[currentStep],
                        time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
                    }]);
                }
            }, 3000);

            return () => {
                clearInterval(cursorInterval);
                clearInterval(stepInterval);
            };
        }
    }, [isGenerating]);

    const handleAIDraft = async (e) => {
        e.preventDefault();
        setIsGenerating(true);
        setErrorMessage(null);
        setLogs([{ id: Date.now(), text: steps[0], time: 'Başlatıldı' }]);

        try {
            const axios = (await import('axios')).default;
            const response = await axios.post(route('admin.ai.generate-post'), {
                topic: aiTopic,
                style: selectedStyle.title,
                image_count: imageCount
            });

            sessionStorage.setItem('ai_blog_draft', JSON.stringify(response.data));
            router.get('/admin/blog/create');
        } catch (error) {
            setErrorMessage(error.response?.data?.error || 'Bir hata oluştu.');
            setIsGenerating(false);
        }
    };

    const togglePostSelection = (postId) => {
        setSelectedPosts(prev => 
            prev.includes(postId) 
                ? prev.filter(id => id !== postId)
                : [...prev, postId]
        );
    };

    const toggleSelectAll = () => {
        if (selectedPosts.length === blogPosts.length) {
            setSelectedPosts([]);
        } else {
            setSelectedPosts(blogPosts.map(post => post.id));
        }
    };

    const handleBulkDelete = async () => {
        if (selectedPosts.length === 0) return;
        
        if (!confirm(`${selectedPosts.length} blog yazısını silmek istediğinizden emin misiniz?`)) {
            return;
        }

        setIsDeleting(true);
        
        try {
            await router.post(route('admin.blog.bulk-delete'), {
                ids: selectedPosts
            }, {
                preserveScroll: true,
                onSuccess: () => {
                    setSelectedPosts([]);
                    setIsDeleting(false);
                },
                onError: () => {
                    setIsDeleting(false);
                }
            });
        } catch (error) {
            console.error('Bulk delete error:', error);
            setIsDeleting(false);
        }
    };

    return (
        <AdminLayout title="Blog Yönetimi">
            <Head title="Blog Yönetimi - Admin" />

            {/* Figma Cursors Animation */}
            <AnimatePresence>
                {isGenerating && cursors.map(c => (
                    <FigmaCursor key={c.id} {...c} />
                ))}
            </AnimatePresence>

            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Blog Yazıları</h1>
                        <p className="text-slate-500 font-medium">İçeriklerinizi yönetin ve AI ile yeni yazılar oluşturun.</p>
                    </div>
                    <div className="flex gap-4">
                        {selectedPosts.length > 0 && (
                            <motion.button
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                onClick={handleBulkDelete}
                                disabled={isDeleting}
                                className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-2xl font-black shadow-xl shadow-red-600/20 hover:bg-red-700 transition-all"
                            >
                                {isDeleting ? (
                                    <>
                                        <Loader2 className="animate-spin" size={20} />
                                        SİLİNİYOR...
                                    </>
                                ) : (
                                    <>
                                        <Trash2 size={20} />
                                        {selectedPosts.length} YAZIYI SİL
                                    </>
                                )}
                            </motion.button>
                        )}
                        <button
                            onClick={() => setIsAIModalOpen(true)}
                            className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-black shadow-xl shadow-slate-900/20 hover:bg-orange-600 transition-all group scale-105"
                        >
                            <Sparkles className="text-orange-400 group-hover:text-white" size={20} />
                            AI İLE OLUŞTUR
                        </button>
                        <Link
                            href="/admin/blog/create"
                            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-900 rounded-2xl font-black shadow-sm hover:border-slate-300 transition-all"
                        >
                            MANUEL OLUŞTUR
                        </Link>
                    </div>
                </div>

                {/* Selection Info */}
                {selectedPosts.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 px-6 py-4 bg-orange-50 border border-orange-200 rounded-2xl"
                    >
                        <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center">
                            <Check className="text-white" size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-black text-orange-900">
                                {selectedPosts.length} yazı seçildi
                            </p>
                            <p className="text-xs text-orange-700">
                                Toplu işlem yapmak için yukarıdaki butonu kullanın
                            </p>
                        </div>
                    </motion.div>
                )}

                {/* Blog Table */}
                <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-100">
                            <tr>
                                <th className="px-8 py-5 w-12">
                                    <input
                                        type="checkbox"
                                        checked={selectedPosts.length === blogPosts.length && blogPosts.length > 0}
                                        onChange={toggleSelectAll}
                                        className="w-5 h-5 rounded-lg border-2 border-slate-300 text-orange-600 focus:ring-orange-500 focus:ring-offset-0 cursor-pointer"
                                    />
                                </th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400">Yazı Başlığı</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400">Kategori</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400">Durum</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400">Tarih</th>
                                <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400 text-right">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {blogPosts.map(post => (
                                <motion.tr
                                    key={post.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className={`hover:bg-slate-50/50 transition-all group ${selectedPosts.includes(post.id) ? 'bg-orange-50/30' : ''}`}
                                >
                                    <td className="px-8 py-5">
                                        <input
                                            type="checkbox"
                                            checked={selectedPosts.includes(post.id)}
                                            onChange={() => togglePostSelection(post.id)}
                                            className="w-5 h-5 rounded-lg border-2 border-slate-300 text-orange-600 focus:ring-orange-500 focus:ring-offset-0 cursor-pointer"
                                        />
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                                                <img src={post.image} className="w-full h-full object-cover" alt={post.title} />
                                            </div>
                                            <Link href={`/admin/blog/${post.id}/edit`} className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{post.title}</Link>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-sm font-medium text-slate-500">{post.category}</td>
                                    <td className="px-8 py-5">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${post.is_published ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                            {post.is_published ? 'Yayında' : 'Taslak'}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-sm text-slate-400 font-medium">
                                        {new Date(post.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => router.post(`/admin/blog/${post.id}/toggle-featured`)}
                                                className={`p-2 rounded-lg transition-all ${post.is_featured ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                                                title={post.is_featured ? 'Öne Çıkarmadan Kaldır' : 'Öne Çıkar'}
                                            >
                                                <Star size={16} className={post.is_featured ? 'fill-current' : ''} />
                                            </button>
                                            <button
                                                onClick={() => router.post(`/admin/blog/${post.id}/toggle-publish`)}
                                                className={`p-2 rounded-lg transition-all ${post.is_published ? 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                                                title={post.is_published ? 'Taslağa Al' : 'Yayınla'}
                                            >
                                                <Send size={16} />
                                            </button>
                                            <Link
                                                href={`/admin/blog/${post.id}/edit`}
                                                className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-orange-100 hover:text-orange-600 transition-all"
                                                title="Düzenle"
                                            >
                                                <Edit3 size={16} />
                                            </Link>
                                            <Link
                                                href={`/blog/${post.slug}`}
                                                target="_blank"
                                                className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:bg-blue-100 hover:text-blue-600 transition-all"
                                                title="Önizle"
                                            >
                                                <Eye size={16} />
                                            </Link>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Cinematic AI Hub Modal */}
            <AnimatePresence>
                {isAIModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-6 backdrop-blur-[40px] bg-slate-900/40"
                    >
                        {/* Interactive Background Particles */}
                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            {[...Array(15)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{
                                        opacity: [0, 0.3, 0],
                                        scale: [0, 1.2, 0],
                                        x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
                                        y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight]
                                    }}
                                    transition={{ duration: 7 + Math.random() * 5, repeat: Infinity }}
                                    className="absolute w-72 h-72 bg-orange-500/10 rounded-full blur-[120px]"
                                />
                            ))}
                        </div>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, rotateX: 10 }}
                            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white/80 backdrop-blur-3xl w-full max-w-5xl rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.1)] border border-white relative flex flex-col md:flex-row h-auto max-h-[90vh]"
                        >
                            {/* Left Side: Parameters */}
                            <div className="w-full md:w-80 bg-slate-50/50 border-r border-slate-200 p-8 flex flex-col relative z-20">
                                <div className="flex items-center gap-3 mb-10">
                                    <div className="w-12 h-12 rounded-2xl bg-orange-600 flex items-center justify-center text-white shadow-xl shadow-orange-600/20">
                                        <Sparkles size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900 tracking-tight">AI Writer</h3>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Cinematic Engine v3</p>
                                    </div>
                                </div>

                                <div className="space-y-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">İçerik Stili</label>
                                        <div className="space-y-2">
                                            {PROMPT_TEMPLATES.map(tmpl => (
                                                <button
                                                    key={tmpl.title}
                                                    type="button"
                                                    onClick={() => !isGenerating && setSelectedStyle(tmpl)}
                                                    className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border text-left transition-all ${selectedStyle.title === tmpl.title ? 'bg-white border-orange-200 ring-4 ring-orange-500/10 text-orange-600 shadow-lg' : 'bg-transparent border-slate-200 text-slate-500 hover:bg-white hover:border-slate-300'}`}
                                                >
                                                    <div className={selectedStyle.title === tmpl.title ? 'text-orange-500' : 'text-slate-400'}>{tmpl.icon}</div>
                                                    <span className="text-xs font-black">{tmpl.title}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Görsel Seçimi</label>
                                        <div className="p-5 bg-white border border-slate-200 rounded-[2rem] space-y-4 shadow-inner">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[11px] text-slate-500 font-bold">Adet</span>
                                                <div className="flex bg-slate-50 rounded-xl p-1 border border-slate-100">
                                                    {[1, 2, 3].map(n => (
                                                        <button
                                                            key={n}
                                                            type="button"
                                                            onClick={() => !isGenerating && setImageCount(n)}
                                                            className={`w-10 h-10 rounded-lg text-xs font-black transition-all ${imageCount === n ? 'bg-white text-orange-600 shadow-md border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                                                        >
                                                            {n}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 text-emerald-600">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                                <span className="text-[10px] font-black uppercase">Stock API Aktif</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-auto hidden md:block">
                                    <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                                        <p className="text-[10px] text-orange-800 font-bold leading-relaxed">
                                            AI, içerikleri otomatik olarak kategoriye ayırır ve SEO uyumlu hale getirir.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side: Main Interface */}
                            <div className="flex-1 p-12 flex flex-col relative overflow-y-auto bg-white/40">
                                <button
                                    onClick={() => !isGenerating && setIsAIModalOpen(false)}
                                    className="absolute top-10 right-10 text-slate-400 hover:text-orange-600 transition-colors"
                                >
                                    <X size={28} />
                                </button>

                                <div className="max-w-2xl mx-auto w-full space-y-12">
                                    <div className="space-y-4">
                                        <motion.h2
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            className="text-5xl font-black text-slate-900 tracking-tighter"
                                        >
                                            Neyi Araştıralım?
                                        </motion.h2>
                                        <p className="text-slate-500 text-lg font-medium italic">Hayalindeki blog yazısını bir cümlede anlat, AI dijital kütüphanesinden senin için kurgulasın.</p>
                                    </div>

                                    <form onSubmit={handleAIDraft} className="space-y-10">
                                        <div className="relative group">
                                            <div className={`absolute -inset-1 bg-gradient-to-r from-orange-500 via-indigo-500 to-emerald-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 ${isGenerating && 'animate-shimmer opacity-100'}`} />
                                            <div className="relative p-1 bg-white rounded-[2.5rem] shadow-2xl">
                                                <textarea
                                                    disabled={isGenerating}
                                                    autoFocus
                                                    value={aiTopic}
                                                    onChange={e => setAiTopic(e.target.value)}
                                                    placeholder="Örn: Hafta sonları yapılabilecek ek işler ve gelir tavsiyeleri..."
                                                    className="w-full h-56 p-10 bg-transparent border-none focus:ring-0 text-slate-800 placeholder:text-slate-400 font-bold text-2xl transition-all resize-none"
                                                />
                                            </div>
                                        </div>

                                        {isGenerating ? (
                                            <div className="space-y-10 py-4">
                                                <div className="space-y-4">
                                                    <div className="flex justify-between items-end">
                                                        <div className="space-y-1">
                                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Süreç Durumu</p>
                                                            <h4 className="text-xl font-black text-slate-900 flex items-center gap-3">
                                                                <Loader2 size={24} className="animate-spin text-orange-600" />
                                                                {steps[generationStep]}
                                                            </h4>
                                                        </div>
                                                        <span className="text-5xl font-black text-orange-600/20">{Math.round(((generationStep + 1) / steps.length) * 100)}%</span>
                                                    </div>
                                                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
                                                        <motion.div
                                                            initial={{ width: '0%' }}
                                                            animate={{ width: `${((generationStep + 1) / steps.length) * 100}%` }}
                                                            className="h-full bg-gradient-to-r from-orange-600 to-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                                                        />
                                                    </div>
                                                </div>

                                                {/* Streaming Logs View */}
                                                <div className="bg-slate-900 rounded-[2rem] p-8 space-y-4 shadow-2xl overflow-hidden relative group">
                                                    <div className="absolute top-0 left-0 w-full h-1 bg-orange-600 animate-pulse" />
                                                    <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-4">
                                                        <div className="flex gap-2">
                                                            <div className="w-2 h-2 rounded-full bg-red-500" />
                                                            <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                                            <div className="w-2 h-2 rounded-full bg-green-500" />
                                                        </div>
                                                        <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">System Stream Live</span>
                                                    </div>
                                                    <div className="space-y-3 max-h-32 overflow-y-auto font-mono scrollbar-hide">
                                                        {logs.map(log => (
                                                            <motion.div
                                                                initial={{ opacity: 0, x: -10 }}
                                                                animate={{ opacity: 1, x: 0 }}
                                                                key={log.id}
                                                                className="flex items-center gap-3 text-xs"
                                                            >
                                                                <span className="text-slate-600">[{log.time}]</span>
                                                                <span className="text-emerald-400 italic">{">"} {log.text}</span>
                                                                <CheckCircle size={10} className="text-emerald-500 ml-auto" />
                                                            </motion.div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="space-y-6">
                                                {errorMessage && (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        className="p-6 bg-red-50 border border-red-100 rounded-[2rem] flex items-start gap-4"
                                                    >
                                                        <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                                                            <AlertTriangle className="text-red-500" size={20} />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <p className="text-sm font-black text-red-950 uppercase tracking-widest">Sistem Hatası</p>
                                                            <p className="text-xs font-bold text-red-600/80 leading-relaxed">
                                                                {typeof errorMessage === 'string' ? errorMessage : 'Beklenmedik bir hata oluştu.'}
                                                            </p>
                                                            {(errorMessage.toLowerCase().includes('quota') || errorMessage.toLowerCase().includes('balance') || errorMessage.toLowerCase().includes('bakiye')) && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => window.open('https://platform.openai.com/account/billing')}
                                                                    className="mt-2 text-[10px] font-black underline text-red-700 hover:text-red-900 italic flex items-center gap-1"
                                                                >
                                                                    <ExternalLink size={10} /> OpenAI Paneline Git (Bakiye Kontrolü)
                                                                </button>
                                                            )}
                                                        </div>
                                                    </motion.div>
                                                )}

                                                <button
                                                    type="submit"
                                                    disabled={isGenerating || !aiTopic.trim()}
                                                    className="w-full h-20 bg-slate-900 text-white rounded-[2rem] font-black text-2xl shadow-2xl shadow-slate-900/30 hover:bg-orange-600 transition-all flex items-center justify-center gap-4 group hover:scale-[1.02] active:scale-95"
                                                >
                                                    <Sparkles size={28} className="text-orange-400 group-hover:text-white" />
                                                    SİHİRLİ DOKUNUŞU BAŞLAT
                                                    <ArrowRight size={28} className="group-hover:translate-x-3 transition-transform" />
                                                </button>
                                            </div>
                                        )}
                                    </form>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </AdminLayout>
    );
}
