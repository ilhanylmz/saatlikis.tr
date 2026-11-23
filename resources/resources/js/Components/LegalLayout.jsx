import React from 'react';
import { Link } from '@inertiajs/react';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import { FileText, Download } from 'lucide-react';
import { cn } from "@/lib/utils";
import SEOHead from '@/Components/SEOHead';

const NavLink = ({ href, active, children }) => (
    <Link
        href={href}
        className={cn(
            "block px-4 py-2.5 text-sm font-medium transition-colors border-l-2",
            active
                ? "border-slate-900 bg-slate-50 text-slate-900"
                : "border-transparent text-slate-600 hover:border-slate-300 hover:bg-slate-50"
        )}
    >
        {children}
    </Link>
);

export const PolicySection = ({ id, title, children }) => (
    <section id={id} className="scroll-mt-32 space-y-4 mb-12">
        <h2 className="text-[22px] md:text-[26px] font-bold text-slate-900 leading-tight pb-3 border-b-2 border-slate-900">
            {title}
        </h2>
        <div className="text-slate-700 text-[15px] leading-[1.7] space-y-4">
            {children}
        </div>
    </section>
);

export default function LegalLayout({ title, subtitle, seoTitle, seoDescription, canonical, activePage, noIndex, children }) {
    return (
        <div className="min-h-screen bg-white font-jakarta text-slate-900 antialiased">
            <SEOHead
                title={seoTitle}
                description={seoDescription}
                canonical={canonical}
                noIndex={noIndex}
            />
            <PremiumNavbar />

            <main className="pt-24 md:pt-32 pb-24 px-6">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">

                    {/* Left Sidebar - Navigation */}
                    <aside className="lg:w-64 shrink-0">
                        <div className="lg:sticky lg:top-32 space-y-8">
                            <div className="space-y-2">
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-4 mb-4">
                                    Yasal Dökümanlar
                                </h4>
                                <nav className="space-y-1">
                                    <NavLink href="/kvkk" active={activePage === 'kvkk'}>
                                        KVKK Politikası
                                    </NavLink>
                                    <NavLink href="/aydinlatma-metni" active={activePage === 'aydinlatma'}>
                                        Aydınlatma Metni
                                    </NavLink>
                                    <NavLink href="/gizlilik-politikasi" active={activePage === 'gizlilik'}>
                                        Gizlilik Politikası
                                    </NavLink>
                                    <NavLink href="/cerez-politikasi" active={activePage === 'cerez'}>
                                        Çerez Politikası
                                    </NavLink>
                                </nav>
                            </div>

                            <div className="hidden lg:block p-6 bg-slate-50 border border-slate-200">
                                <div className="flex items-center gap-3 mb-4">
                                    <FileText size={20} className="text-slate-600" />
                                    <h5 className="font-semibold text-sm text-slate-900">Döküman İşlemleri</h5>
                                </div>
                                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                                    Bu dökümanı yazdırabilir veya PDF olarak kaydedebilirsiniz.
                                </p>
                                <button
                                    onClick={() => window.print()}
                                    className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2"
                                >
                                    <Download size={14} />
                                    Yazdır / PDF
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Right Content */}
                    <div className="flex-1 max-w-4xl">
                        {/* Header */}
                        <header className="space-y-4 pb-8 mb-12 border-b-2 border-slate-900">
                            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                {subtitle}
                            </div>
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                                {title}
                            </h1>
                            <div className="text-slate-600 text-sm leading-relaxed">
                                İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ
                            </div>
                        </header>

                        {/* Mobile Print Button */}
                        <div className="lg:hidden mb-8 p-4 bg-slate-50 border border-slate-200 flex items-center justify-between">
                            <div className="flex items-center gap-3 text-slate-600">
                                <FileText size={20} />
                                <span className="font-semibold text-sm text-slate-900">Yazdır veya İndir</span>
                            </div>
                            <button onClick={() => window.print()} className="p-2 bg-slate-900 text-white hover:bg-slate-800 transition-colors">
                                <Download size={16} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="space-y-12">
                            {children}
                        </div>

                        {/* Footer */}
                        <div className="pt-12 mt-16 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                            <div className="text-xs text-slate-500">
                                Son Güncelleme: 1 Ocak 2026 • © İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LTD. ŞTİ.
                            </div>
                            <Link href="/" className="text-slate-600 hover:text-slate-900 font-medium text-sm transition-colors">
                                Ana Sayfaya Dön
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <PremiumFooter />
        </div>
    );
}
