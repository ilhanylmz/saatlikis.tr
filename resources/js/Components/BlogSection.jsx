import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useForm } from '@inertiajs/react';
import { ArrowRight, Calendar, User, Tag, Mail } from 'lucide-react';
import Modal from '@/Components/Modal';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import InputLabel from '@/Components/InputLabel';

const BlogSection = ({ posts = [] }) => {
    const displayPosts = posts;
    const [showModal, setShowModal] = useState(false);

    const { data, setData, post, processing, errors, reset, wasSuccessful } = useForm({
        email: '',
    });

    const handleSubscribe = (e) => {
        e.preventDefault();
        post(route('newsletter.subscribe'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                // Optional: keep modal open for a success message or close it
                // setShowModal(false); 
            },
        });
    };

    const closeModal = () => {
        setShowModal(false);
        reset();
    };

    if (!displayPosts || displayPosts.length === 0) return null;
    return (
        <section className="py-16 md:py-24 px-4 md:px-6 bg-[#FCFCFD] font-jakarta overflow-x-hidden">
            <div className="max-w-7xl mx-auto w-full">
                <div className="flex items-end justify-between mb-16">
                    <div className="space-y-4 text-center md:text-left">
                        <h2 className="text-3xl md:text-5xl font-[900] text-[#0F172A] tracking-tighter">
                            Saatlik İş <span className="text-[#EA580C]">Blog</span>
                        </h2>
                        <p className="text-slate-500 text-lg font-medium max-w-xl">
                            İş dünyasındaki son trendler, başarı hikayeleri ve uzman tavsiyeleriyle kariyerine yön ver.
                        </p>
                    </div>
                    <div className="hidden md:flex items-center gap-6">
                        <button
                            onClick={() => setShowModal(true)}
                            className="flex items-center gap-2 px-6 py-3 bg-[#EA580C] text-white rounded-full font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-200"
                        >
                            <Mail size={18} />
                            Abone Ol
                        </button>
                        <Link
                            href="/blog"
                            className="flex items-center gap-2 text-[#0F172A] font-extrabold group hover:text-[#EA580C] transition-colors border-b-2 border-slate-200 hover:border-[#EA580C] pb-1"
                        >
                            Tüm Yazılar <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {displayPosts.map((post, index) => (
                        <motion.article
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.02)] hover:shadow-[0_30px_60px_-15px_rgba(15,23,42,0.1)] transition-all duration-500 flex flex-col h-full min-h-[500px] md:min-h-[550px]"
                        >
                            <div className="relative h-56 md:h-64 overflow-hidden bg-slate-100">
                                <img
                                    src={(post.image && post.image.trim() !== '') ? post.image : 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80&auto=format&fit=crop'}
                                    alt={post.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    onError={(e) => {
                                        e.target.src = 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80&auto=format&fit=crop';
                                    }}
                                />
                                <div className="absolute top-4 left-4 flex gap-2">
                                    {post.tags && Array.isArray(post.tags) ? post.tags.slice(0, 2).map((tag, i) => (
                                        <span key={i} className="px-3 py-1 bg-white/90 backdrop-blur-md text-[#0F172A] text-[10px] font-black uppercase tracking-widest rounded-lg border border-white/20">
                                            {tag}
                                        </span>
                                    )) : (
                                        <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[#0F172A] text-[10px] font-black uppercase tracking-widest rounded-lg border border-white/20">
                                            {post.category || 'Rehber'}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="p-6 md:p-8 flex flex-col flex-1">
                                <div className="flex items-center gap-4 mb-4 text-slate-400 text-[12px] font-bold">
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                        <User size={14} className="text-[#EA580C]" /> {post.author}
                                    </div>
                                    <div className="flex items-center gap-1.5 flex-wrap uppercase tracking-tighter">
                                        <Calendar size={14} className="text-[#EA580C]" /> {post.date || new Date(post.published_at || post.created_at).toLocaleDateString('tr-TR')}
                                    </div>
                                </div>
                                <h3 className="text-lg md:text-xl font-[800] text-[#0F172A] mb-4 leading-tight group-hover:text-[#EA580C] transition-colors cursor-pointer line-clamp-2">
                                    {post.title}
                                </h3>
                                <p className="text-slate-500 text-[14px] leading-relaxed line-clamp-3 mb-6 font-medium">
                                    {post.excerpt}
                                </p>
                                <div className="mt-auto pt-4 border-t border-slate-50">
                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="flex items-center gap-2 text-[#0F172A] font-black text-xs uppercase tracking-widest hover:text-[#EA580C] transition-colors group/btn"
                                    >
                                        DEVAMINI OKU <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <div className="mt-12 md:hidden flex flex-col items-center gap-4 text-center">
                    <button
                        onClick={() => setShowModal(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-[#EA580C] text-white rounded-full font-bold hover:bg-orange-700 transition-all shadow-lg w-full justify-center"
                    >
                        <Mail size={18} />
                        Abone Ol
                    </button>
                    <Link href="/blog" className="inline-flex items-center gap-2 text-[#EA580C] font-black text-sm uppercase tracking-widest">
                        Tüm Yazıları Gör <ArrowRight size={18} />
                    </Link>
                </div>
            </div>

            {/* Subscription Modal */}
            <Modal show={showModal} onClose={closeModal}>
                <div className="bg-white p-8 rounded-lg">
                    <div className="mb-8 border-b border-slate-100 pb-6">
                        <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
                            Blog Bülteni Aboneliği
                        </h2>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Sektörel gelişmelerden haberdar olmak için e-posta adresinizi bırakın.
                        </p>
                    </div>

                    {wasSuccessful ? (
                        <div className="text-center py-6">
                            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-slate-900 font-bold mb-2">Kaydınız Alındı</h3>
                            <div className="text-slate-500 text-sm mb-6">Aboneliğiniz başarıyla oluşturuldu.</div>
                            <button
                                onClick={closeModal}
                                className="w-full py-2.5 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 transition-colors text-sm"
                            >
                                Kapat
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubscribe} className="space-y-6">
                            <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-4 flex gap-3">
                                <div className="shrink-0 mt-0.5">
                                    <svg className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <path d="M12 16v-4"></path>
                                        <path d="M12 8h.01"></path>
                                    </svg>
                                </div>
                                <p className="text-sm text-blue-900 font-medium">
                                    Sadece blog hatırlatıcısı gönderilecektir. Spam veya reklam içermez.
                                </p>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">
                                    E-posta Adresi
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="email"
                                        type="email"
                                        className="pl-10 block w-full rounded-lg border-slate-200 bg-white focus:border-orange-500 focus:ring-orange-500 transition-colors"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="ornek@sirket.com"
                                        required
                                    />
                                </div>
                                {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
                            </div>

                            <div className="flex items-center gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="flex-1 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-50 transition-colors text-sm"
                                    disabled={processing}
                                >
                                    Vazgeç
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-2.5 bg-[#EA580C] text-white font-bold rounded-lg hover:bg-orange-700 transition-colors text-sm shadow-sm"
                                    disabled={processing}
                                >
                                    {processing ? 'İşleniyor...' : 'Abone Ol'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </Modal>
        </section>
    );
};

export default BlogSection;
