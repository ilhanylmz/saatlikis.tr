import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Instagram, Youtube, ExternalLink, Phone, ChevronDown, Mail, MapPin, ArrowRight } from 'lucide-react';
import { cn } from "@/lib/utils";

const Accordion = ({ title, children }) => {
    const [open, setOpen] = React.useState(false);
    return (
        <div className="border-b border-slate-200">
            <button onClick={() => setOpen(!open)} aria-expanded={open}
                className="w-full flex items-center justify-between py-4 text-left">
                <span className="text-sm font-bold text-slate-700">{title}</span>
                <ChevronDown size={16} className={cn("text-slate-400 transition-transform duration-300", open && "rotate-180")} />
            </button>
            <motion.div initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} className="overflow-hidden">
                <div className="pb-4">{children}</div>
            </motion.div>
        </div>
    );
};

const FLink = ({ href, children, external }) => {
    const cls = "block text-[13px] text-slate-500 hover:text-[#EA580C] transition-colors duration-200 py-[5px] font-medium";
    if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>;
    return <Link href={href} className={cls}>{children}</Link>;
};

const PremiumFooter = () => {
    const { settings = {} } = usePage().props;
    const year = new Date().getFullYear();
    const siteName = settings.site_name || 'Saatlik İş';
    const phone = settings.contact_phone || '0216 706 05 60';
    const email = settings.contact_email || 'bilgi@saatlikis.tr';
    const address = settings.contact_address || 'Ümraniye, İstanbul';

    return (
        <footer className="font-jakarta overflow-x-hidden">

            {/* Main Footer */}
            <div className="bg-[#F8FAFC] border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-6 pt-14 pb-10">

                    {/* Desktop */}
                    <div className="hidden lg:grid grid-cols-12 gap-x-8 gap-y-10">
                        {/* Brand — 4 cols */}
                        <div className="col-span-4 pr-8">
                            <Link href="/">
                                <img src="/images/logo.png" alt={siteName} className="h-8 w-auto mb-4" />
                            </Link>
                            <p className="text-slate-500 text-[13px] leading-relaxed mb-6 font-medium">
                                Türkiye'nin yeni nesil saatlik iş platformu. İş arayanlar ve işverenler için hızlı, güvenli ve kolay iş bulma deneyimi.
                            </p>
                            <div className="space-y-3 mb-6">
                                <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-slate-500 hover:text-[#EA580C] transition-colors group">
                                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-orange-50 transition-colors">
                                        <Phone size={14} className="text-slate-400 group-hover:text-[#EA580C]" />
                                    </div>
                                    <span className="text-[13px] font-semibold">{phone}</span>
                                </a>
                                <a href={`mailto:${email}`} className="flex items-center gap-3 text-slate-500 hover:text-[#EA580C] transition-colors group">
                                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-orange-50 transition-colors">
                                        <Mail size={14} className="text-slate-400 group-hover:text-[#EA580C]" />
                                    </div>
                                    <span className="text-[13px] font-semibold">{email}</span>
                                </a>
                                <div className="flex items-center gap-3 text-slate-500">
                                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                                        <MapPin size={14} className="text-slate-400" />
                                    </div>
                                    <span className="text-[13px] font-semibold">{address}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                {settings.social_instagram && (
                                    <a href={settings.social_instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                                        className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-gradient-to-br hover:from-[#f09433] hover:to-[#dc2743] hover:text-white transition-all">
                                        <Instagram size={16} />
                                    </a>
                                )}
                                {settings.social_youtube && (
                                    <a href={settings.social_youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                                        className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-[#FF0000] hover:text-white transition-all">
                                        <Youtube size={16} />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Platformumuz — 2 cols */}
                        <div className="col-span-2">
                            <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.15em] mb-5">Platformumuz</h4>
                            <nav className="space-y-0.5">
                                <FLink href="/ilanlar">İş İlanları</FLink>
                                <FLink href="/blog">Blog</FLink>
                                <FLink href="/sss">Sıkça Sorulan Sorular</FLink>
                                <FLink href="/iletisim">İletişim</FLink>
                            </nav>
                        </div>

                        {/* Kurumsal — 2 cols */}
                        <div className="col-span-2">
                            <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.15em] mb-5">Kurumsal</h4>
                            <nav className="space-y-0.5">
                                <FLink href="/hakkimizda">Hakkımızda</FLink>
                                <FLink href="https://panel.saatlikis.tr" external>İşveren Paneli <ExternalLink size={10} className="inline ml-1 opacity-40" /></FLink>
                                <FLink href="https://panel.saatlikis.tr/register" external>İşveren Kayıt <ExternalLink size={10} className="inline ml-1 opacity-40" /></FLink>
                            </nav>
                        </div>

                        {/* Yasal — 4 cols */}
                        <div className="col-span-4">
                            <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.15em] mb-5">Yasal</h4>
                            <div className="grid grid-cols-2 gap-x-6">
                                <nav className="space-y-0.5">
                                    <FLink href="/gizlilik-politikasi">Gizlilik Politikası</FLink>
                                    <FLink href="/kvkk">KVKK Aydınlatma</FLink>
                                    <FLink href="/aydinlatma-metni">Aydınlatma Metni</FLink>
                                    <FLink href="/cerez-politikasi">Çerez Politikası</FLink>
                                </nav>
                                <nav className="space-y-0.5">
                                    <FLink href="/mesafeli-satis-sozlesmesi">Mesafeli Satış Sözleşmesi</FLink>
                                    <FLink href="/teslimat-iade">Teslimat ve İade</FLink>
                                    <FLink href="/ssl-sertifikasi">SSL Sertifikası</FLink>
                                </nav>
                            </div>
                        </div>
                    </div>

                    {/* Popüler Şehirler & Kategoriler - SEO Links */}
                    <div className="hidden lg:block mt-10 pt-8 border-t border-slate-200">
                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.15em] mb-4">Popüler Şehirler</h4>
                                <div className="flex flex-wrap gap-x-4 gap-y-1">
                                    {[
                                        { name: 'İstanbul', slug: 'istanbul' },
                                        { name: 'Ankara', slug: 'ankara' },
                                        { name: 'İzmir', slug: 'izmir' },
                                        { name: 'Bursa', slug: 'bursa' },
                                        { name: 'Antalya', slug: 'antalya' },
                                        { name: 'Adana', slug: 'adana' },
                                        { name: 'Konya', slug: 'konya' },
                                        { name: 'Gaziantep', slug: 'gaziantep' },
                                        { name: 'Kocaeli', slug: 'kocaeli' },
                                        { name: 'Mersin', slug: 'mersin' },
                                    ].map(city => (
                                        <FLink key={city.slug} href={`/${city.slug}-is-ilanlari`}>{city.name} İş İlanları</FLink>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.15em] mb-4">Popüler Kategoriler</h4>
                                <div className="flex flex-wrap gap-x-4 gap-y-1">
                                    {[
                                        { name: 'Restoran & Cafe', slug: 'restoran' },
                                        { name: 'Depo & Lojistik', slug: 'depo-lojistik' },
                                        { name: 'Kurye & Dağıtım', slug: 'kurye-dagitim' },
                                        { name: 'Mağaza & Satış', slug: 'magaza-satis' },
                                        { name: 'Temizlik', slug: 'temizlik' },
                                        { name: 'Gıda & Mutfak', slug: 'gida-mutfak' },
                                        { name: 'Etkinlik & Fuar', slug: 'etkinlik-fuar' },
                                        { name: 'Konaklama & Turizm', slug: 'konaklama-turizm' },
                                    ].map(cat => (
                                        <FLink key={cat.slug} href={`/${cat.slug}-ilanlari`}>{cat.name}</FLink>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile */}
                    <div className="lg:hidden">
                        <div className="text-center mb-8">
                            <p className="text-slate-500 text-[12px] leading-relaxed font-medium max-w-xs mx-auto">
                                Türkiye'nin yeni nesil saatlik iş platformu.
                            </p>
                        </div>
                        <Accordion title="Platformumuz">
                            <nav className="space-y-1 pl-1">
                                <FLink href="/ilanlar">İş İlanları</FLink>
                                <FLink href="/blog">Blog</FLink>
                                <FLink href="/sss">Sıkça Sorulan Sorular</FLink>
                                <FLink href="/iletisim">İletişim</FLink>
                            </nav>
                        </Accordion>
                        <Accordion title="Kurumsal">
                            <nav className="space-y-1 pl-1">
                                <FLink href="/hakkimizda">Hakkımızda</FLink>
                                <FLink href="https://panel.saatlikis.tr" external>İşveren Paneli</FLink>
                                <FLink href="https://panel.saatlikis.tr/register" external>İşveren Kayıt</FLink>
                            </nav>
                        </Accordion>
                        <Accordion title="Yasal Dokümanlar">
                            <nav className="space-y-1 pl-1">
                                <FLink href="/gizlilik-politikasi">Gizlilik Politikası</FLink>
                                <FLink href="/kvkk">KVKK Aydınlatma</FLink>
                                <FLink href="/aydinlatma-metni">Aydınlatma Metni</FLink>
                                <FLink href="/cerez-politikasi">Çerez Politikası</FLink>
                                <FLink href="/mesafeli-satis-sozlesmesi">Mesafeli Satış Sözleşmesi</FLink>
                                <FLink href="/teslimat-iade">Teslimat ve İade</FLink>
                                <FLink href="/ssl-sertifikasi">SSL Sertifikası</FLink>
                            </nav>
                        </Accordion>
                        <div className="mt-8 space-y-4">
                            <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-2 text-slate-500 hover:text-[#EA580C] transition-colors">
                                <Phone size={14} />
                                <span className="text-sm font-bold">{phone}</span>
                            </a>
                            <div className="flex items-center justify-center gap-2">
                                {settings.social_instagram && (
                                    <a href={settings.social_instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                                        className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-gradient-to-br hover:from-[#f09433] hover:to-[#dc2743] hover:text-white transition-all">
                                        <Instagram size={16} />
                                    </a>
                                )}
                                {settings.social_youtube && (
                                    <a href={settings.social_youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                                        className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-[#FF0000] hover:text-white transition-all">
                                        <Youtube size={16} />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* İŞKUR Bilgilendirme */}
            <div className="bg-[#F8FAFC]">
                <div className="max-w-7xl mx-auto px-6 pb-6">
                    <div className="rounded-2xl border border-slate-200 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8">
                        <div className="shrink-0">
                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl border border-slate-200 flex items-center justify-center p-2.5">
                                <img src="/assets/footer/iskur.webp" alt="Türkiye İş Kurumu (İŞKUR)" className="w-full h-full object-contain" />
                            </div>
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <h5 className="text-sm font-black text-slate-800 mb-2 uppercase tracking-wide">İşbulsam Özel İstihdam Bürosu</h5>
                            <p className="text-[13px] text-slate-500 leading-relaxed font-medium">
                                İŞBULSAM Yazılım ve İnsan Kaynakları Limited Şirketi, Türkiye İş Kurumu tarafından 15/09/2025 tarih ve 19087417 sayılı karar uyarınca, 22/09/2025 – 21/09/2028 tarihleri arasında faaliyet göstermek üzere Özel İstihdam Bürosu olarak yetkilendirilmiştir. (Belge No: 1902, Belge Tarihi: 16/09/2025).
                                <br />4904 sayılı Türkiye İş Kurumu Kanunu gereği iş arayanlardan ücret alınması yasaktır.
                            </p>
                        </div>
                    </div>

                    {/* Brand Logo — Ortada */}
                    <div className="mt-6 flex justify-center">
                        <Link href="/">
                            <img src="/images/logobrand.png" alt={siteName} width={364} height={32} loading="lazy" decoding="async" className="h-8 w-auto" />
                        </Link>
                    </div>

                    {/* Copyright */}
                    <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <img src="/assets/footer/isbulsam.svg" alt="İŞBULSAM" className="h-5 w-auto" />
                            <p className="text-[12px] text-slate-500 font-medium">
                                Bu bir <span className="font-bold text-slate-600">İŞBULSAM</span> markasıdır.
                            </p>
                        </div>
                        <p className="text-[11px] text-slate-400 font-medium">
                            Türkiye, İstanbul
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default PremiumFooter;
