import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import SEOHead from '@/Components/SEOHead';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, ShieldCheck, CreditCard, Layout, LogIn, Briefcase, Plus, Minus, HelpCircle, MessageCircle, ArrowRight } from 'lucide-react';

const CategoryCard = ({ icon: Icon, title, desc, active, onClick }) => (
    <div
        onClick={onClick}
        className={`p-8 rounded-[40px] border transition-all cursor-pointer group
            ${active ? 'bg-white border-[#EA580C] shadow-xl shadow-orange-500/10' : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'}`}
    >
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors
            ${active ? 'bg-[#EA580C] text-white' : 'bg-orange-50 text-[#EA580C] group-hover:bg-orange-100'}`}>
            <Icon size={28} />
        </div>
        <h4 className={`text-lg font-[1000] tracking-tighter mb-2 transition-colors ${active ? 'text-[#EA580C]' : 'text-slate-900'}`}>{title}</h4>
        <p className="text-slate-500 text-[14px] font-bold leading-relaxed">{desc}</p>
    </div>
);

const AccordionItem = ({ question, answer, isOpen, onClick }) => (
    <div className={`border-b border-slate-50 last:border-0 transition-all ${isOpen ? 'bg-slate-50/50 rounded-3xl px-8' : 'px-8'}`}>
        <button
            onClick={onClick}
            className="w-full py-8 flex items-center justify-between text-left group"
        >
            <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full transition-all ${isOpen ? 'bg-[#EA580C] scale-150 shadow-[0_0_8px_rgba(234,88,12,0.4)]' : 'bg-slate-200 group-hover:bg-orange-400'}`} />
                <span className={`text-lg md:text-xl font-[1000] tracking-tighter transition-colors ${isOpen ? 'text-[#EA580C]' : 'text-slate-900 group-hover:text-[#EA580C]'}`}>
                    {question}
                </span>
            </div>
            <div className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#EA580C]' : 'text-slate-300 group-hover:text-slate-400'}`}>
                <ChevronDown size={24} />
            </div>
        </button>
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                >
                    <p className="pb-8 text-slate-500 text-lg font-medium leading-[1.8] italic opacity-85">
                        {answer}
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
);

export default function FAQ() {
    const [search, setSearch] = useState('');
    const [activeCat, setActiveCat] = useState('Genel');
    const [openIndex, setOpenIndex] = useState(0);

    const categories = [
        { id: 'Genel', title: 'Genel', desc: 'Saatlikİş hesabınızla ilgili yaygın sorular.', icon: ShieldCheck },
        { id: 'Ucret', title: 'Ücretlendirme', desc: 'Planlarımız, ödemeler ve politikalarımız hakkında detaylar.', icon: CreditCard },
        { id: 'Panel', title: 'Panel', desc: 'Profilinizi ve başvuru takibini yönetme.', icon: Layout },
        { id: 'Giris', title: 'Giriş & Kayıt', desc: 'Erişim veya ikincil doğrulama ile ilgili sorunlar.', icon: LogIn },
        { id: 'IsBul', title: 'İş Bulma', desc: 'Deneyimsiz ilk işinizi kapmak için stratejiler.', icon: Briefcase },
        { id: 'IlanVer', title: 'İlan Verme', desc: 'Boş pozisyonları verimli bir şekilde nasıl yayınlayacağınız.', icon: HelpCircle }
    ];

    const faqs = [
        { question: 'Hemen deneme yapabilir miyim?', answer: 'Evet! Seçtiğiniz planın tüm özelliklerini taahhüt vermeden önce keşfetmenizi sağlayan ücretsiz bir deneme süresi sunuyoruz. Bu sürede fonksiyonları test edebilir ve ihtiyaçlarınıza uygun olup olmadığını görebilirsiniz.' },
        { question: 'Planımı istediğim zaman yükseltebilir veya düşürebilir miyim?', answer: 'Kesinlikle. Panelinizden istediğiniz zaman plan değişikliği yapabilirsiniz. Yükseltmeler anında geçerli olurken, düşürmeler mevcut fatura döneminin sonunda aktifleşir.' },
        { question: 'Fiyatlara vergiler dahil mi?', answer: 'Vergi politikaları bölgeye göre değişebilir. Genellikle yerel vergiler, yasal uyumluluk için ödeme adımında adresinize göre hesaplanır.' },
        { question: 'Memnun kalmazsam iade alabilir miyim?', answer: 'Müşteri memnuniyeti önceliğimizdir. Ücretli bir plana geçtikten sonraki ilk 14 gün içinde hizmetimizin beklentilerinizi karşılamadığını düşünürseniz destek ekibimizle iletişime geçebilirsiniz.' },
        { question: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?', answer: 'Tüm ana kredi kartlarını, Iyzico gibi dijital ödeme ağ geçitlerini ve kurumsal hesaplar için doğrudan banka havalesini kabul ediyoruz.' },
    ];

    // FAQ Schema for SEO
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <div className="min-h-screen bg-[#FDFDFD] font-jakarta text-[#0F172A] antialiased">
            <SEOHead
                title="Sıkça Sorulan Sorular (S.S.S)"
                description="Saatlik İş platformu hakkında en çok merak edilen sorular ve cevapları. İş arama, başvuru süreci, ücretlendirme ve daha fazlası hakkında detaylı bilgi."
                canonical="/sss"
                faqSchema={faqSchema}
                keywords="sss, sıkça sorulan sorular, saatlik iş sorular, iş bulma yardım, platform kullanımı"
                breadcrumbs={[
                    { name: 'Ana Sayfa', url: '/' },
                    { name: 'S.S.S', url: '/sss' }
                ]}
            />
            <PremiumNavbar />

            {/* --- HERO & SEARCH --- */}
            <header className="pt-48 pb-12 px-6 text-center">
                <div className="max-w-4xl mx-auto space-y-10">
                    <div className="space-y-4">
                        <h1 className="text-6xl md:text-8xl font-[1000] tracking-tighter leading-[0.9]">
                            Size nasıl <br /> <span className="text-[#EA580C]">yardımcı olabiliriz?</span>
                        </h1>
                        <p className="text-xl text-slate-400 font-bold tracking-tight italic">Yardım etmek için buradayız</p>
                    </div>

                    <div className="relative max-w-3xl mx-auto">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Sorunuzu arayın..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full h-16 pl-16 pr-6 rounded-2xl border border-slate-200 focus:border-[#EA580C] focus:ring-0 text-lg font-bold placeholder:text-slate-300 transition-all shadow-sm"
                        />
                    </div>
                </div>
            </header>

            {/* --- CATEGORY CARDS --- */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((cat) => (
                        <CategoryCard
                            key={cat.id}
                            {...cat}
                            active={activeCat === cat.id}
                            onClick={() => setActiveCat(cat.id)}
                            icon={cat.id === 'IlanVer' ? HelpCircle : cat.icon}
                        />
                    ))}
                </div>
            </section>

            {/* --- ACCORDION SECTION --- */}
            <section className="py-32 px-6 max-w-5xl mx-auto bg-white rounded-[64px] border border-slate-100 shadow-sm mb-32 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-40 bg-orange-600/5 blur-[120px] rounded-full -mr-20 -mt-20" />

                <div className="text-center space-y-4 mb-20 relative z-10">
                    <h2 className="text-4xl md:text-6xl font-[1000] tracking-tighter">İhtiyacınız Olan <span className="text-[#EA580C]">Tüm Cevaplar</span></h2>
                    <p className="text-slate-400 font-bold uppercase text-[11px] tracking-widest italic opacity-70">S.S.S – Platformumuz hakkında en yaygın sorular</p>
                </div>

                <div className="space-y-2 relative z-10">
                    {faqs.map((faq, i) => (
                        <AccordionItem
                            key={i}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === i}
                            onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                        />
                    ))}
                </div>
            </section>

            {/* --- CTA SECTION --- */}
            <section className="max-w-6xl mx-auto px-6 mb-32">
                <div className="bg-orange-50/50 border border-orange-100 rounded-[48px] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left group">
                    <div className="flex items-center gap-8">
                        <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-xl">
                            <img src="https://i.pravatar.cc/150?u=support" alt="support" className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-2xl font-[1000] tracking-tighter">Hala sorularınız mı var?</h3>
                            <p className="text-slate-500 font-bold italic">Aradığınız cevabı bulamadınız mı? Lütfen güler yüzlü ekibimizle sohbet edin.</p>
                        </div>
                    </div>
                    <Link href="/iletisim" className="px-12 h-16 bg-[#EA580C] text-white rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-orange-500/20 hover:bg-orange-600 transition-all flex items-center gap-3 active:scale-95 group-hover:scale-[1.02]">
                        İletişime Geç <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            <PremiumFooter />
        </div>
    );
}
