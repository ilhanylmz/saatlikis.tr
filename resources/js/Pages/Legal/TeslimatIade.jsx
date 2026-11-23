import React from 'react';
import LegalLayout from '@/Components/LegalLayout';

export default function TeslimatIade() {
    return (
        <LegalLayout
            title="Teslimat ve İade Şartları"
            subtitle="Yasal Bilgilendirme"
            seoTitle="Teslimat ve İade Şartları | Saatlik İş"
            seoDescription="Saatlik İş teslimat ve iade şartları. Dijital hizmet teslimatı, iptal koşulları ve iade süreçleri hakkında detaylı bilgi."
            canonical="/teslimat-iade"
            activePage="teslimat"
            noIndex={true}
        >

            <div className="max-w-4xl mx-auto px-4 py-12">
                <h1 className="text-4xl font-bold mb-8">Teslimat ve İade Şartları</h1>

                <div className="prose prose-lg max-w-none space-y-6">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">1. Genel Bilgiler</h2>
                        <p>
                            Saatlik İş platformu, dijital hizmet sağlayıcısı olarak fiziksel ürün teslimatı yapmamaktadır. 
                            Platform üzerinden sunulan tüm hizmetler dijital ortamda gerçekleştirilmektedir.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">2. Hizmet Teslimatı</h2>
                        <h3 className="text-xl font-semibold mb-3">2.1. İş İlanları</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>İş ilanları, ödeme onayından sonra anında yayına alınır</li>
                            <li>İlan süresi, satın alınan pakete göre belirlenir</li>
                            <li>İlanlar, belirlenen süre boyunca platformda aktif kalır</li>
                        </ul>

                        <h3 className="text-xl font-semibold mb-3 mt-4">2.2. Premium Hizmetler</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Premium üyelik, ödeme sonrası anında aktif hale gelir</li>
                            <li>Öne çıkarma hizmetleri, onay sonrası 24 saat içinde devreye girer</li>
                            <li>Tüm dijital hizmetler, kullanıcı hesabı üzerinden erişilebilir</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">3. İptal ve İade Koşulları</h2>
                        <h3 className="text-xl font-semibold mb-3">3.1. Cayma Hakkı</h3>
                        <p>
                            6502 sayılı Tüketicinin Korunması Hakkında Kanun'un 15. maddesi uyarınca, 
                            dijital içerik ve hizmetlerde cayma hakkı kullanılamaz. Ancak aşağıdaki durumlarda 
                            iade talep edilebilir:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-3">
                            <li>Teknik arıza nedeniyle hizmetin sunulamaması</li>
                            <li>Yanlış ücretlendirme</li>
                            <li>Hizmetin açıklamaya uygun olmaması</li>
                        </ul>

                        <h3 className="text-xl font-semibold mb-3 mt-4">3.2. İade Süreci</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>İade talepleri, iletisim@saatlikis.tr adresine yapılmalıdır</li>
                            <li>Talepler 3 iş günü içinde değerlendirilir</li>
                            <li>Onaylanan iadeler, 14 iş günü içinde hesaba iade edilir</li>
                            <li>İade, ödemenin yapıldığı yöntemle gerçekleştirilir</li>
                        </ul>

                        <h3 className="text-xl font-semibold mb-3 mt-4">3.3. İade Edilemeyen Durumlar</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>İlan süresi dolmuş hizmetler</li>
                            <li>Kullanıcı kaynaklı hatalar</li>
                            <li>Hizmetin aktif olarak kullanılmış olması</li>
                            <li>Kampanya ve indirimli ürünler (özel koşullar hariç)</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">4. Ödeme ve Fatura</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Tüm ödemeler güvenli ödeme altyapısı ile alınır</li>
                            <li>E-fatura, ödeme sonrası otomatik olarak gönderilir</li>
                            <li>Kurumsal faturalar için muhasebe@saatlikis.tr ile iletişime geçilebilir</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">5. Müşteri Desteği</h2>
                        <p>
                            Teslimat ve iade konularında destek için:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-3">
                            <li><strong>E-posta:</strong> destek@saatlikis.tr</li>
                            <li><strong>Telefon:</strong> 0216 706 05 60</li>
                            <li><strong>Çalışma Saatleri:</strong> Hafta içi 09:00 - 18:00</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">6. Uyuşmazlık Çözümü</h2>
                        <p>
                            Hizmet teslimatı ve iade konularında çıkabilecek uyuşmazlıklarda, 
                            öncelikle müşteri hizmetlerimiz ile iletişime geçilmesi önerilir. 
                            Çözüme ulaşılamaması durumunda, Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir.
                        </p>
                    </section>

                    <section className="bg-gray-50 p-6 rounded-lg mt-8">
                        <p className="text-sm text-gray-600">
                            <strong>Son Güncelleme:</strong> 10 Şubat 2026
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                            Bu şartlar, önceden haber verilmeksizin güncellenebilir. 
                            Güncel versiyonu web sitemizden takip edebilirsiniz.
                        </p>
                    </section>
                </div>
            </div>
        </LegalLayout>
    );
}
