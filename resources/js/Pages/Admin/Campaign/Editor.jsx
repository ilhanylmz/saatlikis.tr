import React, { useState, useRef } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
    ArrowLeft, Save, Send, Image as ImageIcon,
    Type, Link as LinkIcon, Eye, Sparkles, AlertCircle,
    Upload, X, Check, Smartphone, Monitor, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

export default function Editor({ campaign = null }) {
    const [previewMode, setPreviewMode] = useState('desktop');
    const [imagePreview, setImagePreview] = useState(campaign?.banner_image || null);
    const fileInputRef = useRef();

    const { data, setData, post, processing, errors } = useForm({
        _method: campaign ? 'POST' : 'POST', // We use POST for both to support file uploads easily
        title: campaign?.title || '',
        subject: campaign?.subject || '',
        content: campaign?.content || '',
        banner_image: null, // This will be the File object
        button_text: campaign?.button_text || '',
        button_url: campaign?.button_url || '',
    });

    const [testEmail, setTestEmail] = useState('');
    const [sendingTest, setSendingTest] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('banner_image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (campaign) {
            post(route('admin.campaigns.update', campaign.id));
        } else {
            post(route('admin.campaigns.store'));
        }
    };

    const handleSendTest = () => {
        if (!testEmail || !campaign) return;
        setSendingTest(true);
        router.post(route('admin.campaigns.test', campaign.id), { email: testEmail }, {
            onSuccess: () => {
                setSendingTest(false);
                setTestEmail('');
                // You can add a toast here
            },
            onError: () => setSendingTest(false)
        });
    };

    return (
        <AdminLayout title={campaign ? 'Kampanya Editörü' : 'Yeni Kampanya Tasarımı'}>
            <Head title={campaign ? 'Düzenle - Kampanya' : 'Yeni - Kampanya'} />

            <div className="max-w-[1600px] mx-auto pb-20">
                <div className="flex flex-col xl:flex-row gap-8">
                    {/* LEFT SIDE: CONTROL PANEL */}
                    <div className="flex-1 space-y-6">
                        <div className="flex items-center justify-between bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
                            <div className="flex items-center gap-4">
                                <Link
                                    href={route('admin.campaigns.index')}
                                    className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all"
                                >
                                    <ArrowLeft size={18} />
                                </Link>
                                <div>
                                    <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">
                                        {campaign ? 'Kampanyayı Özelleştir' : 'Yaratıcı Editör'}
                                    </h1>
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 uppercase">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                        Canlı Tasarım Modu Aktif
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={handleSubmit}
                                    disabled={processing}
                                    className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-black text-sm shadow-lg shadow-slate-900/20 hover:bg-orange-600 transition-all flex items-center gap-2 active:scale-95"
                                >
                                    <Save size={16} />
                                    {campaign ? 'GÜNCELLE' : 'TASLAĞI KAYDET'}
                                </button>
                            </div>
                        </div>

                        {/* EDITING BLOCKS */}
                        <div className="space-y-6">
                            {/* BLOCK 0: AI WRITING ASSISTANT */}
                            <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[2.5rem] p-8 shadow-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                                    <Sparkles size={120} className="text-white" />
                                </div>
                                <div className="relative z-10 space-y-6">
                                    <div className="flex items-center gap-3 text-indigo-100">
                                        <Sparkles size={20} className="animate-pulse" />
                                        <span className="text-xs font-black uppercase tracking-widest">AI Kampanya Sihirbazı</span>
                                    </div>
                                    <div className="space-y-4">
                                        <h3 className="text-2xl font-black text-white leading-tight">Yazacak vaktiniz mi yok? <br />AI Sizin İçin Kurgulasın.</h3>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                id="ai-topic"
                                                placeholder="Kampanya konusu girin (örn: 2024 yaz iş fırsatları)"
                                                className="flex-1 bg-white/10 border-white/20 rounded-2xl px-6 text-white placeholder:text-indigo-200/50 font-bold focus:ring-4 focus:ring-white/10 transition-all outline-none"
                                            />
                                            <button
                                                type="button"
                                                onClick={async () => {
                                                    const topic = document.getElementById('ai-topic').value;
                                                    if (!topic) return alert('Lütfen bir konu girin.');
                                                    const btn = document.getElementById('ai-gen-btn');
                                                    btn.disabled = true;
                                                    btn.innerText = 'DÜŞÜNÜYOR...';

                                                    try {
                                                        const res = await axios.post(route('admin.ai.generate-campaign'), { topic });
                                                        const result = res.data;
                                                        setData(prev => ({
                                                            ...prev,
                                                            title: result.title,
                                                            subject: result.subject,
                                                            content: result.content,
                                                            button_text: result.button_text,
                                                            // For image, we can't easily push a URL to a File input, 
                                                            // so let's allow banner_image to be a string or file in the controller
                                                        }));
                                                        setImagePreview(result.banner_image);
                                                        // Update the internal state for the banner_url case
                                                        // We'll handle this in the controller as well
                                                        setData('banner_image', result.banner_image);
                                                    } catch (err) {
                                                        alert('AI hata verdi, lütfen tekrar deneyin.');
                                                    } finally {
                                                        btn.disabled = false;
                                                        btn.innerText = 'OLUŞTUR';
                                                    }
                                                }}
                                                id="ai-gen-btn"
                                                className="px-8 bg-white text-indigo-600 rounded-2xl font-black shadow-lg hover:scale-105 active:scale-95 transition-all text-xs"
                                            >
                                                OLUŞTUR
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* BLOCK 1: STRATEGY */}
                            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm space-y-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                                    <Sparkles size={120} />
                                </div>
                                <div className="flex items-center gap-3 text-slate-400 mb-2">
                                    <Info size={16} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Kampanya Stratejisi</span>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-900 uppercase ml-1">İç İsim (Sadece Siz Görürsünüz)</label>
                                        <input
                                            type="text"
                                            value={data.title}
                                            onChange={e => setData('title', e.target.value)}
                                            placeholder="Örn: Açılış Kampanyası V1"
                                            className="w-full h-14 bg-slate-50 border-slate-100 rounded-2xl px-6 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 font-bold transition-all"
                                        />
                                        {errors.title && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase italic">{errors.title}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-900 uppercase ml-1">E-Posta Konu Başlığı</label>
                                        <input
                                            type="text"
                                            value={data.subject}
                                            onChange={e => setData('subject', e.target.value)}
                                            placeholder="Abonelerinizin göreceği başlık..."
                                            className="w-full h-14 bg-slate-50 border-slate-100 rounded-2xl px-6 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 font-bold transition-all"
                                        />
                                        {errors.subject && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase italic">{errors.subject}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* BLOCK 2: VISUALS */}
                            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm space-y-6">
                                <div className="flex items-center gap-3 text-slate-400 mb-2">
                                    <ImageIcon size={16} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Görsel Alanı (Banner)</span>
                                </div>

                                <div
                                    onClick={() => fileInputRef.current.click()}
                                    className="relative group cursor-pointer"
                                >
                                    <div className="w-full h-48 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center bg-slate-50 group-hover:bg-slate-100 group-hover:border-orange-200 transition-all overflow-hidden">
                                        {imagePreview ? (
                                            <>
                                                <img src={imagePreview} className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <div className="flex items-center gap-2 text-white font-black text-xs uppercase">
                                                        <Upload size={16} /> Değiştirmek İçin Tıklayın
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-300 mb-3 group-hover:scale-110 transition-transform">
                                                    <Upload size={24} />
                                                </div>
                                                <p className="text-xs font-black text-slate-400 uppercase">Banner Görseli Seçin</p>
                                                <p className="text-[10px] text-slate-300 font-bold mt-1 italic">Önerilen: 1200x600px | Max 5MB</p>
                                            </>
                                        )}
                                    </div>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleImageChange}
                                        className="hidden"
                                        accept="image/*"
                                    />
                                </div>
                            </div>

                            {/* BLOCK 3: MESSAGE CONTENT */}
                            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm space-y-6">
                                <div className="flex items-center gap-3 text-slate-400 mb-2">
                                    <Type size={16} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">İçerik ve Mesaj</span>
                                </div>

                                <textarea
                                    value={data.content}
                                    onChange={e => setData('content', e.target.value)}
                                    rows={12}
                                    placeholder="Kampanya detaylarını buraya dökün..."
                                    className="w-full bg-slate-50 border-slate-100 rounded-[2rem] p-8 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 font-bold transition-all resize-none leading-relaxed"
                                />
                                {errors.content && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase italic">{errors.content}</p>}
                            </div>

                            {/* BLOCK 4: CALL TO ACTION */}
                            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-8 shadow-sm space-y-6">
                                <div className="flex items-center gap-3 text-slate-400 mb-2">
                                    <LinkIcon size={16} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Harekete Geçirici Buton</span>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-900 uppercase ml-1">Buton Yazısı</label>
                                        <input
                                            type="text"
                                            value={data.button_text}
                                            onChange={e => setData('button_text', e.target.value)}
                                            placeholder="Örn: Şimdi İncele"
                                            className="w-full h-12 bg-slate-50 border-slate-100 rounded-xl px-4 text-sm font-bold"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-900 uppercase ml-1">Yönlendirme Linki (URL)</label>
                                        <input
                                            type="text"
                                            value={data.button_url}
                                            onChange={e => setData('button_url', e.target.value)}
                                            placeholder="https://..."
                                            className="w-full h-12 bg-slate-50 border-slate-100 rounded-xl px-4 text-sm font-bold"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE: LIVE SIMULATOR */}
                    <div className="w-full xl:w-[500px] flex-shrink-0">
                        <div className="sticky top-8 space-y-6">
                            <div className="bg-slate-900 rounded-[3rem] p-4 shadow-2xl border-4 border-slate-800 relative">
                                {/* Simulator Header/Controls */}
                                <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="flex gap-1.5">
                                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                                        </div>
                                    </div>
                                    <div className="flex bg-slate-800 p-1 rounded-xl">
                                        <button
                                            onClick={() => setPreviewMode('mobile')}
                                            className={`p-2 rounded-lg transition-all ${previewMode === 'mobile' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-500'}`}
                                        >
                                            <Smartphone size={16} />
                                        </button>
                                        <button
                                            onClick={() => setPreviewMode('desktop')}
                                            className={`p-2 rounded-lg transition-all ${previewMode === 'desktop' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-500'}`}
                                        >
                                            <Monitor size={16} />
                                        </button>
                                    </div>
                                </div>

                                {/* Simulator Content */}
                                <div className={`mx-auto transition-all duration-500 bg-white overflow-y-auto custom-scrollbar ${previewMode === 'mobile' ? 'w-[320px] h-[550px] rounded-[2rem] my-8' : 'w-full h-[650px] rounded-b-[2rem]'}`}>
                                    {/* MOCK EMAIL CONTENT */}
                                    <div className="bg-white">
                                        <div className="p-8 text-center bg-white border-b border-slate-50">
                                            <img src="/images/logo.png" className="h-8 mx-auto opacity-80" alt="Logo" />
                                        </div>

                                        {imagePreview ? (
                                            <motion.img
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                src={imagePreview}
                                                className="w-full h-auto object-cover border-b border-slate-50 shadow-sm"
                                            />
                                        ) : (
                                            <div className="w-full h-40 bg-slate-100 flex items-center justify-center text-slate-200">
                                                <ImageIcon size={48} />
                                            </div>
                                        )}

                                        <div className="p-8 md:p-12 space-y-8">
                                            <div className="space-y-4">
                                                <h1 className="text-2xl font-black text-slate-900 leading-tight">
                                                    {data.subject || 'Konu Buraya Gelecek...'}
                                                </h1>
                                                <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap font-medium">
                                                    {data.content || 'Kampanya mesajınız burada canlanacak. Düzenlemeye devam edin!'}
                                                </div>
                                            </div>

                                            {data.button_text && (
                                                <div className="text-center pt-4">
                                                    <div className="inline-block bg-slate-900 border-b-4 border-slate-800 text-white px-10 py-4 rounded-2xl font-black text-sm shadow-xl shadow-slate-900/10">
                                                        {data.button_text}
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        <div className="p-10 bg-slate-50 text-center space-y-6">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bizi takip edin</p>
                                            <div className="flex justify-center gap-4 opacity-30">
                                                <div className="w-8 h-8 rounded-lg bg-slate-900" />
                                                <div className="w-8 h-8 rounded-lg bg-slate-900" />
                                                <div className="w-8 h-8 rounded-lg bg-slate-900" />
                                            </div>
                                            <div className="pt-6 border-t border-slate-200">
                                                <p className="text-[10px] text-slate-400 font-medium">
                                                    © {new Date().getFullYear()} Saatlik İş · Profesyonel İş Platformu
                                                </p>
                                                <button className="text-[10px] font-black text-red-500 uppercase mt-4 underline decoration-red-200 decoration-4">Abonelikten Ayrıl</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* QUICK TEST PANEL */}
                            {campaign && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white border-2 border-orange-100 rounded-[2.5rem] p-8 shadow-xl shadow-orange-900/5 space-y-4"
                                >
                                    <div className="flex items-center justify-between">
                                        <h4 className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase">
                                            <Send size={16} className="text-orange-500" /> Hızlı Test Gönderimi
                                        </h4>
                                        <div className="px-2 py-0.5 bg-orange-50 text-orange-600 text-[10px] font-black rounded-full border border-orange-100">ÖNERİLİR</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <input
                                            type="email"
                                            value={testEmail}
                                            onChange={e => setTestEmail(e.target.value)}
                                            placeholder="Test e-postası..."
                                            className="flex-1 h-12 bg-slate-50 border-slate-100 rounded-xl px-4 text-xs font-bold outline-none border focus:border-orange-500 transition-all"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleSendTest}
                                            disabled={sendingTest || !testEmail}
                                            className="w-12 h-12 bg-orange-600 text-white rounded-xl shadow-lg shadow-orange-600/20 flex items-center justify-center hover:bg-orange-700 transition-all active:scale-95 disabled:opacity-50"
                                        >
                                            <Send size={18} />
                                        </button>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-medium text-center">
                                        <AlertCircle size={10} className="inline mr-1" />
                                        Bu e-posta sadece size ulaşır, diğer aboneler etkilenmez.
                                    </p>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #e2e8f0;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #cbd5e1;
                }
            `}} />
        </AdminLayout>
    );
}
