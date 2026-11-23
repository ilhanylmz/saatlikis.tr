import React, { useMemo } from 'react';
import { Link } from '@inertiajs/react';

// Top 17 şehir için zengin açıklama (programatik SEO + unique content)
const CITY_DESCRIPTIONS = {
    'İstanbul': {
        highlights: 'Kadıköy, Beşiktaş, Şişli, Bakırköy ve Ataşehir gibi merkezi ilçelerde',
        industries: 'AVM, restoran, kafe, etkinlik ve ofis',
        population: '15 milyonu aşkın nüfusu ve yoğun iş hayatıyla',
        districts: ['Kadıköy', 'Beşiktaş', 'Şişli', 'Bakırköy', 'Ataşehir', 'Ümraniye', 'Pendik', 'Esenyurt'],
    },
    'Ankara': {
        highlights: 'Çankaya, Keçiören, Yenimahalle ve Mamak ilçelerinde',
        industries: 'AVM, restoran, kafe ve kurumsal firma',
        population: 'başkent ekonomisi ve geniş öğrenci kitlesiyle',
        districts: ['Çankaya', 'Keçiören', 'Yenimahalle', 'Mamak', 'Altındağ', 'Etimesgut'],
    },
    'İzmir': {
        highlights: 'Konak, Bornova, Karşıyaka ve Buca gibi yoğun ilçelerde',
        industries: 'turizm, restoran, kafe ve lojistik',
        population: 'Ege\'nin ticaret merkezi konumuyla',
        districts: ['Konak', 'Bornova', 'Karşıyaka', 'Buca', 'Çiğli', 'Bayraklı'],
    },
    'Bursa': { highlights: 'Osmangazi, Nilüfer ve Yıldırım merkezli', industries: 'tekstil, gıda, AVM ve restoran', population: 'sanayi şehri olmasıyla', districts: ['Osmangazi', 'Nilüfer', 'Yıldırım'] },
    'Antalya': { highlights: 'Muratpaşa, Konyaaltı, Kepez ve Alanya\'da', industries: 'turizm, otel, restoran ve etkinlik', population: 'yıl boyu süren turizm sezonuyla', districts: ['Muratpaşa', 'Konyaaltı', 'Kepez', 'Alanya', 'Manavgat'] },
    'Adana': { highlights: 'Seyhan, Yüreğir ve Çukurova ilçelerinde', industries: 'tarım, gıda ve restoran', population: 'Akdeniz ticaret merkezi olarak', districts: ['Seyhan', 'Yüreğir', 'Çukurova'] },
    'Konya': { highlights: 'Selçuklu, Meram ve Karatay merkezli', industries: 'sanayi, gıda ve lojistik', population: 'Türkiye\'nin en büyük ovası çevresinde', districts: ['Selçuklu', 'Meram', 'Karatay'] },
    'Gaziantep': { highlights: 'Şahinbey ve Şehitkamil ilçelerinde', industries: 'gıda, tekstil ve restoran', population: 'Güneydoğu\'nun sanayi merkezi olarak', districts: ['Şahinbey', 'Şehitkamil'] },
    'Kocaeli': { highlights: 'İzmit, Gebze ve Körfez bölgesinde', industries: 'sanayi, depo ve lojistik', population: 'Marmara\'nın sanayi üssü olarak', districts: ['İzmit', 'Gebze', 'Körfez', 'Darıca'] },
    'Mersin': { highlights: 'Akdeniz, Toroslar ve Yenişehir\'de', industries: 'liman, lojistik, turizm', population: 'Akdeniz ticaret limanı olarak', districts: ['Akdeniz', 'Toroslar', 'Yenişehir', 'Tarsus'] },
    'Diyarbakır': { highlights: 'Bağlar, Kayapınar ve Yenişehir\'de', industries: 'hizmet, restoran ve gıda', population: 'bölgenin en büyük şehri olarak', districts: ['Bağlar', 'Kayapınar', 'Yenişehir', 'Sur'] },
    'Eskişehir': { highlights: 'Tepebaşı ve Odunpazarı\'nda', industries: 'öğrenci odaklı kafe, restoran ve AVM', population: 'üniversite şehri olarak', districts: ['Tepebaşı', 'Odunpazarı'] },
    'Samsun': { highlights: 'Atakum, İlkadım ve Canik\'te', industries: 'liman, turizm ve restoran', population: 'Karadeniz\'in ticaret merkezi olarak', districts: ['Atakum', 'İlkadım', 'Canik'] },
    'Trabzon': { highlights: 'Ortahisar, Yomra ve Akçaabat\'ta', industries: 'turizm, liman ve restoran', population: 'Karadeniz turizm başkenti olarak', districts: ['Ortahisar', 'Yomra', 'Akçaabat'] },
    'Kayseri': { highlights: 'Melikgazi, Kocasinan ve Talas\'ta', industries: 'sanayi, tekstil ve gıda', population: 'İç Anadolu\'nun sanayi şehri olarak', districts: ['Melikgazi', 'Kocasinan', 'Talas'] },
    'Denizli': { highlights: 'Pamukkale ve Merkezefendi\'de', industries: 'tekstil, turizm ve restoran', population: 'Ege\'nin tekstil başkenti olarak', districts: ['Pamukkale', 'Merkezefendi'] },
    'Sakarya': { highlights: 'Adapazarı, Serdivan ve Hendek\'te', industries: 'otomotiv sanayi ve lojistik', population: 'Marmara\'nın sanayi bölgesinde', districts: ['Adapazarı', 'Serdivan', 'Hendek'] },
};

const DEFAULT_CITY = {
    highlights: 'şehir merkezinde ve çevre ilçelerinde',
    industries: 'restoran, mağaza satış, kurye ve etkinlik',
    population: 'bölgenin iş gücü piyasasında',
    districts: [],
};

// 15 kategori için açıklama + örnek pozisyonlar + ortalama ücret aralığı
const CATEGORY_DESCRIPTIONS = {
    'Restoran & Cafe': { positions: 'garson, komi, barista, bulaşıkçı ve aşçı yardımcısı', wageRange: '90-180', specialty: 'akşam ve hafta sonu mesaileri, bahşiş geliriyle birlikte' },
    'Restoran': { positions: 'garson, komi, barista, bulaşıkçı ve aşçı yardımcısı', wageRange: '90-180', specialty: 'akşam ve hafta sonu mesaileri, bahşiş geliriyle birlikte' },
    'Depo & Lojistik': { positions: 'depo görevlisi, sayım elemanı, forklift operatörü', wageRange: '100-160', specialty: 'gündüz ve vardiyalı çalışma seçenekleriyle' },
    'Kurye & Dağıtım': { positions: 'motorlu kurye, bisikletli kurye, paket dağıtım elemanı', wageRange: '100-200', specialty: 'saatlik veya teslimat başı ödeme seçenekleriyle' },
    'Mağaza & Satış': { positions: 'satış danışmanı, reyon görevlisi, kasiyer', wageRange: '90-150', specialty: 'AVM ve perakende mağaza zincirlerinde' },
    'Etkinlik & Fuar': { positions: 'hostes, promotör, saha elemanı, vale', wageRange: '150-350', specialty: 'kısa süreli, yüksek ücretli etkinlik bazlı işlerde' },
    'Gıda & Mutfak': { positions: 'mutfak komisi, aşçı yardımcısı, paketleme elemanı', wageRange: '100-170', specialty: 'restoran mutfaklarında ve üretim tesislerinde' },
    'Konaklama & Turizm': { positions: 'otel resepsiyon, kat hizmetleri, animatör', wageRange: '110-190', specialty: 'otel ve tatil köylerinde sezonluk fırsatlarla' },
    'Ofis & Yönetim': { positions: 'ofis asistanı, resepsiyon, çağrı merkezi operatörü', wageRange: '100-170', specialty: 'kurumsal firmalarda mesai saatleri içinde' },
    'Temizlik': { positions: 'temizlik elemanı, kat görevlisi, ofis temizliği', wageRange: '90-150', specialty: 'günlük, haftalık veya sabit rutinlerle' },
    'İnşaat': { positions: 'inşaat işçisi, usta yardımcısı, boyacı', wageRange: '150-280', specialty: 'günlük yevmiye ve proje bazlı ödemelerle' },
    'Eğitim': { positions: 'özel ders öğretmeni, eğitim asistanı, ödev takip', wageRange: '150-400', specialty: 'saatlik veya seans başı yüksek ücretlerle' },
    'Hizmet': { positions: 'vale park, güvenlik, resepsiyon', wageRange: '100-160', specialty: 'otel, AVM ve iş merkezlerinde' },
    'Teknoloji': { positions: 'yazılım stajyeri, test operatörü, teknik destek', wageRange: '150-350', specialty: 'uzaktan veya hibrit çalışma seçenekleriyle' },
    'Sağlık': { positions: 'hasta yakını, klinik asistanı, sağlık teknisyeni', wageRange: '130-250', specialty: 'hastane ve özel kliniklerde vardiyalı olarak' },
    'Pazarlama': { positions: 'saha promotörü, anketör, müşteri temsilcisi', wageRange: '110-200', specialty: 'kampanya süreli ve hedef bazlı ödemelerle' },
};

const DEFAULT_CATEGORY = {
    positions: 'çeşitli pozisyonlarda saatlik, günlük ve haftalık iş',
    wageRange: '100-200',
    specialty: 'esnek çalışma saatleri ve günlük ödeme seçenekleriyle',
};

function buildIntroText({ city, category, totalJobs, categoryLabel }) {
    const cityInfo = city && CITY_DESCRIPTIONS[city] ? CITY_DESCRIPTIONS[city] : DEFAULT_CITY;
    const catInfo = categoryLabel && CATEGORY_DESCRIPTIONS[categoryLabel] ? CATEGORY_DESCRIPTIONS[categoryLabel] : DEFAULT_CATEGORY;
    const jobCount = totalJobs > 0 ? totalJobs.toLocaleString('tr-TR') : 'çok sayıda';

    if (city && categoryLabel) {
        return `${city}'de ${categoryLabel.toLowerCase()} alanında saatlik iş ilanları, ${cityInfo.population} hızla büyüyen bir kategoridir. ${cityInfo.highlights} ${catInfo.positions} pozisyonlarında ${jobCount} aktif ilan bulunmaktadır. Saatlik ücretler ortalama ${catInfo.wageRange}₺ aralığında değişir; ${catInfo.specialty} ek kazanç imkanı sunar. Öğrenciler, yarı zamanlı çalışmak isteyenler ve ek gelir arayanlar için ${city} ${categoryLabel.toLowerCase()} sektörü ideal bir başlangıç noktasıdır.`;
    }
    if (city) {
        return `${city}'de saatlik iş ilanları, ${cityInfo.population} her geçen gün daha fazla fırsat sunuyor. ${cityInfo.highlights} ${cityInfo.industries} kategorilerinde ${jobCount} aktif ilan listeleniyor. Saatlik ücretler pozisyona göre 90₺ ile 400₺ arasında değişiyor; akşam, hafta sonu ve etkinlik günlerinde ücretler yükseliyor. ${city}'de part-time çalışmak, öğrenciler ve ek gelir arayanlar için esnek bir seçenek.`;
    }
    if (categoryLabel) {
        return `Türkiye genelinde ${categoryLabel.toLowerCase()} alanında saatlik iş ilanları, ${catInfo.positions} pozisyonlarıyla her geçen gün artıyor. ${jobCount} aktif ilan arasında İstanbul, Ankara, İzmir başta olmak üzere tüm büyük şehirlerde fırsatlar bulunuyor. Ortalama saatlik ücret ${catInfo.wageRange}₺ aralığında; ${catInfo.specialty} kazanç farkı oluşuyor. Deneyimsiz başvurulabilir pozisyonlar çoğunluktadır.`;
    }
    return `Saatlikis.tr, Türkiye'nin saatlik ve part-time iş ilanlarını tek çatı altında topluyor. İstanbul, Ankara, İzmir ve tüm 81 ilde; restoran, kurye, mağaza satış, etkinlik, temizlik, depo lojistik başta olmak üzere 15 farklı kategoride ${jobCount} aktif ilan bulunuyor. Ortalama saatlik ücretler 90₺-400₺ arasında değişiyor. Öğrenciler, yarı zamanlı çalışmak isteyenler ve ek gelir arayanlar için esnek çalışma fırsatları.`;
}

function buildFaqs({ city, category, categoryLabel, totalJobs }) {
    const catInfo = categoryLabel && CATEGORY_DESCRIPTIONS[categoryLabel] ? CATEGORY_DESCRIPTIONS[categoryLabel] : DEFAULT_CATEGORY;
    const cityInfo = city && CITY_DESCRIPTIONS[city] ? CITY_DESCRIPTIONS[city] : null;

    if (city && categoryLabel) {
        return [
            { q: `${city}'de ${categoryLabel.toLowerCase()} işinde saatlik ne kadar kazanılır?`, a: `${city}'de ${categoryLabel.toLowerCase()} alanında saatlik ücretler genellikle ${catInfo.wageRange}₺ arasında değişir. Deneyim, mesai saati (akşam/hafta sonu) ve işyerine göre daha yüksek ücretler de sunulur.` },
            { q: `${city}'de ${categoryLabel.toLowerCase()} işine nereden başvurabilirim?`, a: `Saatlikis.tr üzerinden ${city} şehrini ve ${categoryLabel} kategorisini seçerek aktif ilanları görüntüleyebilir, her ilana mobil uygulamamız üzerinden hızlıca başvurabilirsiniz.` },
            { q: `Deneyimim olmadan ${categoryLabel.toLowerCase()} işine girebilir miyim?`, a: `Evet, ${categoryLabel.toLowerCase()} kategorisindeki ilanların büyük çoğunluğu deneyimsiz başvuruya açıktır. Özellikle giriş seviyesi pozisyonlarda yeni başlayanlara eğitim de verilir.` },
            { q: `${city}'de en çok hangi ilçelerde ${categoryLabel.toLowerCase()} ilanı var?`, a: cityInfo?.districts?.length ? `${city}'de ${categoryLabel.toLowerCase()} ilanları özellikle ${cityInfo.districts.slice(0, 4).join(', ')} ilçelerinde yoğunlaşıyor.` : `${city}'de ${categoryLabel.toLowerCase()} ilanları merkezi ilçelerde yoğunlaşıyor. İlçe filtresiyle kendi bölgenize yakın ilanları bulabilirsiniz.` },
            { q: 'Saatlik ücret günlük olarak ödeniyor mu?', a: 'Birçok saatlik ilan günlük, haftalık veya aylık ödeme seçenekleri sunar. Ödeme şartları her ilanın detayında açıkça belirtilir.' },
        ];
    }
    if (city) {
        return [
            { q: `${city}'de saatlik iş nasıl bulunur?`, a: `Saatlikis.tr'de ${city} şehrini seçerek aktif saatlik ilanları görüntüleyebilir, kategori ve ilçe filtreleriyle arama yapabilirsiniz. Şu anda ${totalJobs?.toLocaleString('tr-TR') || 'birçok'} aktif ilan bulunmaktadır.` },
            { q: `${city}'de saatlik ücretler ne kadar?`, a: `${city}'de saatlik ücretler kategoriye göre 90₺ ile 400₺ arasında değişir. Etkinlik, eğitim ve inşaat gibi kategoriler genelde daha yüksek saatlik ödeme sunar.` },
            { q: `${city}'de hangi ilçelerde daha çok iş var?`, a: cityInfo?.districts?.length ? `${city}'de iş ilanları ${cityInfo.districts.slice(0, 5).join(', ')} gibi merkezi ilçelerde yoğunlaşıyor. İlçe filtresiyle kendi bölgenize odaklanabilirsiniz.` : `${city}'de iş ilanları merkezi ilçelerde yoğunlaşıyor. İlçe filtresiyle arama yapabilirsiniz.` },
            { q: 'Öğrenci olarak part-time çalışabilir miyim?', a: 'Evet, saatlik ilanların çoğu öğrencilere uygundur. Esnek saatli, akşam ve hafta sonu vardiyalı ilanları tercih edebilirsiniz.' },
            { q: 'İlana başvurduktan sonra ne olur?', a: 'Başvurunuz işverene iletilir; uygun görülürse telefon veya mesajla sizinle iletişime geçilir. Bazı ilanlar için ise doğrudan işyerine başvuru yapılması gerekir.' },
        ];
    }
    if (categoryLabel) {
        return [
            { q: `${categoryLabel} alanında saatlik ne kadar kazanılır?`, a: `${categoryLabel.toLowerCase()} kategorisinde saatlik ücretler ortalama ${catInfo.wageRange}₺ aralığındadır. ${catInfo.specialty.charAt(0).toUpperCase() + catInfo.specialty.slice(1)} ek kazanç imkanı vardır.` },
            { q: `${categoryLabel} işine deneyimsiz başvurulabilir mi?`, a: `${categoryLabel} kategorisindeki ilanların büyük kısmı deneyimsiz başvurulara açıktır. Giriş seviyesi pozisyonlarda işveren eğitim de sağlar.` },
            { q: `${categoryLabel} alanında hangi şehirlerde daha çok iş var?`, a: `İstanbul, Ankara, İzmir, Bursa ve Antalya başta olmak üzere büyük şehirlerde ${categoryLabel.toLowerCase()} ilanları yoğunlaşıyor. Şehir filtresiyle kendi bölgenize odaklanabilirsiniz.` },
            { q: `${categoryLabel} alanında tipik pozisyonlar nelerdir?`, a: `${categoryLabel} kategorisinde sıkça ${catInfo.positions} gibi pozisyonlar yayınlanmaktadır.` },
            { q: 'Günlük veya haftalık çalışma mümkün mü?', a: 'Evet, birçok ilan tek seferlik, haftalık veya belirli günler bazında çalışma fırsatı sunar. Her ilanın detayında çalışma tipi belirtilmiştir.' },
        ];
    }
    return [
        { q: 'Saatlik iş nedir, kimler için uygundur?', a: 'Saatlik iş, belirli saat ya da gün aralığında yapılan ücretli çalışma türüdür. Öğrenciler, ev hanımları, yarı zamanlı çalışmak isteyenler ve ek gelir arayanlar için esnek bir çalışma modelidir.' },
        { q: 'Saatlikis.tr\'de nasıl iş bulurum?', a: 'Ana sayfadan veya "İş İlanları" sayfasından şehir, kategori ve ilçe filtreleriyle arama yapabilir, beğendiğiniz ilana doğrudan başvurabilirsiniz.' },
        { q: 'Başvurular ücretli mi?', a: 'Saatlikis.tr üzerinden iş ilanlarına başvuru tamamen ücretsizdir. Platform, iş arayanlardan hiçbir ücret talep etmez.' },
        { q: 'Hangi şehirlerde iş fırsatları var?', a: 'Türkiye\'nin 81 ilinde aktif ilanlar bulunur. İstanbul, Ankara, İzmir, Bursa, Antalya başta olmak üzere tüm büyük şehirlerde her gün yeni ilanlar yayınlanır.' },
        { q: 'Saatlik ücretler hangi aralıkta?', a: 'Kategoriye ve şehre göre saatlik ücretler 90₺ ile 400₺ arasında değişir. Eğitim, etkinlik ve inşaat gibi kategoriler genelde daha yüksek saatlik ödeme sunar.' },
    ];
}

// Şehir bazlı landing page'lerden kategori-cross-link üretir (internal linking boost)
function buildRelatedLinks({ city, category, categoryLabel }) {
    const allCategories = [
        { label: 'Restoran & Cafe', slug: 'restoran' },
        { label: 'Kurye & Dağıtım', slug: 'kurye-dagitim' },
        { label: 'Mağaza & Satış', slug: 'magaza-satis' },
        { label: 'Depo & Lojistik', slug: 'depo-lojistik' },
        { label: 'Etkinlik & Fuar', slug: 'etkinlik-fuar' },
        { label: 'Temizlik', slug: 'temizlik' },
        { label: 'Ofis & Yönetim', slug: 'ofis-yonetim' },
        { label: 'Eğitim', slug: 'egitim' },
    ];
    const topCities = [
        { name: 'İstanbul', slug: 'istanbul' },
        { name: 'Ankara', slug: 'ankara' },
        { name: 'İzmir', slug: 'izmir' },
        { name: 'Bursa', slug: 'bursa' },
        { name: 'Antalya', slug: 'antalya' },
        { name: 'Kocaeli', slug: 'kocaeli' },
    ];

    const citySlugMap = {
        'İstanbul': 'istanbul', 'Ankara': 'ankara', 'İzmir': 'izmir', 'Bursa': 'bursa',
        'Antalya': 'antalya', 'Adana': 'adana', 'Konya': 'konya', 'Gaziantep': 'gaziantep',
        'Kocaeli': 'kocaeli', 'Mersin': 'mersin', 'Diyarbakır': 'diyarbakir', 'Eskişehir': 'eskisehir',
        'Samsun': 'samsun', 'Trabzon': 'trabzon', 'Kayseri': 'kayseri', 'Denizli': 'denizli', 'Sakarya': 'sakarya',
    };

    if (city) {
        const citySlug = citySlugMap[city];
        if (!citySlug) return null;
        const links = allCategories
            .filter(c => c.label !== categoryLabel)
            .slice(0, 8)
            .map(c => ({ label: `${city} ${c.label} İş İlanları`, url: `/${citySlug}-is-ilanlari/${c.slug}` }));
        return { title: `${city}'de Diğer Kategorilerdeki İlanlar`, links };
    }
    if (categoryLabel && category) {
        const catSlug = CATEGORY_SLUG_MAP[categoryLabel] || '';
        const links = topCities.map(c => ({ label: `${c.name} ${categoryLabel} İş İlanları`, url: `/${c.slug}-is-ilanlari/${catSlug}` }));
        return { title: `Şehirlere Göre ${categoryLabel} İlanları`, links };
    }
    // Default (/ilanlar): top şehirleri göster
    return {
        title: 'Popüler Şehirlerdeki Saatlik İş İlanları',
        links: topCities.map(c => ({ label: `${c.name} Saatlik İş İlanları`, url: `/${c.slug}-is-ilanlari` })),
    };
}

const CATEGORY_SLUG_MAP = {
    'Restoran & Cafe': 'restoran', 'Restoran': 'restoran', 'Depo & Lojistik': 'depo-lojistik',
    'Kurye & Dağıtım': 'kurye-dagitim', 'Mağaza & Satış': 'magaza-satis',
    'Etkinlik & Fuar': 'etkinlik-fuar', 'Gıda & Mutfak': 'gida-mutfak',
    'Konaklama & Turizm': 'konaklama-turizm', 'Ofis & Yönetim': 'ofis-yonetim',
    'Temizlik': 'temizlik', 'İnşaat': 'insaat', 'Eğitim': 'egitim',
    'Hizmet': 'hizmet', 'Teknoloji': 'teknoloji', 'Sağlık': 'saglik', 'Pazarlama': 'pazarlama',
};

export default function SEOContentBlock({ city, category, categoryLabel, totalJobs = 0 }) {
    const intro = useMemo(() => buildIntroText({ city, category, totalJobs, categoryLabel }), [city, category, totalJobs, categoryLabel]);
    const faqs = useMemo(() => buildFaqs({ city, category, categoryLabel, totalJobs }), [city, category, categoryLabel, totalJobs]);
    const related = useMemo(() => buildRelatedLinks({ city, category, categoryLabel }), [city, category, categoryLabel]);

    return (
        <section className="max-w-[1200px] mx-auto px-4 md:px-8 py-10 md:py-14 border-t border-slate-200 mt-8">
            <div className="prose prose-slate max-w-none">
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
                    {city && categoryLabel
                        ? `${city} ${categoryLabel} İş İlanları Hakkında`
                        : city
                        ? `${city} Saatlik İş İlanları Hakkında`
                        : categoryLabel
                        ? `${categoryLabel} Saatlik İş İlanları Hakkında`
                        : 'Saatlikis.tr Hakkında'}
                </h2>
                <p className="text-[15px] md:text-base text-slate-700 leading-relaxed">{intro}</p>
            </div>

            {related?.links?.length > 0 && (
                <nav className="mt-8 p-5 md:p-6 bg-white rounded-2xl border border-slate-200" aria-label="İlgili kategoriler">
                    <h3 className="text-base md:text-lg font-bold text-slate-900 mb-3">{related.title}</h3>
                    <ul className="flex flex-wrap gap-2">
                        {related.links.map((l) => (
                            <li key={l.url}>
                                <Link
                                    href={l.url}
                                    className="inline-block px-3 py-1.5 bg-slate-50 hover:bg-orange-50 hover:text-orange-700 text-sm text-slate-700 font-medium rounded-lg border border-slate-200 hover:border-orange-200 transition-colors"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}

            <div className="mt-8">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-4">Sıkça Sorulan Sorular</h3>
                <div className="space-y-3">
                    {faqs.map((faq, i) => (
                        <details key={i} className="group bg-white rounded-xl border border-slate-200 p-4 md:p-5">
                            <summary className="cursor-pointer font-semibold text-slate-900 text-[14px] md:text-[15px] flex items-center justify-between list-none">
                                <span>{faq.q}</span>
                                <span className="ml-3 text-slate-400 group-open:rotate-180 transition-transform text-sm">▼</span>
                            </summary>
                            <p className="mt-3 text-slate-600 text-[14px] leading-relaxed">{faq.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

// Helper: FAQ schema üretir — Listings.jsx SEOHead'e geçmek için
export function buildFaqSchema({ city, category, categoryLabel, totalJobs = 0 }) {
    const faqs = buildFaqs({ city, category, categoryLabel, totalJobs });
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
    };
}
