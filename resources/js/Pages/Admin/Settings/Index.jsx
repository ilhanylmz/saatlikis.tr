import React from 'react';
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
            { key: 'footer_copyright', value: settings['general']?.find(i => i.key === 'footer_copyright')?.value || '© 2026 Saatlikİş. Tüm hakları saklıdır.', group: 'general' },
            { key: 'footer_description', value: settings['general']?.find(i => i.key === 'footer_description')?.value || 'Türkiye\'nin en büyük saatlik iş platformu.', group: 'general' },
            { key: 'contact_email', value: settings['contact']?.find(i => i.key === 'contact_email')?.value || 'info@saatlikis.tr', group: 'contact' },
            { key: 'contact_phone', value: settings['contact']?.find(i => i.key === 'contact_phone')?.value || '+90 850 123 45 67', group: 'contact' },
            { key: 'social_instagram', value: settings['social']?.find(i => i.key === 'social_instagram')?.value || '#', group: 'social' },
            { key: 'social_twitter', value: settings['social']?.find(i => i.key === 'social_twitter')?.value || '#', group: 'social' },
            { key: 'navbar_title', value: settings['navbar']?.find(i => i.key === 'navbar_title')?.value || 'Saatlikİş', group: 'navbar' },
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
        post(route('admin.settings.update'));
    };

    return (
        <AdminLayout user={auth.user} title="Site Ayarları">
            <Head title="Site Ayarları" />

            <form onSubmit={submit} className="max-w-4xl space-y-6">

                <Card>
                    <CardHeader>
                        <CardTitle>Genel Bilgiler</CardTitle>
                        <CardDescription>
                            Sitenin alt kısmında görünen genel metinler.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="footer_description">Footer Açıklama Metni</Label>
                            <Input
                                id="footer_description"
                                value={getValue('footer_description')}
                                onChange={e => handleChange('footer_description', e.target.value)}
                            />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="footer_copyright">Telif Hakkı (Copyright)</Label>
                            <Input
                                id="footer_copyright"
                                value={getValue('footer_copyright')}
                                onChange={e => handleChange('footer_copyright', e.target.value)}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>İletişim & Sosyal Medya</CardTitle>
                        <CardDescription>
                            Kullanıcıların size ulaşabileceği kanallar.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <Label htmlFor="contact_email">E-posta Adresi</Label>
                                <Input
                                    id="contact_email"
                                    type="email"
                                    value={getValue('contact_email')}
                                    onChange={e => handleChange('contact_email', e.target.value)}
                                />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="contact_phone">Telefon Numarası</Label>
                                <Input
                                    id="contact_phone"
                                    value={getValue('contact_phone')}
                                    onChange={e => handleChange('contact_phone', e.target.value)}
                                />
                            </div>
                        </div>
                        <Separator />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <Label htmlFor="social_instagram">Instagram URL</Label>
                                <Input
                                    id="social_instagram"
                                    value={getValue('social_instagram')}
                                    onChange={e => handleChange('social_instagram', e.target.value)}
                                />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="social_twitter">Twitter URL</Label>
                                <Input
                                    id="social_twitter"
                                    value={getValue('social_twitter')}
                                    onChange={e => handleChange('social_twitter', e.target.value)}
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex justify-end bg-slate-50 border-t p-4">
                        <Button type="submit" disabled={processing} className="w-full sm:w-auto">
                            {processing ? 'Kaydediliyor...' : <><Save className="mr-2 h-4 w-4" /> Değişiklikleri Kaydet</>}
                        </Button>
                    </CardFooter>
                </Card>

                {recentlySuccessful && (
                    <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 animate-in slide-in-from-bottom-5 fade-in">
                        <Check size={18} /> Ayarlar başarıyla güncellendi.
                    </div>
                )}
            </form>
        </AdminLayout>
    );
}
