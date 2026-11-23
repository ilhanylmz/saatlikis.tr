import React from 'react';
import { motion } from 'framer-motion';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/Components/ui/tabs";
import { Separator } from "@/Components/ui/separator";
import { Check, Save } from 'lucide-react';

export default function SettingsIndex({ auth, settings }) {
    const { data, setData, post, processing, recentlySuccessful } = useForm({
        settings: [
            // General
            { key: 'site_name', value: settings['general']?.find(i => i.key === 'site_name')?.value || 'Saatlik İş', group: 'general' },
            { key: 'site_title', value: settings['general']?.find(i => i.key === 'site_title')?.value || '', group: 'general' },
            { key: 'site_description', value: settings['general']?.find(i => i.key === 'site_description')?.value || '', group: 'general' },
            { key: 'footer_description', value: settings['general']?.find(i => i.key === 'footer_description')?.value || '', group: 'general' },

            // Contact
            { key: 'contact_email', value: settings['contact']?.find(i => i.key === 'contact_email')?.value || '', group: 'contact' },
            { key: 'contact_phone', value: settings['contact']?.find(i => i.key === 'contact_phone')?.value || '', group: 'contact' },
            { key: 'contact_address', value: settings['contact']?.find(i => i.key === 'contact_address')?.value || '', group: 'contact' },

            // Social
            { key: 'social_facebook', value: settings['social']?.find(i => i.key === 'social_facebook')?.value || '', group: 'social' },
            { key: 'social_instagram', value: settings['social']?.find(i => i.key === 'social_instagram')?.value || '', group: 'social' },
            { key: 'social_twitter', value: settings['social']?.find(i => i.key === 'social_twitter')?.value || '', group: 'social' },

            // SEO
            { key: 'google_analytics_id', value: settings['seo']?.find(i => i.key === 'google_analytics_id')?.value || '', group: 'seo' },
        ]
    });

    const handleChange = (key, value) => {
        const newSettings = [...data.settings];
        const index = newSettings.findIndex(s => s.key === key);
        if (index !== -1) {
            newSettings[index].value = value;
            setData('settings', newSettings);
        }
    };

    const getValue = (key) => data.settings.find(s => s.key === key)?.value || '';

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.settings.update'), {
            preserveScroll: true
        });
    };

    return (
        <AdminLayout user={auth.user} title="Site Ayarları">
            <Head title="Site Ayarları" />

            <form onSubmit={submit} className="max-w-5xl space-y-8 pb-20">

                <Tabs defaultValue="general" className="w-full">
                    <TabsList className="bg-slate-100 p-1 rounded-2xl mb-8">
                        <TabsTrigger value="general" className="rounded-xl px-8 focus:ring-0">Genel</TabsTrigger>
                        <TabsTrigger value="contact" className="rounded-xl px-8 focus:ring-0">İletişim</TabsTrigger>
                        <TabsTrigger value="social" className="rounded-xl px-8 focus:ring-0">Sosyal Medya</TabsTrigger>
                        <TabsTrigger value="seo" className="rounded-xl px-8 focus:ring-0">SEO & Analitik</TabsTrigger>
                    </TabsList>

                    <TabsContent value="general" className="space-y-6">
                        <Card className="rounded-[2.5rem] border-slate-100 shadow-sm overflow-hidden">
                            <CardHeader className="bg-slate-50/50 border-b border-slate-50 p-8">
                                <CardTitle className="text-2xl font-[1000] tracking-tight">Genel Yapılandırma</CardTitle>
                                <CardDescription>Sitenin temel kimlik bilgilerini buradan düzenleyin.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Site Adı</Label>
                                        <Input
                                            value={getValue('site_name')}
                                            onChange={e => handleChange('site_name', e.target.value)}
                                            className="h-12 rounded-xl focus:ring-orange-500/20"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Meta Başlık (SEO)</Label>
                                        <Input
                                            value={getValue('site_title')}
                                            onChange={e => handleChange('site_title', e.target.value)}
                                            className="h-12 rounded-xl focus:ring-orange-500/20"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Site Açıklaması</Label>
                                    <textarea
                                        rows={4}
                                        value={getValue('site_description')}
                                        onChange={e => handleChange('site_description', e.target.value)}
                                        className="w-full p-4 rounded-2xl bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all text-sm font-medium resize-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Footer Açıklaması</Label>
                                    <textarea
                                        rows={3}
                                        value={getValue('footer_description')}
                                        onChange={e => handleChange('footer_description', e.target.value)}
                                        className="w-full p-4 rounded-2xl bg-white border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 outline-none transition-all text-sm font-medium resize-none"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="contact" className="space-y-6">
                        <Card className="rounded-[2.5rem] border-slate-100 shadow-sm overflow-hidden">
                            <CardHeader className="bg-slate-50/50 border-b border-slate-50 p-8">
                                <CardTitle className="text-2xl font-[1000] tracking-tight">İletişim Bilgileri</CardTitle>
                                <CardDescription>Harita ve iletişim sayfalarında görünecek veriler.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Destek E-postası</Label>
                                        <Input
                                            type="email"
                                            value={getValue('contact_email')}
                                            onChange={e => handleChange('contact_email', e.target.value)}
                                            className="h-12 rounded-xl"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Telefon</Label>
                                        <Input
                                            value={getValue('contact_phone')}
                                            onChange={e => handleChange('contact_phone', e.target.value)}
                                            className="h-12 rounded-xl"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Fiziksel Adres</Label>
                                    <Input
                                        value={getValue('contact_address')}
                                        onChange={e => handleChange('contact_address', e.target.value)}
                                        className="h-12 rounded-xl"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="social" className="space-y-6">
                        <Card className="rounded-[2.5rem] border-slate-100 shadow-sm overflow-hidden">
                            <CardHeader className="bg-slate-50/50 border-b border-slate-50 p-8">
                                <CardTitle className="text-2xl font-[1000] tracking-tight">Sosyal Medya</CardTitle>
                                <CardDescription>Footer ve iletişim alanlarındaki linkler.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Instagram</Label>
                                        <Input
                                            value={getValue('social_instagram')}
                                            onChange={e => handleChange('social_instagram', e.target.value)}
                                            className="h-12 rounded-xl"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Twitter (X)</Label>
                                        <Input
                                            value={getValue('social_twitter')}
                                            onChange={e => handleChange('social_twitter', e.target.value)}
                                            className="h-12 rounded-xl"
                                        />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Facebook</Label>
                                        <Input
                                            value={getValue('social_facebook')}
                                            onChange={e => handleChange('social_facebook', e.target.value)}
                                            className="h-12 rounded-xl"
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="seo" className="space-y-6">
                        <Card className="rounded-[2.5rem] border-slate-100 shadow-sm overflow-hidden">
                            <CardHeader className="bg-slate-50/50 border-b border-slate-50 p-8">
                                <CardTitle className="text-2xl font-[1000] tracking-tight">Analitik Takip</CardTitle>
                                <CardDescription>Site trafiğini izlemek için gerekli kodlar.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                <div className="space-y-2">
                                    <Label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Google Analytics ID (GA4)</Label>
                                    <div className="flex gap-4">
                                        <Input
                                            placeholder="G-XXXXXXXXXX"
                                            value={getValue('google_analytics_id')}
                                            onChange={e => handleChange('google_analytics_id', e.target.value)}
                                            className="h-12 rounded-xl font-mono uppercase"
                                        />
                                        <Button variant="outline" className="h-12 px-6 rounded-xl border-dashed">Doğrula</Button>
                                    </div>
                                    <p className="text-[11px] text-slate-400 mt-2 font-medium">Bu ID, Dashboard ekranındaki grafikleri beslemek için kullanılacaktır.</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>

                <div className="fixed bottom-10 right-10 z-50">
                    <Button
                        type="submit"
                        size="lg"
                        disabled={processing}
                        className="bg-[#0F172A] text-white hover:bg-orange-600 rounded-full px-12 h-16 shadow-2xl shadow-slate-400/50 flex items-center gap-3 transition-all active:scale-95"
                    >
                        {processing ? '...' : <Save size={20} />}
                        <span className="font-black uppercase tracking-widest text-xs">Ayarları Kaydet</span>
                    </Button>
                </div>

                {recentlySuccessful && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="fixed bottom-32 right-10 bg-green-600 text-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 z-50 font-bold"
                    >
                        <Check size={20} /> Değişiklikler başarıyla kaydedildi.
                    </motion.div>
                )}
            </form>
        </AdminLayout>
    );
}
