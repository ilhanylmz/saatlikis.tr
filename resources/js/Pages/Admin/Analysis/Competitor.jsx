import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Badge } from "@/Components/ui/badge";
import { Search, Loader2, ArrowRight, Shield, Target, TrendingUp, AlertTriangle, AlertCircle, CheckCircle2 } from 'lucide-react';

const SWOTCard = ({ type, items }) => {
    const configs = {
        strengths: { icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50/50', label: 'Güçlü Yönler', badge: 'bg-green-100 text-green-700 hover:bg-green-100' },
        weaknesses: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50/50', label: 'Zayıf Yönler', badge: 'bg-red-100 text-red-700 hover:bg-red-100' },
        opportunities: { icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50/50', label: 'Fırsatlar', badge: 'bg-blue-100 text-blue-700 hover:bg-blue-100' },
        threats: { icon: Shield, color: 'text-orange-600', bg: 'bg-orange-50/50', label: 'Tehditler', badge: 'bg-orange-100 text-orange-700 hover:bg-orange-100' },
    };
    const conf = configs[type];
    const Icon = conf.icon;

    return (
        <Card className={`h-full ${conf.bg} border-none shadow-none`}>
            <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                    <Icon className={conf.color} size={20} />
                    <CardTitle className="text-sm font-bold uppercase tracking-wide text-slate-700">
                        {conf.label}
                    </CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {items.map((item, idx) => (
                        <li key={idx} className="text-sm font-medium text-slate-600 flex items-start gap-2">
                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${conf.color.replace('text-', 'bg-')}`} />
                            {item}
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    );
};

export default function CompetitorAnalysis({ auth, analysis }) {
    const { data, setData, post, processing, errors } = useForm({
        url: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.analysis.analyze'));
    };

    return (
        <AdminLayout user={auth.user} title="AI Rakip Analizi">
            <Head title="AI Rakip Analizi" />

            <div className="max-w-6xl mx-auto space-y-8">

                {/* Search Section */}
                <Card className="border-slate-200 shadow-sm overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500"></div>
                    <CardHeader className="text-center pb-2">
                        <CardTitle className="text-2xl font-bold">Rakip Web Sitesi Analizi</CardTitle>
                        <CardDescription>
                            Rakip sitenin URL adresini girin, yapay zeka saniyeler içinde güçlü ve zayıf yönlerini çıkarsın.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="flex gap-2 max-w-lg mx-auto mt-4">
                            <Input
                                placeholder="https://rakipsite.com"
                                className="h-12 text-lg"
                                value={data.url}
                                onChange={e => setData('url', e.target.value)}
                                required
                            />
                            <Button size="lg" disabled={processing} className="h-12 px-6">
                                {processing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                                {processing ? 'Analiz...' : 'Analiz Et'}
                            </Button>
                        </form>
                        {errors.url && <p className="text-red-500 text-center mt-2 text-sm">{errors.url}</p>}
                    </CardContent>
                </Card>

                {/* Results Section */}
                {analysis && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700">

                        {/* Header Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Card className="bg-slate-900 text-white border-slate-800">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium opacity-70">GENEL AI SKORU</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="text-5xl font-bold tracking-tighter text-orange-500">
                                        {analysis.ai.score}/100
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="col-span-2">
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-sm font-medium opacity-70">HEDEF SİTE</CardTitle>
                                        <Badge variant="outline" className="font-mono text-xs">{analysis.url}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <h3 className="text-xl font-bold text-slate-900 line-clamp-1">{analysis.meta.title}</h3>
                                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">{analysis.meta.description}</p>
                                    <div className="mt-4 flex gap-2">
                                        <Badge variant="secondary">SEO Analizi</Badge>
                                        <Badge variant="secondary">UX İncelemesi</Badge>
                                        <Badge variant="secondary">İçerik Stratejisi</Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* SWOT Analysis */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <TrendingUp className="h-5 w-5" /> SWOT Raporu
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <SWOTCard type="strengths" items={analysis.ai.swot.strengths} />
                                    <SWOTCard type="weaknesses" items={analysis.ai.swot.weaknesses} />
                                    <SWOTCard type="opportunities" items={analysis.ai.swot.opportunities} />
                                    <SWOTCard type="threats" items={analysis.ai.swot.threats} />
                                </div>
                            </CardContent>
                        </Card>

                        {/* SEO Suggestions */}
                        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    ✨ Stratejik Öneriler
                                </CardTitle>
                                <CardDescription className="text-slate-400">
                                    Rakiplerin önüne geçmek için yapay zekanın önerdiği aksiyonlar.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-4">
                                    {analysis.ai.seo_suggestions.map((suggestion, idx) => (
                                        <li key={idx} className="flex gap-4 items-start p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                                            <span className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center font-bold text-xs shrink-0 text-white">
                                                {idx + 1}
                                            </span>
                                            <p className="font-medium text-slate-200 leading-relaxed text-sm">
                                                {suggestion}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
