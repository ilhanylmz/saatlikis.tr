import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Instagram, Youtube, MapPin, ExternalLink, Phone, ChevronDown, Plus } from 'lucide-react';
import { cn } from "@/lib/utils";
import OptimizedImage from '@/Components/OptimizedImage';

const MobileFooterAccordion = ({ title, children }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    return (
        <div className="border border-slate-100 rounded-2xl bg-white overflow-hidden transition-all duration-300">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
            >
                <span className="text-[15px] font-[1000] text-[#0F172A] uppercase tracking-wider">{title}</span>
                <div className={cn("transition-transform duration-300", isOpen ? "rotate-180" : "rotate-0")}>
                    <ChevronDown size={18} className="text-slate-400" />
                </div>
            </button>
            <motion.div
                initial={false}
                animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                className="overflow-hidden bg-slate-50/30 px-6"
            >
                {children}
            </motion.div>
        </div>
    );
};

const PremiumFooter = () => {
    const { settings = {} } = usePage().props;

    // Dynamic Values
    const description = settings.footer_description || 'İş arayanlar ve işverenler için yeni nesil platform. Hızlı, güvenli ve kolay iş bulma deneyimi.';
    const copyright = settings.footer_copyright || `© ${new Date().getFullYear()} ${settings.site_name || 'Saatlik İş'}. Tüm hakları saklıdır.`;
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
                            <OptimizedImage
                                src="/images/logo.png"
                                alt="Saatlik İş"
                                width={112}
                                height={28}
                                className="h-7 w-auto"
                            />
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
                        <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Hızlı Link</h4>
                        <ul className="space-y-2">
                            <li><Link href="/ilanlar" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">İş İlanları</Link></li>
                            <li><Link href="/blog" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Kurumsal */}
                    <div className="space-y-3 flex flex-col items-start text-left">
                        <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em]">Kurumsal</h4>
                        <ul className="space-y-2">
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
                            <li><Link href="/mesafeli-satis-sozlesmesi" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Mesafeli Satış Sözleşmesi</Link></li>
                            <li><Link href="/teslimat-iade" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">Teslimat ve İade</Link></li>
                            <li><Link href="/ssl-sertifikasi" className="text-[13px] text-slate-500 font-bold hover:text-[#EA580C] transition-all">SSL Sertifikası</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Mobile Layout - Premium Accordion Style */}
                <div className="lg:hidden pb-10 space-y-8">
                    {/* Brand Info */}
                    <div className="flex flex-col items-center text-center space-y-4">
                        <Link href="/" className="inline-block transform active:scale-95 transition-transform">
                            <OptimizedImage
                                src="/images/logo.png"
                                alt="Saatlik İş"
                                width={128}
                                height={32}
                                className="h-8 w-auto mx-auto"
                            />
                        </Link>
                        <p className="text-slate-500 text-[14px] leading-relaxed font-medium max-w-[320px]">
                            {description}
                        </p>

                        <div className="flex flex-col items-center gap-1 py-4 px-6 bg-white border border-slate-100 rounded-2xl shadow-sm w-full">
                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest leading-none">Müşteri Destek</span>
                            <a href={`tel:${phone}`} className="text-xl font-black text-[#0F172A] hover:text-[#EA580C] transition-colors flex items-center gap-2">
                                <Phone size={18} className="text-[#EA580C]" />
                                {phone}
                            </a>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Hafta içi 09:00 - 18:00</p>
                        </div>
                    </div>

                    {/* Links Accordion */}
                    <div className="space-y-3">
                        <MobileFooterAccordion title="Hızlı Link">
                            <ul className="space-y-4 pt-2 pb-4">
                                <li><Link href="/blog" className="flex items-center justify-between text-[14px] text-slate-600 font-bold">Blog <ChevronDown size={14} className="-rotate-90 opacity-40" /></Link></li>
                            </ul>
                        </MobileFooterAccordion>

                        <MobileFooterAccordion title="Kurumsal">
                            <ul className="space-y-4 pt-2 pb-4">
                                <li><Link href="/iletisim" className="flex items-center justify-between text-[14px] text-slate-600 font-bold">İletişim (Bize Ulaşın) <ChevronDown size={14} className="-rotate-90 opacity-40" /></Link></li>
                            </ul>
                        </MobileFooterAccordion>

                        <MobileFooterAccordion title="Yasal Dokümanlar">
                            <ul className="space-y-4 pt-2 pb-4">
                                <li><Link href="/kvkk" className="flex items-center justify-between text-[14px] text-slate-600 font-bold">KVKK Politikası <ChevronDown size={14} className="-rotate-90 opacity-40" /></Link></li>
                                <li><Link href="/aydinlatma-metni" className="flex items-center justify-between text-[14px] text-slate-600 font-bold">Aydınlatma Metni <ChevronDown size={14} className="-rotate-90 opacity-40" /></Link></li>
                                <li><Link href="/gizlilik-politikasi" className="flex items-center justify-between text-[14px] text-slate-600 font-bold">Gizlilik Politikası <ChevronDown size={14} className="-rotate-90 opacity-40" /></Link></li>
                                <li><Link href="/cerez-politikasi" className="flex items-center justify-between text-[14px] text-slate-600 font-bold">Çerez Politikası <ChevronDown size={14} className="-rotate-90 opacity-40" /></Link></li>
                                <li><Link href="/mesafeli-satis-sozlesmesi" className="flex items-center justify-between text-[14px] text-slate-600 font-bold">Mesafeli Satış Sözleşmesi <ChevronDown size={14} className="-rotate-90 opacity-40" /></Link></li>
                                <li><Link href="/teslimat-iade" className="flex items-center justify-between text-[14px] text-slate-600 font-bold">Teslimat ve İade <ChevronDown size={14} className="-rotate-90 opacity-40" /></Link></li>
                                <li><Link href="/ssl-sertifikasi" className="flex items-center justify-between text-[14px] text-slate-600 font-bold">SSL Sertifikası <ChevronDown size={14} className="-rotate-90 opacity-40" /></Link></li>
                            </ul>
                        </MobileFooterAccordion>
                    </div>
                </div>

                {/* İŞKUR Warning Section - Improved Mobile Styling */}
                <div className="mb-8">
                    <div className="max-w-[1280px] mx-auto bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-[2rem] md:rounded-[24px] p-6 lg:p-8 flex flex-col lg:flex-row items-center lg:items-center justify-between gap-6 md:gap-6 lg:gap-8 shadow-sm">
                        <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 md:gap-4 lg:gap-6 flex-1">
                            <div className="w-14 h-14 md:w-12 md:h-12 shrink-0 bg-orange-50 rounded-2xl flex items-center justify-center p-3">
                                <OptimizedImage src="/assets/footer/iskur.webp" alt="İŞKUR" width={56} height={56} className="w-full h-full object-contain" />
                            </div>
                            <div className="space-y-2">
                                <h5 className="text-[14px] md:text-[15px] font-black text-[#0F172A] leading-tight">İşbulsam Yazılım ve İnsan Kaynakları Limited Şirketi</h5>
                                <div className="space-y-1 text-[12px] md:text-[13px] text-slate-600 font-medium leading-relaxed">
                                    <p>Türkiye İş Kurumu'nun 16.09.2025 tarih ve 1902 numaralı izin belgesi ile faaliyet göstermektedir.</p>
                                    <p className="text-[#E11D48] font-black italic">4904 sayılı kanun uyarınca iş arayanlardan ücret alınması yasaktır.</p>
                                </div>
                            </div>
                        </div>

                        <div className="w-full sm:w-auto lg:pl-8 lg:border-l border-slate-200 flex flex-col items-center lg:items-end gap-1 shrink-0 lg:max-w-[300px]">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Şirket Adresi</span>
                            <div className="flex items-start justify-center lg:justify-end gap-2 text-[12px] md:text-[13px] font-bold text-slate-700 text-center lg:text-right leading-[1.6]">
                                <MapPin size={14} className="text-orange-500 shrink-0 mt-0.5" />
                                <span>{settings.contact_address || "Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul"}</span>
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

                    {/* Payment Methods Section */}
                    <div className="mt-8 pt-8 border-t border-slate-100">
                        <div className="max-w-[1280px] mx-auto">
                            <div className="flex flex-col items-center gap-6">
                                <div className="text-center">
                                    <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Güvenli Ödeme</h5>
                                    <div className="flex items-center justify-center gap-6 flex-wrap">
                                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-all duration-300 hover:scale-105">
                                            <img src="/images/logobrand.png" alt="Ödeme Yöntemleri" className="h-10 w-auto" />
                                        </div>
                                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-md transition-all duration-300 hover:scale-105">
                                            <img src="/images/ileode.png" alt="iyzico ile Öde" className="h-10 w-auto" />
                                        </div>
                                    </div>
                                </div>
                                <Link 
                                    href="/ssl-sertifikasi" 
                                    className="inline-flex items-center gap-2 text-[11px] font-bold text-slate-500 hover:text-[#EA580C] transition-colors group"
                                >
                                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                    <span className="uppercase tracking-wider">256-bit SSL Güvenli Alışveriş</span>
                                    <ChevronDown size={12} className="-rotate-90 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default PremiumFooter;
