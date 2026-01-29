import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/card";
import { Label } from "@/Components/ui/label";
import { Send, Save, Image as ImageIcon, FileText } from 'lucide-react';

export default function BlogReminder({ reminderSettings, latestPosts, subscribers }) {
    const { data, setData, post, processing, errors } = useForm({
        intro: reminderSettings.intro || '',
        outro: reminderSettings.outro || '',
        featured_post_id: reminderSettings.featured_post_id || '',
    });

    // Find the selected post object from the latestPosts array to show in preview
    const selectedPost = latestPosts && latestPosts.find(p => p.id == data.featured_post_id);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.blog-reminder.update'), {
            preserveScroll: true,
        });
    };

    const handleSend = () => {
        if (confirm('Test maili göndermek istediğinize emin misiniz?')) {
            post(route('admin.blog-reminder.send'), {
                preserveScroll: true,
            });
        }
    };

    return (
        <AdminLayout title="Blog Hatırlatıcı Sistemi">
            <Head title="Blog Hatırlatıcı" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Editor Section */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Hatırlatıcı İçeriği</CardTitle>
                            <CardDescription>
                                Blog abonelerine gönderilecek e-posta içeriğini düzenleyin.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">

                                <div className="space-y-2">
                                    <Label htmlFor="featured_post_id">Öne Çıkan Blog Yazısı</Label>
                                    <select
                                        id="featured_post_id"
                                        value={data.featured_post_id}
                                        onChange={e => setData('featured_post_id', e.target.value)}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <option value="">Blog Yazısı Seçin...</option>
                                        {latestPosts && latestPosts.map(post => (
                                            <option key={post.id} value={post.id}>
                                                {post.title} ({new Date(post.published_at).toLocaleDateString('tr-TR')})
                                            </option>
                                        ))}
                                    </select>
                                    {errors.featured_post_id && <p className="text-sm text-red-500 font-medium">{errors.featured_post_id}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="intro">Giriş Metni (Intro)</Label>
                                    <textarea
                                        id="intro"
                                        value={data.intro}
                                        onChange={e => setData('intro', e.target.value)}
                                        rows={6}
                                        className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="Merhaba, nasılsınız?..."
                                    />
                                    {errors.intro && <p className="text-sm text-red-500 font-medium">{errors.intro}</p>}
                                    <p className="text-[10px] text-slate-500">Blog kartının üzerinde görünecek metin.</p>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="outro">Kapanış Metni (Outro)</Label>
                                    <textarea
                                        id="outro"
                                        value={data.outro}
                                        onChange={e => setData('outro', e.target.value)}
                                        rows={6}
                                        className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="Sevgilerle..."
                                    />
                                    {errors.outro && <p className="text-sm text-red-500 font-medium">{errors.outro}</p>}
                                    <p className="text-[10px] text-slate-500">Blog kartının altında görünecek metin (imza vb.).</p>
                                </div>

                                <div className="flex items-center gap-4 pt-4">
                                    <Button type="submit" disabled={processing} className="bg-orange-600 hover:bg-orange-700">
                                        <Save className="mr-2 h-4 w-4" />
                                        Ayarları Kaydet
                                    </Button>

                                    <Button type="button" variant="outline" onClick={handleSend} disabled={processing}>
                                        <Send className="mr-2 h-4 w-4" />
                                        Test Gönder
                                    </Button>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                {/* Preview Section */}
                <div className="space-y-6">
                    <Card className="h-full border-slate-200 bg-slate-50/50 sticky top-6">
                        <CardHeader>
                            <CardTitle>Canlı Önizleme</CardTitle>
                            <CardDescription>
                                E-posta alıcıda böyle görünecek.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="max-w-[100%] mx-auto bg-slate-100 p-4 md:p-8 rounded-b-lg">
                                <div className="max-w-[600px] mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 transform origin-top transition-all">
                                    {/* Email Header */}
                                    <div className="bg-white p-8 text-center border-b border-slate-50">
                                        <img src="/images/logo.png" alt="Logo" className="h-10 mx-auto mb-4" />
                                        <div className="h-px w-3/4 mx-auto bg-gradient-to-r from-transparent via-orange-200 to-transparent"></div>
                                    </div>

                                    <div className="p-8 md:p-10">
                                        {/* Intro */}
                                        {data.intro ? (
                                            <div className="mb-8 text-[16px] leading-[1.7] text-slate-600 whitespace-pre-wrap font-sans">
                                                {data.intro}
                                            </div>
                                        ) : (
                                            <div className="mb-8 p-4 border border-dashed border-slate-200 text-slate-400 text-center text-xs rounded-lg">Giriş metni alanı</div>
                                        )}

                                        {/* Selected Blog Post Card (Dinamik & Clickable) */}
                                        {selectedPost ? (
                                            <a href={`/blog/${selectedPost.slug}`} target="_blank" className="block border border-slate-200 rounded-2xl overflow-hidden mb-10 shadow-sm bg-white group hover:shadow-md transition-all cursor-pointer no-underline">
                                                <div className="relative">
                                                    {selectedPost.image ? (
                                                        <div className="h-56 w-full overflow-hidden bg-slate-100 font-sans">
                                                            <img src={selectedPost.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                                        </div>
                                                    ) : (
                                                        <div className="h-48 bg-slate-50 flex items-center justify-center text-slate-300">
                                                            <ImageIcon size={40} />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="p-8">
                                                    <span className="inline-block px-3 py-1 bg-orange-50 text-orange-600 text-[10px] font-bold uppercase tracking-wider rounded-full mb-4 font-sans">
                                                        {selectedPost.category || 'Ek İş & Kariyer'}
                                                    </span>
                                                    <h3 className="text-2xl font-extrabold text-slate-900 mb-4 leading-tight group-hover:text-orange-600 transition-colors uppercase tracking-tight font-sans">{selectedPost.title}</h3>
                                                    <p className="text-slate-500 text-sm mb-8 line-clamp-2 leading-relaxed font-sans">{selectedPost.excerpt || 'Yazı özeti burada görünecek...'}</p>

                                                    <div className="text-center">
                                                        <div className="inline-block bg-gradient-to-r from-orange-600 to-orange-500 text-white px-10 py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-orange-200 font-sans">
                                                            Yazıyı Okumaya Başla
                                                        </div>
                                                    </div>
                                                </div>
                                            </a>
                                        ) : (
                                            <div className="border border-dashed border-slate-300 rounded-2xl p-12 text-center text-slate-400 mb-10 bg-slate-50/50">
                                                <FileText className="mx-auto mb-3 opacity-20" size={48} />
                                                <p className="text-sm">Henüz bir blog yazısı seçilmedi.</p>
                                            </div>
                                        )}

                                        {/* Outro */}
                                        {data.outro ? (
                                            <div className="pt-8 border-t border-slate-100 text-[15px] leading-relaxed text-slate-500 italic whitespace-pre-wrap font-sans">
                                                {data.outro}
                                            </div>
                                        ) : (
                                            <div className="p-4 border border-dashed border-slate-200 text-slate-400 text-center text-xs rounded-lg mt-8">Kapanış metni alanı</div>
                                        )}
                                    </div>

                                    {/* Social Bar */}
                                    <div className="bg-white p-8 border-t border-slate-200 text-center">
                                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-[2px] mb-4 text-center">Bizi Takip Edin</p>
                                        <div className="flex justify-center gap-6">
                                            <a href="#" className="hover:scale-110 transition-transform">
                                                <img src="https://img.icons8.com/fluent/96/000000/instagram-new.png" alt="IG" className="w-10 h-10" />
                                            </a>
                                            <a href="#" className="hover:scale-110 transition-transform">
                                                <img src="https://img.icons8.com/fluent/96/000000/youtube-play.png" alt="YT" className="w-10 h-10" />
                                            </a>
                                        </div>
                                    </div>

                                    {/* Email Footer */}
                                    <div className="bg-slate-50 p-10 text-center border-t border-slate-100">
                                        <p className="text-xs text-slate-600 font-bold tracking-wide uppercase mb-2">Saatlik İş Ekibi</p>
                                        <p className="text-[10px] text-slate-400 mb-8 tracking-tight">Profesyonel Saatlik İş Platformu</p>

                                        <div className="bg-rose-50 border border-rose-100 p-5 rounded-xl inline-block">
                                            <p className="text-[11px] text-slate-500 mb-1">Artık bu bülteni almak istemiyor musunuz?</p>
                                            <span className="text-[11px] text-rose-600 font-extrabold underline cursor-pointer hover:text-rose-700">Abonelikten Ayrıl</span>
                                        </div>
                                        <p className="text-[10px] text-slate-300 mt-8">© {new Date().getFullYear()} Tüm hakları saklıdır.</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>


            {/* Subscribers List */}
            <div className="mt-12">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle>Kayıtlı Aboneler</CardTitle>
                                <CardDescription>Blog bültenine kayıt olan e-posta adresleri.</CardDescription>
                            </div>
                            <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-bold">
                                Toplam: {subscribers.total}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-500 font-medium">
                                    <tr>
                                        <th className="px-4 py-3">E-posta Adresi</th>
                                        <th className="px-4 py-3">Durum</th>
                                        <th className="px-4 py-3">Kayıt Tarihi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {subscribers.data.length > 0 ? (
                                        subscribers.data.map((sub) => (
                                            <tr key={sub.id} className="hover:bg-slate-50/50">
                                                <td className="px-4 py-3 font-medium text-slate-700">{sub.email}</td>
                                                <td className="px-4 py-3">
                                                    {sub.is_active ? (
                                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                                            Aktif
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                                            Pasif
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-slate-500">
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
                                            <td colSpan="3" className="px-4 py-8 text-center text-slate-500 italic">
                                                Henüz kayıtlı abone bulunmuyor.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {subscribers.links && subscribers.links.length > 3 && (
                            <div className="mt-4 flex justify-center gap-1">
                                {subscribers.links.map((link, i) => (
                                    link.url ? (
                                        <Link
                                            key={i}
                                            href={link.url}
                                            className={`px-3 py-1 text-xs rounded-md ${link.active ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ) : (
                                        <span
                                            key={i}
                                            className="px-3 py-1 text-xs text-slate-400"
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    )
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AdminLayout >
    );
}
