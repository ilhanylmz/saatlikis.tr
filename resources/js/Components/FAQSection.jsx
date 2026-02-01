import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
    {
        question: "Saatlik İş tam olarak nedir?",
        answer: "Saatlik İş; işverenlerin belirli saat aralıkları için ilan açabildiği, iş arayanların ise konumuna ve müsaitliğine göre bu ilanlara başvurabildiği saatlik iş ilan platformudur."
    },
    {
        question: "İşveren olarak nasıl ilan verebilirim?",
        answer: "Ücretsiz hesap oluşturduktan sonra İlan Ver butonuna tıklayarak ilanınızı kolayca oluşturabilirsiniz. İlan oluştururken; iş tanımı, tarih, saat aralığı, ücret ve konum bilgilerini girmeniz yeterlidir. Oluşturulan ilanlar, editör onayından geçtikten sonra yayına alınır ve iş arayanların başvurusuna açılır."
    },
    {
        question: "İş arayanlar nasıl başvuru yapar?",
        answer: "İş arayanlar ücretsiz üye olur, konumuna en yakın ilanları görüntüler ve uygun olanlara tek tıkla başvuru yapar."
    },
    {
        question: "Üyelik ücretsiz mi?",
        answer: "İş arayanlar için platform tamamen ücretsizdir. İşverenler için ise farklı ihtiyaçlara yönelik ilan ve görünürlük seçenekleri sunulur."
    },
    {
        question: "Saatlik İş kimler için uygundur?",
        answer: "Belirli saatlerde iş gücüne ihtiyaç duyan veya esnek çalışmak isteyen herkes için uygundur."
    }
];

const FAQItem = ({ faq, isOpen, toggle }) => {
    return (
        <div className="border-b border-slate-100 last:border-0">
            <button
                onClick={toggle}
                className="w-full py-6 flex items-center justify-between text-left group transition-all"
            >
                <span className={`text-[17px] font-bold transition-colors duration-300 ${isOpen ? 'text-[#EA580C]' : 'text-slate-900 group-hover:text-[#EA580C]'}`}>
                    {faq.question}
                </span>
                <div className={`shrink-0 ml-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
                    {isOpen ? (
                        <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-[#EA580C]">
                            <Minus size={18} />
                        </div>
                    ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-orange-50 group-hover:text-[#EA580C]">
                            <Plus size={18} />
                        </div>
                    )}
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        <div className="pb-6 pr-12 text-slate-600 leading-relaxed font-medium italic opacity-90">
                            {faq.answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQSection = ({ faqs = [] }) => {
    const [openIndex, setOpenIndex] = useState(0);

    // Fallback to static data if no FAQs from database
    const defaultFaqs = [
        {
            question: "Saatlik İş tam olarak nedir?",
            answer: "Saatlik İş; işverenlerin belirli saat aralıkları için ilan açabildiği, iş arayanların ise konumuna ve müsaitliğine göre bu ilanlara başvurabildiği saatlik iş ilan platformudur."
        },
        {
            question: "İşveren olarak nasıl ilan verebilirim?",
            answer: "Ücretsiz hesap oluşturduktan sonra İlan Ver butonuna tıklayarak ilanınızı kolayca oluşturabilirsiniz. İlan oluştururken; iş tanımı, tarih, saat aralığı, ücret ve konum bilgilerini girmeniz yeterlidir. Oluşturulan ilanlar, editör onayından geçtikten sonra yayına alınır ve iş arayanların başvurusuna açılır."
        },
        {
            question: "İş arayanlar nasıl başvuru yapar?",
            answer: "İş arayanlar ücretsiz üye olur, konumuna en yakın ilanları görüntüler ve uygun olanlara tek tıkla başvuru yapar."
        },
        {
            question: "Üyelik ücretsiz mi?",
            answer: "İş arayanlar için platform tamamen ücretsizdir. İşverenler için ise farklı ihtiyaçlara yönelik ilan ve görünürlük seçenekleri sunulur."
        },
        {
            question: "Saatlik İş kimler için uygundur?",
            answer: "Belirli saatlerde iş gücüne ihtiyaç duyan veya esnek çalışmak isteyen herkes için uygundur."
        }
    ];

    const displayFaqs = faqs.length > 0 ? faqs : defaultFaqs;

    return (
        <section className="pt-16 md:pt-24 pb-0 px-4 md:px-6 bg-[#FCFCFD] font-jakarta overflow-x-hidden">
            <div className="max-w-3xl mx-auto w-full">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-[#EA580C] text-[11px] font-bold uppercase tracking-widest"
                    >
                        <HelpCircle size={14} />
                        Aklınızdaki Sorular
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
                        Sıkça Sorulan <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] to-[#E11D48]">Sorular</span>
                    </h2>
                    <p className="text-slate-500 text-lg font-medium opacity-80">
                        Saatlik İş hakkında merak ettiğiniz her şeyi burada bulabilirsiniz.
                    </p>
                </div>

                {/* FAQ List */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-[32px] p-8 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-100"
                >
                    {displayFaqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            faq={faq}
                            isOpen={openIndex === index}
                            toggle={() => setOpenIndex(openIndex === index ? -1 : index)}
                        />
                    ))}
                </motion.div>

                {/* Bottom Note */}
                <div className="text-center mt-12">
                    <p className="text-slate-400 text-sm font-medium">
                        Başka bir sorunuz mu var? <a href="/iletisim" className="text-[#EA580C] font-bold hover:underline">Hemen bize ulaşın.</a>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
