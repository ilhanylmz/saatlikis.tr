import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { Shield, Lock, Eye, FileText, ArrowRight, CheckCircle2, Server, Globe, Download, AlertCircle, Info, Scale } from 'lucide-react';
import { cn } from "@/lib/utils";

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

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-[#FDFDFD] font-jakarta text-[#0F172A] antialiased">
            <Head title="Gizlilik Politikası - İŞBULSAM" />
            <PremiumNavbar />

            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none -z-10">
                <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-orange-500/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
            </div>

            <main className="pt-32 md:pt-48 pb-32 px-6">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">

                    {/* Left Sidebar */}
                    <aside className="lg:w-80 shrink-0 hidden lg:block">
                        <div className="sticky top-32 space-y-8">
                            <div className="space-y-4">
                                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] pl-4">Dökümanlar</h4>
                                <nav className="flex flex-col gap-2">
                                    <NavLink href="/kvkk">KVKK Politikası</NavLink>
                                    <NavLink href="/aydinlatma-metni">Aydınlatma Metni</NavLink>
                                    <NavLink href="/gizlilik-politikasi" active>Gizlilik Politikası</NavLink>
                                    <NavLink href="/cerez-politikasi">Çerez Politikası</NavLink>
                                </nav>
                            </div>

                            <div className="p-8 rounded-[32px] bg-slate-900 text-white space-y-4 shadow-2xl shadow-slate-200">
                                <Download className="text-orange-500 mb-2" size={32} />
                                <h5 className="font-black text-lg">Dökümanı İndir</h5>
                                <p className="text-slate-400 text-xs font-bold leading-relaxed">
                                    Gizlilik politikasını Word (.docx) formatında indirebilirsiniz.
                                </p>
                                <button className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95">
                                    Şimdi İndir
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Right Content */}
                    <div className="flex-1 space-y-24">

                        <header className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-[#EA580C] text-[11px] font-black uppercase tracking-widest border border-orange-100/50">
                                <Shield size={14} /> Veri Güvenliği ve Gizlilik
                            </div>
                            <h1 className="text-5xl md:text-8xl font-[1000] tracking-tighter leading-[0.9] text-[#0F172A]">
                                Gizlilik <br />
                                <span className="text-[#EA580C]">Politikası</span>
                            </h1>
                            <div className="max-w-2xl text-slate-500 text-lg md:text-xl font-bold leading-relaxed">
                                İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ Veri Güvenliği ve Gizlilik Politikası.
                            </div>
                        </header>

                        <div className="h-px bg-slate-100 w-full" />

                        <div className="space-y-24">
                            <PolicySection title="Amaç ve Kapsam" icon={Globe}>
                                <p>
                                    İşbu Gizlilik Politikası, <strong>İşbulsam Yazılım ve İnsan Kaynakları Limited Şirketi</strong> (“İŞBULSAM/Şirket”) tarafından sunulan hizmetler çerçevesinde toplanan, kullanılan ve saklanan kişisel verilerin işlenmesine ilişkin esasları belirlemektedir. Bu politika, çalışanlarımızın, müşterilerimizin, iş ortaklarımızın ve üçüncü kişilerin kişisel verilerinin korunması amacıyla hazırlanmıştır.
                                </p>
                                <div className="mt-8 p-6 rounded-3xl bg-blue-50/50 border border-blue-100 flex gap-4">
                                    <AlertCircle className="text-blue-500 shrink-0" size={24} />
                                    <p className="text-sm font-bold text-blue-900 leading-relaxed italic">
                                        18 yaşın altındaysanız Web Sitesi'ni ebeveynlerinizin refakati altında ziyaret etmenizi tavsiye etmekteyiz. Ebeveynlerinizin refakati olmadan hiçbir kişisel verinizi bizimle paylaşmamanız gerekmektedir.
                                    </p>
                                </div>
                            </PolicySection>

                            <PolicySection title="Toplanması ve İşlenmesi" icon={Eye}>
                                <p>
                                    Kişisel veriler, Şirketimiz tarafından 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) ve ilgili mevzuat hükümlerine uygun olarak toplanmaktadır. Toplanan veriler şunları içerebilir:
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                                    {[
                                        "Ad, soyad, TC kimlik numarası",
                                        "İletişim bilgileri (Telefon, E-posta, Adres)",
                                        "İş ve eğitim durumu bilgileri",
                                        "Finansal bilgiler",
                                        "Dijital veriler (Çerezler, IP adresleri)"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm font-bold text-sm text-slate-700">
                                            <CheckCircle2 size={18} className="text-orange-500" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </PolicySection>

                            <PolicySection title="İşlenme Amaçları" icon={Info}>
                                <div className="space-y-6">
                                    <p>Toplanan kişisel veriler, aşağıdaki amaçlar doğrultusunda işlenmektedir:</p>
                                    <ul className="grid grid-cols-1 gap-3">
                                        {[
                                            "Hukuki yükümlülüklerin yerine getirilmesi",
                                            "Hizmetlerin ifası ve geliştirilmesi",
                                            "İnsan kaynakları süreçlerinin yönetimi",
                                            "Pazarlama ve analiz faaliyetlerin yürütülmesi",
                                            "Müşteri ve iş ortakları ile iletişimin sağlanması",
                                            "Ürün, hizmet ve imkânlardan faydalanma imkânı sunulması"
                                        ].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                                                <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </PolicySection>

                            <PolicySection title="Güvenlik ve Saklama" icon={Lock}>
                                <p>İŞBULSAM, verilerin güvenliğini sağlamak için şu teknik ve idari tedbirleri alır:</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                    <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-3">
                                        <h4 className="font-black text-slate-900 text-xs uppercase tracking-widest">Koruma Yazılımları</h4>
                                        <p className="text-sm font-medium text-slate-500">Yetkisiz erişime karşı güvenlik yazılımları ve donanımları kullanımı.</p>
                                    </div>
                                    <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-3">
                                        <h4 className="font-black text-slate-900 text-xs uppercase tracking-widest">Erişim Sınırı</h4>
                                        <p className="text-sm font-medium text-slate-500">Verilere erişimin yalnızca yetkili kişilerle sınırlandırılması.</p>
                                    </div>
                                </div>
                                <p className="mt-6 text-sm italic font-bold text-slate-500">
                                    Kişisel veriler, işlenme amaçlarının gerektirdiği süre boyunca saklanır ve süre sonunda silinir, yok edilir veya anonim hale getirilir.
                                </p>
                            </PolicySection>

                            <PolicySection title="Veri Sahibinin Hakları" icon={Scale}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {[
                                        "Veri işlenip işlenmediğini öğrenme",
                                        "Bilgi talep etme",
                                        "Amacını ve uygunluğunu sorgulama",
                                        "Düzeltilmesini isteme",
                                        "Silinmesini veya yok edilmesini isteme",
                                        "İşlemlere itiraz etme",
                                        "Zararın giderilmesini talep etme"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                                            <CheckCircle2 size={16} className="text-emerald-500" />
                                            <span className="text-sm font-bold text-slate-700">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </PolicySection>

                            <PolicySection title="İletişim" icon={FileText}>
                                <div className="p-8 md:p-12 rounded-[40px] bg-slate-900 text-white space-y-8 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[80px] -mr-32 -mt-32" />
                                    <h4 className="font-black text-xl leading-tight">Başvuru ve Bilgi Hattı</h4>
                                    <p className="text-slate-400 font-bold leading-relaxed max-w-2xl text-sm md:text-base">
                                        Taleplerinizi yazılı olarak <strong>Atakent Mah. Mithatpaşa Cad. Çağla Plaza No:116 İç Kapı No: 18 Ümraniye/İstanbul</strong> adresine veya şirketimize ait e-posta adreslerine iletebilirsiniz. Başvurularınız en geç otuz gün içinde ücretsiz olarak sonuçlandırılacaktır.
                                    </p>
                                    <div className="flex flex-wrap gap-4">
                                        <Link href="/iletisim" className="px-8 py-3 bg-white text-slate-900 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-orange-500 hover:text-white transition-all">
                                            Bize Ulaşın
                                        </Link>
                                    </div>
                                </div>
                            </PolicySection>
                        </div>

                        {/* Footer Links */}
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
