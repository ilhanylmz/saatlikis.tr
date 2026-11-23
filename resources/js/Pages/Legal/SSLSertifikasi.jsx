import React from 'react';
import LegalLayout from '@/Components/LegalLayout';
import { ShieldCheckIcon, LockClosedIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export default function SSLSertifikasi() {
    return (
        <LegalLayout
            title="SSL Sertifikası ve Güvenlik"
            subtitle="Güvenlik Bilgilendirmesi"
            seoTitle="SSL Sertifikası ve Güvenlik | Saatlik İş"
            seoDescription="Saatlik İş 256-bit SSL şifreleme ile korunmaktadır. Güvenlik önlemlerimiz, veri koruma standartlarımız ve ödeme güvenliği hakkında bilgi edinin."
            canonical="/ssl-sertifikasi"
            activePage="ssl"
            noIndex={true}
        >

            <div className="max-w-4xl mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <ShieldCheckIcon className="w-20 h-20 mx-auto text-green-600 mb-4" />
                    <h1 className="text-4xl font-bold mb-4">SSL Sertifikası ve Güvenlik</h1>
                    <p className="text-xl text-gray-600">
                        Verileriniz 256-bit SSL şifrelemesi ile korunmaktadır
                    </p>
                </div>

                <div className="prose prose-lg max-w-none space-y-6">
                    <section className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                        <div className="flex items-start">
                            <LockClosedIcon className="w-8 h-8 text-green-600 mr-4 flex-shrink-0" />
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Güvenli Bağlantı Aktif</h3>
                                <p>
                                    Sitemiz, 256-bit SSL (Secure Socket Layer) sertifikası ile korunmaktadır. 
                                    Tüm veri iletişimi şifrelenmiş kanallar üzerinden gerçekleştirilir.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">SSL Sertifikası Nedir?</h2>
                        <p>
                            SSL (Secure Sockets Layer), internet üzerinden iletilen verilerin şifrelenmesini 
                            sağlayan bir güvenlik protokolüdür. SSL sertifikası, web sitesi ile kullanıcı 
                            arasındaki veri alışverişinin güvenli bir şekilde gerçekleşmesini sağlar.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Güvenlik Önlemlerimiz</h2>
                        <div className="grid md:grid-cols-2 gap-6 mt-4">
                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                <CheckCircleIcon className="w-10 h-10 text-blue-600 mb-3" />
                                <h3 className="text-lg font-semibold mb-2">256-bit SSL Şifreleme</h3>
                                <p className="text-gray-600">
                                    Tüm veri iletişimi askeri düzeyde şifreleme ile korunur
                                </p>
                            </div>

                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                <CheckCircleIcon className="w-10 h-10 text-blue-600 mb-3" />
                                <h3 className="text-lg font-semibold mb-2">Güvenli Ödeme Altyapısı</h3>
                                <p className="text-gray-600">
                                    PCI-DSS uyumlu ödeme sistemleri kullanılır
                                </p>
                            </div>

                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                <CheckCircleIcon className="w-10 h-10 text-blue-600 mb-3" />
                                <h3 className="text-lg font-semibold mb-2">Veri Koruma</h3>
                                <p className="text-gray-600">
                                    KVKK ve GDPR uyumlu veri saklama ve işleme
                                </p>
                            </div>

                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                <CheckCircleIcon className="w-10 h-10 text-blue-600 mb-3" />
                                <h3 className="text-lg font-semibold mb-2">Düzenli Güvenlik Testleri</h3>
                                <p className="text-gray-600">
                                    Periyodik güvenlik taramaları ve penetrasyon testleri
                                </p>
                            </div>

                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                <CheckCircleIcon className="w-10 h-10 text-blue-600 mb-3" />
                                <h3 className="text-lg font-semibold mb-2">Firewall Koruması</h3>
                                <p className="text-gray-600">
                                    Gelişmiş firewall sistemleri ile 7/24 koruma
                                </p>
                            </div>

                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                <CheckCircleIcon className="w-10 h-10 text-blue-600 mb-3" />
                                <h3 className="text-lg font-semibold mb-2">Yedekleme Sistemi</h3>
                                <p className="text-gray-600">
                                    Günlük otomatik yedekleme ve felaket kurtarma planı
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">SSL Sertifikası Detayları</h2>
                        <div className="bg-gray-50 p-6 rounded-lg">
                            <ul className="space-y-3">
                                <li className="flex justify-between">
                                    <span className="font-semibold">Sertifika Türü:</span>
                                    <span>Extended Validation (EV) SSL</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="font-semibold">Şifreleme Seviyesi:</span>
                                    <span>256-bit</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="font-semibold">Protokol:</span>
                                    <span>TLS 1.3</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="font-semibold">Sertifika Sağlayıcı:</span>
                                    <span>Let's Encrypt / DigiCert</span>
                                </li>
                                <li className="flex justify-between">
                                    <span className="font-semibold">Geçerlilik:</span>
                                    <span>Otomatik yenileme</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Güvenli Bağlantıyı Nasıl Kontrol Edersiniz?</h2>
                        <ol className="list-decimal pl-6 space-y-3">
                            <li>
                                <strong>Adres Çubuğunu Kontrol Edin:</strong> Tarayıcınızın adres çubuğunda 
                                "https://" ile başlayan URL'yi göreceksiniz. "s" harfi güvenli bağlantıyı ifade eder.
                            </li>
                            <li>
                                <strong>Kilit İkonunu Görün:</strong> Adres çubuğunun solunda bir kilit ikonu 
                                görünmelidir. Bu, bağlantının güvenli olduğunu gösterir.
                            </li>
                            <li>
                                <strong>Sertifika Bilgilerini İnceleyin:</strong> Kilit ikonuna tıklayarak 
                                SSL sertifikası detaylarını görüntüleyebilirsiniz.
                            </li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Korunan Bilgiler</h2>
                        <p>SSL sertifikamız aşağıdaki bilgilerinizi korur:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-3">
                            <li>Kişisel bilgileriniz (ad, soyad, e-posta, telefon)</li>
                            <li>Şifre ve giriş bilgileriniz</li>
                            <li>Ödeme ve kredi kartı bilgileriniz</li>
                            <li>İş başvuru ve özgeçmiş bilgileriniz</li>
                            <li>Şirket ve ilan bilgileriniz</li>
                            <li>Tüm form ve mesajlaşma içerikleriniz</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Ödeme Güvenliği</h2>
                        <p>
                            Ödeme işlemleriniz, PCI-DSS (Payment Card Industry Data Security Standard) 
                            standartlarına uygun, güvenli ödeme altyapısı üzerinden gerçekleştirilir. 
                            Kredi kartı bilgileriniz hiçbir zaman sunucularımızda saklanmaz.
                        </p>
                        <div className="mt-8 bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 rounded-2xl p-8">
                            <h3 className="text-lg font-semibold text-center mb-6 text-gray-700">Güvenli Ödeme Yöntemlerimiz</h3>
                            <div className="flex items-center justify-center gap-6 flex-wrap">
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <img src="/images/logobrand.png" alt="Ödeme Yöntemleri" className="h-16 w-auto mx-auto" />
                                </div>
                                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                                    <img src="/images/ileode.png" alt="iyzico ile Öde" className="h-16 w-auto mx-auto" />
                                </div>
                            </div>
                            <div className="mt-6 text-center">
                                <p className="text-sm text-gray-600 font-medium">
                                    <CheckCircleIcon className="w-5 h-5 inline-block text-green-600 mr-2" />
                                    256-bit SSL Şifreleme ile Korumalı
                                </p>
                                <p className="text-sm text-gray-600 font-medium mt-2">
                                    <CheckCircleIcon className="w-5 h-5 inline-block text-green-600 mr-2" />
                                    PCI-DSS Sertifikalı Ödeme Altyapısı
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Güvenlik İpuçları</h2>
                        <div className="bg-blue-50 p-6 rounded-lg">
                            <ul className="space-y-2">
                                <li>✓ Güçlü ve benzersiz şifreler kullanın</li>
                                <li>✓ Şifrenizi düzenli olarak değiştirin</li>
                                <li>✓ Şifrenizi kimseyle paylaşmayın</li>
                                <li>✓ Genel Wi-Fi ağlarında dikkatli olun</li>
                                <li>✓ Tarayıcınızı ve işletim sisteminizi güncel tutun</li>
                                <li>✓ Şüpheli e-postalardaki linklere tıklamayın</li>
                                <li>✓ Oturumunuzu kapattığınızdan emin olun</li>
                            </ul>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-4">Güvenlik Sorunları İçin İletişim</h2>
                        <p>
                            Herhangi bir güvenlik açığı veya şüpheli durum tespit ederseniz, 
                            lütfen derhal bizimle iletişime geçin:
                        </p>
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 mt-4">
                            <p><strong>Güvenlik Ekibi:</strong> security@saatlikis.tr</p>
                            <p className="mt-2 text-sm text-gray-600">
                                Güvenlik raporlarınız 24 saat içinde değerlendirilir ve gerekli aksiyonlar alınır.
                            </p>
                        </div>
                    </section>

                    <section className="bg-gray-50 p-6 rounded-lg mt-8">
                        <p className="text-sm text-gray-600">
                            <strong>Son Güncelleme:</strong> 10 Şubat 2026
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                            Güvenlik önlemlerimiz sürekli olarak güncellenmekte ve geliştirilmektedir.
                        </p>
                    </section>
                </div>
            </div>
        </LegalLayout>
    );
}
