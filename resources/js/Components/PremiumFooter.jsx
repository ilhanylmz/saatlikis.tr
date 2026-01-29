import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Instagram, Youtube, MapPin, ExternalLink, Phone } from 'lucide-react';

const PremiumFooter = () => {
    const { settings = {} } = usePage().props;

    // Dynamic Values
    const description = settings.footer_description || 'İş arayanlar ve işverenler için yeni nesil platform. Hızlı, güvenli ve kolay iş bulma deneyimi.';
    const copyright = settings.footer_copyright || '© 2026 Saatlik İş. Tüm hakları saklıdır.';
    const phone = settings.contact_phone || '0216 706 05 60';
    const email = settings.contact_email || 'info@saatlikis.tr';
    const socialInsta = settings.social_instagram || '#';
    const socialTwitter = settings.social_twitter || '#';

    return (
        <footer className="py-10 px-6 bg-[#FCFCFD] border-t border-slate-200 overflow-x-hidden font-jakarta">
            <div className="max-w-7xl 2xl:max-w-[1440px] mx-auto">
                {/* Desktop Layout */}
                <div className="hidden lg:grid lg:grid-cols-4 gap-12 pb-8">
                    {/* Column 1: Brand Info */}
                    <div className="space-y-3 flex flex-col items-start text-left">
                        <Link href="/" className="inline-block">
                            <img src="/images/logo.png" alt="Saatlik İş" className="h-7 w-auto" />
                        </Link>
                        <p className="text-slate-500 text-[13px] leading-relaxed font-medium max-w-[280px]">
                            {description}
                        </p>
                        <div>
                            <a href={`tel:${phone}`} className="text-lg font-bold text-slate-900 hover:text-[#EA580C] transition-colors block mb-0.5">
                                {phone}
                            </a>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Hafta içi 09:00 - 18:00</p>
                        </div>
                    </div>

                    {/* Column 2: Ürün */}
                    <div className="space-y-3 flex flex-col items-start text-left">
                        <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Ürün</h4>
                        <ul className="space-y-2">
                            <li><Link href="/ilanlar" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">İş İlanları</Link></li>
                            <li><a href="https://panel.saatlikis.tr/register" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">İlan Ver</a></li>
                            <li><Link href="/blog" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Kurumsal */}
                    <div className="space-y-3 flex flex-col items-start text-left">
                        <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Kurumsal</h4>
                        <ul className="space-y-2">
                            <li><Link href="/hakkimizda" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Hakkımızda</Link></li>
                            <li><Link href="/iletisim" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">İletişim</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Yasal */}
                    <div className="space-y-3 flex flex-col items-start text-left">
                        <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Yasal</h4>
                        <ul className="space-y-2">
                            <li><Link href="/kvkk" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">KVKK Politikası</Link></li>
                            <li><Link href="/aydinlatma-metni" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Aydınlatma Metni</Link></li>
                            <li><Link href="/gizlilik-politikasi" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Gizlilik Politikası</Link></li>
                            <li><Link href="/cerez-politikasi" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Çerez Politikası</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Mobile Layout */}
                <div className="lg:hidden pb-8 space-y-6">
                    {/* Brand Info */}
                    <div className="space-y-3 flex flex-col items-start text-left">
                        <Link href="/" className="inline-block">
                            <img src="/images/logo.png" alt="Saatlik İş" className="h-7 w-auto" />
                        </Link>
                        <p className="text-slate-500 text-[13px] leading-relaxed font-medium max-w-[280px]">
                            {description}
                        </p>
                        <div>
                            <a href={`tel:${phone}`} className="text-lg font-bold text-slate-900 hover:text-[#EA580C] transition-colors block mb-0.5">
                                {phone}
                            </a>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Hafta içi 09:00 - 18:00</p>
                        </div>
                    </div>

                    {/* Section Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                        {/* Ürün */}
                        <div className="space-y-3 flex flex-col items-start text-left">
                            <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Ürün</h4>
                            <ul className="space-y-2">
                                <li><Link href="/ilanlar" className="text-[11px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">İş İlanları</Link></li>
                                <li><Link href="/blog" className="text-[11px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Blog</Link></li>
                            </ul>
                        </div>

                        {/* Kurumsal */}
                        <div className="space-y-3 flex flex-col items-start text-left">
                            <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Kurumsal</h4>
                            <ul className="space-y-2">
                                <li><Link href="/hakkimizda" className="text-[11px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Hakkımızda</Link></li>
                                <li><Link href="/iletisim" className="text-[11px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">İletişim</Link></li>
                            </ul>
                        </div>

                        {/* Yasal */}
                        <div className="space-y-3 flex flex-col items-start text-left col-span-2 sm:col-span-1">
                            <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Yasal</h4>
                            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2">
                                <li><Link href="/kvkk" className="text-[11px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">KVKK</Link></li>
                                <li><Link href="/aydinlatma-metni" className="text-[11px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Aydınlatma</Link></li>
                                <li><Link href="/gizlilik-politikasi" className="text-[11px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Gizlilik</Link></li>
                                <li><Link href="/cerez-politikasi" className="text-[11px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Çerezler</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* İŞKUR Warning Section - Improved Mobile Styling */}
                <div className="mb-6">
                    <div className="max-w-[1280px] mx-auto bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-2xl md:rounded-[24px] p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 md:gap-6 lg:gap-8 shadow-sm">
                        <div className="flex items-start gap-3 md:gap-4 lg:gap-6 flex-1">
                            <div className="w-10 h-10 md:w-12 md:h-12 shrink-0 bg-orange-50 rounded-xl md:rounded-full flex items-center justify-center p-2">
                                <img src="/assets/footer/iskur.webp" alt="İŞKUR" className="w-full h-full object-contain" />
                            </div>
                            <div className="space-y-1.5 md:space-y-2">
                                <h5 className="text-[13px] md:text-[15px] font-black text-[#0F172A] leading-tight">İşbulsam Yazılım ve İnsan Kaynakları Limited Şirketi</h5>
                                <div className="space-y-1 text-[11px] md:text-[13px] text-slate-600 font-medium leading-relaxed">
                                    <p className="leading-snug">Türkiye İş Kurumu'nun 16.09.2025 tarih ve 1902 numaralı izin belgesi ile faaliyet göstermektedir.</p>
                                    <p className="text-[#E11D48] font-black italic text-[11px] md:text-[13px] leading-snug">4904 sayılı kanun uyarınca iş arayanlardan ücret alınması yasaktır.</p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:pl-8 lg:border-l border-slate-200 flex flex-col items-start lg:items-end gap-1 shrink-0 w-full lg:w-auto lg:max-w-[300px]">
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em]">Şirket Adresi</span>
                            <div className="flex items-start gap-2 text-[11px] md:text-[13px] font-bold text-slate-700 text-left lg:text-right leading-[1.5]">
                                <MapPin size={13} className="text-orange-500 shrink-0 mt-0.5" />
                                <span>Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar - Constrained to 1280px to align with ISKUR section */}
                <div className="pt-10 border-t border-slate-100">
                    <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 md:gap-6">
                        {/* Left: Copyright */}
                        <div className="flex-1 flex justify-center md:justify-start">
                            <p className="text-[13px] font-bold text-slate-400 tracking-tight">
                                {copyright}
                            </p>
                        </div>

                        {/* Center: Brand Remark */}
                        <div className="flex-1 flex flex-col items-center gap-3">
                            <img src="/assets/footer/isbulsam.svg" alt="İŞBULSAM" className="h-4 w-auto opacity-80" />
                            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-100 shadow-sm">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Bir</span>
                                <span className="text-[11px] font-black text-blue-600 uppercase tracking-widest">İŞBULSAM</span>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Markasıdır</span>
                            </div>
                        </div>

                        {/* Right: Social Media */}
                        <div className="flex-1 flex justify-center md:justify-end">
                            <div className="flex items-center gap-3">
                                <a
                                    href="https://www.instagram.com/saatlikis.tr/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-white hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:border-transparent transition-all duration-300 shadow-sm group"
                                >
                                    <Instagram size={18} />
                                </a>
                                <a
                                    href="https://www.youtube.com/@saatlikis"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#FF0000] hover:border-transparent transition-all duration-300 shadow-sm group"
                                >
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default PremiumFooter;
