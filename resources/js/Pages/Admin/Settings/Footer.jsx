import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Save, Phone, Mail, MapPin, Instagram, Youtube, Twitter, Facebook, Linkedin, Building2 } from 'lucide-react';

export default function FooterSettings({ settings }) {
    const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
        footer_description: settings.footer_description || '',
        footer_copyright: settings.footer_copyright || '',
        contact_phone: settings.contact_phone || '',
        contact_email: settings.contact_email || '',
        contact_address: settings.contact_address || '',
        social_instagram: settings.social_instagram || '',
        social_youtube: settings.social_youtube || '',
        social_twitter: settings.social_twitter || '',
        social_facebook: settings.social_facebook || '',
        social_linkedin: settings.social_linkedin || '',
        company_name: settings.company_name || '',
        company_mersis: settings.company_mersis || '',
        iskur_permit_number: settings.iskur_permit_number || '',
        iskur_permit_date: settings.iskur_permit_date || '',
        app_store_url: settings.app_store_url || '',
        play_store_url: settings.play_store_url || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/settings/footer');
    };

    return (
        <AdminLayout title="Footer Ayarları">
            <Head title="Footer Ayarları" />

            {recentlySuccessful && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="font-bold text-green-800">✓ Değişiklikler kaydedildi!</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Genel */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-2xl font-black text-slate-900 mb-6">Genel Bilgiler</h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Footer Açıklaması</label>
                            <textarea
                                value={data.footer_description}
                                onChange={e => setData('footer_description', e.target.value)}
                                rows={3}
                                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Copyright Metni</label>
                            <input
                                type="text"
                                value={data.footer_copyright}
                                onChange={e => setData('footer_copyright', e.target.value)}
                                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg focus:border-orange-500"
                            />
                        </div>
                    </div>
                </div>

                {/* İletişim */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
                        <Phone className="w-6 h-6 text-green-600" />
                        İletişim Bilgileri
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Telefon</label>
                            <input
                                type="text"
                                value={data.contact_phone}
                                onChange={e => setData('contact_phone', e.target.value)}
                                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">E-posta</label>
                            <input
                                type="email"
                                value={data.contact_email}
                                onChange={e => setData('contact_email', e.target.value)}
                                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Adres</label>
                            <textarea
                                value={data.contact_address}
                                onChange={e => setData('contact_address', e.target.value)}
                                rows={2}
                                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg"
                            />
                        </div>
                    </div>
                </div>

                {/* Sosyal Medya */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
                        <Instagram className="w-6 h-6 text-purple-600" />
                        Sosyal Medya
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {[
                            { key: 'social_instagram', label: 'Instagram', icon: Instagram },
                            { key: 'social_youtube', label: 'YouTube', icon: Youtube },
                            { key: 'social_twitter', label: 'Twitter/X', icon: Twitter },
                            { key: 'social_facebook', label: 'Facebook', icon: Facebook },
                            { key: 'social_linkedin', label: 'LinkedIn', icon: Linkedin },
                        ].map((social, i) => {
                            const Icon = social.icon;
                            return (
                                <div key={i}>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                                        <Icon className="w-4 h-4" />
                                        {social.label}
                                    </label>
                                    <input
                                        type="url"
                                        value={data[social.key]}
                                        onChange={e => setData(social.key, e.target.value)}
                                        className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg"
                                        placeholder={`https://${social.label.toLowerCase()}.com/...`}
                                    />
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Mobil Uygulama */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-2xl font-black text-slate-900 mb-6">Mobil Uygulama Linkleri</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">App Store URL</label>
                            <input
                                type="url"
                                value={data.app_store_url}
                                onChange={e => setData('app_store_url', e.target.value)}
                                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg"
                                placeholder="https://apps.apple.com/..."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Google Play URL</label>
                            <input
                                type="url"
                                value={data.play_store_url}
                                onChange={e => setData('play_store_url', e.target.value)}
                                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg"
                                placeholder="https://play.google.com/..."
                            />
                        </div>
                    </div>
                </div>

                {/* Şirket */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2">
                        <Building2 className="w-6 h-6 text-orange-600" />
                        Şirket Bilgileri
                    </h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Şirket Ünvanı</label>
                            <input
                                type="text"
                                value={data.company_name}
                                onChange={e => setData('company_name', e.target.value)}
                                className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg"
                            />
                        </div>
                        <div className="grid md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Mersis No</label>
                                <input
                                    type="text"
                                    value={data.company_mersis}
                                    onChange={e => setData('company_mersis', e.target.value)}
                                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">İŞKUR İzin No</label>
                                <input
                                    type="text"
                                    value={data.iskur_permit_number}
                                    onChange={e => setData('iskur_permit_number', e.target.value)}
                                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">İŞKUR İzin Tarihi</label>
                                <input
                                    type="text"
                                    value={data.iskur_permit_date}
                                    onChange={e => setData('iskur_permit_date', e.target.value)}
                                    className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Submit */}
                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-8 py-4 bg-orange-600 text-white font-black text-lg rounded-lg hover:bg-orange-700 disabled:opacity-50 flex items-center gap-2 shadow-lg"
                    >
                        <Save className="w-5 h-5" />
                        {processing ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
