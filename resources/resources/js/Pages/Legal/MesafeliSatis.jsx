import React from 'react';
import LegalLayout from '@/Components/LegalLayout';

export default function MesafeliSatis() {
    return (
        <LegalLayout
            title="Mesafeli Satış Sözleşmesi"
            subtitle="Yasal Bilgilendirme"
            seoTitle="Mesafeli Satış Sözleşmesi | Saatlik İş"
            seoDescription="Saatlik İş mesafeli satış sözleşmesi. 6502 sayılı Tüketicinin Korunması Hakkında Kanun kapsamında hak ve yükümlülükleriniz."
            canonical="/mesafeli-satis-sozlesmesi"
            activePage="mesafeli"
            noIndex={true}
        >

            <div className="max-w-4xl mx-auto px-4 py-12">
                <h1 className="text-4xl font-bold mb-8">Mesafeli Satış Sözleşmesi</h1>

                <div className="prose prose-lg max-w-none space-y-6">
                    <section>
                        <h2 className="text-2xl font-semibold mb-4">1. Taraflar</h2>
                        <div className="bg-blue-50 p-6 rounded-lg">
                            <h3 className="text-xl font-semibold mb-3">SATICI BİLGİLERİ</h3>
                            <ul className="space-y-2">
                                <li><strong>Ünvan:</strong> İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ</li>
                                <li><strong>Adres:</strong> Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul</li>
                                <li><strong>Telefon:</strong> 0216 706 05 60</li>
                                <li><strong>E-posta:</strong> bilgi@saatlikis.tr</li>
                                <li><strong>Mersis No:</strong> İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ</li>
                            </ul>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-lg mt-4">
                            <h3 className="text-xl font-semibold mb-3">ALICI BİLGİLERİ</h3>
                            <p>
                                Alıcı, platformumuza kayıt olan ve hizmet satın alan gerçek veya tüzel kişidir. 
                                Alıcı bilgileri, kayıt sırasında verilen bilgilerdir.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">2. Sözleşmenin Konusu</h2>
                        <p>
                            İşbu sözleşme, ALICI'nın SATICI'ya ait www.saatlikis.tr internet sitesinden 
                            elektronik ortamda siparişini yaptığı aşağıda nitelikleri ve satış fiyatı belirtilen 
                            dijital hizmetlerin satışı ve teslimi ile ilgili olarak 6502 sayılı Tüketicinin Korunması 
                            Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri gereğince tarafların hak ve 
                            yükümlülüklerini düzenler.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">3. Hizmet Bilgileri</h2>
                        <p>
                            Satışa konu hizmetlerin temel özellikleri, satış fiyatı ve ödeme şekli aşağıda belirtilmiştir:
                        </p>
                        
                        <div className="overflow-x-auto mt-4">
                            <table className="min-w-full border border-gray-300">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="border border-gray-300 px-4 py-2">Hizmet</th>
                                        <th className="border border-gray-300 px-4 py-2">Açıklama</th>
                                        <th className="border border-gray-300 px-4 py-2">Süre</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border border-gray-300 px-4 py-2">İş İlanı Yayını</td>
                                        <td className="border border-gray-300 px-4 py-2">Standart ilan yayını</td>
                                        <td className="border border-gray-300 px-4 py-2">30 gün</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-gray-300 px-4 py-2">Öne Çıkan İlan</td>
                                        <td className="border border-gray-300 px-4 py-2">İlanın öne çıkarılması</td>
                                        <td className="border border-gray-300 px-4 py-2">7-30 gün</td>
                                    </tr>
                                    <tr>
                                        <td className="border border-gray-300 px-4 py-2">Premium Üyelik</td>
                                        <td className="border border-gray-300 px-4 py-2">Gelişmiş özellikler</td>
                                        <td className="border border-gray-300 px-4 py-2">Aylık/Yıllık</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p className="mt-4">
                            <strong>Not:</strong> Listelenen fiyatlar KDV dahildir. Fiyatlar ve kampanyalar önceden 
                            haber verilmeksizin değiştirilebilir.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">4. Genel Hükümler</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>
                                ALICI, hizmet özelliklerini, satış fiyatını ve ödeme şeklini okuyup bilgi sahibi 
                                olduğunu ve elektronik ortamda gerekli teyidi verdiğini beyan eder.
                            </li>
                            <li>
                                Hizmetler, ödeme onayından sonra anında veya en geç 24 saat içinde aktif hale gelir.
                            </li>
                            <li>
                                SATICI, sözleşme konusu hizmeti eksiksiz, siparişte belirtilen niteliklere uygun ve 
                                varsa garanti belgeleri ile teslim etmekle yükümlüdür.
                            </li>
                            <li>
                                ALICI, sipariş verdiği hizmetin bedeli ödenmediği veya banka kayıtlarında iptal 
                                edildiği takdirde, SATICI'nın hizmeti sunma yükümlülüğünün sona ereceğini kabul eder.
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">5. Cayma Hakkı</h2>
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                            <p className="font-semibold mb-2">ÖNEMLİ UYARI:</p>
                            <p>
                                6502 sayılı Tüketicinin Korunması Hakkında Kanun'un 15. maddesi (h) bendi uyarınca, 
                                elektronik ortamda anında ifa edilen hizmetler ve tüketiciye anında teslim edilen 
                                gayrimaddi mallarda cayma hakkı kullanılamaz.
                            </p>
                        </div>

                        <p className="mt-4">
                            Ancak aşağıdaki durumlarda iade talep edilebilir:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-2">
                            <li>Hizmetin teknik arıza nedeniyle sunulamaması</li>
                            <li>Yanlış ücretlendirme yapılması</li>
                            <li>Hizmetin açıklamaya uygun olmaması</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">6. Ödeme ve Teslimat</h2>
                        <h3 className="text-xl font-semibold mb-3">6.1. Ödeme Yöntemleri</h3>
                        <p className="mb-4">
                            Güvenli ödeme altyapımız ile aşağıdaki yöntemlerle ödeme yapabilirsiniz:
                        </p>
                        
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 mb-6">
                            <div className="flex items-center justify-center gap-6 flex-wrap mb-4">
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                                    <img src="/images/logobrand.png" alt="Ödeme Yöntemleri" className="h-12 w-auto" />
                                </div>
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                                    <img src="/images/ileode.png" alt="iyzico ile Öde" className="h-12 w-auto" />
                                </div>
                            </div>
                            <p className="text-center text-sm text-gray-600 font-medium">
                                Tüm ödemeler 256-bit SSL şifreleme ile korunmaktadır
                            </p>
                        </div>

                        <ul className="list-disc pl-6 space-y-2">
                            <li>Kredi Kartı (Visa, MasterCard, American Express)</li>
                            <li>Banka Kartı</li>
                            <li>Havale/EFT</li>
                        </ul>

                        <h3 className="text-xl font-semibold mb-3 mt-4">6.2. Teslimat</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Dijital hizmetler anında veya 24 saat içinde aktif edilir</li>
                            <li>Hizmetlere kullanıcı hesabı üzerinden erişilir</li>
                            <li>E-fatura otomatik olarak e-posta adresinize gönderilir</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">7. Sorumluluklar</h2>
                        <h3 className="text-xl font-semibold mb-3">7.1. SATICI'nın Sorumlulukları</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Hizmeti zamanında ve eksiksiz sunmak</li>
                            <li>Teknik destek sağlamak</li>
                            <li>Kişisel verileri korumak</li>
                            <li>Güvenli ödeme altyapısı sağlamak</li>
                        </ul>

                        <h3 className="text-xl font-semibold mb-3 mt-4">7.2. ALICI'nın Sorumlulukları</h3>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Doğru ve güncel bilgi vermek</li>
                            <li>Ödemeyi zamanında yapmak</li>
                            <li>Kullanım koşullarına uymak</li>
                            <li>Hesap güvenliğini sağlamak</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">8. Mücbir Sebepler</h2>
                        <p>
                            Doğal afet, yangın, patlama, iç savaş, savaş, ayaklanma, halk hareketleri, seferberlik 
                            ilanı, grev, lokavt ve salgın hastalıklar, altyapı ve internet arızaları gibi mücbir 
                            sebep halleri nedeniyle sözleşme yükümlülüklerini yerine getiremeyen taraf, 
                            diğer tarafa karşı sorumlu tutulamaz.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">9. Uyuşmazlıkların Çözümü</h2>
                        <p>
                            İşbu sözleşmeden doğabilecek ihtilaflarda, Sanayi ve Ticaret Bakanlığı'nca her yıl 
                            Aralık ayında belirlenen parasal sınırlar dahilinde tüketicinin yerleşim yerinin 
                            bulunduğu veya tüketici işleminin yapıldığı yerdeki Tüketici Hakem Heyetleri ile 
                            Tüketici Mahkemeleri yetkilidir.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">10. Yürürlük</h2>
                        <p>
                            ALICI, site üzerinden verdiği sipariş ile işbu sözleşmenin tüm koşullarını kabul 
                            ettiğini beyan ve taahhüt eder. İşbu sözleşme, ALICI tarafından elektronik ortamda 
                            onaylandığı tarihte yürürlüğe girer.
                        </p>
                    </section>

                    <section className="bg-gray-50 p-6 rounded-lg mt-8">
                        <h3 className="text-xl font-semibold mb-3">İletişim Bilgileri</h3>
                        <ul className="space-y-2">
                            <li><strong>Müşteri Hizmetleri:</strong> destek@saatlikis.tr</li>
                            <li><strong>Telefon:</strong> 0216 706 05 60</li>
                            <li><strong>Adres:</strong> Atakent, Mithatpaşa Cd. No:116, 34670 Ümraniye / İstanbul</li>
                        </ul>
                        <p className="text-sm text-gray-600 mt-4">
                            <strong>Son Güncelleme:</strong> 10 Şubat 2026
                        </p>
                    </section>
                </div>
            </div>
        </LegalLayout>
    );
}
