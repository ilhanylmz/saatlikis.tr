import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { CheckCircle, Home, Mail, Heart } from 'lucide-react';

export default function Unsubscribed({ email }) {
    return (
        <>
            <Head title="Mail Gönderimi Durduruldu" />
            
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                <Card className="w-full max-w-3xl border-0 shadow-2xl overflow-hidden">
                    {/* Header */}
                    <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white p-8 sm:p-10">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 animate-bounce">
                                <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                            </div>
                            <CardTitle className="text-2xl sm:text-3xl lg:text-4xl font-black mb-3">
                                Mail Gönderimi Durduruldu
                            </CardTitle>
                            <p className="text-green-100 text-base sm:text-lg max-w-xl">
                                Talebiniz başarıyla işleme alındı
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
                            <p className="text-base sm:text-lg text-slate-700 mb-2">
                                Bu adrese artık e-posta göndermeyeceğiz
                            </p>
                        </div>

                        {/* Info Box */}
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-6 sm:p-8 mb-8">
                            <div className="flex flex-col items-center text-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center">
                                    <Heart className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-lg sm:text-xl font-black text-blue-900 mb-3">
                                        Fikrinizi Değiştirirseniz
                                    </h3>
                                    <p className="text-sm sm:text-base text-blue-800 mb-2">
                                        İstediğiniz zaman tekrar mail almaya başlayabilirsiniz!
                                    </p>
                                    <p className="text-sm sm:text-base text-blue-700">
                                        Saatlik İş ailesinin bir parçası olduğunuz için teşekkür ederiz 💙
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Action Button */}
                        <div className="flex justify-center">
                            <Link href="/">
                                <Button className="h-14 sm:h-16 px-8 sm:px-12 text-base sm:text-lg font-bold bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                                    <Home className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                                    Ana Sayfaya Dön
                                </Button>
                            </Link>
                        </div>

                        {/* Footer Note */}
                        <p className="text-center text-xs sm:text-sm text-slate-500 mt-8">
                            Sorularınız için: <a href="mailto:info@saatlikis.tr" className="text-orange-600 hover:underline font-medium">info@saatlikis.tr</a>
                        </p>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
