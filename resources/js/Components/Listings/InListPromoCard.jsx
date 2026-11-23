import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, UserCircle, PlusCircle, ArrowRight } from 'lucide-react';
import { cn } from "@/lib/utils";

const InListPromoCard = ({ variation }) => {
    const promos = [
        {
            title: "App Store & Play Store",
            desc: "İlanlar cebine gelsin.",
            badge: "Süper Hızlı",
            bg: "bg-gradient-to-br from-[#0F172A] to-[#1E293B]",
            textColor: "text-white",
            icon: <Smartphone className="text-orange-500" size={24} />,
            link: "https://apps.apple.com/tr/app/saatlik-i-s/id6759008431?l=tr",
            link2: "https://play.google.com/store/apps/details?id=com.saatlikis.tr",
            action: "Hemen İndir"
        },
        {
            title: "Profilini Güçlendir",
            desc: "İşverenlerin dikkatini çek.",
            badge: "Popüler",
            bg: "bg-gradient-to-br from-orange-500 to-red-600",
            textColor: "text-white",
            icon: <UserCircle className="text-white" size={24} />,
            link: "/profil",
            action: "Tamamla"
        },

    ];

    const promo = promos[variation % promos.length];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={cn(
                "p-6 border-b border-slate-100 flex gap-5 h-[125px] items-center relative overflow-hidden group cursor-pointer",
                promo.bg
            )}
        >
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/20 shadow-xl group-hover:scale-110 transition-transform">
                {promo.icon}
            </div>
            <div className="flex-1 min-w-0 pr-8">
                <div className="flex items-center gap-2 mb-1">
                    <h3 className={cn("font-black text-[15px] tracking-tight uppercase", promo.textColor)}>{promo.title}</h3>
                    <span className="text-[8px] font-black uppercase tracking-widest bg-orange-600 text-white px-2 py-0.5 rounded-full">
                        {promo.badge}
                    </span>
                </div>
                <p className={cn("text-[12px] font-bold opacity-70 leading-tight mb-3", promo.textColor)}>{promo.desc}</p>
                <div className={cn("text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 group-hover:gap-3 transition-all", promo.textColor === 'text-white' ? "text-orange-400" : "text-orange-600")}>
                    {promo.action} <ArrowRight size={12} />
                </div>
            </div>

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-orange-500/20 transition-all" />
            <div className="absolute bottom-0 left-1/2 w-20 h-20 bg-blue-500/10 rounded-full blur-3xl -mb-10 group-hover:bg-blue-500/20 transition-all" />
        </motion.div>
    );
};

export default InListPromoCard;
