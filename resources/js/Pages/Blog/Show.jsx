import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { motion } from 'framer-motion';
import SEOHead from '@/Components/SEOHead';
import OptimizedImage from '@/Components/OptimizedImage';
import DOMPurify from 'dompurify';
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Link as LinkIcon, ArrowRight, Search, Clock, Bookmark, Send, Instagram, Mail, Eye } from 'lucide-react';
import { slugify } from '@/lib/utils';

const SidebarWidget = ({ title, children }) => (
    <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.02)] space-y-6">
        <h3 className="text-xl font-black tracking-tighter flex items-center justify-between">
            {title}
            <div className="w-8 h-1 bg-[#EA580C] rounded-full" />
        </h3>
        {children}
    </div>
);

export default function Show({ post, relatedPosts = [] }) {
    const [copyFeedback, setCopyFeedback] = React.useState(false);
    // Fallback for missing images/data
    const authorImage = post.author_image || `https://ui-avatars.com/api/?name=${encodeURIComponent(post.author || 'Yazar')}&background=EA580C&color=fff`;

    // Improved Image handling: check if it's a valid string and not empty
    const postImage = (post.image && post.image.trim() !== '')
        ? post.image
        : 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80&auto=format&fit=crop';

    const formattedDate = post.published_at_formatted || new Date(post.published_at || post.created_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

    // Reading time calculation if not provided
    const readingTime = post.reading_time || '5 dk';

    // JSON-LD Schema for SEO
    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.excerpt || post.seo_description,
        "image": postImage.startsWith('http') ? postImage : `https://saatlikis.tr${postImage}`,
        "datePublished": post.published_at || post.created_at,
        "dateModified": post.updated_at,
        "author": {
            "@type": "Person",
            "name": post.author || 'Saatlik İş Editör'
        },
        "publisher": {
            "@type": "Organization",
            "name": "Saatlik İş",
            "logo": {
                "@type": "ImageObject",
                "url": "https://saatlikis.tr/images/logo.png"
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://saatlikis.tr/blog/${post.slug}`
        },
        "keywords": post.meta_keywords ? post.meta_keywords.join(', ') : (post.tags ? post.tags.join(', ') : ''),
        "articleSection": post.category,
        "wordCount": post.content ? post.content.replace(/<[^>]*>/g, '').split(/\s+/).length : 0
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Ana Sayfa",
                "item": "https://saatlikis.tr"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Blog",
                "item": "https://saatlikis.tr/blog"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": post.title,
                "item": `https://saatlikis.tr/blog/${post.slug}`
            }
        ]
    };

    const { data, setData, post: submitPost, processing, errors, wasSuccessful, reset } = useForm({
        email: '',
    });

    const handleSubscribe = (e) => {
        e.preventDefault();
        submitPost(route('newsletter.subscribe'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <div className="min-h-screen bg-[#FDFDFD] font-jakarta text-[#0F172A] antialiased">
            <SEOHead
                title={`${post.seo_title || post.title} | Saatlik İş Blog`}
                description={post.seo_description || post.excerpt || `${post.title} hakkında kapsamlı rehber. Saatlik iş ve kariyer dünyasından güncel bilgiler.`}
                ogType="article"
                ogImage={postImage.startsWith('http') ? postImage : `https://saatlikis.tr${postImage}`}
                canonical={`/blog/${post.slug}`}
                keywords={post.meta_keywords?.join(', ') || `${post.title}, saatlik iş, kariyer, part time iş, iş arama`}
                publishedTime={post.published_at || post.created_at}
                modifiedTime={post.updated_at}
                author={post.author}
                article={{
                    title: post.title,
                    excerpt: post.excerpt,
                    image: postImage,
                    published_at: post.published_at || post.created_at,
                    updated_at: post.updated_at,
                    author: post.author
                }}
                breadcrumbs={[
                    { name: 'Ana Sayfa', url: '/' },
                    { name: 'Blog', url: '/blog' },
                    { name: post.title, url: `/blog/${post.slug}` }
                ]}
            />

            {/* JSON-LD Structured Data */}
            <Head>
                <script type="application/ld+json">
                    {JSON.stringify(articleSchema)}
                </script>
                <script type="application/ld+json">
                    {JSON.stringify(breadcrumbSchema)}
                </script>
                {post.meta_keywords && post.meta_keywords.length > 0 && (
                    <meta name="keywords" content={post.meta_keywords.join(', ')} />
                )}
            </Head>

            <PremiumNavbar />

            <main className="pt-40 md:pt-48 pb-24 px-6 max-w-7xl mx-auto">
                <div className="mb-12">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 group text-slate-400 hover:text-orange-600 font-bold transition-colors"
                    >
                        <div className="w-10 h-10 rounded-full bg-white border border-slate-100 flex items-center justify-center group-hover:bg-orange-600 group-hover:border-orange-600 group-hover:text-white transition-all">
                            <ArrowLeft size={18} />
                        </div>
                        <span>Blog'a Dön</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <article className="lg:col-span-8 space-y-12">
                        <div className="space-y-6">
                            <div className="flex items-center gap-3">
                                <span className="px-4 py-1.5 bg-orange-50 text-orange-600 text-[11px] font-black uppercase tracking-widest rounded-full border border-orange-100">
                                    {post.category || 'Genel'}
                                </span>
                                <span className="text-slate-300">•</span>
                                <span className="text-slate-400 text-[11px] font-black uppercase tracking-widest flex items-center gap-1.5">
                                    <Clock size={14} /> {readingTime} okuma
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-[1000] tracking-tighter leading-[1.05] text-slate-900">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-6 py-8 border-y border-slate-100 text-[12px] font-black text-slate-400 uppercase tracking-widest">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                                        <OptimizedImage src={authorImage} className="w-full h-full object-cover" alt={post.author || 'Yazar'} width={48} height={48} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-slate-300 uppercase">Yazar</span>
                                        <span className="text-slate-900 font-black tracking-tight leading-none mt-1">{post.author || 'Saatlik İş Editör'}</span>
                                    </div>
                                </div>
                                <div className="hidden sm:block h-8 w-px bg-slate-100" />
                                <div className="flex items-center gap-2">
                                    <Calendar size={18} className="text-[#EA580C]" /> {formattedDate}
                                </div>
                                {post.views > 0 && (
                                    <>
                                        <div className="hidden sm:block h-8 w-px bg-slate-100" />
                                        <div className="flex items-center gap-2">
                                            <Eye size={18} className="text-[#EA580C]" /> {post.views.toLocaleString('tr-TR')} görüntülenme
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 relative group aspect-video">
                            <OptimizedImage
                                src={postImage}
                                alt={post.title}
                                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                                onError={(e) => {
                                    e.target.src = 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80&auto=format&fit=crop';
                                }}
                                priority={true}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>

                        <div
                            className="prose prose-lg prose-slate max-w-none 
                                prose-p:text-slate-600 prose-p:leading-[1.9] prose-p:font-medium prose-p:text-[17px]
                                prose-headings:font-black prose-headings:tracking-tighter prose-headings:text-slate-900
                                prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
                                prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4
                                prose-strong:text-slate-900 prose-strong:font-black
                                prose-blockquote:border-l-4 prose-blockquote:border-[#EA580C] prose-blockquote:bg-orange-50/50 prose-blockquote:px-8 prose-blockquote:py-6 prose-blockquote:rounded-r-[2rem] prose-blockquote:italic prose-blockquote:text-slate-700
                                prose-img:rounded-[2rem] prose-img:shadow-xl prose-img:my-10
                                prose-ul:list-disc prose-ul:pl-6
                                prose-li:text-slate-600 prose-li:font-medium prose-li:mb-2
                                prose-a:text-orange-600 prose-a:no-underline hover:prose-a:underline font-jakarta"
                            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content, { ADD_TAGS: ['iframe'], ADD_ATTR: ['allow', 'allowfullscreen', 'frameborder', 'scrolling', 'target'] }) }}
                        />

                        {post.tags && Array.isArray(post.tags) && post.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-8 border-t border-slate-50">
                                {post.tags.map((tag) => (
                                    <Link
                                        key={tag}
                                        href={`/blog/etiket/${slugify(tag)}`}
                                        className="px-5 py-2 rounded-xl bg-slate-50 text-slate-500 text-xs font-bold border border-slate-100 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-100 transition-all"
                                    >
                                        #{tag}
                                    </Link>
                                ))}
                            </div>
                        )}

                        {/* Internal Linking: İş İlanları CTA */}
                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] p-8 md:p-10 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 blur-[80px] rounded-full" />
                            <div className="relative z-10 space-y-4">
                                <h3 className="text-2xl font-black tracking-tight">Saatlik İş Arıyorsanız</h3>
                                <p className="text-slate-300 font-medium leading-relaxed">
                                    Türkiye genelinde binlerce saatlik, part-time ve günlük iş ilanı sizi bekliyor. Hemen başvurun, bugün işe başlayın.
                                </p>
                                <div className="flex flex-wrap gap-3 pt-2">
                                    <Link href="/ilanlar" className="px-6 py-3 bg-orange-600 text-white rounded-xl font-black text-sm hover:bg-orange-700 transition-all inline-flex items-center gap-2">
                                        İş İlanlarını Gör <ArrowRight size={16} />
                                    </Link>
                                    <Link href="/istanbul-is-ilanlari" className="px-6 py-3 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-all">
                                        İstanbul İlanları
                                    </Link>
                                    <Link href="/ankara-is-ilanlari" className="px-6 py-3 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-all">
                                        Ankara İlanları
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-6 py-10 px-8 bg-slate-50 rounded-[2.5rem] mt-20 border border-slate-100">
                            <div className="flex-1 text-center sm:text-left">
                                <h4 className="font-black text-slate-900 text-lg tracking-tight">Bu yazıyı beğendiniz mi?</h4>
                                <p className="text-slate-500 font-medium text-sm">Arkadaşlarınızla paylaşarak bize destek olabilirsiniz.</p>
                            </div>
                            <div className="flex gap-3">
                                <a
                                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://saatlikis.tr/blog/' + post.slug)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook'ta paylaş"
                                    className="w-12 h-12 flex items-center justify-center bg-white text-slate-600 rounded-2xl shadow-sm border border-slate-100 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                                >
                                    <Facebook size={20} />
                                </a>
                                <a
                                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent('https://saatlikis.tr/blog/' + post.slug)}&text=${encodeURIComponent(post.title)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Twitter'da paylaş"
                                    className="w-12 h-12 flex items-center justify-center bg-white text-slate-600 rounded-2xl shadow-sm border border-slate-100 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all"
                                >
                                    <Twitter size={20} />
                                </a>
                                <a
                                    href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent('https://saatlikis.tr/blog/' + post.slug)}`}
                                    aria-label="E-posta ile paylaş"
                                    className="w-12 h-12 flex items-center justify-center bg-white text-slate-600 rounded-2xl shadow-sm border border-slate-100 hover:bg-gradient-to-tr hover:from-orange-500 hover:to-purple-600 hover:text-white transition-all"
                                >
                                    <Mail size={20} />
                                </a>
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(window.location.href);
                                        setCopyFeedback(true);
                                        setTimeout(() => setCopyFeedback(false), 2000);
                                    }}
                                    aria-label="Linki kopyala"
                                    className="w-12 h-12 flex items-center justify-center bg-white text-slate-600 rounded-2xl shadow-sm border border-slate-100 hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all relative"
                                >
                                    <LinkIcon size={20} />
                                    {copyFeedback && (
                                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap">
                                            Kopyalandı
                                        </span>
                                    )}
                                </button>
                            </div>
                        </div>
                    </article>

                    {/* --- SIDEBAR --- */}
                    <aside className="lg:col-span-4 space-y-10">
                        <SidebarWidget title="Hızlı Arama">
                            <form action="/blog" method="GET" className="relative group">
                                <label htmlFor="blog-search" className="sr-only">Blog'da ara</label>
                                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#EA580C] transition-colors" size={20} />
                                <input
                                    id="blog-search"
                                    type="text"
                                    name="search"
                                    placeholder="Makale ara..."
                                    className="w-full h-14 pl-14 pr-6 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-100 focus:ring-2 focus:ring-[#EA580C] font-bold text-sm transition-all outline-none"
                                />
                            </form>
                        </SidebarWidget>

                        <SidebarWidget title="Öne Çıkanlar">
                            <div className="space-y-6">
                                {relatedPosts && relatedPosts.length > 0 ? relatedPosts.map((rPost) => (
                                    <Link key={rPost.id} href={`/blog/${rPost.slug}`} className="flex gap-4 group">
                                        <div className="w-24 h-20 rounded-2xl overflow-hidden shrink-0 border border-slate-100 shadow-sm relative">
                                            <img src={rPost.image || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=200&q=80'} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={rPost.title} />
                                        </div>
                                        <div className="flex-1 space-y-1.5 py-1">
                                            <div className="text-[10px] font-black text-orange-600 uppercase tracking-widest">{rPost.category}</div>
                                            <h4 className="text-[14px] font-black text-[#0F172A] leading-tight line-clamp-2 group-hover:text-[#EA580C] transition-colors tracking-tight">
                                                {rPost.title}
                                            </h4>
                                        </div>
                                    </Link>
                                )) : (
                                    <div className="text-slate-400 text-sm font-medium italic">Benzer yazı bulunamadı.</div>
                                )}
                            </div>
                        </SidebarWidget>


                    </aside>
                </div>
            </main>

            <PremiumFooter />
        </div>
    );
}
