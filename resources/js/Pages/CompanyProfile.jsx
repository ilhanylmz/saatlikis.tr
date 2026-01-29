import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Users, Mail, Phone, Globe, Bookmark, Share2, ChevronRight, Star, Heart, CheckCircle, Briefcase, Info, LayoutGrid } from 'lucide-react';

const TabButton = ({ label, icon: Icon, active, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-3 px-8 py-4 text-[13px] font-black uppercase tracking-widest border-b-2 transition-all
            ${active ? 'border-[#EA580C] text-[#EA580C] bg-orange-50/50' : 'border-transparent text-slate-400 hover:text-slate-900 hover:bg-slate-50'}`}
    >
        <Icon size={18} /> {label}
    </button>
);

const PersonCard = ({ name, role, avatar }) => (
    <div className="bg-white border border-slate-100 rounded-[32px] p-6 text-center group hover:shadow-xl hover:shadow-slate-500/5 transition-all">
        <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-4 border-slate-50 shadow-sm">
            <img src={avatar} alt={name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
        </div>
        <h4 className="text-[15px] font-black text-[#0F172A]">{name}</h4>
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">{role}</div>
        <div className="flex justify-center gap-3">
            <button className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-orange-50 hover:text-[#EA580C] transition-all"><Share2 size={12} /></button>
            <button className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-orange-50 hover:text-[#EA580C] transition-all"><Mail size={12} /></button>
        </div>
    </div>
);

const ReviewCard = ({ user, role, content, rating, avatar }) => (
    <div className="bg-white border border-slate-100 rounded-[32px] p-8 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-50 shadow-sm">
                    <img src={avatar} alt={user} className="w-full h-full object-cover" />
                </div>
                <div>
                    <h4 className="text-[14px] font-black text-[#0F172A]">{user}</h4>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{role}</p>
                </div>
            </div>
            <div className="flex items-center gap-1 text-orange-400">
                <Star size={14} fill="currentColor" />
                <span className="text-[13px] font-black">{rating}</span>
            </div>
        </div>
        <p className="text-slate-500 text-[14px] font-medium leading-relaxed italic opacity-80">
            "{content}"
        </p>
    </div>
);

export default function CompanyProfile() {
    const [activeTab, setActiveTab] = useState('About');

    // Mock company data based on reference
    const company = {
        name: "Trendyol",
        short_name: "Trendyol",
        logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Trendyol_logo.svg",
        banner: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1600",
        location: "İstanbul, Türkiye",
        size: "5000+",
        email: "ik@trendyol.com",
        phone: "0216 706 05 60",
        website: "trendyol.com",
        description: "Türkiye'nin en büyük e-ticaret platformlarından biri olan Trendyol, her gün milyonlarca müşteriye hizmet vererek alışveriş deneyimini dijitalleştiriyor. Yenilikçi bakış açısı ve teknolojik altyapısıyla Türkiye'nin teknoloji ekosistemine yön veriyoruz."
    };

    const team = [
        { name: 'Caner Türkmen', role: 'Ürün Analisti', avatar: 'https://i.pravatar.cc/150?u=1' },
        { name: 'Selin Yılmaz', role: 'Veri Analisti Lideri', avatar: 'https://i.pravatar.cc/150?u=2' },
        { name: 'Oğuzhan Kaya', role: 'Kıdemli Tasarımcı', avatar: 'https://i.pravatar.cc/150?u=3' },
        { name: 'Ayşe Demir', role: 'Ürün Müdürü', avatar: 'https://i.pravatar.cc/150?u=4' },
        { name: 'Mehmet Öz', role: 'Mühendislik Lideri', avatar: 'https://i.pravatar.cc/150?u=5' },
    ];

    const reviews = [
        { user: 'Ahmet Aksoy', role: 'İş Arayan', rating: 4.5, content: 'Trendyol\'a başvururken sadece bir şans diliyordum. Ancak deneyimlediğim süreç, saygılı ve vizyoner bir işe alım sürecinin nasıl olması gerektiğine dair bir ders niteliğindeydi.', avatar: 'https://i.pravatar.cc/150?u=6' },
        { user: 'Zeynep Kaya', role: 'İş Arayan', rating: 4.5, content: 'İletişim ve şeffaflık konularında gerçekten fark yaratıyorlar. Sürecin her adımında nerede olduğumu ve beklentilerin neler olduğunu biliyordum.', avatar: 'https://i.pravatar.cc/150?u=7' },
        { user: 'Mustafa Demir', role: 'İş Arayan', rating: 4.5, content: 'En iyi şirketlerin, katılmadan önce bile sizi değerli hissettiren şirketler olduğuna inanmışımdır. Trendyol deneyimim tam olarak böyleydi.', avatar: 'https://i.pravatar.cc/150?u=8' },
    ];

    return (
        <div className="min-h-screen bg-[#FDFDFD] font-jakarta text-[#0F172A] antialiased">
            <Head title={`${company.name} - Şirket Profili`} />
            <PremiumNavbar />

            {/* --- HERO BANNER & HEADER --- */}
            <header className="pt-24 relative">
                <div className="h-80 w-full overflow-hidden relative">
                    <img src={company.banner} className="w-full h-full object-cover blur-[2px] opacity-20" alt="banner" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#FDFDFD] to-transparent" />
                </div>

                <div className="max-w-6xl mx-auto px-6 -mt-24 relative z-10">
                    <div className="bg-white rounded-[48px] p-10 border border-slate-100 shadow-xl shadow-slate-900/5 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-32 bg-orange-600/5 blur-[80px] rounded-full -mr-16 -mt-16" />

                        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 relative z-10">
                            {/* Logo */}
                            <div className="w-32 h-32 rounded-[40px] bg-white border border-slate-100 shadow-sm flex items-center justify-center p-6 shrink-0 group-hover:shadow-md transition-all">
                                <img src={company.logo} alt={company.name} className="w-full h-full object-contain" />
                            </div>

                            <div className="flex-1 space-y-6 text-center lg:text-left">
                                <div className="space-y-2">
                                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                                        <h1 className="text-4xl font-[1000] tracking-tighter">{company.name}</h1>
                                        <div className="w-5 h-5 bg-[#EA580C] text-white rounded-full flex items-center justify-center">
                                            <CheckCircle size={12} fill="currentColor" />
                                        </div>
                                    </div>
                                    <a href="#" className="text-[#EA580C] font-bold text-sm tracking-tight flex items-center justify-center lg:justify-start gap-1.5 hover:underline">
                                        <Globe size={14} /> {company.website}
                                    </a>
                                </div>

                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-6 border-t border-slate-50">
                                    <div>
                                        <div className="text-[11px] font-black text-slate-300 uppercase tracking-widest mb-1">Konum</div>
                                        <div className="text-sm font-[1000] tracking-tight">{company.location}</div>
                                    </div>
                                    <div className="lg:border-l lg:pl-8 border-slate-50">
                                        <div className="text-[11px] font-black text-slate-300 uppercase tracking-widest mb-1">Şirket Büyüklüğü</div>
                                        <div className="text-sm font-[1000] tracking-tight">{company.size}</div>
                                    </div>
                                    <div className="lg:border-l lg:pl-8 border-slate-50">
                                        <div className="text-[11px] font-black text-slate-300 uppercase tracking-widest mb-1">Email</div>
                                        <div className="text-sm font-[1000] tracking-tight">{company.email}</div>
                                    </div>
                                    <div className="lg:border-l lg:pl-8 border-slate-50">
                                        <div className="text-[11px] font-black text-slate-300 uppercase tracking-widest mb-1">Telefon</div>
                                        <div className="text-sm font-[1000] tracking-tight">{company.phone}</div>
                                    </div>
                                </div>
                            </div>

                            {/* CTAs */}
                            <div className="flex items-center gap-3 shrink-0">
                                <button className="px-10 h-14 bg-[#EA580C] text-white rounded-[18px] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-orange-500/20 hover:bg-orange-600 transition-all active:scale-95">Takip Et</button>
                                <button className="p-4 bg-slate-50 text-slate-400 rounded-[18px] border border-slate-100 hover:bg-orange-50 hover:text-[#EA580C] transition-all"><Bookmark size={20} /></button>
                                <button className="p-4 bg-slate-50 text-slate-400 rounded-[18px] border border-slate-100 hover:bg-orange-50 hover:text-[#EA580C] transition-all"><Share2 size={20} /></button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* --- TAB NAVIGATION --- */}
            <nav className="max-w-6xl mx-auto px-6 mt-16 border-b border-slate-100 flex flex-wrap gap-2">
                <TabButton label="Şirket Hakkında" icon={Info} active={activeTab === 'About'} onClick={() => setActiveTab('About')} />
                <TabButton label="Ekibimiz" icon={Users} active={activeTab === 'People'} onClick={() => setActiveTab('People')} />
                <TabButton label="Genel Bakış" icon={LayoutGrid} active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
                <TabButton label="İlanlar" icon={Briefcase} active={activeTab === 'Jobs'} onClick={() => setActiveTab('Jobs')} />
            </nav>

            {/* --- TAB CONTENT --- */}
            <main className="max-w-6xl mx-auto px-6 py-16">
                <AnimatePresence mode="wait">
                    {activeTab === 'About' && (
                        <motion.div
                            key="about" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                            className="space-y-12"
                        >
                            <div className="space-y-6">
                                <h2 className="text-3xl font-[1000] tracking-tighter">Şirket Bilgileri</h2>
                                <p className="text-slate-500 text-lg font-medium leading-[1.8] italic opacity-85">{company.description}</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[200px]">
                                <div className="md:col-span-1 md:row-span-1 rounded-[32px] overflow-hidden border border-slate-100 shadow-sm">
                                    <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
                                </div>
                                <div className="md:col-span-2 md:row-span-2 rounded-[32px] overflow-hidden border border-slate-100 shadow-sm">
                                    <img src="https://images.unsplash.com/photo-1542362567-b055002b91f4?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
                                </div>
                                <div className="md:col-span-1 md:row-span-1 rounded-[32px] overflow-hidden border border-slate-100 shadow-sm">
                                    <img src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
                                </div>
                                <div className="md:col-span-1 md:row-span-1 rounded-[32px] overflow-hidden border border-slate-100 shadow-sm">
                                    <img src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'People' && (
                        <motion.div
                            key="people" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                            className="space-y-12"
                        >
                            <div className="space-y-4">
                                <h2 className="text-3xl font-[1000] tracking-tighter">{company.name} Ekibi</h2>
                                <p className="text-slate-400 font-medium">E-ticaretin geleceğini şekillendiren yetenekli ekibimizle tanışın.</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                                {team.map((person, i) => (
                                    <PersonCard key={i} {...person} />
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'Overview' && (
                        <motion.div
                            key="overview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                            className="space-y-12"
                        >
                            <div className="space-y-4">
                                <h2 className="text-3xl font-[1000] tracking-tighter">İnsanlar bizim için ne diyor?</h2>
                                <p className="text-slate-400 font-medium tracking-tight">Adaylarımızdan ve çalışanlarımızdan gerçek hikayeler.</p>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                {reviews.map((rev, i) => (
                                    <ReviewCard key={i} {...rev} />
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'Jobs' && (
                        <motion.div
                            key="jobs" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                            className="space-y-12"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-3xl font-[1000] tracking-tighter">{company.name} İlanları</h2>
                                <button className="text-[#EA580C] font-black text-[12px] uppercase tracking-widest flex items-center gap-1 hover:underline">
                                    Tümünü Gör <ChevronRight size={16} />
                                </button>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {[1, 2, 3, 4, 5, 6].map(i => (
                                    <Link key={i} href="#" className="group bg-white border border-slate-100 rounded-[32px] p-8 shadow-sm hover:shadow-xl hover:shadow-slate-500/5 transition-all">
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center p-2 border border-slate-50 group-hover:bg-white group-hover:border-slate-100 transition-all">
                                                <img src={company.logo} className="w-full h-full object-contain" />
                                            </div>
                                            <div>
                                                <h4 className="text-md font-[1000] tracking-tighter leading-tight group-hover:text-[#EA580C] transition-colors">QA Mühendisi</h4>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="px-2 py-0.5 bg-orange-50 text-[#EA580C] text-[10px] font-black uppercase rounded-md">Saatlik</span>
                                                    <span className="text-[10px] font-bold text-slate-400">İstanbul</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                                            <div className="text-[14px] font-[1000] text-[#EA580C]">250 ₺ <span className="text-slate-400 text-[10px] font-bold uppercase">/ Saat</span></div>
                                            <div className="text-[10px] font-bold text-slate-300">1 saat önce</div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            <PremiumFooter />
        </div>
    );
}
