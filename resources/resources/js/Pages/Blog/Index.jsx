import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { Search, Clock, Tag, ChevronRight, ArrowRight, Filter, X, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import SEOHead from '@/Components/SEOHead';
import OptimizedImage from '@/Components/OptimizedImage';
import { slugify } from '@/lib/utils';

const BlogPost = ({ post }) => (
    <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-orange-200 shadow-sm hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300 flex flex-col h-full"
    >
        <Link href={`/blog/${post.slug}`} className="relative h-56 overflow-hidden bg-slate-100">
            <OptimizedImage
                src={(post.image && post.image.trim() !== '') ? post.image : 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80&auto=format&fit=crop'}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80&auto=format&fit=crop';
                }}
            />
            <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-orange-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg border border-orange-500">
                    {post.category || 'Genel'}
                </span>
            </div>
        </Link>

        <div className="p-6 flex flex-col flex-1">
            <div className="flex items-center gap-3 mb-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
                <div className="flex items-center gap-1.5">
                    <Clock size={14} className="text-orange-500" />
                    <span>{post.reading_time || '5 dk'}</span>
                </div>
                <span className="text-slate-200">|</span>
                <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-orange-500" />
                    <span>{new Date(post.published_at || post.created_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })}</span>
                </div>
            </div>

            <Link href={`/blog/${post.slug}`}>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2">
                    {post.title}
                </h3>
            </Link>

            <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
                {post.excerpt}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white text-xs font-bold">
                        {post.author.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-slate-700">{post.author}</span>
                </div>
                <Link
                    href={`/blog/${post.slug}`}
                    className="text-orange-600 hover:text-orange-700 font-bold text-sm flex items-center gap-1 group/link"
                >
                    Oku
                    <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    </motion.article>
);

export default function Index({ posts, categories, tags, filters, pagination, activeTag }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');
    const [showMobileFilter, setShowMobileFilter] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/blog', { ...filters, search: searchTerm }, { preserveState: true });
    };

    const handleCategoryClick = (category) => {
        const newFilters = { ...filters };
        if (filters.category === category) {
            delete newFilters.category;
        } else {
            newFilters.category = category;
        }
        router.get('/blog', newFilters, { preserveState: true });
    };

    const handleTagClick = (tag) => {
        window.location.href = `/blog/etiket/${slugify(tag)}`;
    };

    const clearFilters = () => {
        setSearchTerm('');
        router.get('/blog', {}, { preserveState: true });
    };

    const hasActiveFilters = filters?.category || filters?.tag || filters?.search;

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-jakarta antialiased">
            <SEOHead
                title={
                    filters?.category && filters?.search
                        ? `"${filters.search}" ${filters.category} Blog Yazıları | Saatlik İş`
                        : filters?.category
                        ? `${filters.category} - Saatlik İş Blog Yazıları | Saatlik İş`
                        : filters?.search
                        ? `"${filters.search}" Arama Sonuçları | Saatlik İş Blog`
                        : filters?.tag
                        ? `${filters.tag} Etiketli Yazılar | Saatlik İş Blog`
                        : "Blog - Saatlik İş ve Kariyer Rehberi | Saatlik İş"
                }
                description={
                    filters?.category
                        ? `${filters.category} kategorisindeki blog yazıları. Part-time iş, saatlik çalışma ve kariyer gelişimi hakkında uzman tavsiyeleri.`
                        : filters?.search
                        ? `"${filters.search}" ile ilgili blog yazıları. Saatlik iş, kariyer rehberi ve iş dünyası hakkında güncel içerikler.`
                        : "Part-time iş, saatlik çalışma, kariyer gelişimi ve iş arama rehberi. Uzman tavsiyeleri, stratejiler ve güncel iş dünyası haberleri."
                }
                canonical={activeTag ? `/blog/etiket/${slugify(activeTag)}` : "/blog"}
                ogImage="/images/og-default.png"
                keywords={`saatlik iş blog, kariyer rehberi, part time iş ipuçları${filters?.category ? `, ${filters.category}` : ''}${filters?.tag ? `, ${filters.tag}` : ''}`}
                breadcrumbs={[
                    { name: 'Ana Sayfa', url: '/' },
                    { name: 'Blog', url: '/blog' },
                    ...(filters?.category ? [{ name: filters.category, url: `/blog?category=${filters.category}` }] : [])
                ]}
            />

            <PremiumNavbar />

            {/* Hero Section */}
            <section className="pt-32 pb-16 px-6 bg-gradient-to-b from-white to-orange-50/30">
                <div className="max-w-7xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-6 mb-12"
                    >
                        <h1 className="text-5xl md:text-7xl font-[1000] text-slate-900 tracking-tighter">
                            Saatlik <span className="text-orange-600 italic">İş</span> <span className="text-orange-600 italic">Blog</span>
                        </h1>
                        <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed italic">
                            İş dünyasındaki son trendler, başarı hikayeleri ve uzman tavsiyeleriyle kariyerine yön ver.
                        </p>
                    </motion.div>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
                        <div className="relative group">
                            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
                            <input
                                type="text"
                                placeholder="Blog yazılarında ara..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200 rounded-xl text-base font-medium placeholder:text-slate-400 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all shadow-sm"
                            />
                            {searchTerm && (
                                <button
                                    type="button"
                                    onClick={() => setSearchTerm('')}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                >
                                    <X size={20} />
                                </button>
                            )}
                        </div>
                    </form>

                    {/* Category Pills */}
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories && categories.length > 0 && categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => handleCategoryClick(category)}
                                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${filters?.category === category
                                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-500/20'
                                    : 'bg-white text-slate-600 border border-slate-200 hover:border-orange-300 hover:text-orange-600'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {hasActiveFilters && (
                        <div className="mt-4 flex items-center justify-center gap-3 text-sm">
                            <span className="text-slate-500">Aktif filtreler:</span>
                            <button
                                onClick={clearFilters}
                                className="px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full font-bold hover:bg-orange-200 transition-colors"
                            >
                                Tümünü Temizle
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Blog Posts Grid */}
            <section className="py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    {posts && posts.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                                {posts.map((post) => (
                                    <BlogPost key={post.id} post={post} />
                                ))}
                            </div>

                            {/* Pagination */}
                            {pagination && pagination.last_page > 1 && (
                                <div className="flex justify-center items-center gap-2">
                                    {pagination.current_page > 1 && (
                                        <Link
                                            href={`/blog?page=${pagination.current_page - 1}`}
                                            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 font-bold hover:border-orange-500 hover:text-orange-600 transition-colors"
                                        >
                                            <ChevronRight size={20} className="rotate-180" />
                                        </Link>
                                    )}

                                    {Array.from({ length: pagination.last_page }, (_, i) => i + 1).map((page) => (
                                        <Link
                                            key={page}
                                            href={`/blog?page=${page}`}
                                            className={`px-4 py-2 rounded-lg font-bold transition-all ${page === pagination.current_page
                                                ? 'bg-orange-600 text-white shadow-lg'
                                                : 'bg-white border border-slate-200 text-slate-600 hover:border-orange-500 hover:text-orange-600'
                                                }`}
                                        >
                                            {page}
                                        </Link>
                                    ))}

                                    {pagination.current_page < pagination.last_page && (
                                        <Link
                                            href={`/blog?page=${pagination.current_page + 1}`}
                                            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 font-bold hover:border-orange-500 hover:text-orange-600 transition-colors"
                                        >
                                            <ChevronRight size={20} />
                                        </Link>
                                    )}
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-xl text-slate-500 font-medium">
                                {filters?.search ? `"${filters.search}" için sonuç bulunamadı.` : 'Blog yazısı bulunamadı.'}
                            </p>
                            {hasActiveFilters && (
                                <button
                                    onClick={clearFilters}
                                    className="mt-4 px-6 py-3 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700 transition-colors"
                                >
                                    Filtreleri Temizle
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {/* Popular Tags */}
            {
                tags && tags.length > 0 && (
                    <section className="py-16 px-6 bg-white">
                        <div className="max-w-7xl mx-auto">
                            <h2 className="text-3xl font-black text-slate-900 mb-8 text-center">
                                Popüler <span className="text-orange-600">Etiketler</span>
                            </h2>
                            <div className="flex flex-wrap justify-center gap-3">
                                {tags.map((tag) => (
                                    <button
                                        key={tag}
                                        onClick={() => handleTagClick(tag)}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${filters?.tag === tag
                                            ? 'bg-orange-100 text-orange-600 border border-orange-200'
                                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                            }`}
                                    >
                                        <Tag size={14} />
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </section>
                )
            }

            {/* Internal Linking: İş İlanları CTA */}
            <section className="py-16 px-6 bg-gradient-to-br from-slate-900 to-slate-800">
                <div className="max-w-4xl mx-auto text-center text-white space-y-6">
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight">
                        Saatlik İş <span className="text-orange-400">İlanlarını</span> Keşfedin
                    </h2>
                    <p className="text-slate-300 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Türkiye genelinde binlerce saatlik, part-time ve günlük iş ilanı. İstanbul, Ankara, İzmir ve daha fazlası.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-4">
                        <Link href="/ilanlar" className="px-8 py-4 bg-orange-600 text-white rounded-xl font-black text-sm hover:bg-orange-700 transition-all inline-flex items-center gap-2 shadow-lg shadow-orange-500/20">
                            Tüm İlanlar <ArrowRight size={18} />
                        </Link>
                        <Link href="/istanbul-is-ilanlari" className="px-6 py-4 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-all border border-white/10">
                            İstanbul
                        </Link>
                        <Link href="/ankara-is-ilanlari" className="px-6 py-4 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-all border border-white/10">
                            Ankara
                        </Link>
                        <Link href="/izmir-is-ilanlari" className="px-6 py-4 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-all border border-white/10">
                            İzmir
                        </Link>
                        <Link href="/bursa-is-ilanlari" className="px-6 py-4 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-all border border-white/10">
                            Bursa
                        </Link>
                    </div>
                </div>
            </section>

            <PremiumFooter />
        </div >
    );
}
