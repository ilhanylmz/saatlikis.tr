import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { Eye, ArrowRight, Cookie, Info, Settings, ShieldCheck, Download, Search, MousePointer2, Share2, Globe, Clock, Scale, CheckCircle } from 'lucide-react';
import { cn } from "@/lib/utils";
import SEOHead from '@/Components/SEOHead';

const PolicySection = ({ id, title, icon: Icon, children }) => (
    <section id={id} className="scroll-mt-32 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center gap-4 group">
            {Icon && (
                <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#EA580C] flex items-center justify-center border border-orange-100/50 transition-transform group-hover:scale-110">
                    <Icon size={24} />
                </div>
            )}
            <h2 className="text-[28px] md:text-[34px] font-[1000] tracking-tighter text-[#0F172A] leading-tight">
                {title}
            </h2>
        </div>
        <div className="text-slate-600 text-[16px] md:text-[18px] font-medium leading-[1.8] space-y-6">
            {children}
        </div>
        <div className="h-px bg-slate-100 w-full mt-12" />
    </section>
);

const NavLink = ({ href, active, children }) => (
    <Link
        href={href}
        className={cn(
            "flex items-center justify-between p-4 rounded-2xl transition-all border",
            active
                ? "bg-orange-50 border-orange-200 text-orange-600 shadow-sm"
                : "bg-white border-slate-100 text-slate-500 hover:border-orange-100 hover:text-orange-500"
        )}
    >
        <span className="font-bold text-sm tracking-tight">{children}</span>
        <ArrowRight size={16} className={cn("transition-transform", active ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0")} />
    </Link>
);

export default function CookiePolicy() {
    return (
        <div className="min-h-screen bg-[#FDFDFD] font-jakarta text-[#0F172A] antialiased">
            <SEOHead
                title="Çerez Politikası"
                description="Çerez kullanımımız, türleri ve tercihlerinizi nasıl yönetebileceğiniz hakkında detaylı bilgilendirme."
                canonical="/cerez-politikasi"
                noIndex={true}
            />
            <PremiumNavbar />

            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none -z-10">
                <div className="absolute top-1/2 left-0 w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full" />
                <div className="absolute top-0 right-0 w-[30%] h-[30%] bg-orange-500/5 blur-[120px] rounded-full" />
            </div>

            <main className="pt-32 md:pt-48 pb-32 px-6">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">

                    {/* Left Sidebar */}
                    <aside className="lg:w-80 shrink-0 hidden lg:block">
                        <div className="sticky top-32 space-y-8">
                            <div className="space-y-4">
                                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] pl-4">Doküman Merkezi</h4>
                                <nav className="flex flex-col gap-2">
                                    <NavLink href="/kvkk">KVKK Politikası</NavLink>
                                    <NavLink href="/aydinlatma-metni">Aydınlatma Metni</NavLink>
                                    <NavLink href="/gizlilik-politikasi">Gizlilik Politikası</NavLink>
                                    <NavLink href="/cerez-politikasi" active>Çerez Politikası</NavLink>
                                </nav>
                            </div>

                            <div className="p-8 rounded-[32px] bg-emerald-950 text-white space-y-4 shadow-2xl shadow-emerald-200/20">
                                <Download className="text-emerald-400 mb-2" size={32} />
                                <h5 className="font-black text-lg">Dökümanı İndir</h5>
                                <p className="text-emerald-100/60 text-xs font-bold leading-relaxed">
                                    Çerez politikası dökümanını Microsoft Word (.docx) formatında indirebilirsiniz.
                                </p>
                                <button
                                    onClick={() => window.print()}
                                    className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
                                >
                                    Yazdır / PDF
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Right Content */}
                    <div className="flex-1 space-y-24">

                        <header className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-black uppercase tracking-widest border border-emerald-100/50">
                                <Cookie size={14} /> Çerezler ve Kullanım Koşulları
                            </div>
                            <h1 className="text-5xl md:text-8xl font-[1000] tracking-tighter leading-[0.9] text-[#0F172A]">
                                Çerez <br />
                                <span className="text-emerald-600">Politikası</span>
                            </h1>
                            <div className="max-w-2xl text-slate-500 text-lg md:text-xl font-bold leading-relaxed">
                                İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ Çerez Politikası ve Aydınlatma Metni.
                            </div>
                        </header>

                        <div className="h-px bg-slate-100 w-full" />

                        <div className="space-y-24">
                            <PolicySection title="Aydınlatma Metni Hakkında" icon={Info}>
                                <p>
                                    <strong>İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ</strong> tarafından, çevrimiçi mecralarımızın ziyaret edildiğinde site kullanıcılarının/üyelerin/ziyaretçilerin deneyimini geliştirmek için çerezler (Cookies) kullanılmaktadır. Söz konusu teknolojilerin kullanımı 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) ve şirketimizin tabi olduğu mevzuata uygun şekilde gerçekleştirilmektedir.
                                </p>
                                <p className="text-sm font-bold text-slate-500 italic">
                                    * İşbu Aydınlatma Metni'nin amacı, çerezlerin kullanımıyla elde edilecek kişisel verilerin işlenmesine ilişkin olarak Veri Sahiplerinin bilgilendirilmesidir.
                                </p>
                            </PolicySection>

                            <PolicySection title="Çerez Türleri ve Amaçları" icon={Settings}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm space-y-4 hover:border-emerald-200 transition-colors">
                                        <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                                            <MousePointer2 size={20} />
                                        </div>
                                        <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest">Birinci Taraf Çerezleri</h4>
                                        <p className="text-sm text-slate-500 font-medium">Gezmekte olduğunuz web sitesi tarafından tanımlanır ve sadece bu site tarafından okunabilirler.</p>
                                    </div>
                                    <div className="p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm space-y-4 hover:border-emerald-200 transition-colors">
                                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                                            <Share2 size={20} />
                                        </div>
                                        <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest">Üçüncü Taraf Çerezleri</h4>
                                        <p className="text-sm text-slate-500 font-medium">Analiz hizmeti sunan Google, Yandex gibi diğer organizasyonlar tarafından tanımlanır.</p>
                                    </div>
                                </div>
                                <div className="space-y-4 mt-8">
                                    <p className="font-bold text-slate-700">Çerezler aşağıdaki temel amaçlarla kullanılır:</p>
                                    <ul className="grid grid-cols-1 gap-4">
                                        {[
                                            "İnternet sitesinin çalışması için gerekli temel fonksiyonları gerçekleştirmek.",
                                            "Siteyi analiz etmek ve performans artışı (ziyaretçi sayısı tespiti vb.) sağlamak.",
                                            "İşlevselliği arttırmak ve kullanım kolaylığı tesis etmek (dil tercihi, sosyal medya paylaşımı vb.)."
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-emerald-50/30 border border-emerald-100/50">
                                                <CheckCircle size={18} className="text-emerald-500 shrink-0 mt-1" />
                                                <span className="text-sm font-bold text-slate-700">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </PolicySection>

                            <PolicySection title="Kullanılan Çerezler" icon={Globe}>
                                <div className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                                            <h4 className="text-sm font-black text-slate-900 mb-2">Sosyal Medya Çerezleri</h4>
                                            <p className="text-xs font-bold text-slate-500">Twitter, FB, Insta, Linkedin ağları üzerinden pazar analizi ve ürün gelişimi için kullanılır.</p>
                                        </div>
                                        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                                            <h4 className="text-sm font-black text-slate-900 mb-2">Arama Motoru Analitikleri</h4>
                                            <p className="text-xs font-bold text-slate-500">Google ve Yandex Analitik araçlarıyla site kullanımının geliştirilmesini sağlar.</p>
                                        </div>
                                        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                                            <h4 className="text-sm font-black text-slate-900 mb-2">Teknik ve Güvenlik Çerezleri</h4>
                                            <p className="text-xs font-bold text-slate-500">Oturum sürekliliği, yük dengeleme ve dolandırıcılık tespiti için kullanılır.</p>
                                        </div>
                                        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                                            <h4 className="text-sm font-black text-slate-900 mb-2">Kişiselleştirme Çerezleri</h4>
                                            <p className="text-xs font-bold text-slate-500">Dil seçimi, mobil cihaz uyumluluğu ve medya oynatma tercihlerini kaydeder.</p>
                                        </div>
                                    </div>
                                    <div className="p-8 rounded-[40px] bg-slate-900 text-white flex flex-col md:flex-row items-center gap-8 border border-white/5">
                                        <Clock className="text-orange-500 shrink-0" size={40} />
                                        <div>
                                            <h5 className="font-black text-lg mb-2">Geçerlilik Süreleri</h5>
                                            <p className="text-slate-400 text-sm font-bold leading-relaxed">
                                                Geçici çerezler tarayıcınızı kapatıncaya kadar geçerlidir. Kalıcı çerezler (2 yıl süreli) ise siz silinceye veya süresi doluncaya kadar ayarlarınızı hatırlamamızı sağlar.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </PolicySection>

                            <PolicySection title="Veri Sahibi Hakları" icon={Scale}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {[
                                        "Kişisel verilerinizin işlenip işlenmediğini öğrenme",
                                        "İşlenmişse buna ilişkin bilgi talep etme",
                                        "İşlenme amacını ve amacına uygunluğu öğrenme",
                                        "Aktarılan üçüncü kişileri bilme",
                                        "Eksik veya yanlışların düzeltilmesini isteme",
                                        "Verilerin silinmesini veya yok edilmesini isteme",
                                        "İşlemlerin aktarılan 3. kişilere bildirilmesi",
                                        "Analiz itirazı ve zararın giderilmesi talebi"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                                            <CheckCircle size={16} className="text-emerald-500" />
                                            <span className="text-sm font-bold text-slate-700">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-12 p-8 rounded-[32px] bg-slate-900 text-white space-y-4">
                                    <h4 className="font-black text-xl">Başvuru ve İletişim</h4>
                                    <p className="text-sm text-slate-400 font-bold leading-relaxed">
                                        Talepleriniz en geç <strong>30 gün</strong> içerisinde ücretsiz olarak sonuçlandırılacaktır. Başvurularınızı şirketimize ait web sitesindeki <strong>Başvuru Formunu</strong> kullanarak veya yazılı olarak merkez adresimize iletebilirsiniz.
                                    </p>
                                    <div className="pt-4">
                                        <Link href="/iletisim" className="inline-flex items-center gap-2 text-emerald-400 font-black text-xs uppercase tracking-widest hover:text-emerald-300 transition-colors">
                                            Destek Merkezi <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </PolicySection>
                        </div>

                        {/* Footer Bar */}
                        <div className="pt-24 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic text-center md:text-left">
                                Son Güncelleme: 1 Ocak 2026 • © İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LTD. ŞTİ.
                            </div>
                            <Link href="/" className="text-slate-400 hover:text-orange-500 font-bold text-sm transition-colors">Ana Sayfaya Dön</Link>
                        </div>
                    </div>
                </div>
            </main>

            <PremiumFooter />
        </div>
    );
}
