import React from 'react';
import LegalLayout, { PolicySection } from '@/Components/LegalLayout';
import { CheckCircle } from 'lucide-react';

export default function KVKK() {
    return (
        <LegalLayout
            title="KVKK Politikası"
            subtitle="Kişisel Verilerin Korunması"
            seoTitle="KVKK Politikası"
            seoDescription="Kişisel Verilerin Korunması Kanunu kapsamında haklarınız ve İŞBULSAM olarak verilerinizi nasıl koruduğumuz hakkında detaylı bilgi edinin."
            canonical="/kvkk"
            activePage="kvkk"
            noIndex={true}
        >
            <PolicySection title="Kapsam">
                <p>
                    Kişisel Verilerin Korunması ve Gizlilik Politikası <strong>İŞBULSAM YAZILIM VE İNSAN KAYNAKLARI LİMİTED ŞİRKETİ</strong> (Bundan sonra kısaca "İŞBULSAM" olarak anılacaktır) tarafından ticari faaliyetleri kapsamında müşteri, çalışan, çalışan adayı, tedarikçi, iş ortağı, ziyaretçi ve üçüncü kişilere ait kişisel verilerin, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") ve ikincil mevzuata uygun olarak işlenmesine ilişkin usul ve esasları belirlemek amacıyla hazırlanmıştır.
                </p>
                <div className="mt-6 space-y-3">
                    {[
                        "Verilerin hangi amaçlarla işlendiğini açıklar.",
                        "Dayanılan hukuki sebepleri belirtir.",
                        "Saklama sürelerini şeffafça sunar.",
                        "Alınan güvenlik tedbirlerini listeler."
                    ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3 p-4 bg-slate-50 border-l-4 border-slate-900">
                            <CheckCircle size={18} className="text-slate-900 shrink-0 mt-0.5" />
                            <span className="text-sm font-medium text-slate-700">{item}</span>
                        </div>
                    ))}
                </div>
            </PolicySection>

            <PolicySection title="Tanımlar">
                <div className="space-y-4">
                    <div className="p-5 bg-slate-50 border-l-4 border-slate-900">
                        <span className="block text-slate-900 font-bold text-sm mb-1">Kişisel veri</span>
                        <p className="text-slate-600 text-sm leading-relaxed">Kimliği belirli veya belirlenebilir her türlü bilgidir.</p>
                    </div>
                    <div className="p-5 bg-slate-50 border-l-4 border-slate-900">
                        <span className="block text-slate-900 font-bold text-sm mb-1">İlgili Kişi</span>
                        <p className="text-slate-600 text-sm leading-relaxed">Kişisel verisi işlenen gerçek kişi.</p>
                    </div>
                    <div className="p-5 bg-slate-50 border-l-4 border-slate-900">
                        <span className="block text-slate-900 font-bold text-sm mb-1">Açık rıza</span>
                        <p className="text-slate-600 text-sm leading-relaxed">Bilgilendirilmeye dayanan ve özgür iradeyle açıklanan rıza.</p>
                    </div>
                    <div className="p-5 bg-slate-50 border-l-4 border-slate-900">
                        <span className="block text-slate-900 font-bold text-sm mb-1">Veri sorumlusu</span>
                        <p className="text-slate-600 text-sm leading-relaxed">Veri işleme amaçlarını ve vasıtalarını belirleyen kişi.</p>
                    </div>
                    <div className="p-5 bg-slate-50 border-l-4 border-slate-900">
                        <span className="block text-slate-900 font-bold text-sm mb-1">Kişisel verileri işleme</span>
                        <p className="text-slate-600 text-sm leading-relaxed">Veriler üzerinde gerçekleştirilen her türlü işlemdir.</p>
                    </div>
                    <div className="p-5 bg-slate-50 border-l-4 border-slate-900">
                        <span className="block text-slate-900 font-bold text-sm mb-1">Anonim hale getirme</span>
                        <p className="text-slate-600 text-sm leading-relaxed">Verilerin hiçbir surette kişiyle ilişkilendirilemeyecek hale getirilmesi.</p>
                    </div>
                </div>
            </PolicySection>

            <PolicySection title="Genel İlkeler">
                <p>İŞBULSAM, KVKK 4. maddesi uyarınca aşağıdaki ilkelere uygun olarak kişisel veri işlemektedir:</p>
                <ul className="space-y-4 mt-6">
                    {[
                        { t: "Hukuka ve dürüstlük kurallarına uygun olma", d: "Veri işleme süreçleri yasalara tam uyumludur." },
                        { t: "Doğru ve gerektiğinde güncel olma", d: "Verilerin doğruluğu için gerekli mekanizmalar kuruludur." },
                        { t: "Belirli, açık ve meşru amaçlar için işlenme", d: "İşleme amaçları net ve yasaldır." },
                        { t: "Bağlantılı, sınırlı ve ölçülü olma", d: "Sadece ihtiyaç duyulan veri, ihtiyaç duyulan kadar işlenir." },
                        { t: "Gerekli süre kadar muhafaza edilme", d: "Yasal süreler sonunda veriler güvenle imha edilir." }
                    ].map((item, i) => (
                        <li key={i} className="flex gap-4 p-5 bg-slate-50 border-l-4 border-slate-900">
                            <div className="w-8 h-8 flex items-center justify-center bg-slate-900 text-white shrink-0 font-bold text-sm">
                                {i + 1}
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 mb-1">{item.t}</h4>
                                <p className="text-sm text-slate-600">{item.d}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </PolicySection>

            <PolicySection title="İşlenen Veriler">
                <p className="mb-6">İşbulsam tarafından işlenen veri türleri başlıca şunlardır:</p>
                <div className="space-y-6">
                    <div className="p-6 bg-slate-50 border-l-4 border-slate-900">
                        <h4 className="text-sm font-bold text-slate-900 mb-2">Kişisel Bilgiler</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">İsim, soy isim, meslek, unvan, eğitim durumu, cinsiyet, medeni durum, askerlik bilgisi.</p>
                    </div>
                    <div className="p-6 bg-slate-50 border-l-4 border-slate-900">
                        <h4 className="text-sm font-bold text-slate-900 mb-2">Kimlik Belgeleri</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">Nüfus cüzdanı, pasaport veya sürücü belgesinde yer alan doğum tarihi, doğum yeri, kimlik no.</p>
                    </div>
                    <div className="p-6 bg-slate-50 border-l-4 border-slate-900">
                        <h4 className="text-sm font-bold text-slate-900 mb-2">İletişim Verileri</h4>
                        <p className="text-sm text-slate-600 leading-relaxed">Adres, e-posta, telefon numarası ve görüşme kayıtları gibi sesli veriler.</p>
                    </div>
                </div>
            </PolicySection>

            <PolicySection title="Veri Sahibi Hakları">
                <p className="mb-6">KVKK 11. Madde kapsamında her veri sahibi şu haklara sahiptir:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                        "Veri işlenip işlenmediğini öğrenme",
                        "İşlenmişse bilgi talep etme",
                        "Amacını ve uygunluğunu sorgulama",
                        "Aktarılan 3. kişileri bilme",
                        "Eksik verileri düzelttirme",
                        "Verilerin silinmesini talep etme",
                        "İşlemlere itiraz etme",
                        "Zararın giderilmesini talep etme"
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 border-l-2 border-slate-900">
                            <div className="w-1.5 h-1.5 bg-slate-900" />
                            <span className="text-sm font-medium text-slate-700">{item}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-8 p-6 bg-slate-100 border-l-4 border-slate-900">
                    <h4 className="font-bold text-slate-900 mb-2">Başvuru Süreci</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                        Talepleriniz en geç <strong>30 gün</strong> içerisinde ücretsiz olarak sonuçlandırılacaktır. Başvurularınızı şirketimize ait e-posta adresi üzerinden veya noter kanalıyla yazılı olarak iletebilirsiniz.
                    </p>
                </div>
            </PolicySection>

            <PolicySection title="Güvenlik Önlemleri">
                <p className="mb-6">İŞBULSAM, verilerin muhafazasını sağlamak için gerekli her türlü idari ve teknik önlemi almaktadır:</p>
                <div className="flex flex-wrap gap-3">
                    {["Erişim Yetkilendirmesi", "Log Kayıtları", "Uçtan Uca Şifreleme", "Gizlilik Taahhütnameleri", "Periyodik Denetimler", "Personel Eğitimleri"].map((item) => (
                        <span key={item} className="px-4 py-2 bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
                            {item}
                        </span>
                    ))}
                </div>
            </PolicySection>
        </LegalLayout>
    );
}
