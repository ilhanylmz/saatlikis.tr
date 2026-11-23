import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Search, Loader2, CheckCircle2, AlertCircle, Target, Shield, Zap, Brain, Sparkles, Trophy, ArrowRight, X, Clock, TrendingUp, AlertTriangle, Rocket, Activity } from 'lucide-react';

const AIThinkingAnimation = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/95 backdrop-blur-xl">
        <div className="text-center">
            <div className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full border-4 border-orange-500/30 animate-ping" />
                <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-2xl">
                    <Brain className="w-16 h-16 text-white animate-pulse" />
                </div>
            </div>
            <h3 className="text-3xl font-black text-white mb-4">AI Derin Analiz Yapıyor</h3>
            <div className="flex items-center gap-3 justify-center">
                {['Taranıyor', 'İşleniyor', 'Karşılaştırılıyor'].map((text, i) => (
                    <div key={i} className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                        <span className="text-sm font-bold text-white">{text}</span>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default function CompetitorAnalysis({ flash }) {
    const { data, setData, post, processing } = useForm({
        url: '',
        deep_analysis: true,
    });

    const [showTaskModal, setShowTaskModal] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const analysis = flash?.analysis;

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.analysis.analyze'), {
            preserveScroll: true,
            onSuccess: () => {
                setShowTaskModal(true);
            }
        });
    };

    // COMPREHENSIVE TASK GENERATION
    const generateComprehensiveTasks = () => {
        if (!analysis) return [];
        
        const tasks = [];
        let taskId = 1;

        // 1. SEO TASKS
        if (!analysis.technical_seo?.has_title) {
            tasks.push({
                id: taskId++,
                category: 'SEO',
                priority: 'KRİTİK',
                task: 'Title Tag Eksik - HEMEN EKLE!',
                description: 'Her sayfada benzersiz, 50-60 karakter arası title tag olmalı. Anahtar kelimeler başta olmalı.',
                action: '1. Her sayfa için benzersiz title yaz\n2. Anahtar kelimeleri başa koy\n3. 50-60 karakter arasında tut\n4. Marka adını sona ekle',
                impact: 'SEO sıralamasında %30-40 artış',
                effort: 'Kolay',
                timeline: '1-2 saat',
                status: 'todo',
                color: 'red',
                icon: 'FileText'
            });
        }

        if (!analysis.technical_seo?.has_description) {
            tasks.push({
                id: taskId++,
                category: 'SEO',
                priority: 'KRİTİK',
                task: 'Meta Description Eksik - ACİL EKLE!',
                description: 'Meta description Google\'da görünen açıklama metnidir. Tıklama oranını %20-30 artırır.',
                action: '1. Her sayfa için 150-160 karakter açıklama yaz\n2. Harekete geçirici ifadeler kullan\n3. Anahtar kelimeleri dahil et\n4. Benzersiz ve çekici yap',
                impact: 'Tıklama oranında %20-30 artış',
                effort: 'Kolay',
                timeline: '2-3 saat',
                status: 'todo',
                color: 'red',
                icon: 'FileText'
            });
        }

        if (!analysis.technical_seo?.has_h1 || analysis.technical_seo?.h1_count !== 1) {
            tasks.push({
                id: taskId++,
                category: 'SEO',
                priority: 'YÜKSEK',
                task: `H1 Etiketi Problemi (Sayı: ${analysis.technical_seo?.h1_count || 0})`,
                description: 'Her sayfada TAM OLARAK 1 adet H1 olmalı. Fazlası veya eksik SEO\'ya zarar verir.',
                action: '1. Her sayfada sadece 1 H1 kullan\n2. H1\'de ana anahtar kelimeyi kullan\n3. H1 sayfanın konusunu net belirtmeli\n4. H2, H3 ile hiyerarşik yapı oluştur',
                impact: 'SEO yapısında %15-20 iyileşme',
                effort: 'Orta',
                timeline: '3-4 saat',
                status: 'todo',
                color: 'red',
                icon: 'Code'
            });
        }

        if (!analysis.technical_seo?.has_canonical) {
            tasks.push({
                id: taskId++,
                category: 'SEO',
                priority: 'YÜKSEK',
                task: 'Canonical Tag Eksik - Duplicate Content Riski!',
                description: 'Canonical tag olmadan Google aynı içeriği farklı URL\'lerde görüp ceza verebilir.',
                action: '1. Her sayfaya canonical tag ekle\n2. Doğru URL\'yi işaret et\n3. Parametreli URL\'lerde dikkatli ol\n4. HTTPS ve www tutarlılığını sağla',
                impact: 'Duplicate content cezasından korunma',
                effort: 'Kolay',
                timeline: '1-2 saat',
                status: 'todo',
                color: 'red',
                icon: 'Code'
            });
        }

        if (!analysis.technical_seo?.has_schema) {
            tasks.push({
                id: taskId++,
                category: 'SEO',
                priority: 'YÜKSEK',
                task: 'Schema Markup Yok - Rich Snippets Kaçırılıyor!',
                description: 'Schema markup Google\'da zengin sonuçlar (yıldız, fiyat, resim) gösterir. Tıklama oranını 2-3 kat artırır.',
                action: '1. JobPosting schema ekle (iş ilanları için)\n2. Organization schema ekle (şirket bilgileri)\n3. BreadcrumbList schema ekle (navigasyon)\n4. Article schema ekle (blog yazıları)\n5. Google Rich Results Test ile test et',
                impact: 'Tıklama oranında %100-200 artış',
                effort: 'Orta',
                timeline: '4-6 saat',
                status: 'todo',
                color: 'red',
                icon: 'Code'
            });
        }

        if (!analysis.technical_seo?.has_alt_tags) {
            tasks.push({
                id: taskId++,
                category: 'SEO',
                priority: 'ORTA',
                task: `Görsellerde Alt Tag Eksik (${analysis.technical_seo?.image_count || 0} görsel)`,
                description: 'Alt tag olmadan görseller SEO\'ya katkı sağlamaz ve erişilebilirlik düşer.',
                action: '1. Her görsele açıklayıcı alt tag ekle\n2. Anahtar kelimeleri doğal şekilde kullan\n3. Dekoratif görsellerde alt="" kullan\n4. 125 karakterden kısa tut',
                impact: 'Görsel aramalarında görünürlük',
                effort: 'Orta',
                timeline: '3-5 saat',
                status: 'todo',
                color: 'orange',
                icon: 'Image'
            });
        }

        if (!analysis.social?.has_og_image) {
            tasks.push({
                id: taskId++,
                category: 'SEO',
                priority: 'YÜKSEK',
                task: 'Open Graph Image Yok - Sosyal Medyada Görünmüyor!',
                description: 'OG image olmadan sosyal medyada paylaşımlarda görsel çıkmaz. Tıklama oranı %80 düşer.',
                action: '1. Her sayfa için 1200x630px görsel hazırla\n2. og:image meta tag ekle\n3. og:image:width ve height ekle\n4. og:image:alt ekle\n5. Facebook Debugger ile test et',
                impact: 'Sosyal medya tıklamalarında %80-100 artış',
                effort: 'Orta',
                timeline: '4-6 saat',
                status: 'todo',
                color: 'red',
                icon: 'Image'
            });
        }

        // 2. PERFORMANCE TASKS
        if (analysis.performance?.size_kb > 1000) {
            tasks.push({
                id: taskId++,
                category: 'Performans',
                priority: 'KRİTİK',
                task: `Sayfa Çok Ağır! (${analysis.performance?.size_kb}KB - Hedef: <500KB)`,
                description: 'Ağır sayfalar kullanıcıları kaçırır. Her 1 saniye gecikmede %7 dönüşüm kaybı.',
                action: '1. Görselleri WebP formatına çevir\n2. CSS/JS dosyalarını minify et\n3. Gzip/Brotli sıkıştırma aç\n4. Lazy loading kullan\n5. CDN kullan\n6. Gereksiz kütüphaneleri kaldır',
                impact: 'Sayfa hızında %50-70 artış, dönüşümde %15-20 artış',
                effort: 'Zor',
                timeline: '1-2 gün',
                status: 'todo',
                color: 'red',
                icon: 'Zap'
            });
        }

        if (analysis.performance?.load_time > 3) {
            tasks.push({
                id: taskId++,
                category: 'Performans',
                priority: 'KRİTİK',
                task: `Yükleme Çok Yavaş! (${analysis.performance?.load_time}s - Hedef: <2s)`,
                description: '3 saniyeden uzun yükleme %53 kullanıcı kaybı demek. HEMEN optimize et!',
                action: '1. Server response time\'ı düşür (<200ms)\n2. Browser caching aç (1 yıl)\n3. Critical CSS inline yap\n4. JavaScript\'i defer/async yap\n5. Font loading optimize et\n6. Third-party script\'leri azalt',
                impact: 'Kullanıcı kaybında %50 azalma',
                effort: 'Zor',
                timeline: '2-3 gün',
                status: 'todo',
                color: 'red',
                icon: 'Zap'
            });
        }

        // 3. SECURITY TASKS
        if (!analysis.security?.https) {
            tasks.push({
                id: taskId++,
                category: 'Güvenlik',
                priority: 'KRİTİK',
                task: 'HTTPS YOK - BÜYÜK GÜVENLİK RİSKİ!',
                description: 'HTTP siteler Google tarafından "Güvensiz" olarak işaretlenir. Kullanıcılar güvenmez, SEO cezası yer.',
                action: '1. SSL sertifikası al (Let\'s Encrypt ücretsiz)\n2. Tüm HTTP\'yi HTTPS\'e yönlendir\n3. Mixed content hatalarını düzelt\n4. HSTS header ekle\n5. Sitemap\'i güncelle',
                impact: 'Güven %100 artar, SEO cezası kalkar',
                effort: 'Orta',
                timeline: '4-6 saat',
                status: 'todo',
                color: 'red',
                icon: 'Lock'
            });
        }

        if (!analysis.security?.has_hsts) {
            tasks.push({
                id: taskId++,
                category: 'Güvenlik',
                priority: 'YÜKSEK',
                task: 'HSTS Header Yok - Man-in-the-Middle Riski!',
                description: 'HSTS olmadan saldırganlar HTTP bağlantısını ele geçirebilir.',
                action: '1. Strict-Transport-Security header ekle\n2. max-age=31536000 (1 yıl) kullan\n3. includeSubDomains ekle\n4. preload listesine ekle',
                impact: 'MITM saldırılarından korunma',
                effort: 'Kolay',
                timeline: '30 dakika',
                status: 'todo',
                color: 'red',
                icon: 'Shield'
            });
        }

        if (!analysis.security?.has_csp) {
            tasks.push({
                id: taskId++,
                category: 'Güvenlik',
                priority: 'YÜKSEK',
                task: 'CSP Header Yok - XSS Saldırı Riski!',
                description: 'Content Security Policy olmadan XSS saldırılarına açıksınız.',
                action: '1. Content-Security-Policy header ekle\n2. default-src \'self\' kullan\n3. script-src, style-src belirle\n4. unsafe-inline kullanma\n5. CSP Evaluator ile test et',
                impact: 'XSS saldırılarından %90 korunma',
                effort: 'Orta',
                timeline: '2-3 saat',
                status: 'todo',
                color: 'red',
                icon: 'Shield'
            });
        }

        // 4. MOBILE TASKS
        if (!analysis.mobile?.has_viewport) {
            tasks.push({
                id: taskId++,
                category: 'Mobil',
                priority: 'KRİTİK',
                task: 'Viewport Meta Tag Yok - Mobilde Bozuk Görünüyor!',
                description: 'Viewport olmadan site mobilde zoom\'lu ve kullanılamaz görünür. Mobil trafiğin %100\'ünü kaybedersin.',
                action: '1. <meta name="viewport" content="width=device-width, initial-scale=1"> ekle\n2. Tüm sayfalarda olduğundan emin ol\n3. Mobil cihazlarda test et',
                impact: 'Mobil kullanılabilirlik %100 artar',
                effort: 'Çok Kolay',
                timeline: '5 dakika',
                status: 'todo',
                color: 'red',
                icon: 'Smartphone'
            });
        }

        if (!analysis.mobile?.has_responsive_images) {
            tasks.push({
                id: taskId++,
                category: 'Mobil',
                priority: 'YÜKSEK',
                task: 'Responsive Images Yok - Mobilde Yavaş!',
                description: 'Mobilde masaüstü boyutunda görseller yükleniyor. Gereksiz data tüketimi ve yavaşlık.',
                action: '1. srcset attribute kullan\n2. Farklı boyutlarda görseller hazırla\n3. <picture> elementi kullan\n4. WebP formatı ekle\n5. Lazy loading ekle',
                impact: 'Mobil yükleme hızında %40-60 artış',
                effort: 'Orta',
                timeline: '6-8 saat',
                status: 'todo',
                color: 'red',
                icon: 'Smartphone'
            });
        }

        // 5. CONTENT TASKS
        if (analysis.content?.word_count < 300) {
            tasks.push({
                id: taskId++,
                category: 'İçerik',
                priority: 'YÜKSEK',
                task: `İçerik Çok Az! (${analysis.content?.word_count} kelime - Hedef: >500)`,
                description: 'Az içerik Google\'da sıralanmaz. Minimum 500, ideal 1000-2000 kelime olmalı.',
                action: '1. Her sayfaya en az 500 kelime ekle\n2. Anahtar kelimeleri doğal kullan\n3. Alt başlıklar (H2, H3) ekle\n4. Listeler ve tablolar kullan\n5. Görseller ve videolar ekle',
                impact: 'SEO sıralamasında %30-50 artış',
                effort: 'Orta',
                timeline: '1-2 gün',
                status: 'todo',
                color: 'red',
                icon: 'FileText'
            });
        }

        if (analysis.content?.internal_links < 5) {
            tasks.push({
                id: taskId++,
                category: 'İçerik',
                priority: 'ORTA',
                task: `İç Linkler Yetersiz (${analysis.content?.internal_links} adet - Hedef: >10)`,
                description: 'İç linkler SEO gücünü sayfalar arasında dağıtır ve kullanıcıyı sitede tutar.',
                action: '1. Her sayfada en az 10 iç link kullan\n2. Anchor text\'leri anlamlı yap\n3. İlgili sayfaları birbirine bağla\n4. Önemli sayfalara daha çok link ver\n5. Broken link kontrolü yap',
                impact: 'Sayfa otoritesinde %20-30 artış',
                effort: 'Kolay',
                timeline: '2-3 saat',
                status: 'todo',
                color: 'orange',
                icon: 'Globe'
            });
        }

        // 6. AI RECOMMENDATIONS
        (analysis.ai?.recommendations || []).forEach((rec, idx) => {
            if (idx < 15) { // Limit to 15 AI recommendations
                tasks.push({
                    id: taskId++,
                    category: rec.category || 'Genel',
                    priority: rec.priority === 'critical' ? 'KRİTİK' : rec.priority === 'high' ? 'YÜKSEK' : 'ORTA',
                    task: rec.title || rec.action,
                    description: rec.why || 'AI tarafından önerilen iyileştirme',
                    action: rec.action || rec.title,
                    impact: rec.impact || 'Genel iyileşme',
                    effort: rec.effort || 'Orta',
                    timeline: rec.timeline || '1-2 gün',
                    status: 'todo',
                    color: rec.priority === 'critical' || rec.priority === 'high' ? 'red' : 'orange',
                    icon: 'Brain'
                });
            }
        });

        return tasks;
    };

    const tasks = generateComprehensiveTasks();
    const criticalTasks = tasks.filter(t => t.priority === 'KRİTİK');
    const highTasks = tasks.filter(t => t.priority === 'YÜKSEK');
    const mediumTasks = tasks.filter(t => t.priority === 'ORTA');

    return (
        <AdminLayout title="AI Rakip Analizi">
            <Head title="AI Rakip Analizi" />

            {processing && <AIThinkingAnimation />}

            <div className="space-y-8">
                {/* Search Card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-lg shadow-2xl">
                    <div className="text-center mb-6">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500 text-white text-sm font-black uppercase mb-4">
                            <Sparkles className="w-4 h-4" />
                            DEVASA AI ANALİZ
                        </div>
                        <h1 className="text-4xl font-black mb-3">Rakip Web Sitesi Derin Analizi</h1>
                        <p className="text-lg text-slate-300">Rakip sitenin her detayını AI ile analiz edin</p>
                    </div>

                    {flash?.error && (
                        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-red-400" />
                            <p className="text-red-300">{flash.error}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
                        <div className="flex gap-3">
                            <input
                                type="text"
                                placeholder="kariyer.net veya https://kariyer.net"
                                className="flex-1 h-14 px-6 text-lg bg-white/10 border-2 border-white/20 text-white placeholder:text-white/50 rounded-lg focus:border-orange-500"
                                value={data.url}
                                onChange={e => setData('url', e.target.value)}
                                required
                            />
                            <button
                                type="submit"
                                disabled={processing}
                                className="h-14 px-8 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg disabled:opacity-50 flex items-center gap-2"
                            >
                                {processing ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Analiz Ediliyor...
                                    </>
                                ) : (
                                    <>
                                        <Search className="w-5 h-5" />
                                        Analiz Başlat
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Results */}
                {analysis && (
                    <>
                        {/* Overall Score */}
                        <div className="grid grid-cols-5 gap-6">
                            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-lg shadow-2xl flex flex-col items-center justify-center">
                                <Sparkles className="w-12 h-12 text-orange-400 mb-4" />
                                <p className="text-xs font-black text-slate-400 uppercase mb-2">Genel Skor</p>
                                <div className="text-7xl font-black text-orange-400">{analysis.ai.overall_score}</div>
                                <p className="text-slate-400 text-sm mt-2">/ 100</p>
                            </div>
                            
                            {[
                                { title: 'SEO', score: analysis.ai.category_scores.seo, icon: Target, color: 'blue' },
                                { title: 'Performans', score: analysis.ai.category_scores.performance, icon: Zap, color: 'yellow' },
                                { title: 'Güvenlik', score: analysis.ai.category_scores.security, icon: Shield, color: 'green' },
                                { title: 'UX', score: analysis.ai.category_scores.ux, icon: Brain, color: 'purple' },
                            ].map((item, i) => {
                                const Icon = item.icon;
                                return (
                                    <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                                        <div className={`w-12 h-12 rounded-lg bg-${item.color}-100 flex items-center justify-center mb-4`}>
                                            <Icon className={`w-6 h-6 text-${item.color}-600`} />
                                        </div>
                                        <p className="text-sm font-bold text-slate-600 mb-2">{item.title}</p>
                                        <p className="text-4xl font-black text-slate-900">{item.score}</p>
                                    </div>
                                );
                            })}
                        </div>

                        {/* ROBOT GÖREV SİSTEMİ - ULTRA COMPREHENSIVE */}
                        <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-lg shadow-lg border-4 border-red-500">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-16 h-16 rounded-lg bg-red-600 flex items-center justify-center animate-pulse">
                                            <Brain className="w-8 h-8 text-white" />
                                        </div>
                                        <div>
                                            <h2 className="text-4xl font-black text-red-900">
                                                🤖 AI ROBOT GÖREV SİSTEMİ
                                            </h2>
                                            <p className="text-lg font-bold text-red-700">
                                                ⚠️ UYARI: Bu görevler MUTLAKA yapılmalı! Rakipleriniz sizi geçiyor!
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setShowTaskModal(true)}
                                    className="px-8 py-4 bg-red-600 text-white rounded-lg font-black text-lg hover:bg-red-700 shadow-xl flex items-center gap-2"
                                >
                                    <Rocket className="w-6 h-6" />
                                    TÜM GÖREVLER ({tasks.length})
                                </button>
                            </div>

                            {/* Task Stats */}
                            <div className="grid grid-cols-4 gap-4 mb-6">
                                <div className="bg-white p-4 rounded-lg border-2 border-red-200">
                                    <div className="flex items-center gap-3">
                                        <AlertTriangle className="w-8 h-8 text-red-600" />
                                        <div>
                                            <p className="text-3xl font-black text-red-600">{criticalTasks.length}</p>
                                            <p className="text-sm font-bold text-slate-600">KRİTİK GÖREV</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-white p-4 rounded-lg border-2 border-orange-200">
                                    <div className="flex items-center gap-3">
                                        <AlertCircle className="w-8 h-8 text-orange-600" />
                                        <div>
                                            <p className="text-3xl font-black text-orange-600">{highTasks.length}</p>
                                            <p className="text-sm font-bold text-slate-600">YÜKSEK ÖNCELİK</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-white p-4 rounded-lg border-2 border-yellow-200">
                                    <div className="flex items-center gap-3">
                                        <Clock className="w-8 h-8 text-yellow-600" />
                                        <div>
                                            <p className="text-3xl font-black text-yellow-600">{mediumTasks.length}</p>
                                            <p className="text-sm font-bold text-slate-600">ORTA ÖNCELİK</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-white p-4 rounded-lg border-2 border-green-200">
                                    <div className="flex items-center gap-3">
                                        <Trophy className="w-8 h-8 text-green-600" />
                                        <div>
                                            <p className="text-3xl font-black text-green-600">{tasks.length}</p>
                                            <p className="text-sm font-bold text-slate-600">TOPLAM GÖREV</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Critical Tasks Preview */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 mb-4">
                                    <AlertTriangle className="w-6 h-6 text-red-600" />
                                    <h3 className="text-2xl font-black text-red-900">
                                        ACİL YAPILMASI GEREKENLER (İlk 5)
                                    </h3>
                                </div>
                                {tasks.slice(0, 5).map((task, i) => (
                                    <div 
                                        key={task.id} 
                                        className={`p-6 rounded-lg border-2 cursor-pointer hover:shadow-lg transition-all ${
                                            task.color === 'red' ? 'border-red-300 bg-red-50 hover:bg-red-100' : 'border-orange-300 bg-orange-50 hover:bg-orange-100'
                                        }`}
                                        onClick={() => {
                                            setSelectedTask(task);
                                            setShowDetailModal(true);
                                        }}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-black text-xl text-white ${
                                                task.color === 'red' ? 'bg-red-600' : 'bg-orange-600'
                                            }`}>
                                                {i + 1}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className={`px-4 py-1 rounded-lg text-xs font-black text-white ${
                                                        task.color === 'red' ? 'bg-red-600' : 'bg-orange-600'
                                                    }`}>
                                                        {task.priority}
                                                    </span>
                                                    <span className="px-4 py-1 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200">
                                                        {task.category}
                                                    </span>
                                                    <span className="px-4 py-1 rounded-lg text-xs font-bold bg-blue-100 text-blue-700">
                                                        ⏱️ {task.timeline}
                                                    </span>
                                                </div>
                                                <p className="font-black text-xl text-slate-900 mb-2">{task.task}</p>
                                                <p className="text-sm text-slate-700 font-medium mb-2">{task.description}</p>
                                                <div className="flex items-center gap-4 text-sm">
                                                    <span className="flex items-center gap-1 text-green-700 font-bold">
                                                        <TrendingUp className="w-4 h-4" />
                                                        Etki: {task.impact}
                                                    </span>
                                                    <span className="flex items-center gap-1 text-blue-700 font-bold">
                                                        <Activity className="w-4 h-4" />
                                                        Efor: {task.effort}
                                                    </span>
                                                </div>
                                            </div>
                                            <ArrowRight className="w-6 h-6 text-slate-400" />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 p-6 bg-white rounded-lg border-2 border-slate-200">
                                <div className="flex items-start gap-4">
                                    <AlertTriangle className="w-8 h-8 text-red-600 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-black text-lg text-slate-900 mb-2">🤖 AI ROBOT UYARISI:</h4>
                                        <p className="text-slate-700 font-bold leading-relaxed">
                                            Yukarıdaki görevler HEMEN yapılmazsa rakipleriniz sizi geçecek! 
                                            Her gün beklemek %5-10 trafik kaybı demek. 
                                            <span className="text-red-600"> KRİTİK görevleri bugün, YÜKSEK öncelikli görevleri bu hafta bitir!</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* SWOT */}
                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { title: 'Güçlü Yönler', items: analysis.ai.swot?.strengths || [], color: 'green', icon: CheckCircle2 },
                                { title: 'Zayıf Yönler', items: analysis.ai.swot?.weaknesses || [], color: 'red', icon: AlertCircle },
                                { title: 'Fırsatlar', items: analysis.ai.swot?.opportunities || [], color: 'blue', icon: Target },
                                { title: 'Tehditler', items: analysis.ai.swot?.threats || [], color: 'orange', icon: Shield },
                            ].map((section, i) => {
                                const Icon = section.icon;
                                return (
                                    <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className={`w-10 h-10 rounded-lg bg-${section.color}-100 flex items-center justify-center`}>
                                                <Icon className={`w-5 h-5 text-${section.color}-600`} />
                                            </div>
                                            <h3 className="font-black text-lg text-slate-900">{section.title}</h3>
                                        </div>
                                        <ul className="space-y-2">
                                            {section.items.map((item, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                                                    <span className={`mt-1.5 w-2 h-2 rounded-full bg-${section.color}-500`} />
                                                    <span className="font-medium">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Recommendations */}
                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-lg shadow-2xl">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 rounded-lg bg-orange-600 flex items-center justify-center">
                                    <Sparkles className="w-8 h-8" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black">Stratejik Öneriler</h2>
                                    <p className="text-slate-400">AI tarafından önceliklendirilen aksiyonlar</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                {(analysis.ai.recommendations || []).map((rec, idx) => (
                                    <div key={idx} className={`p-5 rounded-lg ${rec.priority === 'high' || rec.priority === 'critical' ? 'bg-red-900/30 border-2 border-red-500' : 'bg-white/10 border border-white/20'}`}>
                                        <div className="flex items-start gap-4">
                                            <div className={`w-10 h-10 rounded-lg ${rec.priority === 'high' || rec.priority === 'critical' ? 'bg-red-600' : 'bg-orange-600'} text-white flex items-center justify-center font-black`}>
                                                {idx + 1}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className={`px-3 py-1 rounded-lg text-xs font-black ${rec.priority === 'high' || rec.priority === 'critical' ? 'bg-red-600' : 'bg-orange-600'}`}>
                                                        {rec.priority?.toUpperCase()}
                                                    </span>
                                                    <span className="px-3 py-1 rounded-lg text-xs font-bold bg-white/20">
                                                        {rec.category}
                                                    </span>
                                                </div>
                                                <p className="font-black text-lg mb-2">{rec.action || rec.title}</p>
                                                <p className="text-sm text-slate-300">{rec.impact || rec.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Task Modal - COMPREHENSIVE */}
            {showTaskModal && analysis && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-red-50 to-orange-50">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-lg bg-red-600 flex items-center justify-center">
                                        <Brain className="w-8 h-8 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-black text-slate-900">
                                            🤖 KAPSAMLI GÖREV LİSTESİ
                                        </h2>
                                        <p className="text-slate-600 font-bold">
                                            {tasks.length} görev tespit edildi • {criticalTasks.length} KRİTİK • {highTasks.length} YÜKSEK • {mediumTasks.length} ORTA
                                        </p>
                                    </div>
                                </div>
                                <button onClick={() => setShowTaskModal(false)} className="text-slate-400 hover:text-slate-600">
                                    <X className="w-8 h-8" />
                                </button>
                            </div>

                            {/* Category Filter */}
                            <div className="flex gap-2 mt-4">
                                {['all', 'KRİTİK', 'YÜKSEK', 'ORTA', 'SEO', 'Performans', 'Güvenlik', 'Mobil', 'İçerik'].map(cat => {
                                    const count = cat === 'all' ? tasks.length :
                                                 cat === 'KRİTİK' ? criticalTasks.length :
                                                 cat === 'YÜKSEK' ? highTasks.length :
                                                 cat === 'ORTA' ? mediumTasks.length :
                                                 tasks.filter(t => t.category === cat).length;
                                    
                                    return (
                                        <button
                                            key={cat}
                                            onClick={() => setSelectedCategory(cat)}
                                            className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                                                selectedCategory === cat
                                                    ? 'bg-orange-600 text-white shadow-lg'
                                                    : 'bg-white text-slate-700 border border-slate-200 hover:border-orange-300'
                                            }`}
                                        >
                                            {cat === 'all' ? 'Tümü' : cat} ({count})
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6">
                            <div className="space-y-3">
                                {tasks
                                    .filter(task => {
                                        if (selectedCategory === 'all') return true;
                                        if (selectedCategory === 'KRİTİK' || selectedCategory === 'YÜKSEK' || selectedCategory === 'ORTA') {
                                            return task.priority === selectedCategory;
                                        }
                                        return task.category === selectedCategory;
                                    })
                                    .map((task, i) => (
                                        <div 
                                            key={task.id} 
                                            className={`p-6 rounded-lg border-2 cursor-pointer hover:shadow-lg transition-all ${
                                                task.color === 'red' ? 'border-red-200 bg-red-50 hover:bg-red-100' : 'border-orange-200 bg-orange-50 hover:bg-orange-100'
                                            }`}
                                            onClick={() => {
                                                setSelectedTask(task);
                                                setShowDetailModal(true);
                                            }}
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-black text-xl text-white flex-shrink-0 ${
                                                    task.color === 'red' ? 'bg-red-600' : 'bg-orange-600'
                                                }`}>
                                                    {i + 1}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                        <span className={`px-4 py-1 rounded-lg text-xs font-black text-white ${
                                                            task.color === 'red' ? 'bg-red-600' : 'bg-orange-600'
                                                        }`}>
                                                            {task.priority}
                                                        </span>
                                                        <span className="px-4 py-1 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200">
                                                            {task.category}
                                                        </span>
                                                        <span className="px-4 py-1 rounded-lg text-xs font-bold bg-blue-100 text-blue-700">
                                                            ⏱️ {task.timeline}
                                                        </span>
                                                        <span className="px-4 py-1 rounded-lg text-xs font-bold bg-purple-100 text-purple-700">
                                                            💪 {task.effort}
                                                        </span>
                                                    </div>
                                                    <p className="font-black text-xl text-slate-900 mb-2">{task.task}</p>
                                                    <p className="text-sm text-slate-700 font-medium mb-3">{task.description}</p>
                                                    <div className="flex items-center gap-4 text-sm">
                                                        <span className="flex items-center gap-1 text-green-700 font-bold">
                                                            <TrendingUp className="w-4 h-4" />
                                                            {task.impact}
                                                        </span>
                                                    </div>
                                                </div>
                                                <ArrowRight className="w-6 h-6 text-slate-400 flex-shrink-0" />
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Task Detail Modal */}
            {showDetailModal && selectedTask && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4">
                    <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
                        <div className={`p-6 border-b ${selectedTask.color === 'red' ? 'bg-red-50 border-red-200' : 'bg-orange-50 border-orange-200'}`}>
                            <div className="flex items-start justify-between">
                                <div className="flex items-start gap-4">
                                    <div className={`w-16 h-16 rounded-lg flex items-center justify-center text-white ${
                                        selectedTask.color === 'red' ? 'bg-red-600' : 'bg-orange-600'
                                    }`}>
                                        <AlertTriangle className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className={`px-4 py-1 rounded-lg text-xs font-black text-white ${
                                                selectedTask.color === 'red' ? 'bg-red-600' : 'bg-orange-600'
                                            }`}>
                                                {selectedTask.priority}
                                            </span>
                                            <span className="px-4 py-1 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200">
                                                {selectedTask.category}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl font-black text-slate-900">{selectedTask.task}</h3>
                                    </div>
                                </div>
                                <button onClick={() => setShowDetailModal(false)} className="text-slate-400 hover:text-slate-600">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {/* Description */}
                            <div>
                                <h4 className="font-black text-lg text-slate-900 mb-2 flex items-center gap-2">
                                    <AlertCircle className="w-5 h-5 text-orange-600" />
                                    Neden Önemli?
                                </h4>
                                <p className="text-slate-700 leading-relaxed font-medium">{selectedTask.description}</p>
                            </div>

                            {/* Action Steps */}
                            <div>
                                <h4 className="font-black text-lg text-slate-900 mb-3 flex items-center gap-2">
                                    <Rocket className="w-5 h-5 text-orange-600" />
                                    Adım Adım Yapılacaklar:
                                </h4>
                                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                    <pre className="text-sm text-slate-700 font-mono whitespace-pre-wrap leading-relaxed">
                                        {selectedTask.action}
                                    </pre>
                                </div>
                            </div>

                            {/* Impact & Effort */}
                            <div className="grid grid-cols-3 gap-4">
                                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                                    <div className="flex items-center gap-2 mb-2">
                                        <TrendingUp className="w-5 h-5 text-green-600" />
                                        <p className="font-black text-sm text-green-900">Beklenen Etki</p>
                                    </div>
                                    <p className="text-sm text-green-700 font-bold">{selectedTask.impact}</p>
                                </div>
                                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Activity className="w-5 h-5 text-blue-600" />
                                        <p className="font-black text-sm text-blue-900">Gereken Efor</p>
                                    </div>
                                    <p className="text-sm text-blue-700 font-bold">{selectedTask.effort}</p>
                                </div>
                                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock className="w-5 h-5 text-purple-600" />
                                        <p className="font-black text-sm text-purple-900">Tahmini Süre</p>
                                    </div>
                                    <p className="text-sm text-purple-700 font-bold">{selectedTask.timeline}</p>
                                </div>
                            </div>

                            {/* Robot Warning */}
                            <div className={`p-4 rounded-lg border-2 ${
                                selectedTask.priority === 'KRİTİK' ? 'bg-red-50 border-red-300' : 'bg-orange-50 border-orange-300'
                            }`}>
                                <div className="flex items-start gap-3">
                                    <Brain className={`w-6 h-6 flex-shrink-0 ${
                                        selectedTask.priority === 'KRİTİK' ? 'text-red-600' : 'text-orange-600'
                                    }`} />
                                    <div>
                                        <p className="font-black text-sm text-slate-900 mb-1">🤖 AI ROBOT UYARISI:</p>
                                        <p className={`text-sm font-bold ${
                                            selectedTask.priority === 'KRİTİK' ? 'text-red-700' : 'text-orange-700'
                                        }`}>
                                            {selectedTask.priority === 'KRİTİK' 
                                                ? 'Bu görev HEMEN yapılmalı! Her gün gecikme rakiplerinize avantaj sağlıyor. BUGÜN başla!'
                                                : 'Bu görevi bu hafta içinde tamamla. Erteleme, trafik ve dönüşüm kaybı demek.'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-slate-200 bg-slate-50">
                            <button
                                onClick={() => setShowDetailModal(false)}
                                className="w-full px-6 py-3 bg-orange-600 text-white rounded-lg font-black hover:bg-orange-700"
                            >
                                Anladım, Yapacağım!
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
