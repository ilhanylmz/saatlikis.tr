import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Save, Globe, Phone, Mail, MapPin, Instagram, Youtube, Twitter, Facebook, Linkedin, Building2, FileText } from 'lucide-react';

export default function FooterSettings({ settings }) {
    const { data, setData, post, processing, errors } = useForm({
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
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.footer.update'));
    };

    return (
        <AdminLayout>
            <Head title="Footer Ayarları" />

            <div className="p-6 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Footer Ayarları</h1>
                    <p className="text-gray-600">Site footer bölümünü özelleştirin</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Genel Bilgiler */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                                <Globe className="w-5 h-5" />
                                Genel Bilgiler
                            </h2>
                        </div>
                        <div className="p-6 space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Footer Açıklaması
                                </label>
                                <textarea
                                    value={data.footer_description}
                                    onChange={e => setData('footer_description', e.target.value)}
                                    rows={3}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Platform hakkında kısa açıklama..."
                                />
                                {errors.footer_description && (
                                    <p className="mt-1 text-sm text-red-600">{errors.footer_description}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Copyright Metni
                                </label>
                                <input
                                    type="text"
                                    value={data.footer_copyright}
                                    onChange={e => setData('footer_copyright', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="© 2026 Saatlik İş. Tüm hakları saklıdır."
                                />
                                {errors.footer_copyright && (
                                    <p className="mt-1 text-sm text-red-600">{errors.footer_copyright}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* İletişim Bilgileri */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-4">
                            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                                <Phone className="w-5 h-5" />
                                İletişim Bilgileri
                            </h2>
                        </div>
                        <div className="p-6 grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                    <Phone className="w-4 h-4" />
                                    Telefon
                                </label>
                                <input
                                    type="text"
                                    value={data.contact_phone}
                                    onChange={e => setData('contact_phone', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="0216 XXX XX XX"
                                />
                                {errors.contact_phone && (
                                    <p className="mt-1 text-sm text-red-600">{errors.contact_phone}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    E-posta
                                </label>
                                <input
                                    type="email"
                                    value={data.contact_email}
                                    onChange={e => setData('contact_email', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="info@saatlikis.tr"
                                />
                                {errors.contact_email && (
                                    <p className="mt-1 text-sm text-red-600">{errors.contact_email}</p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    Adres
                                </label>
                                <textarea
                                    value={data.contact_address}
                                    onChange={e => setData('contact_address', e.target.value)}
                                    rows={2}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    placeholder="Şirket adresi..."
                                />
                                {errors.contact_address && (
                                    <p className="mt-1 text-sm text-red-600">{errors.contact_address}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sosyal Medya */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4">
                            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                                <Instagram className="w-5 h-5" />
                                Sosyal Medya Linkleri
                            </h2>
                        </div>
                        <div className="p-6 grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                    <Instagram className="w-4 h-4" />
                                    Instagram
                                </label>
                                <input
                                    type="url"
                                    value={data.social_instagram}
                                    onChange={e => setData('social_instagram', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="https://instagram.com/..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                    <Youtube className="w-4 h-4" />
                                    YouTube
                                </label>
                                <input
                                    type="url"
                                    value={data.social_youtube}
                                    onChange={e => setData('social_youtube', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="https://youtube.com/..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                    <Twitter className="w-4 h-4" />
                                    Twitter/X
                                </label>
                                <input
                                    type="url"
                                    value={data.social_twitter}
                                    onChange={e => setData('social_twitter', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="https://twitter.com/..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                    <Facebook className="w-4 h-4" />
                                    Facebook
                                </label>
                                <input
                                    type="url"
                                    value={data.social_facebook}
                                    onChange={e => setData('social_facebook', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="https://facebook.com/..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                    <Linkedin className="w-4 h-4" />
                                    LinkedIn
                                </label>
                                <input
                                    type="url"
                                    value={data.social_linkedin}
                                    onChange={e => setData('social_linkedin', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="https://linkedin.com/..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Şirket Bilgileri */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="bg-gradient-to-r from-orange-600 to-orange-700 px-6 py-4">
                            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                                <Building2 className="w-5 h-5" />
                                Şirket ve Yasal Bilgiler
                            </h2>
                        </div>
                        <div className="p-6 space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Şirket Ünvanı
                                </label>
                                <input
                                    type="text"
                                    value={data.company_name}
                                    onChange={e => setData('company_name', e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    placeholder="Şirket ünvanı..."
                                />
                            </div>

                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Mersis No
                                    </label>
                                    <input
                                        type="text"
                                        value={data.company_mersis}
                                        onChange={e => setData('company_mersis', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        placeholder="0000000000000000"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        İŞKUR İzin No
                                    </label>
                                    <input
                                        type="text"
                                        value={data.iskur_permit_number}
                                        onChange={e => setData('iskur_permit_number', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        placeholder="1902"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        İŞKUR İzin Tarihi
                                    </label>
                                    <input
                                        type="text"
                                        value={data.iskur_permit_date}
                                        onChange={e => setData('iskur_permit_date', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        placeholder="16.09.2025"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2 shadow-lg"
                        >
                            <Save className="w-5 h-5" />
                            {processing ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
