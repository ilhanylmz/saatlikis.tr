import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { Send, Save, Image as ImageIcon, FileText } from 'lucide-react';

export default function BlogReminder({ reminderSettings, latestPosts, subscribers }) {
    const { data, setData, post, processing, errors } = useForm({
        intro: reminderSettings.intro || '',
        outro: reminderSettings.outro || '',
        featured_post_id: reminderSettings.featured_post_id || '',
    });

    const selectedPost = latestPosts && latestPosts.find(p => p.id == data.featured_post_id);

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/blog-reminder/update', {
            preserveScroll: true,
        });
    };

    const handleSend = () => {
        if (confirm('Test maili göndermek istediğinize emin misiniz?')) {
            post('/admin/blog-reminder/send', {
                preserveScroll: true,
            });
        }
    };

    return (
        <AdminLayout title="Blog Hatırlatıcı">
            <Head title="Blog Hatırlatıcı" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Editor Section */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                        <h2 className="text-2xl font-black text-slate-900 mb-6">E-posta İçeriği</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Öne Çıkan Blog Yazısı</label>
                                <select
                                    value={data.featured_post_id}
                                    onChange={e => setData('featured_post_id', e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base font-medium focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                                >
                                    <option value="">Blog Yazısı Seçin...</option>
                                    {latestPosts && latestPosts.map(post => (
                                        <option key={post.id} value={post.id}>
                                            {post.title} ({new Date(post.published_at).toLocaleDateString('tr-TR')})
                                        </option>
                                    ))}
                                </select>
                                {errors.featured_post_id && <p className="text-sm text-red-600 font-bold mt-2">{errors.featured_post_id}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Giriş Metni</label>
                                <textarea
                                    value={data.intro}
                                    onChange={e => setData('intro', e.target.value)}
                                    rows={6}
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                                    placeholder="Merhaba, nasılsınız?..."
                                />
                                {errors.intro && <p className="text-sm text-red-600 font-bold mt-2">{errors.intro}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Kapanış Metni</label>
                                <textarea
                                    value={data.outro}
                                    onChange={e => setData('outro', e.target.value)}
                                    rows={6}
                                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500"
                                    placeholder="Sevgilerle..."
                                />
                                {errors.outro && <p className="text-sm text-red-600 font-bold mt-2">{errors.outro}</p>}
                            </div>

                            <div className="flex items-center gap-4 pt-4">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-bold text-lg flex items-center gap-2 disabled:opacity-50"
                                >
                                    <Save className="w-5 h-5" />
                                    Ayarları Kaydet
                                </button>
                                <button
                                    type="button"
                                    onClick={handleSend}
                                    disabled={processing}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold text-lg flex items-center gap-2 disabled:opacity-50"
                                >
                                    <Send className="w-5 h-5" />
                                    Test Gönder
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Preview Section */}
                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200 sticky top-6">
                        <h2 className="text-2xl font-black text-slate-900 mb-6">Canlı Önizleme</h2>
                        <div className="bg-slate-100 p-6 rounded-lg">
                            <div className="max-w-[600px] mx-auto bg-white rounded-lg shadow-lg overflow-hidden border border-slate-200">
                                {/* Email Header */}
                                <div className="bg-white p-6 text-center border-b border-slate-100">
                                    <img src="/images/logo.png" alt="Logo" className="h-10 mx-auto" />
                                </div>

                                <div className="p-6">
                                    {data.intro ? (
                                        <div className="mb-6 text-base text-slate-700 whitespace-pre-wrap">
                                            {data.intro}
                                        </div>
                                    ) : (
                                        <div className="mb-6 p-4 border border-dashed border-slate-300 text-slate-400 text-center rounded-lg">Giriş metni</div>
                                    )}

                                    {selectedPost ? (
                                        <div className="border border-slate-200 rounded-lg overflow-hidden mb-6 bg-white">
                                            {selectedPost.image && (
                                                <div className="h-48 w-full overflow-hidden bg-slate-100">
                                                    <img src={selectedPost.image} alt="" className="w-full h-full object-cover" />
                                                </div>
                                            )}
                                            <div className="p-6">
                                                <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full mb-3">
                                                    {selectedPost.category || 'Kariyer'}
                                                </span>
                                                <h3 className="text-xl font-black text-slate-900 mb-3">{selectedPost.title}</h3>
                                                <p className="text-slate-600 text-sm mb-4">{selectedPost.excerpt || 'Yazı özeti...'}</p>
                                                <div className="bg-orange-600 text-white px-6 py-3 rounded-lg text-sm font-bold text-center">
                                                    Yazıyı Oku
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="border border-dashed border-slate-300 rounded-lg p-8 text-center text-slate-400 mb-6">
                                            <FileText className="mx-auto mb-2 opacity-30" size={40} />
                                            <p className="text-sm">Blog yazısı seçilmedi</p>
                                        </div>
                                    )}

                                    {data.outro ? (
                                        <div className="pt-6 border-t border-slate-100 text-sm text-slate-600 italic whitespace-pre-wrap">
                                            {data.outro}
                                        </div>
                                    ) : (
                                        <div className="p-4 border border-dashed border-slate-300 text-slate-400 text-center rounded-lg">Kapanış metni</div>
                                    )}
                                </div>

                                <div className="bg-slate-50 p-6 text-center border-t border-slate-200">
                                    <p className="text-xs text-slate-600 font-bold mb-2">Saatlik İş</p>
                                    <p className="text-xs text-slate-400">© {new Date().getFullYear()}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Subscribers List */}
            <div className="mt-8 bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-black text-slate-900">Kayıtlı Aboneler</h2>
                    <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-lg font-bold">
                        Toplam: {subscribers.total}
                    </div>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 border-b-2 border-slate-200">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-black text-slate-700">E-posta</th>
                                <th className="px-4 py-3 text-left text-sm font-black text-slate-700">Durum</th>
                                <th className="px-4 py-3 text-left text-sm font-black text-slate-700">Kayıt Tarihi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {subscribers.data.length > 0 ? (
                                subscribers.data.map((sub) => (
                                    <tr key={sub.id} className="hover:bg-slate-50">
                                        <td className="px-4 py-4 font-bold text-slate-900">{sub.email}</td>
                                        <td className="px-4 py-4">
                                            <span className={`px-3 py-1 rounded-lg text-sm font-bold ${sub.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {sub.is_active ? 'Aktif' : 'Pasif'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4 text-slate-600">
                                            {new Date(sub.created_at).toLocaleDateString('tr-TR', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="px-4 py-12 text-center text-slate-500 text-lg">
                                        Henüz kayıtlı abone bulunmuyor.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {subscribers.links && subscribers.links.length > 3 && (
                    <div className="mt-6 flex justify-center gap-2">
                        {subscribers.links.map((link, i) => (
                            link.url ? (
                                <Link
                                    key={i}
                                    href={link.url}
                                    className={`px-4 py-2 rounded-lg font-bold ${link.active ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span
                                    key={i}
                                    className="px-4 py-2 text-slate-400"
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            )
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
