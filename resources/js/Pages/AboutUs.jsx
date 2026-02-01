import React, { useRef, useEffect } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import SEOHead from '@/Components/SEOHead';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Target, TrendingUp, Award, Compass, ArrowRight, Zap, CheckCircle, Star, Rocket, Sparkles, BookOpen, User, Briefcase, Map, Users, LayoutGrid, Heart, ShieldCheck, ZapIcon, Smile, Trophy, Target as TargetIcon, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const NavTab = ({ label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all whitespace-nowrap
            ${active ? 'bg-[#EA580C] text-white shadow-xl shadow-orange-500/20' : 'text-slate-400 hover:text-slate-900 hover:bg-slate-50'}`}
    >
        {label}
    </button>
);

const FeatureCard = ({ icon: Icon, title, desc }) => (
    <div className="p-8 bg-white border border-slate-100 rounded-[32px] shadow-sm hover:shadow-2xl hover:shadow-orange-500/5 transition-all group">
        <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-[#EA580C] mb-8 group-hover:scale-110 transition-transform">
            <Icon size={28} />
        </div>
        <h4 className="text-xl font-[1000] tracking-tighter mb-3">{title}</h4>
        <p className="text-slate-500 text-[15px] font-bold leading-relaxed">{desc}</p>
    </div>
);

const StatItem = ({ label, value, icon: Icon }) => (
    <div className="flex items-center gap-6 p-8 bg-white border border-slate-100 rounded-[32px] shadow-sm hover:shadow-xl transition-all">
        <div className="w-14 h-14 rounded-2xl bg-[#EA580C] text-white flex items-center justify-center shadow-lg shadow-orange-500/20">
            <Icon size={28} />
        </div>
        <div>
            <div className="text-3xl font-[1000] tracking-tighter text-slate-900">{value}</div>
            <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{label}</div>
        </div>
    </div>
);

const TeamCard = ({ name, role, avatar }) => (
    <div className="bg-white border border-slate-100 rounded-[32px] p-8 text-center group hover:shadow-xl hover:shadow-orange-500/5 transition-all">
        <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 border-4 border-slate-50 shadow-sm relative p-1 bg-white">
            <img src={avatar} alt={name} className="w-full h-full rounded-full object-cover transition-transform group-hover:scale-110" />
            <div className="absolute inset-0 bg-orange-600/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />
        </div>
        <h4 className="text-[16px] font-[1000] text-[#0F172A] mb-1">{name}</h4>
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{role}</div>
    </div>
);

export default function AboutUs() {
    const { settings = {} } = usePage().props;
    const siteName = settings.site_name || 'Saatlikİş';
    const scrollRef = useRef(null);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const sections = [
        { id: 'about', label: 'Hakkımızda' },
        { id: 'mission', label: 'Misyonumuz' },
        { id: 'who', label: 'Biz Kimiz' },
        { id: 'why', label: 'Neden Biz?' },
        { id: 'testimonials', label: 'Yorumlar' },
        { id: 'team', label: 'Ekibimiz' }
    ];

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 150;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    const fadeIn = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    };

    return (
        <div className="bg-[#FAFAFA] font-jakarta text-[#0F172A] antialiased min-h-screen">
            <SEOHead
                title="Hakkımızda"
                description="Saatlik İş, Türkiye'nin en dinamik part-time ve saatlik iş platformu. Yetenekli profesyonelleri en iyi kariyer fırsatlarıyla buluşturuyoruz. Misyonumuz, vizyonumuz ve ekibimiz hakkında bilgi edinin."
                canonical="/hakkimizda"
                keywords="hakkımızda, saatlik iş platformu, part time iş, kariyer fırsatları, iş bulma, işe alım, ekibimiz, misyonumuz"
                breadcrumbs={[
                    { name: 'Ana Sayfa', url: '/' },
                    { name: 'Hakkımızda', url: '/hakkimizda' }
                ]}
            />
            <PremiumNavbar />

            {/* Reading Progress Bar */}
            <motion.div className="fixed top-0 left-0 right-0 h-1 bg-[#EA580C] origin-left z-[101]" style={{ scaleX }} />

            {/* --- TOP STICKY NAV --- */}
            <nav className="sticky top-24 z-[100] max-w-fit mx-auto mt-8 mb-12 flex items-center gap-1 p-1.5 bg-white/80 backdrop-blur-xl border border-slate-200/50 rounded-full shadow-xl shadow-slate-200/20">
                {sections.map((section) => (
                    <NavTab
                        key={section.id}
                        label={section.label}
                        onClick={() => scrollToSection(section.id)}
                    />
                ))}
            </nav>

            <main className="max-w-7xl mx-auto px-6 flex flex-col gap-32 pb-48">
                {/* --- HAKKIMIZDA SECTION --- */}
                <motion.section id="about" {...fadeIn} className="scroll-mt-48 pt-10 relative">
                    <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                        <div className="space-y-10">
                            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-orange-50 text-[#EA580C] text-[11px] font-black uppercase tracking-widest border border-orange-100/50">
                                <Sparkles size={16} /> {siteName} Yolculuğu
                            </div>
                            <h2 className="text-7xl md:text-9xl font-[1000] tracking-tighter leading-[0.85]">
                                Hakkımız <br />
                                <span className="text-[#EA580C]">da.</span>
                            </h2>
                            <p className="text-2xl text-slate-500 font-bold leading-relaxed italic opacity-80 border-l-4 border-orange-100 pl-8">
                                {siteName}'te yetenekli profesyonelleri en iyi kariyer fırsatlarıyla buluşturuyoruz. 2025'ten beri misyonumuz, işverenlerin ve adayların benzersiz ihtiyaçlarına uygun özel işe alım çözümleri sunmaktır.
                            </p>
                        </div>
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-gradient-to-tr from-orange-500/10 to-transparent blur-2xl rounded-[64px] transition-all group-hover:bg-orange-500/20" />
                            <div className="relative rounded-[56px] overflow-hidden border border-slate-200 shadow-2xl aspect-[4/3]">
                                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Office travel" />
                                <div className="absolute top-8 right-8 p-10 bg-white/95 backdrop-blur-md rounded-[40px] shadow-2xl border border-slate-100 text-center">
                                    <div className="text-5xl font-[1000] text-[#EA580C] tracking-tighter">5000+</div>
                                    <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] font-jakarta">MUTLU KULLANICI</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* --- MİSYONUMUZ SECTION --- */}
                <motion.section id="mission" {...fadeIn} className="scroll-mt-48 relative">
                    <div className="bg-white border border-slate-100 rounded-[64px] p-12 lg:p-24 overflow-hidden relative group shadow-sm hover:shadow-xl transition-all duration-500">
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-50/30 -skew-x-12 translate-x-1/2 group-hover:bg-orange-50/50 transition-colors" />
                        <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
                            <div className="space-y-10">
                                <div className="text-[#EA580C] text-[12px] font-black uppercase tracking-[0.4em] font-jakarta">MİSYONUMUZ</div>
                                <h2 className="text-5xl md:text-7xl font-[1000] tracking-tighter leading-[1.1]">
                                    İnsanların <span className="text-[#EA580C]">mükemmel işi bulmasına</span> yardımcı oluyoruz.
                                </h2>
                                <p className="text-xl text-slate-500 font-bold leading-relaxed italic opacity-70">
                                    Seçkin iş fırsatlarını yetenekli adaylarla buluşturarak Türkiye'nin en dinamik saatlik iş platformu olmayı hedefliyoruz.
                                </p>
                                <div className="flex items-center gap-12 pt-6">
                                    <div className="space-y-2">
                                        <div className="text-4xl font-[1000] text-[#EA580C]">24/7</div>
                                        <div className="text-[10px] font-black text-slate-400 uppercase">Destek</div>
                                    </div>
                                    <div className="w-px h-12 bg-slate-100" />
                                    <div className="space-y-2">
                                        <div className="text-4xl font-[1000] text-[#EA580C]">%100</div>
                                        <div className="text-[10px] font-black text-slate-400 uppercase">Güven</div>
                                    </div>
                                </div>
                            </div>
                            <div className="relative flex justify-center">
                                <div className="absolute inset-0 bg-orange-100/20 blur-3xl rounded-full scale-150" />
                                <img src="https://cdni.iconscout.com/illustration/premium/thumb/recruitment-agency-finding-candidates-2733051-2275468.png" className="w-full max-w-lg object-contain relative z-10 transition-transform duration-500 group-hover:-translate-y-4" alt="mission illustration" />
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* --- BİZ KİMİZ SECTION --- */}
                <motion.section id="who" {...fadeIn} className="scroll-mt-48 relative">
                    <div className="flex flex-col gap-20">
                        <div className="flex flex-col lg:flex-row gap-20 items-end justify-between">
                            <div className="max-w-3xl space-y-10">
                                <div className="text-[#EA580C] text-[12px] font-black uppercase tracking-[0.4em] font-jakarta">BİZ KİMİZ</div>
                                <h2 className="text-6xl md:text-8xl font-[1000] tracking-tighter leading-none">
                                    Yüksek yetenekli bir <span className="text-[#EA580C]">profesyonel ekibiz.</span>
                                </h2>
                                <p className="text-xl text-slate-500 font-bold opacity-70 leading-relaxed italic border-l-4 border-orange-500/20 pl-8">
                                    Sektördeki tecrübemiz ve teknolojik altyapımızla iş arama ve işe alım süreçlerini her iki taraf için de kolaylaştırıyoruz.
                                </p>
                            </div>
                            <div className="w-full lg:w-[450px] space-y-6">
                                <StatItem icon={Briefcase} value="175.324" label="Aktif İş" />
                                <StatItem icon={Users} value="97.354" label="Şirket" />
                                <StatItem icon={User} value="3.847.154" label="Aday" />
                            </div>
                        </div>

                        {/* 5-Image Collage - Robust Layout */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto">
                            <div className="md:col-span-4 h-full min-h-[400px]">
                                <div className="rounded-[44px] overflow-hidden border border-slate-100 shadow-xl h-full group aspect-[3/4] md:aspect-auto">
                                    <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                </div>
                            </div>
                            <div className="md:col-span-8 flex flex-col gap-6">
                                <div className="rounded-[44px] overflow-hidden border border-slate-100 shadow-xl group aspect-video md:aspect-auto md:h-1/2">
                                    <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                </div>
                                <div className="grid grid-cols-3 gap-6 md:h-1/2">
                                    <div className="rounded-[32px] md:rounded-[40px] overflow-hidden border border-slate-100 shadow-xl group aspect-square md:aspect-auto md:h-full">
                                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    </div>
                                    <div className="rounded-[32px] md:rounded-[40px] overflow-hidden border border-slate-100 shadow-xl group aspect-square md:aspect-auto md:h-full">
                                        <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    </div>
                                    <div className="rounded-[32px] md:rounded-[40px] overflow-hidden border border-slate-100 shadow-xl group aspect-square md:aspect-auto md:h-full">
                                        <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* --- NEDEN BİZ? SECTION --- */}
                <motion.section id="why" {...fadeIn} className="scroll-mt-48 relative">
                    <div className="flex flex-col gap-20 text-center">
                        <div className="space-y-6">
                            <h2 className="text-6xl md:text-8xl font-[1000] tracking-tighter">Neden <span className="text-[#EA580C]">Biz?</span></h2>
                            <p className="text-slate-500 font-bold uppercase text-[12px] tracking-[0.5em] font-jakarta italic">İşe alım artık basit, verimli ve etkili.</p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                            <FeatureCard icon={ShieldCheck} title="Özel Çözümler" desc="İhtiyaçlarınızı anlıyor ve size özel stratejiler geliştiriyoruz. Her adımda yanınızdayız." />
                            <FeatureCard icon={Briefcase} title="Uzman Ekip" desc="Deneyimli ekibimiz kariyer yolculuğunuzda size en iyi şekilde rehberlik eder ve destekler." />
                            <FeatureCard icon={Trophy} title="Kaliteye Bağımlılık" desc="Her işte dürüstlük, şeffaflık ve verimliliği ön planda tutarak en iyisini hedefliyoruz." />
                            <FeatureCard icon={Users} title="Geniş Yetenek Ağı" desc="İşletmenizi geliştirmeye hazır binlerce kalifiye adaya anında ve güvenle ulaşın." />
                            <FeatureCard icon={ZapIcon} title="Uzun Vadeli Ortaklık" desc="Güven ve sonuç odaklı çalışma ile kalıcı ve değer katan ilişkiler inşa ediyoruz." />
                            <FeatureCard icon={Heart} title="Bize Güvenin" desc="Mükemmellik üzerine kurulu, şeffaf ve kalıcı ortaklıklar için en doğru platformuz." />
                        </div>
                    </div>
                </motion.section>

                {/* --- YORUMLAR SECTION --- */}
                <motion.section id="testimonials" {...fadeIn} className="scroll-mt-48 relative">
                    <div className="grid lg:grid-cols-2 gap-24 items-center bg-white border border-slate-100 rounded-[64px] p-12 lg:p-24 shadow-sm">
                        <div className="relative group">
                            <div className="absolute -inset-6 bg-orange-500/10 blur-3xl rounded-full" />
                            <div className="relative rounded-[56px] overflow-hidden shadow-2xl border border-slate-100 aspect-square group">
                                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Team session" />
                            </div>
                        </div>
                        <div className="space-y-12">
                            <div className="space-y-4">
                                <div className="text-[#EA580C] text-[12px] font-black uppercase tracking-[0.4em] font-jakarta">YORUMLAR</div>
                                <h2 className="text-5xl md:text-7xl font-[1000] tracking-tighter leading-tight">
                                    İnsanlar <span className="text-[#EA580C]">ne diyor?</span>
                                </h2>
                            </div>
                            <div className="bg-[#FAFAFA] border border-slate-200/50 rounded-[48px] p-12 space-y-10 relative group hover:shadow-xl transition-shadow duration-500">
                                <Quote size={120} className="absolute -top-10 -right-4 text-[#EA580C]/5 -z-0" />
                                <div className="relative z-10 space-y-8">
                                    <div className="flex gap-2 text-orange-400">
                                        {[1, 2, 3, 4, 5].map(i => <Star key={i} size={24} fill="currentColor" />)}
                                    </div>
                                    <p className="text-2xl text-slate-600 font-bold leading-relaxed italic border-l-8 border-[#EA580C] pl-10">
                                        "{siteName} sayesinde aradığım esnek işi sadece birkaç gün içinde buldum. Süreç çok hızlı ve güven vericiydi. Teknoloji ve insan odaklı yaklaşımları harika!"
                                    </p>
                                    <div className="flex items-center gap-6 pt-4">
                                        <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center text-[#EA580C] font-black text-2xl shadow-sm">
                                            AY
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-[1000] text-[#0F172A]">Ahmet Yılmaz</h4>
                                            <div className="text-[12px] font-black text-slate-400 uppercase tracking-widest">Serbest Çalışan</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button className="p-6 bg-slate-100 text-slate-400 rounded-[28px] hover:bg-[#EA580C] hover:text-white transition-all shadow-sm"><ChevronLeft size={24} /></button>
                                <button className="p-6 bg-orange-50 text-[#EA580C] rounded-[28px] hover:bg-[#EA580C] hover:text-white transition-all shadow-xl shadow-orange-500/20"><ChevronRight size={24} /></button>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* --- EKİBİMİZ SECTION --- */}
                <motion.section id="team" {...fadeIn} className="scroll-mt-48 relative">
                    <div className="flex flex-col gap-24">
                        <div className="text-center space-y-8">
                            <h2 className="text-7xl md:text-9xl font-[1000] tracking-tighter leading-none">Ekibi <span className="text-[#EA580C]">miz.</span></h2>
                            <p className="text-2xl text-slate-500 font-bold max-w-3xl mx-auto italic opacity-70 leading-relaxed">
                                Kreatif iş birliğinin her yerde olabileceğine inanıyor, ekibimizin ilham aldığı yerde çalışmasını destekliyoruz.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
                            <TeamCard name="Caner Türkmen" role="UI/UX Tasarımcı" avatar="https://i.pravatar.cc/150?u=10" />
                            <TeamCard name="Hüseyin Korkmaz" role="Backend Geliştirici" avatar="https://i.pravatar.cc/150?u=11" />
                            <TeamCard name="Merve Aksoy" role="Ürün Müdürü" avatar="https://i.pravatar.cc/150?u=12" />
                            <TeamCard name="Fatma Kemali" role="Frontend Lideri" avatar="https://i.pravatar.cc/150?u=13" />
                            <TeamCard name="Zeynep Ghaemi" role="İK Müdürü" avatar="https://i.pravatar.cc/150?u=14" />
                        </div>
                    </div>
                </motion.section>

                {/* --- ADAPTIVE BOTTOM CTAS --- */}
                <motion.div {...fadeIn} className="grid md:grid-cols-2 gap-12 pt-20 relative">
                    <div className="bg-white border border-slate-100 rounded-[64px] p-12 lg:p-16 flex flex-col lg:flex-row gap-10 items-center group cursor-pointer hover:shadow-2xl transition-all duration-500">
                        <div className="flex-1 space-y-6">
                            <h3 className="text-4xl font-[1000] tracking-tighter">İş Arayan Olun</h3>
                            <p className="text-lg text-slate-500 font-bold leading-relaxed italic opacity-80">En uygun işi bulmak için hemen profilini oluştur ve işlere başvurmaya başla.</p>
                            <button className="flex items-center gap-3 text-[#EA580C] font-black text-sm uppercase tracking-[0.2em] pt-4 group-hover:translate-x-4 transition-transform">
                                Hemen Kaydol <ArrowRight size={20} />
                            </button>
                        </div>
                        <div className="w-48 h-48 rounded-[40px] overflow-hidden shadow-2xl transform group-hover:rotate-6 transition-transform duration-500">
                            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <div className="bg-[#EA580C] border border-orange-500 rounded-[64px] p-12 lg:p-16 flex flex-col lg:flex-row gap-10 items-center text-white group cursor-pointer hover:shadow-2xl shadow-orange-500/20 transition-all duration-500">
                        <div className="flex-1 space-y-6">
                            <h3 className="text-4xl font-[1000] tracking-tighter">İşveren Olun</h3>
                            <p className="text-lg text-white/80 font-bold leading-relaxed italic">Aradığın yeteneği saniyeler içinde bul. İlanını ver ve profesyonellerle tanış.</p>
                            <button className="flex items-center gap-3 text-white font-black text-sm uppercase tracking-[0.2em] pt-4 group-hover:translate-x-4 transition-transform">
                                İlan Yayınla <ArrowRight size={20} />
                            </button>
                        </div>
                        <div className="w-48 h-48 rounded-[40px] overflow-hidden shadow-2xl transform group-hover:-rotate-6 transition-transform duration-500">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </motion.div>
            </main>

            <PremiumFooter />
        </div>
    );
}
