import React from 'react';
import { Head, router } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Mail, AlertCircle, Heart, TrendingUp, Bell } from 'lucide-react';

export default function UnsubscribeConfirm({ token, email }) {
    const handleUnsubscribe = () => {
        router.post(`/email/unsubscribe/${token}`, {}, {
            onSuccess: () => {
                // Sayfa otomatik yönlendirilecek
            }
        });
    };

    return (
        <>
            <Head title="Abonelikten Çık" />
            
            <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                <Card className="w-full max-w-3xl border-0 shadow-2xl overflow-hidden">
                    {/* Header */}
                    <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-8 sm:p-10">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 animate-pulse">
                                <Mail className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                            </div>
                            <CardTitle className="text-2xl sm:text-3xl lg:text-4xl font-black mb-3">
                                Mail Almak İstemiyor Musunuz?
                            </CardTitle>
                            <p className="text-orange-100 text-base sm:text-lg max-w-xl">
                                Kararınızı vermeden önce neler kaçıracağınıza bir göz atın
                            </p>
                        </div>
                    </CardHeader>

                    <CardContent className="p-6 sm:p-8 lg:p-10">
                        {/* Email Display */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 rounded-full mb-6">
                                <Mail className="w-5 h-5 text-slate-600" />
                                <span className="font-bold text-slate-900 text-sm sm:text-base break-all">{email}</span>
                            </div>
                        </div>

                        {/* Benefits Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 text-center border-2 border-blue-200">
                                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center mx-auto mb-3">
                                    <TrendingUp className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2 text-sm sm:text-base">Yeni İş İlanları</h3>
                                <p className="text-xs sm:text-sm text-slate-600">Size özel iş fırsatları</p>
                            </div>
                            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 text-center border-2 border-purple-200">
                                <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center mx-auto mb-3">
                                    <Heart className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2 text-sm sm:text-base">Özel Kampanyalar</h3>
                                <p className="text-xs sm:text-sm text-slate-600">İndirim ve avantajlar</p>
                            </div>
                            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 text-center border-2 border-green-200">
                                <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-3">
                                    <Bell className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2 text-sm sm:text-base">Haftalık Bülten</h3>
                                <p className="text-xs sm:text-sm text-slate-600">Kariyer ipuçları</p>
                            </div>
                        </div>

                        {/* Warning Box */}
                        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-2xl p-6 sm:p-8 mb-8">
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
                                        <AlertCircle className="w-6 h-6 text-yellow-900" />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg sm:text-xl font-black text-yellow-900 mb-3">Dikkat!</h3>
                                    <p className="text-sm sm:text-base text-yellow-800 mb-3">
                                        Mail almayı durdurursanız:
                                    </p>
                                    <ul className="space-y-2 text-sm sm:text-base text-yellow-800">
                                        <li className="flex items-start gap-2">
                                            <span className="text-yellow-600 font-bold">•</span>
                                            <span>Yeni iş ilanları hakkında bilgi alamayacaksınız</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-yellow-600 font-bold">•</span>
                                            <span>Özel kampanyalardan haberdar olamayacaksınız</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-yellow-600 font-bold">•</span>
                                            <span>Haftalık bültenlerimizi alamayacaksınız</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Button
                                onClick={() => router.visit('/')}
                                className="h-14 sm:h-16 text-base sm:text-lg font-bold bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                            >
                                <Heart className="w-5 h-5 mr-2" />
                                Mail Almaya Devam Et
                            </Button>
                            <Button
                                onClick={handleUnsubscribe}
                                variant="outline"
                                className="h-14 sm:h-16 text-base sm:text-lg font-bold border-2 border-slate-300 text-slate-600 hover:bg-slate-50 hover:border-slate-400 transition-all"
                            >
                                Mail Almak İstemiyorum
                            </Button>
                        </div>

                        {/* Footer Note */}
                        <p className="text-center text-xs sm:text-sm text-slate-500 mt-6">
                            Fikrinizi değiştirirseniz, istediğiniz zaman tekrar mail almaya başlayabilirsiniz
                        </p>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
