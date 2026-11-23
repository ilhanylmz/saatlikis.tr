import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, usePage } from '@inertiajs/react';
import { Menu as MenuIcon, X, ArrowRight, Utensils, Box, Truck, UserPlus, Briefcase, ChevronDown, Sparkles, ChevronRight, Headset } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from "@/lib/utils";
import SkipToContent from '@/Components/SkipToContent';
import OptimizedImage from '@/Components/OptimizedImage';

// ... (keep MenuItem, ProductItem, HoveredLink as is, but import usePage)

export default function PremiumNavbar({ variant = 'light' }) {
    const { settings = {} } = usePage().props;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [expandedItem, setExpandedItem] = useState(null);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const isDark = variant === 'dark';
    const textColor = isDark ? 'text-white' : 'text-slate-900';
    const mobileButtonBg = isDark ? 'bg-white/10 text-white' : 'bg-slate-100 text-slate-900';

    // Settings Defaults
    const navbarTitle = settings.site_name || 'Saatlik İş';
    const registerUrl = "https://panel.saatlikis.tr/register";
    const loginUrl = "https://panel.saatlikis.tr/login";

    const menuItems = [
        { name: 'Blog', href: '/blog', icon: '/assets/hero/kariyer-icon.png' },
        { name: 'Bize Ulaşın', href: '/iletisim', iconComponent: Headset },
    ];

    return (
        <>
            <SkipToContent />
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ type: "spring", damping: 20, stiffness: 100 }}
                className={cn(
                    "sticky top-0 z-[100] w-full h-[76px] backdrop-blur-2xl transition-all duration-300 border-b",
                    isDark
                        ? "bg-slate-900/70 border-slate-800/50 shadow-[0_4px_30px_rgba(0,0,0,0.3)] text-white"
                        : "bg-white/70 border-slate-200/40 shadow-[0_2px_20px_rgba(0,0,0,0.02)] text-slate-900 supports-[backdrop-filter]:bg-white/60"
                )}
            >
                <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-full flex items-center justify-between">
                    {/* Logo Area */}
                    <div className="flex-1 flex items-center">
                        <a href="/" className="flex items-center gap-2 group pointer-events-auto">
                            <img
                                src="/images/logo.png"
                                alt="Saatlik İş"
                                width={32}
                                height={32}
                                loading="eager"
                                fetchpriority="high"
                                decoding="async"
                                className={cn(
                                    "h-8 w-auto transition-transform duration-300 group-hover:scale-105",
                                    isDark ? "brightness-0 invert" : ""
                                )}
                            />
                        </a>
                    </div>

                    {/* Desktop Navigation */}
                    {/* Desktop Navigation - Magical Floating Pill Effect */}
                    <nav className="hidden lg:flex items-center justify-center flex-[2] h-full" onMouseLeave={() => setHoveredIndex(null)}>
                        <div className="flex items-center gap-1 h-full px-4">
                            {[
                                { name: 'İş İlanları', href: '/ilanlar', icon: '/assets/hero/isara-icon.png' },
                                { name: 'İlan Ver', href: 'https://panel.saatlikis.tr/register', icon: '/assets/hero/isveren-icon.png', isExternal: true },
                                { name: 'Blog', href: '/blog', icon: '/assets/hero/kariyer-icon.png' },
                                { name: 'Bize Ulaşın', href: '/iletisim', iconComponent: Headset },
                            ].map((link, index) => {
                                const Icon = link.iconComponent;
                                const isHovered = hoveredIndex === index;

                                // Wrapper meant for Link or a tag
                                const Wrapper = link.isExternal ? 'a' : Link;

                                return (
                                    <Wrapper
                                        key={link.name}
                                        href={link.href}
                                        onMouseEnter={() => setHoveredIndex(index)}
                                        className="relative px-5 py-2.5 rounded-full font-bold text-[13px] transition-colors duration-300"
                                    >
                                        {/* The Magical Sliding Background */}
                                        {hoveredIndex === index && (
                                            <motion.span
                                                layoutId="nav-pill"
                                                className="absolute inset-0 bg-slate-100 rounded-full -z-10"
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}

                                        {/* Content */}
                                        <span className={cn(
                                            "relative z-10 flex items-center gap-2.5 transition-colors duration-300",
                                            isHovered ? "text-orange-600" : textColor
                                        )}>
                                            {link.icon ? (
                                                <img
                                                    src={link.icon}
                                                    alt=""
                                                    className={cn(
                                                        "w-4 h-4 object-contain transition-all duration-300",
                                                        isHovered
                                                            ? "opacity-100 [filter:invert(34%)_sepia(98%)_saturate(1804%)_hue-rotate(352deg)_brightness(98%)_contrast(91%)]"
                                                            : "opacity-60 grayscale"
                                                    )}
                                                />
                                            ) : (
                                                <Icon size={16} className={cn("transition-colors duration-300", isHovered ? "text-orange-600" : "text-slate-400")} />
                                            )}
                                            {link.name}
                                        </span>
                                    </Wrapper>
                                );
                            })}
                        </div>
                    </nav>

                    {/* Actions */}
                    <div className="flex-1 hidden lg:flex items-center justify-end gap-3 shrink-0">
                        <a href="https://panel.saatlikis.tr/login" className="px-6 py-2.5 bg-orange-600 text-white rounded-full font-bold text-[13px] hover:bg-orange-700 transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20 active:scale-95">
                            Giriş Yap / Kaydol
                            <ArrowRight size={14} />
                        </a>
                    </div>                    {/* Mobile Button */}
                    <div className="lg:hidden flex justify-end">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
                            aria-expanded={mobileMenuOpen}
                            className={cn("p-2 rounded-lg transition-all active:scale-95 relative z-[10000]", mobileButtonBg)}
                        >
                            {mobileMenuOpen ? <X size={22} aria-hidden="true" /> : <MenuIcon size={22} aria-hidden="true" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu - Slide-in from Right with Blur Backdrop */}
                {/* Mobile Menu - Slide-in from Right with Blur Backdrop - MOVED TO PORTAL */}
                {typeof document !== 'undefined' && createPortal(
                    <AnimatePresence mode="wait">
                        {mobileMenuOpen && (
                            <>
                                {/* Blur Backdrop Overlay */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[99999]"
                                    onClick={() => setMobileMenuOpen(false)}
                                />

                                {/* Slide-in Menu Panel */}
                                <motion.div
                                    initial={{ x: '100%' }}
                                    animate={{ x: 0 }}
                                    exit={{ x: '100%' }}
                                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                                    className={cn(
                                        "fixed top-0 right-0 h-full w-[85%] max-w-sm z-[100000] shadow-2xl",
                                        isDark ? "bg-slate-900" : "bg-white"
                                    )}
                                >
                                    {/* Close Button */}
                                    <div className="flex items-center justify-between p-6 border-b border-slate-200">
                                        <img src="/images/logo.png" alt="Saatlik İş" className="h-7" />
                                        <button
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="p-2 rounded-full hover:bg-slate-100 transition-colors"
                                        >
                                            <X size={24} className="text-slate-900" />
                                        </button>
                                    </div>

                                    {/* Menu Content */}
                                    <div className="p-6 flex flex-col gap-1 overflow-y-auto h-[calc(100%-80px)]">
                                        {menuItems.map((item) => (
                                            <div key={item.name} className="flex flex-col">
                                                {item.items || item.links ? (
                                                    <button
                                                        onClick={() => setExpandedItem(expandedItem === item.name ? null : item.name)}
                                                        className={cn(
                                                            "w-full px-5 py-4 rounded-2xl font-bold flex items-center justify-between transition-all",
                                                            expandedItem === item.name
                                                                ? "bg-orange-50 text-orange-600"
                                                                : (isDark ? "text-white hover:bg-white/5" : "text-slate-700 hover:bg-slate-50")
                                                        )}
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            {item.icon ? (
                                                                <img src={item.icon} alt="" className={cn("w-4 h-4 object-contain", expandedItem === item.name ? "" : "opacity-50 grayscale")} />
                                                            ) : (
                                                                item.iconComponent && <item.iconComponent size={16} className={cn(expandedItem === item.name ? "text-orange-500" : "text-slate-400")} />
                                                            )}
                                                            {item.name}
                                                        </div>
                                                        <ChevronRight size={16} className={cn("transition-transform", expandedItem === item.name ? "rotate-90" : "opacity-30")} />
                                                    </button>
                                                ) : (
                                                    <Link
                                                        href={item.href}
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            setMobileMenuOpen(false);
                                                            setExpandedItem(null);
                                                            // Wait for animation to complete before navigating
                                                            setTimeout(() => {
                                                                window.location.href = item.href;
                                                            }, 300);
                                                        }}
                                                        className={cn(
                                                            "px-5 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all",
                                                            isDark ? "text-white hover:bg-white/5" : "text-slate-700 hover:bg-slate-50"
                                                        )}
                                                    >
                                                        {item.icon ? (
                                                            <img src={item.icon} alt="" className="w-4 h-4 object-contain opacity-50 grayscale" />
                                                        ) : (
                                                            item.iconComponent && <item.iconComponent size={16} className="text-slate-400" />
                                                        )}
                                                        {item.name}
                                                    </Link>
                                                )}

                                                <AnimatePresence>
                                                    {expandedItem === item.name && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: "auto", opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            className="overflow-hidden bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl mx-2 mb-2"
                                                        >
                                                            <div className="py-2 px-4 flex flex-col gap-1">
                                                                {(item.items || item.links).map((sub, i) => (
                                                                    <Link
                                                                        key={i}
                                                                        href={sub.href}
                                                                        onClick={(e) => {
                                                                            e.preventDefault();
                                                                            setMobileMenuOpen(false);
                                                                            setExpandedItem(null);
                                                                            setTimeout(() => {
                                                                                window.location.href = sub.href;
                                                                            }, 300);
                                                                        }}
                                                                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-bold text-slate-500 hover:text-orange-600 transition-colors"
                                                                    >
                                                                        {sub.icon ? <sub.icon size={16} className="text-orange-400" /> : <div className="w-1 h-1 rounded-full bg-orange-300" />}
                                                                        {sub.title}
                                                                    </Link>
                                                                ))}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        ))}

                                        <div className="h-px bg-slate-100 dark:bg-white/10 my-4 mx-2" />

                                        <div className="flex flex-col gap-3 px-2 mb-4">
                                            <a 
                                                href="https://panel.saatlikis.tr/login" 
                                                onClick={() => setMobileMenuOpen(false)} 
                                                className="flex items-center justify-center h-14 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-black text-[15px] shadow-lg shadow-orange-500/25 active:scale-95 transition-all"
                                            >
                                                Giriş Yap / Kaydol
                                            </a>
                                            <Link
                                                href="/"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setMobileMenuOpen(false);
                                                    setExpandedItem(null);
                                                    setTimeout(() => {
                                                        window.location.href = '/';
                                                    }, 300);
                                                }}
                                                className="flex items-center justify-center h-12 rounded-2xl bg-slate-100 text-slate-700 font-bold text-[14px] hover:bg-slate-200 active:scale-95 transition-all"
                                            >
                                                Ana Sayfaya Dön
                                            </Link>
                                        </div>                                    </div>
                                </motion.div>
                            </>
                        )}
                    </AnimatePresence>,
                    document.body
                )}
            </motion.header>
        </>
    );
}

const TrendingUpIcon = ({ size, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
    </svg>
);
