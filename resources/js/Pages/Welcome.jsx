import { Head, router } from '@inertiajs/react';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search as SearchIcon, MapPin as MapPinIcon, Sparkles as SparklesIcon, Zap as ZapIcon, ArrowRight as ArrowRightIcon, Clock as ClockIcon, ChevronRight as ChevronRightIcon, TrendingUp, History, Briefcase, Building2, Smartphone } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import PremiumNavbar from '@/Components/PremiumNavbar';
import PremiumFooter from '@/Components/PremiumFooter';
import FeaturedJobsSection from '@/Components/FeaturedJobsSection';
import QuickPicks from '@/Components/QuickPicks';
import FAQSection from '@/Components/FAQSection';
import BlogSection from '@/Components/BlogSection';
import MobileAppCTA from '@/Components/MobileAppCTA';
import BusinessLogos from '@/Components/BusinessLogos';
import LocationPermissionModal from '@/Components/LocationPermissionModal';
import { cn } from "@/lib/utils";
import SEOHead from '@/Components/SEOHead';
import AIShowcase from '@/Components/AIShowcase';
import OptimizedImage from '@/Components/OptimizedImage';
import { popularJobs, locations } from '@/lib/searchData';

const HERO_HEIGHT = 650;

const SearchBar = ({ featuredJobs, categories = [] }) => {
    const [isClient, setIsClient] = React.useState(false);
    React.useEffect(() => {
        setIsClient(true);
    }, []);

    const [keyword, setKeyword] = useState('');
    const [location, setLocation] = useState('');
    const [isLocating, setIsLocating] = useState(false);
    const [showPermissionModal, setShowPermissionModal] = useState(false);

    // Suggestions State
    const [keywordSuggestions, setKeywordSuggestions] = useState([]);
    const [locationSuggestions, setLocationSuggestions] = useState([]);
    const [showKeywordSuggestions, setShowKeywordSuggestions] = useState(false);
    const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);
    const searchRef = useRef(null);

    // Typewriter effect state
    const [placeholderIndex, setPlaceholderIndex] = useState(0);
    const [displayKeyword, setDisplayKeyword] = useState('');
    const [displayLocation, setDisplayLocation] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    // Close suggestions on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowKeywordSuggestions(false);
                setShowLocationSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleKeywordChange = (val) => {
        setKeyword(val);
        if (val.length < 2) {
            setKeywordSuggestions([]);
            return;
        }

        const lowerVal = val.toLocaleLowerCase('tr-TR');
        // Filter jobs and categories
        const matches = [];

        // Check categories first
        if (categories) {
            categories.forEach(cat => {
                if (cat.name.toLocaleLowerCase('tr-TR').includes(lowerVal)) {
                    matches.push({ type: 'category', text: cat.name });
                }
            });
        }

        // Check popular jobs
        popularJobs.forEach(job => {
            if (job.toLocaleLowerCase('tr-TR').includes(lowerVal)) {
                // Avoid duplicates if category already added
                if (!matches.find(m => m.text === job)) {
                    matches.push({ type: 'job', text: job });
                }
            }
        });

        setKeywordSuggestions(matches.slice(0, 6)); // Top 6
        setShowKeywordSuggestions(true);
        setShowLocationSuggestions(false);
    };

    const handleLocationChange = (val) => {
        setLocation(val);
        if (val.length < 2) {
            setLocationSuggestions([]);
            return;
        }

        const lowerVal = val.toLocaleLowerCase('tr-TR');
        const matches = [];

        locations.forEach(loc => {
            // Check City Match
            if (loc.city.toLocaleLowerCase('tr-TR').includes(lowerVal)) {
                matches.push({ type: 'city', text: loc.city, parent: null });
            }
            // Check District Matches
            loc.districts.forEach(dist => {
                if (dist.toLocaleLowerCase('tr-TR').includes(lowerVal)) {
                    matches.push({ type: 'district', text: dist, parent: loc.city });
                }
            });
        });

        setLocationSuggestions(matches.slice(0, 6));
        setShowLocationSuggestions(true);
        setShowKeywordSuggestions(false);
    };

    const applyKeyword = (val) => {
        setKeyword(val);
        setShowKeywordSuggestions(false);
    };

    const applyLocation = (val) => {
        setLocation(val);
        setShowLocationSuggestions(false);
    };

    const searchPhrases = ["Garson...", "Kasiyer...", "Kurye...", "Mağaza...", "Part-time..."];
    const locationPhrases = ["Beşiktaş", "Kadıköy", "Çankaya", "Karşıyaka", "Nilüfer"];

    useEffect(() => {
        if (!isClient) return;
        let timer;
        const currentKeyword = searchPhrases[placeholderIndex % searchPhrases.length];
        const currentLocation = locationPhrases[placeholderIndex % locationPhrases.length];

        const type = () => {
            if (!isDeleting) {
                const reachedEndK = displayKeyword.length === currentKeyword.length;
                const reachedEndL = displayLocation.length === currentLocation.length;

                if (!reachedEndK) setDisplayKeyword(currentKeyword.substring(0, displayKeyword.length + 1));
                if (!reachedEndL) setDisplayLocation(currentLocation.substring(0, displayLocation.length + 1));

                if (reachedEndK && reachedEndL) {
                    timer = setTimeout(() => setIsDeleting(true), 2500);
                } else {
                    timer = setTimeout(type, 100);
                }
            } else {
                const reachedStartK = displayKeyword.length === 0;
                const reachedStartL = displayLocation.length === 0;

                if (!reachedStartK) setDisplayKeyword(currentKeyword.substring(0, displayKeyword.length - 1));
                if (!reachedStartL) setDisplayLocation(currentLocation.substring(0, displayLocation.length - 1));

                if (reachedStartK && reachedStartL) {
                    setIsDeleting(false);
                    setPlaceholderIndex((prev) => (prev + 1) % locationPhrases.length);
                } else {
                    timer = setTimeout(type, 50);
                }
            }
        };

        if (timer) clearTimeout(timer);
        timer = setTimeout(type, isDeleting ? 50 : 100);
        return () => clearTimeout(timer);
    }, [displayKeyword, displayLocation, isDeleting, placeholderIndex, isClient]);

    const handleSearch = (keywordOverride = null) => {
        const params = {};
        const finalKeyword = keywordOverride || keyword;
        if (finalKeyword) params.search = finalKeyword;
        if (location) params.city = location;
        router.get('/ilanlar', params);
    };

    const handleDetectLocation = () => {
        setIsLocating(true);

        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    // Reverse geocode to get full location (city + district)
                    fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`)
                        .then(r => r.json())
                        .then(data => {
                            if (!import.meta.env.PROD) {
                                console.log('Geocoding result:', data);
                            }
                            const city = data.address?.province || data.address?.city || data.address?.state;
                            const district = data.address?.town || data.address?.district || data.address?.suburb;

                            // Set full location: "İlçe, İl" format
                            if (city && district) {
                                setLocation(`${district}, ${city}`);
                            } else if (city) {
                                setLocation(city);
                            }
                            setIsLocating(false);
                        })
                        .catch((err) => {
                            console.error('Geocoding error:', err);
                            setIsLocating(false);
                            // Don't show modal for geocoding errors, just fail silently
                        });
                },
                (error) => {
                    console.error('Geolocation error:', error, 'Code:', error.code);
                    setIsLocating(false);

                    // Only show permission modal if permission was denied (code 1)
                    if (error.code === 1) {
                        setShowPermissionModal(true);
                    }
                    // For other errors (timeout, position unavailable), fail silently
                },
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        } else {
            console.error('Geolocation not available');
            setIsLocating(false);
            setShowPermissionModal(true);
        }
    };

    return (
        <div className="flex flex-col gap-5 w-full max-w-[720px] mx-auto pointer-events-none md:pointer-events-auto" ref={searchRef}>
            {/* Location Permission Modal */}
            <LocationPermissionModal
                isOpen={showPermissionModal}
                onClose={() => setShowPermissionModal(false)}
                onAllow={() => {
                    setShowPermissionModal(false);
                    handleDetectLocation();
                }}
            />

            {/* Unified Apple-Style Search Bar */}
            <div className="group relative flex flex-col md:flex-row items-stretch md:items-center bg-white p-2 md:p-2 rounded-[1.5rem] md:rounded-full shadow-xl border border-slate-200 transition-all duration-300 gap-1 md:gap-0 focus-within:ring-4 focus-within:ring-orange-500/10">

                {/* Keyword Field */}
                <div className="flex-1 flex items-center px-4 h-11 md:h-14 group/input border-b md:border-b-0 border-slate-100">
                    <SearchIcon className="text-slate-500 w-5 h-5 shrink-0 ml-2 md:ml-0" />
                    <div className="relative flex-1 h-full">
                        <input
                            type="text"
                            value={keyword}
                            onChange={(e) => handleKeywordChange(e.target.value)}
                            onFocus={() => {
                                if (keyword.length >= 2 && keywordSuggestions.length > 0) setShowKeywordSuggestions(true);
                                setShowLocationSuggestions(false);
                            }}
                            aria-label="Meslek veya pozisyon ara"
                            className="w-full h-full border-none bg-transparent text-slate-800 font-bold placeholder:text-transparent text-[16px] px-3 relative z-10 focus:ring-0"
                            autoComplete="off"
                        />
                        {isClient && !keyword && (
                            <div className="absolute inset-0 flex items-center px-3 text-slate-400 font-bold text-[16px] pointer-events-none">
                                <span>{displayKeyword}</span>
                                <span className="inline-block w-[2px] h-4 bg-orange-500 ml-1 animate-pulse" />
                            </div>
                        )}
                    </div>
                </div>

                {/* Divider */}
                <div className="w-[1px] h-8 bg-slate-200 shrink-0 hidden md:block" />

                {/* Location Field */}
                <div className="flex-1 flex items-center px-4 h-11 md:h-14 relative group/input">
                    <MapPinIcon className="text-slate-500 w-5 h-5 shrink-0 ml-2 md:ml-0" />
                    <div className="relative flex-1 h-full">
                        <input
                            type="text"
                            value={location}
                            onChange={(e) => handleLocationChange(e.target.value)}
                            onFocus={() => {
                                if (location.length >= 2 && locationSuggestions.length > 0) setShowLocationSuggestions(true);
                                setShowKeywordSuggestions(false);
                            }}
                            aria-label="Şehir veya konum"
                            className="w-full h-full border-none bg-transparent text-slate-800 font-medium placeholder:text-transparent text-[16px] px-3 relative z-10 focus:ring-0"
                            autoComplete="off"
                        />
                        {isClient && !location && (
                            <div className="absolute inset-0 flex items-center px-3 text-slate-500 font-medium text-[16px] pointer-events-none">
                                <span>{displayLocation}</span>
                                <span className="inline-block w-[1.5px] h-3.5 bg-slate-400 ml-1 animate-pulse" />
                            </div>
                        )}
                    </div>

                    {/* Location Detection Button */}
                    <button
                        onClick={handleDetectLocation}
                        disabled={isLocating}
                        className={cn(
                            "w-9 h-9 flex items-center justify-center rounded-xl transition-all shrink-0 mr-1",
                            isLocating ? "bg-orange-500 text-white" :
                                location ? "bg-emerald-500 text-white" :
                                    "bg-orange-50 text-orange-500 hover:bg-orange-100 border border-orange-200/50"
                        )}
                        title="Konumumu Tespit Et"
                    >
                        {isLocating ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : location ? (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <circle cx="12" cy="10" r="3" fill="currentColor" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Search Button */}
                <button
                    onClick={() => handleSearch()}
                    className="relative overflow-hidden h-12 md:h-14 w-full md:w-auto px-8 bg-orange-600 text-white rounded-xl md:rounded-full font-black text-[15px] shadow-lg transition-all shrink-0 md:ml-2 mt-1 md:mt-0 active:scale-95"
                >
                    <span className="relative z-10">Ara</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                </button>
            </div>

            {/* Suggestions "Balloon" Card */}
            {(showKeywordSuggestions && keywordSuggestions.length > 0) && (
                <div className="bg-white rounded-xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.1)] border border-slate-100 p-2 animate-in fade-in slide-in-from-top-2">
                    <div className="text-[10px] uppercase font-bold text-slate-400 px-3 py-2">Önerilen Aramalar</div>
                    {keywordSuggestions.map((s, i) => (
                        <div
                            key={i}
                            onClick={() => applyKeyword(s.text)}
                            className="px-4 py-3 hover:bg-slate-50 rounded-lg cursor-pointer flex items-center gap-3 transition-colors text-sm font-bold text-slate-700"
                        >
                            <SearchIcon size={16} className="text-orange-500 opacity-60" />
                            {s.text}
                            {s.type === 'category' && <span className="ml-auto text-[10px] bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">Kategori</span>}
                        </div>
                    ))}
                </div>
            )}

            {(showLocationSuggestions && locationSuggestions.length > 0) && (
                <div className="bg-white rounded-xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.1)] border border-slate-100 p-2 animate-in fade-in slide-in-from-top-2">
                    <div className="text-[10px] uppercase font-bold text-slate-400 px-3 py-2">Önerilen Konumlar</div>
                    {locationSuggestions.map((s, i) => (
                        <div
                            key={i}
                            onClick={() => applyLocation(s.parent ? `${s.text}, ${s.parent}` : s.text)}
                            className="px-4 py-3 hover:bg-slate-50 rounded-lg cursor-pointer flex items-center gap-3 transition-colors text-sm font-bold text-slate-700"
                        >
                            <MapPinIcon size={16} className="text-orange-500 opacity-60" />
                            <div className="flex flex-col">
                                <span>{s.text}</span>
                                {s.parent && <span className="text-[11px] text-slate-400 font-normal">{s.parent}</span>}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Minimalist Tags - Tight Spacing */}
            <div className="hidden md:flex flex-wrap items-center justify-center gap-2 md:gap-3">
                {['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Yalova', 'İzmit'].map((city) => (
                    <button
                        key={city}
                        onClick={() => {
                            setLocation(city);
                            router.get('/ilanlar', { city });
                        }}
                        className="px-5 py-2 bg-white border border-slate-200 hover:border-orange-500 hover:text-orange-600 rounded-full text-[13px] font-bold text-slate-500 shadow-sm transition-all cursor-pointer hover:shadow-orange-100 hover:-translate-y-0.5 shrink-0"
                    >
                        {city}
                    </button>
                ))}
            </div>

            {/* Mobile-only Download Buttons with Heading - Improved Design */}
            <div className="lg:hidden flex flex-col items-center mt-8 space-y-4 px-4 pointer-events-auto">
                {/* Header Section */}
                <div className="text-center space-y-3 w-full max-w-md">
                    <h3 className="text-slate-900 text-lg font-black tracking-tight">
                        Mobil Uygulamamızı İndirin
                    </h3>
                    <div className="flex items-center justify-center gap-2.5 bg-slate-50 rounded-2xl p-4 border border-slate-200/50">
                        <Smartphone className="w-6 h-6 text-orange-500 shrink-0" strokeWidth={2.5} />
                        <p className="text-sm text-slate-700 font-semibold leading-relaxed text-left">
                            Türkiye’nin en büyük part-time iş ilan platformu. Mobil uygulamayı indir.
                        </p>
                    </div>
                </div>

                {/* Download Buttons */}
                <div className="flex items-center justify-center gap-3 w-full max-w-md">
                    <a
                        href="https://apps.apple.com/tr/app/saatlik-i-s/id6759008431?l=tr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2.5 bg-[#0F172A] text-white rounded-2xl px-5 py-4 hover:bg-[#FF5A3C] transition-all duration-300 shadow-lg active:scale-95"
                    >
                        <OptimizedImage
                            src="/assets/footer/appstore.png"
                            alt="App Store"
                            width={28}
                            height={28}
                            className="h-7 w-auto brightness-0 invert"
                        />
                        <div className="text-left border-l border-white/20 pl-2.5">
                            <p className="text-[9px] uppercase opacity-60 leading-none mb-1 font-bold tracking-wider">App Store</p>
                            <p className="text-[15px] font-black leading-none tracking-tight">İndir</p>
                        </div>
                    </a>
                    <a
                        href="https://play.google.com/store/apps/details?id=com.saatlikis.tr"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2.5 bg-[#0F172A] text-white rounded-2xl px-5 py-4 hover:bg-[#FF5A3C] transition-all duration-300 shadow-lg active:scale-95"
                    >
                        <OptimizedImage
                            src="/assets/footer/playstore.png"
                            alt="Play Store"
                            width={28}
                            height={28}
                            className="h-7 w-auto"
                        />
                        <div className="text-left border-l border-white/20 pl-2.5">
                            <p className="text-[9px] uppercase opacity-60 leading-none mb-1 font-bold tracking-wider">Google Play</p>
                            <p className="text-[15px] font-black leading-none tracking-tight">İndir</p>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default function Welcome({ pageData, featuredJobs = [], categories = [], latestPosts = [], faqs = [] }) {
    const hero = pageData?.hero || {};

    // Debug: İlanları konsola yazdır
    React.useEffect(() => {
        console.log('Welcome Page - featuredJobs count:', featuredJobs?.length || 0);
        console.log('Welcome Page - featuredJobs:', featuredJobs);
    }, [featuredJobs]);

    // JobList Schema for Google rich results
    const jobListSchema = featuredJobs && featuredJobs.length > 0 ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Güncel Saatlik İş İlanları",
        "description": "Türkiye genelinde güncel saatlik ve part-time iş ilanları",
        "url": "https://saatlikis.tr/ilanlar",
        // İlan sayısı sayfa kaynağında da görünmesin diye çıkarıldı (alan isteğe bağlı).
        // "numberOfItems": featuredJobs.length,
        "itemListElement": featuredJobs.slice(0, 10).map((job, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "url": `https://saatlikis.tr${job.detail_url || '/ilanlar'}`,
            "name": job.title
        }))
    } : null;

    return (
        <div className="min-h-screen bg-slate-50/30 font-jakarta selection:bg-orange-100 selection:text-orange-900 overflow-x-hidden">
            <SEOHead
                title="Saatlik İş İlanları | Günlük & Part-Time İş Fırsatları"
                description="Saatlik, part-time ve günlük iş ilanlarını keşfedin. Konumunuza yakın iş fırsatlarına hemen başvurun. Türkiye geneli güncel ilanlar burada!"
                canonical="/"
                ogImage="/images/og-default.png"
                keywords="saatlik iş, saatlik iş ilanları, part time iş, yarı zamanlı iş, günlük iş, esnek çalışma, iş ara, iş bul, personel arayan, işveren, iş başvurusu, İstanbul iş ilanları, Ankara iş ilanları, İzmir iş ilanları"
                faqSchema={faqs && faqs.length > 0 ? {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": faqs.slice(0, 5).map(faq => ({
                        "@type": "Question",
                        "name": faq.question,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": faq.answer
                        }
                    }))
                } : null}
                jobListSchema={jobListSchema}
                organizationSchema={true}
            />
            <PremiumNavbar />

            {/* Background wrapper for both Hero and Trust */}
            <main id="main-content" className="relative bg-[#F8FAFC] overflow-x-hidden">
                {/* Modern Background Decor */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/5 blur-[120px] rounded-full animate-pulse" />
                    <div className="absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] bg-blue-500/5 blur-[100px] rounded-full animate-pulse [animation-delay:2s]" />
                </div>
                <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_0%_0%,rgba(234,88,12,0.08),transparent_50%)] -z-10" />

                {/* Hero Content - Uses dvh for perfect fit on all mobile screens (iPhone 15 to 16 Pro Max) */}
                <div className="flex flex-col justify-center max-w-7xl 2xl:max-w-[1440px] mx-auto px-6 relative z-[200] py-6 md:py-20 lg:py-12" style={{ minHeight: 'calc(100vh - 76px)' }}>
                    <div className="w-full flex flex-col lg:flex-row items-center lg:items-start justify-between gap-4 md:gap-16 lg:gap-10">
                        {/* Left Side: Content & Search */}
                        <div className="w-full lg:w-[55%] text-center lg:text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7 }}
                            >
                                {/* Badge */}
                                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#FF5A3C]/10 to-orange-50 border border-[#FF5A3C]/20 shadow-[0_0_20px_-4px_rgba(255,90,60,0.15)] mb-5 md:mb-6">
                                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#FF5A3C] text-white text-[10px] font-black">✓</span>
                                    <span className="text-[12px] font-extrabold text-[#0F172A] tracking-wide">İlk ilan <span className="text-[#FF5A3C]">ücretsiz</span></span>
                                </div>

                                <h1 className="text-[36px] xs:text-[44px] sm:text-[56px] md:text-[64px] lg:text-[76px] font-black font-heading tracking-tight leading-[1.05] text-[#0F172A] mb-4 md:mb-5 sm:px-4 lg:px-0">
                                    İşin <span className="text-[#FF5A3C]">Saati</span> Geldi!
                                </h1>

                                <p className="text-[15px] sm:text-base md:text-lg font-semibold text-slate-500 mb-7 md:mb-9 tracking-normal max-w-lg mx-auto lg:mx-0 leading-relaxed px-4 lg:px-0">
                                    Saatlik, günlük ve yarı zamanlı iş ilanı ver; yakın adaylardan hemen başvuru al
                                </p>

                                <div className="w-full max-w-[640px] mx-auto lg:mx-0">
                                    <SearchBar featuredJobs={featuredJobs} categories={categories} />
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Side: Mobile App Visual - Hidden on Mobile/Tablet */}
                        <div className="hidden lg:flex lg:w-[40%] flex-col items-center relative lg:translate-x-10 mt-8 lg:mt-0">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, x: 40 }}
                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="relative flex flex-col items-center"
                            >
                                {/* Floating Glow behind phone - Moved back to top */}
                                <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] md:w-[350px] h-[280px] md:h-[350px] bg-blue-500/10 blur-[90px] rounded-full -z-10 lg:translate-x-5 lg:-translate-y-[6rem]" />

                                <motion.div className="relative z-20 mx-auto lg:translate-x-[-1rem] lg:-translate-y-[4rem]">
                                    <img
                                        src="/assets/footer/telefon3.webp"
                                        alt="Saatlik İş Mobil"
                                        width={420}
                                        height={420}
                                        loading="eager"
                                        fetchpriority="high"
                                        decoding="async"
                                        className="w-auto h-[260px] md:h-[420px] drop-shadow-[0_40px_80px_rgba(0,0,0,0.15)]"
                                    />
                                </motion.div>

                                {/* Mobile App Download Section - NOW AT BOTTOM */}
                                <div className="flex flex-col items-center gap-5 relative z-30 lg:-mt-12">
                                    <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-[#EA580C] text-[11px] font-black uppercase tracking-widest shadow-sm">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                                        </span>
                                        Uygulamayı İndir
                                    </div>
                                    <div className="flex flex-row items-center gap-2.5">
                                        <a href="https://apps.apple.com/tr/app/saatlik-i-s/id6759008431?l=tr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#0F172A] text-white rounded-xl px-4 md:px-6 py-2 md:py-3.5 hover:bg-[#FF5A3C] transition-all duration-300 shadow-xl shadow-slate-200 group hover:-translate-y-1">
                                            <OptimizedImage src="/assets/footer/appstore.png" alt="App Store" width={32} height={32} className="h-6 md:h-8 w-auto brightness-0 invert" />
                                            <div className="text-left border-l border-white/20 pl-2.5 md:pl-3">
                                                <p className="text-[8px] md:text-[10px] uppercase font-bold opacity-60 leading-none mb-0.5 md:mb-1">App Store</p>
                                                <p className="text-[14px] md:text-[17px] font-black leading-none tracking-tight">İndir</p>
                                            </div>
                                        </a>
                                        <a href="https://play.google.com/store/apps/details?id=com.saatlikis.tr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-[#0F172A] text-white rounded-xl px-4 md:px-6 py-2 md:py-3.5 hover:bg-[#FF5A3C] transition-all duration-300 shadow-xl shadow-slate-200 group hover:-translate-y-1">
                                            <OptimizedImage src="/assets/footer/playstore.png" alt="Play Store" width={32} height={32} className="h-6 md:h-8 w-auto" />
                                            <div className="text-left border-l border-white/20 pl-2.5 md:pl-3">
                                                <p className="text-[8px] md:text-[10px] uppercase font-bold opacity-60 leading-none mb-0.5 md:mb-1">Google Play</p>
                                                <p className="text-[14px] md:text-[17px] font-black leading-none tracking-tight">İndir</p>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Featured Jobs Section - Clean transition from hero */}
                <div className="bg-[#F8FAFC]">
                    <FeaturedJobsSection jobs={featuredJobs} />
                </div>
            </main>

            <div className="relative z-20 bg-white">
                <div className="pb-12 lg:pb-0">
                    <BusinessLogos featuredJobs={featuredJobs} />
                </div>
                <div className="pb-12 lg:pb-20 hidden lg:block">
                    <QuickPicks categories={categories} />
                </div>
            </div>


            <div id="ai-section">
                <AIShowcase />
            </div>

            <BlogSection posts={latestPosts} />

            <FAQSection faqs={faqs} />

            <MobileAppCTA />
            <PremiumFooter />
        </div>
    );
}
