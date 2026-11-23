import React from 'react';
import { Head, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { ShieldCheck, ArrowRight, Download, Info, CheckCircle, UserCheck, Briefcase, Users, UserPlus, GraduationCap, Camera, Scale, FileText } from 'lucide-react';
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

const DataGroup = ({ title, items, icon: Icon }) => (
    <div className="p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm space-y-4 hover:border-orange-200 transition-all group">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon size={20} />
            </div>
            <h4 className="font-black text-slate-900 uppercase text-xs tracking-widest">{title}</h4>
        </div>
        <div className="flex flex-wrap gap-2">
            {items.map((item, i) => (
                <span key={i} className="px-3 py-1 rounded-lg bg-slate-50 text-slate-500 text-[11px] font-bold border border-slate-100 italic">
                    {item}
                </span>
            ))}
        </div>
    </div>
);

export default function AydinlatmaMetni() {
    return (
        <div className="min-h-screen bg-[#FDFDFD] font-jakarta text-[#0F172A] antialiased">
            <SEOHead
                title="Aydınlatma Metni"
                description="İŞBULSAM olarak kişisel verilerinizi hangi amaçlarla işlediğimizi ve bu verilerin güvenliğini nasıl sağladığımızı aydınlatma metnimizde bulabilirsiniz."
                canonical="/aydinlatma-metni"
                noIndex={true}
            />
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
                                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] pl-4">Doküman Merkezi</h4>
                                <nav className="flex flex-col gap-2">
                                    <NavLink href="/kvkk">KVKK Politikası</NavLink>
                                    <NavLink href="/aydinlatma-metni" active>Aydınlatma Metni</NavLink>
                                    <NavLink href="/gizlilik-politikasi">Gizlilik Politikası</NavLink>
                                    <NavLink href="/cerez-politikasi">Çerez Politikası</NavLink>
                                </nav>
                            </div>

                            <div className="p-8 rounded-[32px] bg-orange-600 text-white space-y-4 shadow-2xl shadow-orange-200/20">
                                <FileText className="text-orange-200 mb-2" size={32} />
                                <h5 className="font-black text-lg">Hukuki Şeffaflık</h5>
                                <p className="text-orange-100/60 text-xs font-bold leading-relaxed">
                                    Verilerinizin hangi amaçlarla ve nasıl işlendiği konusunda tam şeffaflık sağlıyoruz.
                                </p>
                                <button
                                    onClick={() => window.print()}
                                    className="w-full py-3 bg-white text-orange-600 rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg"
                                >
                                    Yazdır / PDF
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Right Content */}
                    <div className="flex-1 space-y-24">

                        <header className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-[#EA580C] text-[11px] font-black uppercase tracking-widest border border-orange-100/50">
                                <ShieldCheck size={14} /> Bilgilendirme Yükümlülüğü
                            </div>
                            <h1 className="text-5xl md:text-8xl font-[1000] tracking-tighter leading-[0.9] text-[#0F172A]">
                                Aydınlatma <br />
                                <span className="text-[#EA580C]">Metni</span>
                            </h1>
                            <div className="max-w-2xl text-slate-500 text-lg md:text-xl font-bold leading-relaxed">
                                İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ Kişisel Verilerin Korunması Genel Aydınlatma Metni.
                            </div>
                        </header>

                        <div className="h-px bg-slate-100 w-full" />

                        <div className="space-y-24">
                            <PolicySection title="Giriş" icon={Info}>
                                <p>
                                    İşbu Aydınlatma Metni, 6698 Sayılı Kişisel Verilerin Korunması Kanunu’nun (“KVKK”) 10. maddesi kapsamında veri sorumlusu sıfatıyla <strong>İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ</strong> (“İŞBULSAM”) tarafından hazırlanmıştır. Verilerinizin güvenliğini sağlamak ve hukuka uygun işlemek en temel sorumluluğumuzdur.
                                </p>
                            </PolicySection>

                            <PolicySection title="Temel İlkelerimiz" icon={Scale}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[
                                        { t: "Hukuka ve Dürüstlük", d: "Veri işleme süreçlerimiz yasalara ve dürüstlük kurallarına tam uyumludur." },
                                        { t: "Doğru ve Güncel", d: "İşlediğimiz verilerin doğruluğunu ve güncelliğini sağlıyoruz." },
                                        { t: "Meşru Amaçlar", d: "Sadece belirli, açık ve yasal amaçlar için veri işliyoruz." },
                                        { t: "Ölçülülük", d: "Verileri sadece amaçla bağlantılı, sınırlı ve ölçülü şekilde kullanıyoruz." }
                                    ].map((item, i) => (
                                        <div key={i} className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                                            <h4 className="font-black text-slate-900 text-sm mb-2">{item.t}</h4>
                                            <p className="text-xs text-slate-500 font-bold leading-relaxed">{item.d}</p>
                                        </div>
                                    ))}
                                </div>
                            </PolicySection>

                            <PolicySection title="Hangi Verileri İşliyoruz?" icon={Briefcase}>
                                <div className="space-y-8">
                                    <DataGroup
                                        title="Çalışan Adayları"
                                        icon={UserPlus}
                                        items={["Kimlik Bilgisi", "İletişim", "Referans", "Eğitim", "Mesleki Deneyim", "Sağlık Verisi (Rızalı)", "Sürücü Belgesi"]}
                                    />
                                    <DataGroup
                                        title="Çalışanlar"
                                        icon={UserCheck}
                                        items={["Kimlik", "İletişim", "Mesleki Bilgi", "Finansal/Bordro", "Beden Ölçüsü", "Sağlık Verisi", "Hukuki İşlem"]}
                                    />
                                    <DataGroup
                                        title="Müşteriler"
                                        icon={Users}
                                        items={["Kimlik", "İletişim", "Finansal Bilgi", "Müşteri İşlem", "Fiziksel Güvenlik", "Görsel Kayıtlar"]}
                                    />
                                    <DataGroup
                                        title="Stajyer ve Öğrenciler"
                                        icon={GraduationCap}
                                        items={["Kimlik", "İletişim", "Eğitim", "Fiziksel Mekan Güvenliği", "İşlem Bilgisi", "Sağlık Verisi"]}
                                    />
                                    <DataGroup
                                        title="Ziyaretçiler"
                                        icon={Camera}
                                        items={["Ad Soyad", "Fiziksel Mekan Güvenliği (Kamera)", "Ziyaret Bilgisi", "İletişim"]}
                                    />
                                </div>
                            </PolicySection>

                            <PolicySection title="İşleme Amaçlarımız" icon={CheckCircle}>
                                <div className="p-10 rounded-[40px] bg-slate-900 text-white space-y-6">
                                    <p className="text-slate-400 font-bold italic text-sm">Verileriniz şu amaçlar doğrultusunda işlenmektedir:</p>
                                    <div className="columns-1 md:columns-2 gap-12 space-y-4">
                                        {[
                                            "İşe alım ve istihdam süreçlerinin yönetimi",
                                            "İş akdi ve mevzuattan kaynaklı yükümlülükler",
                                            "Finans ve muhasebe işlerinin yürütülmesi",
                                            "Hukuk işlerinin takibi ve operasyonel güvenlik",
                                            "Müşteri ilişkileri ve memnuniyet aktiviteleri",
                                            "Bilgi güvenliği ve IT altyapı çalışmaları",
                                            "İş sağlığı ve güvenliği süreçleri",
                                            "Saklama ve arşiv faaliyetleri"
                                        ].map((item, i) => (
                                            <div key={i} className="flex gap-3 items-start break-inside-avoid">
                                                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                                <span className="text-xs font-bold leading-relaxed opacity-80">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </PolicySection>

                            <PolicySection title="Yasal Haklarınız" icon={Scale}>
                                <p className="text-slate-500 font-bold mb-8">KVKK’nın 11. maddesi uyarınca veri sahipleri olarak şu haklara sahipsiniz:</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {[
                                        "Veri işlenip işlenmediğini öğrenme",
                                        "Bilgi talep etme",
                                        "Amacını ve uygunluğunu sorgulama",
                                        "Yurt içi/dışı aktarılan kişileri bilme",
                                        "Düzeltilmesini isteme",
                                        "Silinmesini veya yok edilmesini isteme",
                                        "İtiraz etme ve zararın giderilmesini talep etme"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-colors hover:border-orange-100">
                                            <CheckCircle size={16} className="text-orange-500" />
                                            <span className="text-sm font-bold text-slate-700">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-12 p-8 rounded-[32px] bg-orange-50 border border-orange-100/50">
                                    <h4 className="font-black text-orange-950 mb-4">Başvuru Yöntemi</h4>
                                    <p className="text-sm font-bold text-orange-900/70 leading-relaxed">
                                        Taleplerinizi yazılı olarak <strong>Atakent Mah. Mithatpaşa Cad. Çağla Plaza No:116 İç Kapı No: 18 Ümraniye/İstanbul</strong> adresine iletebilirsiniz. Başvurularınız en geç 30 gün içinde sonuçlandırılacaktır.
                                    </p>
                                </div>
                            </PolicySection>
                        </div>

                        {/* Footer Bar */}
                        <div className="pt-24 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                            <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic">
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
