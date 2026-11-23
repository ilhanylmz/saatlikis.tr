import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { Lock, ArrowRight, Download, Info, CheckCircle, Shield, Eye, FileText, Database, UserCheck, AlertTriangle } from 'lucide-react';
import { cn } from "@/lib/utils";
import SEOHead from '@/Components/SEOHead';

const PolicySection = ({ id, title, icon: Icon, children }) => (
    <section id={id} className="scroll-mt-32 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center gap-4 group">
            {Icon && (
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100/50 transition-transform group-hover:scale-110">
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
                ? "bg-blue-50 border-blue-200 text-blue-600 shadow-sm"
                : "bg-white border-slate-100 text-slate-500 hover:border-blue-100 hover:text-blue-500"
        )}
    >
        <span className="font-bold text-sm tracking-tight">{children}</span>
        <ArrowRight size={16} className={cn("transition-transform", active ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0")} />
    </Link>
);

export default function GizlilikPolitikasi() {
    return (
        <div className="min-h-screen bg-[#FDFDFD] font-jakarta text-[#0F172A] antialiased">
            <SEOHead
                title="Gizlilik Politikası"
                description="Gizliliğiniz bizim için önemlidir. Verilerinizin nasıl toplandığı, kullanıldığı ve korunduğu hakkında şeffaf bilgiler."
                canonical="/gizlilik-politikasi"
                noIndex={true}
            />
            <PremiumNavbar />

            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none -z-10">
                <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-indigo-500/5 blur-[120px] rounded-full" />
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
                                    <NavLink href="/gizlilik-politikasi" active>Gizlilik Politikası</NavLink>
                                    <NavLink href="/cerez-politikasi">Çerez Politikası</NavLink>
                                </nav>
                            </div>

                            <div className="p-8 rounded-[32px] bg-blue-600 text-white space-y-4 shadow-2xl shadow-blue-200/20">
                                <Lock className="text-blue-200 mb-2" size={32} />
                                <h5 className="font-black text-lg">Güvenli Platform</h5>
                                <p className="text-blue-100/60 text-xs font-bold leading-relaxed">
                                    Verileriniz en yüksek güvenlik standartlarıyla korunmaktadır.
                                </p>
                                <button
                                    onClick={() => window.print()}
                                    className="w-full py-3 bg-white text-blue-600 rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg"
                                >
                                    Yazdır / PDF
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Right Content */}
                    <div className="flex-1 space-y-24">

                        <header className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[11px] font-black uppercase tracking-widest border border-blue-100/50">
                                <Lock size={14} /> Veri Gizliliği ve Güvenlik
                            </div>
                            <h1 className="text-5xl md:text-8xl font-[1000] tracking-tighter leading-[0.9] text-[#0F172A]">
                                Gizlilik <br />
                                <span className="text-blue-600">Politikası</span>
                            </h1>
                            <div className="max-w-2xl text-slate-500 text-lg md:text-xl font-bold leading-relaxed">
                                İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ Gizlilik ve Veri Koruma Politikası.
                            </div>

                            {/* Document Info Mobile Only */}
                            <div className="lg:hidden p-6 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-4 text-slate-600">
                                    <FileText size={24} />
                                    <span className="font-bold text-sm text-slate-900">Yazdır veya İndir</span>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => window.print()} className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50">
                                        <Download size={18} className="text-slate-600" />
                                    </button>
                                </div>
                            </div>
                        </header>

                        <div className="h-px bg-slate-100 w-full" />

                        <div className="space-y-24">
                            <PolicySection title="Giriş" icon={Info}>
                                <p>
                                    <strong>İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ</strong> ("İŞBULSAM") olarak, kullanıcılarımızın gizliliğini korumak en önemli önceliğimizdir. İşbu Gizlilik Politikası, platformumuz üzerinden toplanan kişisel verilerin nasıl işlendiğini, korunduğunu ve kullanıldığını açıklamaktadır.
                                </p>
                                <p className="text-sm font-bold text-slate-500 italic">
                                    * Bu politika, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve ilgili mevzuata tam uyum sağlayacak şekilde hazırlanmıştır.
                                </p>
                            </PolicySection>

                            <PolicySection title="Toplanan Veriler" icon={Database}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm space-y-4 hover:border-blue-200 transition-colors">
                                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                                            <UserCheck size={20} />
                                        </div>
                                        <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest">Hesap Bilgileri</h4>
                                        <p className="text-sm text-slate-500 font-medium">Ad, soyad, e-posta adresi, telefon numarası, şifre (şifrelenmiş), profil fotoğrafı.</p>
                                    </div>
                                    <div className="p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm space-y-4 hover:border-blue-200 transition-colors">
                                        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center">
                                            <Eye size={20} />
                                        </div>
                                        <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest">Kullanım Verileri</h4>
                                        <p className="text-sm text-slate-500 font-medium">IP adresi, tarayıcı türü, cihaz bilgisi, kullanım süreleri, tıklama verileri, arama sorguları.</p>
                                    </div>
                                </div>
                                <div className="p-10 rounded-[40px] bg-slate-900 text-white space-y-6">
                                    <p className="text-slate-400 font-bold italic text-sm">Ayrıca toplanan diğer veriler:</p>
                                    <div className="columns-1 md:columns-2 gap-12 space-y-4">
                                        {[
                                            "İletişim ve mesajlaşma kayıtları",
                                            "Başvuru ve iş arama geçmişi",
                                            "Finansal işlem bilgileri (ödeme)",
                                            "Konum verileri (izinle)",
                                            "Çerez ve piksel verileri",
                                            "Sosyal medya entegrasyonu verileri"
                                        ].map((item, i) => (
                                            <div key={i} className="flex gap-3 items-start break-inside-avoid">
                                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                                                <span className="text-xs font-bold leading-relaxed opacity-80">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </PolicySection>

                            <PolicySection title="Verilerin Kullanım Amaçları" icon={CheckCircle}>
                                <div className="grid grid-cols-1 gap-4">
                                    {[
                                        { t: "Hizmet Sunumu", d: "Platform fonksiyonlarının sağlanması, hesap yönetimi ve iş eşleştirme." },
                                        { t: "İletişim", d: "Bildirimler, güncellemeler, promosyonlar ve müşteri desteği." },
                                        { t: "Güvenlik", d: "Dolandırıcılık tespiti, hesap güvenliği ve platfom koruması." },
                                        { t: "Analitik ve İyileştirme", d: "Kullanım analizi, A/B testleri ve hizmet geliştirme." },
                                        { t: "Yasal Yükümlülükler", d: "Mevzuattan kaynaklı saklama ve raporlama görevleri." }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-4 p-6 rounded-3xl bg-white border border-slate-100 shadow-sm group hover:border-blue-200 transition-colors">
                                            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center shrink-0 font-black text-sm">
                                                {i + 1}
                                            </div>
                                            <div>
                                                <h4 className="font-black text-slate-900 mb-1">{item.t}</h4>
                                                <p className="text-sm text-slate-500 font-medium">{item.d}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </PolicySection>

                            <PolicySection title="Veri Güvenliği" icon={Shield}>
                                <p>İŞBULSAM, verilerinizi korumak için endüstri standardı güvenlik önlemleri almaktadır:</p>
                                <div className="flex flex-wrap gap-3 mt-8">
                                    {["SSL/TLS Şifreleme", "Güvenli Sunucular", "Düzenli Güvenlik Denetimleri", "Erişim Kontrolleri", "Veri Yedekleme", "Sızma Testleri"].map((item) => (
                                        <span key={item} className="px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-black text-slate-600 shadow-sm">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                                <div className="mt-12 p-8 rounded-[32px] bg-amber-50 border border-amber-100/50">
                                    <div className="flex items-center gap-3 text-amber-700 font-black text-xs uppercase tracking-widest mb-4">
                                        <AlertTriangle size={16} /> Önemli Not
                                    </div>
                                    <p className="text-sm font-bold text-amber-900/70 leading-relaxed">
                                        İnternet üzerinden veri iletimi %100 güvenli değildir. Güçlü şifreler kullanmanızı ve hesap bilgilerinizi gizli tutmanızı öneririz.
                                    </p>
                                </div>
                            </PolicySection>

                            <PolicySection title="Kullanıcı Hakları" icon={UserCheck}>
                                <p className="text-slate-500 font-bold mb-8">KVKK kapsamında sahip olduğunuz haklar:</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {[
                                        "Verilerinize erişim talep etme",
                                        "Verilerin düzeltilmesini isteme",
                                        "Verilerin silinmesini talep etme",
                                        "Veri işlemeye itiraz etme",
                                        "Veri taşınabilirliği hakkı",
                                        "Otomatik karar alma süreçlerine itiraz"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-colors hover:border-blue-100">
                                            <CheckCircle size={16} className="text-blue-500" />
                                            <span className="text-sm font-bold text-slate-700">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-12 p-8 rounded-[32px] bg-blue-50 border border-blue-100/50">
                                    <h4 className="font-black text-blue-950 mb-4">Başvuru Yöntemi</h4>
                                    <p className="text-sm font-bold text-blue-900/70 leading-relaxed">
                                        Haklarınızı kullanmak için <Link href="/iletisim" className="text-blue-600 underline">iletişim sayfamızdan</Link> veya <strong>bilgi@saatlikis.tr</strong> e-posta adresinden talepte bulunabilirsiniz. Talepleriniz en geç 30 gün içinde yanıtlanacaktır.
                                    </p>
                                </div>
                            </PolicySection>
                        </div>

                        {/* Footer Bar */}
                        <div className="pt-24 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                            <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic">
                                Son Güncelleme: 1 Ocak 2026 • © İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LTD. ŞTİ.
                            </div>
                            <Link href="/" className="text-slate-400 hover:text-blue-500 font-bold text-sm transition-colors">Ana Sayfaya Dön</Link>
                        </div>
                    </div>
                </div>
            </main>

            <PremiumFooter />
        </div>
    );
}
