import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { Shield, FileText, ArrowRight, Download, Search, Info, CheckCircle, AlertCircle, Scale, Globe, Lock, Eye } from 'lucide-react';
import { cn } from "@/lib/utils";
import { motion } from 'framer-motion';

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

const DefinitionItem = ({ term, definition }) => (
    <div className="p-6 rounded-3xl bg-slate-50/50 border border-slate-100 hover:border-orange-100 transition-colors">
        <span className="block text-[#EA580C] font-black text-xs uppercase tracking-widest mb-2">{term}</span>
        <p className="text-slate-700 font-bold leading-relaxed">{definition}</p>
    </div>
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

export default function KVKK() {
    return (
        <div className="min-h-screen bg-[#FDFDFD] font-jakarta text-[#0F172A] antialiased">
            <Head title="KVKK Politikası - İŞBULSAM" />
            <PremiumNavbar />

            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none -z-10">
                <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-orange-500/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
            </div>

            <main className="pt-32 md:pt-48 pb-32 px-6">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">

                    {/* Left Sidebar - Navigation */}
                    <aside className="lg:w-80 shrink-0 hidden lg:block">
                        <div className="sticky top-32 space-y-8">
                            <div className="space-y-4">
                                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] pl-4">Dökümanlar</h4>
                                <nav className="flex flex-col gap-2">
                                    <NavLink href="/kvkk" active>KVKK Politikası</NavLink>
                                    <NavLink href="/aydinlatma-metni">Aydınlatma Metni</NavLink>
                                    <NavLink href="/gizlilik-politikasi">Gizlilik Politikası</NavLink>
                                    <NavLink href="/cerez-politikasi">Çerez Politikası</NavLink>
                                </nav>
                            </div>

                            <div className="p-8 rounded-[32px] bg-[#0F172A] text-white space-y-4">
                                <Download className="text-orange-500 mb-2" size={32} />
                                <h5 className="font-black text-lg leading-tight">Dökümanı İndir</h5>
                                <p className="text-slate-400 text-xs font-bold leading-relaxed">
                                    Dökümanı Microsoft Word (.docx) formatında bilgisayarınıza indirebilirsiniz.
                                </p>
                                <button className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-orange-500/20">
                                    Şimdi İndir
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Right Content */}
                    <div className="flex-1 space-y-24">

                        {/* Hero Header */}
                        <header className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-[#EA580C] text-[11px] font-black uppercase tracking-widest border border-orange-100/50">
                                <Shield size={14} /> Kişisel Verilerin Korunması
                            </div>
                            <h1 className="text-5xl md:text-8xl font-[1000] tracking-tighter leading-[0.9] text-[#0F172A]">
                                KVKK <br />
                                <span className="text-[#EA580C]">Politikası</span>
                            </h1>
                            <div className="max-w-2xl text-slate-500 text-lg md:text-xl font-bold leading-relaxed">
                                İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ Kişisel Verilerin Korunması ve Gizlilik Politikası.
                            </div>

                            {/* Document Info Mobile Only */}
                            <div className="lg:hidden p-6 rounded-3xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-4 text-slate-600">
                                    <FileText size={24} />
                                    <span className="font-bold text-sm text-slate-900">Word Formatında İndir</span>
                                </div>
                                <ArrowRight size={20} className="text-orange-500" />
                            </div>
                        </header>

                        <div className="h-px bg-slate-100 w-full" />

                        {/* Content Sections */}
                        <div className="space-y-24">

                            <PolicySection title="Kapsam" icon={Globe}>
                                <p>
                                    Kişisel Verilerin Korunması ve Gizlilik Politikası <strong>İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ</strong> (Bundan sonra kısaca ‘’İŞBULSAM” olarak anılacaktır) tarafından ticari faaliyetleri kapsamında müşteri, çalışan, çalışan adayı, tedarikçi, iş ortağı, ziyaretçi ve üçüncü kişilere ait kişisel verilerin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) ve ikincil mevzuata uygun olarak işlenmesine ilişkin usul ve esasları belirlemek amacıyla hazırlanmıştır.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                    {[
                                        "Verilerin hangi amaçlarla işlendiğini açıklar.",
                                        "Dayanılan hukuki sebepleri belirtir.",
                                        "Saklama sürelerini şeffafça sunar.",
                                        "Alınan güvenlik tedbirlerini listeler."
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                                            <CheckCircle size={18} className="text-emerald-500 shrink-0 mt-1" />
                                            <span className="text-sm font-bold text-slate-700">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </PolicySection>

                            <PolicySection title="Tanımlar" icon={Info}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <DefinitionItem term="Kişisel veri" definition="Kimliği belirli veya belirlenebilir her türlü bilgidir." />
                                    <DefinitionItem term="İlgili Kişi" definition="Kişisel verisi işlenen gerçek kişi." />
                                    <DefinitionItem term="Açık rıza" definition="Bilgilendirilmeye dayanan ve özgür iradeyle açıklanan rıza." />
                                    <DefinitionItem term="Veri sorumlusu" definition="Veri işleme amaçlarını ve vasıtalarını belirleyen kişi." />
                                    <DefinitionItem term="Kişisel verileri işleme" definition="Veriler üzerinde gerçekleştirilen her türlü işlemdir." />
                                    <DefinitionItem term="Anonim hale getirme" definition="Verilerin hiçbir surette kişiyle ilişkilendirilemeyecek hale getirilmesi." />
                                </div>
                            </PolicySection>

                            <PolicySection title="Genel İlkeler" icon={Scale}>
                                <div className="space-y-6">
                                    <p>İŞBULSAM, KVKK 4. maddesi uyarınca aşağıdaki ilkelere uygun olarak kişisel veri işlemektedir:</p>
                                    <ul className="grid grid-cols-1 gap-4">
                                        {[
                                            { t: "Hukuka ve dürüstlük kurallarına uygun olma", d: "Veri işleme süreçleri yasalara tam uyumludur." },
                                            { t: "Doğru ve gerektiğinde güncel olma", d: "Verilerin doğruluğu için gerekli mekanizmalar kuruludur." },
                                            { t: "Belirli, açık ve meşru amaçlar için işlenme", d: "İşleme amaçları net ve yasaldır." },
                                            { t: "Bağlantılı, sınırlı ve ölçülü olma", d: "Sadece ihtiyaç duyulan veri, ihtiyaç duyulan kadar işlenir." },
                                            { t: "Gerekli süre kadar muhafaza edilme", d: "Yasal süreler sonunda veriler güvenle imha edilir." }
                                        ].map((item, i) => (
                                            <li key={i} className="flex gap-4 p-6 rounded-3xl bg-white border border-slate-100 shadow-sm group hover:border-orange-200 transition-colors">
                                                <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-500 flex items-center justify-center shrink-0 font-black text-sm">
                                                    {i + 1}
                                                </div>
                                                <div>
                                                    <h4 className="font-black text-slate-900 mb-1">{item.t}</h4>
                                                    <p className="text-sm text-slate-500 font-medium">{item.d}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </PolicySection>

                            <PolicySection title="İşlenen Veriler" icon={FileText}>
                                <div className="bg-slate-900 rounded-[40px] p-8 md:p-12 text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[80px] -mr-32 -mt-32" />
                                    <p className="text-slate-400 font-bold mb-8 italic">İşbulsam tarafından işlenen veri türleri başlıca şunlardır:</p>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                        <div className="space-y-4">
                                            <h4 className="text-orange-500 font-black text-xs uppercase tracking-widest">Kişisel Bilgiler</h4>
                                            <p className="text-sm font-bold opacity-80 leading-relaxed">İsim, soy isim, meslek, unvan, eğitim durumu, cinsiyet, medeni durum, askerlik bilgisi.</p>
                                        </div>
                                        <div className="space-y-4">
                                            <h4 className="text-orange-500 font-black text-xs uppercase tracking-widest">Kimlik Belgeleri</h4>
                                            <p className="text-sm font-bold opacity-80 leading-relaxed">Nüfus cüzdanı, pasaport veya sürücü belgesinde yer alan doğum tarihi, doğum yeri, kimlik no.</p>
                                        </div>
                                        <div className="space-y-4">
                                            <h4 className="text-orange-500 font-black text-xs uppercase tracking-widest">İletişim Verileri</h4>
                                            <p className="text-sm font-bold opacity-80 leading-relaxed">Adres, e-posta, telefon numarası ve görüşme kayıtları gibi sesli veriler.</p>
                                        </div>
                                    </div>
                                </div>
                            </PolicySection>

                            <PolicySection title="Veri Sahibi Hakları" icon={Shield}>
                                <p className="mb-8 font-bold text-slate-500">KVKK 11. Madde kapsamında her veri sahibi şu haklara sahiptir:</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {[
                                        "Veri işlenip işlenmediğini öğrenme",
                                        "İşlenmişse bilgi talep etme",
                                        "Amacını ve uygunluğunu sorgulama",
                                        "Aktarılan 3. kişileri bilme",
                                        "Eksik verileri düzelttirme",
                                        "Verilerin silinmesini talep etme",
                                        "İşlemlere itiraz etme",
                                        "Zararın giderilmesini talep etme"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                            <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                                            <span className="text-sm font-bold text-slate-700">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-12 p-8 rounded-[32px] bg-orange-50 border border-orange-100 space-y-4">
                                    <div className="flex items-center gap-3 text-orange-600 font-black text-xs uppercase tracking-widest">
                                        <AlertCircle size={16} /> Başvuru Süreci
                                    </div>
                                    <p className="text-sm font-bold text-slate-700 leading-relaxed">
                                        Talepleriniz en geç <strong>30 gün</strong> içerisinde ücretsiz olarak sonuçlandırılacaktır. Başvurularınızı şirketimize ait e-posta adresi üzerinden veya noter kanalıyla yazılı olarak iletebilirsiniz.
                                    </p>
                                </div>
                            </PolicySection>

                            <PolicySection title="Güvenlik Önlemleri" icon={Lock}>
                                <p>İŞBULSAM, verilerin muhafazasını sağlamak için gerekli her türlü idari ve teknik önlemi almaktadır:</p>
                                <div className="flex flex-wrap gap-3 mt-8">
                                    {["Erişim Yetkilendirmesi", "Log Kayıtları", "Uçtan Uca Şifreleme", "Gizlilik Taahhütnameleri", "Periyodik Denetimler", "Personel Eğitimleri"].map((item) => (
                                        <span key={item} className="px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-black text-slate-600 shadow-sm">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </PolicySection>
                        </div>

                        {/* Footer Links */}
                        <div className="pt-24 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic">
                                Son Güncelleme: 1 Ocak 2026 • © İŞBULSAM
                            </div>
                            <div className="flex items-center gap-6">
                                <Link href="/" className="text-slate-400 hover:text-orange-500 font-bold text-sm transition-colors">Ana Sayfaya Dön</Link>
                                <NavLink href="/iletisim" active>Bize Ulaşın</NavLink>
                            </div>
                        </div>

                        {/* Other Documents Quick Links Mobile Only */}
                        <div className="lg:hidden grid grid-cols-1 gap-4 pt-12">
                            <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] pl-4">Diğer Dökümanlar</h4>
                            <NavLink href="/aydinlatma-metni">Aydınlatma Metni</NavLink>
                            <NavLink href="/gizlilik-politikasi">Gizlilik Politikası</NavLink>
                            <NavLink href="/cerez-politikasi">Çerez Politikası</NavLink>
                        </div>
                    </div>
                </div>
            </main>

            <PremiumFooter />
        </div>
    );
}
