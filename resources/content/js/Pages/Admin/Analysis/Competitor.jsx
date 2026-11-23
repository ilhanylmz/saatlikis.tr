import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Badge } from "@/Components/ui/badge";
import { 
    Search, Loader2, CheckCircle2, AlertCircle, TrendingUp, Shield, Copy, ExternalLink, 
    Sparkles, Brain, Zap, Target, Eye, Activity, Cpu, Network, Award, BarChart3,
    Lock, Smartphone, Share2, FileText, Clock, Gauge, AlertTriangle, Trophy,
    ArrowRight, Star, Flame, Rocket, ChevronDown, ChevronUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIThinkingAnimation = () => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/95 backdrop-blur-xl"
    >
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-orange-500/30 rounded-full"
                    initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
                    animate={{
                        x: Math.random() * window.innerWidth,
                        y: Math.random() * window.innerHeight,
                        scale: [1, 2, 1],
                        opacity: [0.3, 0.8, 0.3]
                    }}
                    transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, ease: "easeInOut" }}
                />
            ))}
        </div>
        <div className="relative z-10 flex flex-col items-center">
            <div className="relative w-64 h-64 flex items-center justify-center">
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute inset-0 rounded-full border-2 border-orange-500/30"
                        animate={{ scale: [0.8, 1.5, 0.8], opacity: [0, 0.5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
                    />
                ))}
                <motion.div
                    className="relative w-32 h-32 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-2xl"
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                    <Brain className="w-16 h-16 text-white" />
                </motion.div>
            </div>
            <motion.div className="mt-12 text-center space-y-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h3 className="text-3xl font-black text-white">AI Derin Analiz Yapıyor</h3>
                <div className="flex items-center gap-3 justify-center">
                    {['Taranıyor', 'İşleniyor', 'Karşılaştırılıyor'].map((text, i) => (
                        <motion.div
                            key={i}
                            className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                        >
                            <span className="text-sm font-semibold text-white">{text}</span>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    </motion.div>
);


const ScoreCard = ({ title, score, icon: Icon, color, description }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05, y: -5 }}
        className="group"
    >
        <Card className={`border-${color}-200 bg-gradient-to-br from-${color}-50 to-white hover:shadow-2xl transition-all duration-500`}>
            <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br from-${color}-500 to-${color}-600 flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                    </div>
                    <motion.div
                        className="text-4xl font-black"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                    >
                        <span className={`text-${color}-600`}>{score}</span>
                        <span className="text-slate-400 text-2xl">/100</span>
                    </motion.div>
                </div>
                <h3 className="font-black text-slate-900 mb-1">{title}</h3>
                <p className="text-sm text-slate-600">{description}</p>
                <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                        className={`h-full bg-gradient-to-r from-${color}-500 to-${color}-600`}
                        initial={{ width: 0 }}
                        animate={{ width: `${score}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    />
                </div>
            </CardContent>
        </Card>
    </motion.div>
);

const ComparisonCard = ({ title, ourScore, theirScore, category }) => {
    const winner = ourScore > theirScore ? 'us' : 'them';
    const difference = Math.abs(ourScore - theirScore);
    
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-2xl bg-white border border-slate-200 hover:shadow-xl transition-all"
        >
            <div className="flex items-center justify-between mb-4">
                <h4 className="font-black text-slate-900">{title}</h4>
                {winner === 'us' && <Trophy className="w-5 h-5 text-yellow-500" />}
            </div>
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-emerald-600">Biz (Saatlik İş)</span>
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600"
                                initial={{ width: 0 }}
                                animate={{ width: `${ourScore}%` }}
                                transition={{ duration: 1 }}
                            />
                        </div>
                        <span className="text-lg font-black text-emerald-600 w-12">{ourScore}</span>
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-orange-600">Rakip</span>
                    <div className="flex items-center gap-2">
                        <div className="h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-orange-500 to-orange-600"
                                initial={{ width: 0 }}
                                animate={{ width: `${theirScore}%` }}
                                transition={{ duration: 1, delay: 0.2 }}
                            />
                        </div>
                        <span className="text-lg font-black text-orange-600 w-12">{theirScore}</span>
                    </div>
                </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500">
                    {winner === 'us' ? (
                        <span className="text-emerald-600 font-bold">✓ {difference} puan öndesiniz!</span>
                    ) : (
                        <span className="text-orange-600 font-bold">⚠ {difference} puan geride</span>
                    )}
                </p>
            </div>
        </motion.div>
    );
};

const RecommendationCard = ({ recommendation, index }) => {
    const priorityColors = {
        high: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200', icon: 'bg-red-500' },
        medium: { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200', icon: 'bg-yellow-500' },
        low: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200', icon: 'bg-blue-500' }
    };
    
    const colors = priorityColors[recommendation.priority] || priorityColors.medium;
    
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            className="group"
        >
            <div className={`p-6 rounded-2xl border ${colors.border} ${colors.bg} hover:shadow-lg transition-all`}>
                <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl ${colors.icon} flex items-center justify-center text-white font-black shrink-0`}>
                        {index + 1}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <Badge className={`${colors.text} ${colors.bg} text-xs font-black uppercase`}>
                                {recommendation.priority}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                                {recommendation.category}
                            </Badge>
                        </div>
                        <p className="font-bold text-slate-900 mb-2">{recommendation.action}</p>
                        <p className="text-sm text-slate-600">{recommendation.impact}</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};


export default function CompetitorAnalysis({ flash, ourSite }) {
    const { data, setData, post, processing } = useForm({
        url: '',
        deep_analysis: true,
        pages: ['/']
    });

    const [expandedSections, setExpandedSections] = useState({
        technical: true,
        performance: true,
        security: true,
        content: true,
        mobile: true,
        social: true
    });

    const analysis = flash?.analysis;

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.analysis.analyze'), {
            preserveScroll: true
        });
    };

    const toggleSection = (section) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const copyReport = () => {
        if (!analysis) return;
        const dc = analysis.ai.detailed_comparison || {};
        const text = `🎯 DEVASA RAKİP ANALİZ RAPORU
        
URL: ${analysis.url}
Tarih: ${new Date(analysis.timestamp).toLocaleString('tr-TR')}

📊 RAKİP GENEL SKOR: ${analysis.ai.overall_score}/100

📈 KATEGORİ SKORLARI (Rakip / Biz):
- SEO: ${analysis.ai.category_scores.seo} / ${dc.seo?.our_score ?? '-'}
- Performans: ${analysis.ai.category_scores.performance} / ${dc.performance?.our_score ?? '-'}
- Güvenlik: ${analysis.ai.category_scores.security} / ${dc.security?.our_score ?? '-'}
- İçerik: ${analysis.ai.category_scores.content} / ${dc.content?.our_score ?? '-'}
- UX: ${analysis.ai.category_scores.ux} / ${dc.ux?.our_score ?? '-'}

🔍 TEKNİK SEO: ${analysis.technical_seo.score}/100
⚡ PERFORMANS: ${analysis.performance.speed_score}/100
🔒 GÜVENLİK: ${analysis.security.security_score}/100
📱 MOBİL: ${analysis.mobile.mobile_score}/100
📢 SOSYAL MEDYA: ${analysis.social.social_score}/100

✅ GÜÇLÜ YÖNLER:
${(analysis.ai.swot?.strengths || []).map((s, i) => `${i + 1}. ${s}`).join('\n')}

❌ ZAYIF YÖNLER:
${(analysis.ai.swot?.weaknesses || []).map((w, i) => `${i + 1}. ${w}`).join('\n')}

💡 FIRSATLAR:
${(analysis.ai.swot?.opportunities || []).map((o, i) => `${i + 1}. ${o}`).join('\n')}

⚠️ TEHDİTLER:
${(analysis.ai.swot?.threats || []).map((t, i) => `${i + 1}. ${t}`).join('\n')}

🚀 ÖNCELİKLİ ÖNERİLER:
${(analysis.ai.recommendations || []).filter(r => r.priority === 'high' || r.priority === 'critical').map((r, i) => `${i + 1}. [${r.category}] ${r.action || r.title}`).join('\n')}

⚡ HIZLI KAZANIMLAR:
${analysis.ai.quick_wins?.map((w, i) => `${i + 1}. ${typeof w === 'object' ? w.title : w}`).join('\n') || 'Yok'}

🎯 UZUN VADELİ STRATEJİ:
${analysis.ai.long_term_strategy?.map((s, i) => `${i + 1}. ${typeof s === 'object' ? `${s.title}: ${s.description}` : s}`).join('\n') || 'Yok'}

---
Rapor: Saatlik İş AI Analiz Sistemi`;

        navigator.clipboard.writeText(text);
        alert('✅ Detaylı rapor panoya kopyalandı!');
    };

    return (
        <AdminLayout title="AI Rakip Analizi">
            <Head title="Devasa AI Rakip Analizi" />

            <AnimatePresence>
                {processing && <AIThinkingAnimation />}
            </AnimatePresence>

            <motion.div className="space-y-8">
                {/* Hero Search Card */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <Card className="border-none shadow-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
                        <motion.div
                            className="h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500"
                            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            style={{ backgroundSize: '200% 100%' }}
                        />
                        <CardHeader className="text-center pb-8 relative overflow-hidden">
                            <div className="absolute inset-0 opacity-10">
                                {[Brain, Sparkles, Zap, Target, Eye, Activity, Cpu, Network].map((Icon, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute"
                                        initial={{ x: `${Math.random() * 100}%`, y: `${Math.random() * 100}%` }}
                                        animate={{
                                            x: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
                                            y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
                                            rotate: [0, 360]
                                        }}
                                        transition={{ duration: 20 + i * 2, repeat: Infinity, ease: "linear" }}
                                    >
                                        <Icon className="w-12 h-12" />
                                    </motion.div>
                                ))}
                            </div>
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-black uppercase mb-6 shadow-lg relative z-10"
                            >
                                <Sparkles className="w-4 h-4" />
                                DEVASA AI ANALİZ SİSTEMİ
                            </motion.div>
                            <CardTitle className="text-5xl font-black mb-3 relative z-10">
                                Rakip Web Sitesi Derin Analizi
                            </CardTitle>
                            <CardDescription className="text-lg text-slate-300 max-w-2xl mx-auto relative z-10">
                                Rakip sitenin her detayını AI ile analiz edin. Teknik SEO, performans, güvenlik, içerik ve daha fazlası...
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-8">
                            {flash?.error && (
                                <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg flex items-start gap-3">
                                    <AlertCircle className="w-5 h-5 text-red-400 mt-0.5" />
                                    <div>
                                        <p className="font-semibold text-red-200">Hata</p>
                                        <p className="text-red-300 text-sm mt-1">{flash.error}</p>
                                    </div>
                                </div>
                            )}
                            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
                                <div className="flex gap-3">
                                    <Input
                                        placeholder="kariyer.net veya https://kariyer.net"
                                        className="h-14 text-lg bg-white/10 border-white/20 text-white placeholder:text-white/50"
                                        value={data.url}
                                        onChange={e => setData('url', e.target.value)}
                                        required
                                    />
                                    <Button
                                        size="lg"
                                        disabled={processing}
                                        className="h-14 px-8 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-xl"
                                    >
                                        {processing ? (
                                            <>
                                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                                Analiz Ediliyor...
                                            </>
                                        ) : (
                                            <>
                                                <Search className="mr-2 h-5 w-5" />
                                                Derin Analiz Başlat
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Results Section */}
                {analysis && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                        {/* Overall Score & Quick Stats */}
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="lg:col-span-1"
                            >
                                <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none shadow-2xl h-full">
                                    <CardContent className="p-8 flex flex-col items-center justify-center h-full">
                                        <Sparkles className="w-12 h-12 text-orange-400 mb-4" />
                                        <p className="text-xs font-black text-slate-400 uppercase mb-2">Genel AI Skoru</p>
                                        <motion.div
                                            className="text-7xl font-black bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                        >
                                            {analysis.ai.overall_score}
                                        </motion.div>
                                        <p className="text-slate-400 text-sm mt-2">/ 100</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                            
                            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                                <ScoreCard
                                    title="SEO Optimizasyonu"
                                    score={analysis.ai.category_scores.seo}
                                    icon={Target}
                                    color="blue"
                                    description="Arama motoru optimizasyonu"
                                />
                                <ScoreCard
                                    title="Performans"
                                    score={analysis.ai.category_scores.performance}
                                    icon={Zap}
                                    color="yellow"
                                    description="Hız ve yükleme süreleri"
                                />
                                <ScoreCard
                                    title="Güvenlik"
                                    score={analysis.ai.category_scores.security}
                                    icon={Shield}
                                    color="green"
                                    description="HTTPS ve güvenlik başlıkları"
                                />
                                <ScoreCard
                                    title="Kullanıcı Deneyimi"
                                    score={analysis.ai.category_scores.ux}
                                    icon={Eye}
                                    color="purple"
                                    description="UX ve erişilebilirlik"
                                />
                            </div>
                        </div>


                        {/* Comparison with Our Site */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                            <Card className="border-2 border-emerald-200 shadow-2xl bg-gradient-to-br from-emerald-50 to-white">
                                <CardHeader className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Trophy className="w-8 h-8" />
                                            <div>
                                                <CardTitle className="text-2xl font-black">Biz vs Rakip Karşılaştırması</CardTitle>
                                                <CardDescription className="text-emerald-100">
                                                    Saatlik İş ile detaylı kıyaslama
                                                </CardDescription>
                                            </div>
                                        </div>
                                        <Badge className="bg-white text-emerald-600 text-lg px-4 py-2 font-black">
                                            {analysis.comparison.overall_winner === 'us' ? '🏆 BİZ ÖNDE!' : '⚠️ RAKİP ÖNDE'}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {analysis.ai.detailed_comparison ? (
                                            <>
                                                <ComparisonCard
                                                    title="SEO"
                                                    ourScore={analysis.ai.detailed_comparison.seo?.our_score ?? analysis.ai.category_scores.seo}
                                                    theirScore={analysis.ai.detailed_comparison.seo?.competitor_score ?? analysis.ai.category_scores.seo}
                                                    category="seo"
                                                />
                                                <ComparisonCard
                                                    title="Performans"
                                                    ourScore={analysis.ai.detailed_comparison.performance?.our_score ?? analysis.ai.category_scores.performance}
                                                    theirScore={analysis.ai.detailed_comparison.performance?.competitor_score ?? analysis.ai.category_scores.performance}
                                                    category="performance"
                                                />
                                                <ComparisonCard
                                                    title="Güvenlik"
                                                    ourScore={analysis.ai.detailed_comparison.security?.our_score ?? analysis.ai.category_scores.security}
                                                    theirScore={analysis.ai.detailed_comparison.security?.competitor_score ?? analysis.ai.category_scores.security}
                                                    category="security"
                                                />
                                                <ComparisonCard
                                                    title="İçerik"
                                                    ourScore={analysis.ai.detailed_comparison.content?.our_score ?? analysis.ai.category_scores.content}
                                                    theirScore={analysis.ai.detailed_comparison.content?.competitor_score ?? analysis.ai.category_scores.content}
                                                    category="content"
                                                />
                                                <ComparisonCard
                                                    title="UX"
                                                    ourScore={analysis.ai.detailed_comparison.ux?.our_score ?? analysis.ai.category_scores.ux}
                                                    theirScore={analysis.ai.detailed_comparison.ux?.competitor_score ?? analysis.ai.category_scores.ux}
                                                    category="ux"
                                                />
                                                <ComparisonCard
                                                    title="Mobil"
                                                    ourScore={analysis.ai.detailed_comparison.mobile?.our_score ?? analysis.mobile.mobile_score}
                                                    theirScore={analysis.ai.detailed_comparison.mobile?.competitor_score ?? analysis.mobile.mobile_score}
                                                    category="mobile"
                                                />
                                            </>
                                        ) : (
                                            <>
                                                <ComparisonCard
                                                    title="SEO"
                                                    ourScore={analysis.comparison?.our_scores?.seo ?? 90}
                                                    theirScore={analysis.ai.category_scores.seo}
                                                    category="seo"
                                                />
                                                <ComparisonCard
                                                    title="Performans"
                                                    ourScore={analysis.comparison?.our_scores?.performance ?? 88}
                                                    theirScore={analysis.ai.category_scores.performance}
                                                    category="performance"
                                                />
                                                <ComparisonCard
                                                    title="Güvenlik"
                                                    ourScore={analysis.comparison?.our_scores?.security ?? 92}
                                                    theirScore={analysis.ai.category_scores.security}
                                                    category="security"
                                                />
                                                <ComparisonCard
                                                    title="İçerik"
                                                    ourScore={analysis.comparison?.our_scores?.content ?? 85}
                                                    theirScore={analysis.ai.category_scores.content}
                                                    category="content"
                                                />
                                                <ComparisonCard
                                                    title="UX"
                                                    ourScore={analysis.comparison?.our_scores?.ux ?? 88}
                                                    theirScore={analysis.ai.category_scores.ux}
                                                    category="ux"
                                                />
                                                <ComparisonCard
                                                    title="Mobil"
                                                    ourScore={analysis.comparison?.our_scores?.mobile ?? 90}
                                                    theirScore={analysis.mobile.mobile_score}
                                                    category="mobile"
                                                />
                                            </>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Technical Details Accordion */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {/* Technical SEO */}
                            <Card className="border-slate-200 shadow-xl">
                                <CardHeader
                                    className="cursor-pointer hover:bg-slate-50 transition-colors"
                                    onClick={() => toggleSection('technical')}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                                                <Target className="w-5 h-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg">Teknik SEO</CardTitle>
                                                <CardDescription>{analysis.technical_seo.score}/100</CardDescription>
                                            </div>
                                        </div>
                                        {expandedSections.technical ? <ChevronUp /> : <ChevronDown />}
                                    </div>
                                </CardHeader>
                                {expandedSections.technical && (
                                    <CardContent className="space-y-2">
                                        {Object.entries(analysis.technical_seo).map(([key, value]) => {
                                            if (key === 'score' || key === 'max_score') return null;
                                            return (
                                                <div key={key} className="flex items-center justify-between py-2 border-b border-slate-100">
                                                    <span className="text-sm text-slate-600 capitalize">{key.replace(/_/g, ' ')}</span>
                                                    {typeof value === 'boolean' ? (
                                                        value ? (
                                                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                                                        ) : (
                                                            <AlertCircle className="w-5 h-5 text-red-500" />
                                                        )
                                                    ) : (
                                                        <Badge variant="outline">{value}</Badge>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </CardContent>
                                )}
                            </Card>

                            {/* Performance */}
                            <Card className="border-slate-200 shadow-xl">
                                <CardHeader
                                    className="cursor-pointer hover:bg-slate-50 transition-colors"
                                    onClick={() => toggleSection('performance')}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center">
                                                <Gauge className="w-5 h-5 text-yellow-600" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg">Performans</CardTitle>
                                                <CardDescription>{analysis.performance.speed_score}/100</CardDescription>
                                            </div>
                                        </div>
                                        {expandedSections.performance ? <ChevronUp /> : <ChevronDown />}
                                    </div>
                                </CardHeader>
                                {expandedSections.performance && (
                                    <CardContent className="space-y-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-slate-600">Sayfa Boyutu</span>
                                            <Badge>{analysis.performance.size_kb} KB</Badge>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-slate-600">Yükleme Süresi</span>
                                            <Badge>{analysis.performance.load_time}s</Badge>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-slate-600">Hız Skoru</span>
                                            <Badge className="bg-yellow-100 text-yellow-700">{analysis.performance.speed_score}/100</Badge>
                                        </div>
                                    </CardContent>
                                )}
                            </Card>

                            {/* Security */}
                            <Card className="border-slate-200 shadow-xl">
                                <CardHeader
                                    className="cursor-pointer hover:bg-slate-50 transition-colors"
                                    onClick={() => toggleSection('security')}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                                                <Lock className="w-5 h-5 text-green-600" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg">Güvenlik</CardTitle>
                                                <CardDescription>{analysis.security.security_score}/100</CardDescription>
                                            </div>
                                        </div>
                                        {expandedSections.security ? <ChevronUp /> : <ChevronDown />}
                                    </div>
                                </CardHeader>
                                {expandedSections.security && (
                                    <CardContent className="space-y-2">
                                        {Object.entries(analysis.security).map(([key, value]) => {
                                            if (key === 'security_score') return null;
                                            return (
                                                <div key={key} className="flex items-center justify-between py-2 border-b border-slate-100">
                                                    <span className="text-sm text-slate-600 capitalize">{key.replace(/_/g, ' ')}</span>
                                                    {typeof value === 'boolean' ? (
                                                        value ? (
                                                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                                                        ) : (
                                                            <AlertCircle className="w-5 h-5 text-red-500" />
                                                        )
                                                    ) : (
                                                        <Badge variant="outline">{value}</Badge>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </CardContent>
                                )}
                            </Card>

                            {/* Mobile */}
                            <Card className="border-slate-200 shadow-xl">
                                <CardHeader
                                    className="cursor-pointer hover:bg-slate-50 transition-colors"
                                    onClick={() => toggleSection('mobile')}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                                                <Smartphone className="w-5 h-5 text-purple-600" />
                                            </div>
                                            <div>
                                                <CardTitle className="text-lg">Mobil Uyumluluk</CardTitle>
                                                <CardDescription>{analysis.mobile.mobile_score}/100</CardDescription>
                                            </div>
                                        </div>
                                        {expandedSections.mobile ? <ChevronUp /> : <ChevronDown />}
                                    </div>
                                </CardHeader>
                                {expandedSections.mobile && (
                                    <CardContent className="space-y-2">
                                        {Object.entries(analysis.mobile).map(([key, value]) => {
                                            if (key === 'mobile_score') return null;
                                            return (
                                                <div key={key} className="flex items-center justify-between py-2 border-b border-slate-100">
                                                    <span className="text-sm text-slate-600 capitalize">{key.replace(/_/g, ' ')}</span>
                                                    {typeof value === 'boolean' ? (
                                                        value ? (
                                                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                                                        ) : (
                                                            <AlertCircle className="w-5 h-5 text-red-500" />
                                                        )
                                                    ) : (
                                                        <Badge variant="outline">{value}</Badge>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </CardContent>
                                )}
                            </Card>
                        </div>

                        {/* SWOT Analysis */}
                        <Card className="border-slate-200 shadow-2xl">
                            <CardHeader className="bg-gradient-to-r from-slate-50 to-white">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg">
                                        <BarChart3 className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-2xl font-black">SWOT Analizi</CardTitle>
                                        <CardDescription>Güçlü/zayıf yönler ve fırsatlar</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="p-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {['strengths', 'weaknesses', 'opportunities', 'threats'].map((type, index) => {
                                        const configs = {
                                            strengths: { icon: CheckCircle2, color: 'emerald', label: 'Güçlü Yönler' },
                                            weaknesses: { icon: AlertCircle, color: 'rose', label: 'Zayıf Yönler' },
                                            opportunities: { icon: TrendingUp, color: 'blue', label: 'Fırsatlar' },
                                            threats: { icon: Shield, color: 'amber', label: 'Tehditler' }
                                        };
                                        const conf = configs[type];
                                        const Icon = conf.icon;
                                        
                                        return (
                                            <motion.div
                                                key={type}
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: index * 0.1 }}
                                                className="p-6 rounded-2xl border-2 border-slate-200 hover:shadow-xl transition-all"
                                            >
                                                <div className="flex items-center gap-3 mb-4">
                                                    <div className={`w-10 h-10 rounded-xl bg-${conf.color}-100 flex items-center justify-center`}>
                                                        <Icon className={`w-5 h-5 text-${conf.color}-600`} />
                                                    </div>
                                                    <h3 className="font-black text-slate-900">{conf.label}</h3>
                                                </div>
                                                <ul className="space-y-2">
                                                    {(analysis?.ai?.swot?.[type] || []).map((item, idx) => (
                                                        <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                                                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-${conf.color}-500 shrink-0`} />
                                                            <span>{item}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Recommendations */}
                        <Card className="border-none shadow-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white">
                            <CardHeader className="border-b border-white/10">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-2xl">
                                            <Rocket className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-3xl font-black">Stratejik Öneriler</CardTitle>
                                            <CardDescription className="text-slate-400">
                                                AI tarafından önceliklendirilen aksiyonlar
                                            </CardDescription>
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={copyReport}
                                        className="text-white hover:bg-white/10 border border-white/20"
                                    >
                                        <Copy className="w-4 h-4 mr-2" />
                                        Raporu Kopyala
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="p-8 space-y-4">
                                {(analysis?.ai?.recommendations || []).map((rec, idx) => (
                                    <RecommendationCard key={idx} recommendation={rec} index={idx} />
                                ))}
                            </CardContent>
                        </Card>

                        {/* Quick Wins & Long Term */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {analysis.ai.quick_wins && analysis.ai.quick_wins.length > 0 && (
                                <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-white shadow-xl">
                                    <CardHeader>
                                        <div className="flex items-center gap-3">
                                            <Flame className="w-8 h-8 text-green-600" />
                                            <div>
                                                <CardTitle className="text-xl font-black text-green-900">⚡ Hızlı Kazanımlar</CardTitle>
                                                <CardDescription>Hemen yapılabilecek iyileştirmeler</CardDescription>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-4">
                                            {(analysis?.ai?.quick_wins || []).map((win, idx) => (
                                                <motion.li
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="p-4 rounded-xl bg-white border border-green-200 hover:shadow-md transition-all"
                                                >
                                                    <div className="flex items-start gap-3">
                                                        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                                                        <div className="flex-1">
                                                            <h4 className="font-bold text-slate-900 mb-1">
                                                                {typeof win === 'object' ? win.title : win}
                                                            </h4>
                                                            {typeof win === 'object' && win.description && (
                                                                <p className="text-sm text-slate-600 mb-2">{win.description}</p>
                                                            )}
                                                            {typeof win === 'object' && (win.impact || win.effort) && (
                                                                <div className="flex items-center gap-3 text-xs">
                                                                    {win.impact && (
                                                                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                                                                            Etki: {win.impact}
                                                                        </Badge>
                                                                    )}
                                                                    {win.effort && (
                                                                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                                                            Efor: {win.effort}
                                                                        </Badge>
                                                                    )}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            )}

                            {analysis.ai.long_term_strategy && analysis.ai.long_term_strategy.length > 0 && (
                                <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-xl">
                                    <CardHeader>
                                        <div className="flex items-center gap-3">
                                            <Target className="w-8 h-8 text-blue-600" />
                                            <div>
                                                <CardTitle className="text-xl font-black text-blue-900">🎯 Uzun Vadeli Strateji</CardTitle>
                                                <CardDescription>Stratejik büyüme planı</CardDescription>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-4">
                                            {(analysis?.ai?.long_term_strategy || []).map((strategy, idx) => (
                                                <motion.li
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="p-4 rounded-xl bg-white border border-blue-200 hover:shadow-md transition-all"
                                                >
                                                    <div className="flex items-start gap-3">
                                                        <ArrowRight className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                                        <div className="flex-1">
                                                            <h4 className="font-bold text-slate-900 mb-1">{strategy.title || 'Strateji'}</h4>
                                                            <p className="text-sm text-slate-600 mb-2">{strategy.description || ''}</p>
                                                            <div className="flex items-center gap-4 text-xs text-slate-500">
                                                                {strategy.timeline && (
                                                                    <span className="flex items-center gap-1">
                                                                        <Clock className="w-3 h-3" />
                                                                        {strategy.timeline}
                                                                    </span>
                                                                )}
                                                                {strategy.expected_outcome && (
                                                                    <span className="text-blue-600 font-medium">
                                                                        → {strategy.expected_outcome}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </motion.div>
                )}
            </motion.div>
        </AdminLayout>
    );
}
