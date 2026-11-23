import React from 'react';
import { Head, router } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Mail, AlertCircle } from 'lucide-react';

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
            
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
                <Card className="w-full max-w-2xl border-2 border-slate-200 shadow-2xl">
                    <CardHeader className="bg-gradient-to-r from-orange-50 to-orange-100 border-b-2 border-orange-200">
                        <div className="flex items-center justify-center mb-4">
                            <div className="w-20 h-20 rounded-full bg-orange-500 flex items-center justify-center">
                                <Mail className="w-10 h-10 text-white" />
                            </div>
                        </div>
                        <CardTitle className="text-3xl font-bold text-center text-slate-900">
                            Abonelikten Çıkmak İstiyor Musunuz?
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-8">
                        <div className="text-center mb-8">
                            <p className="text-xl text-slate-700 mb-4">
                                <strong>{email}</strong> adresine gönderilen e-postalardan aboneliğinizi iptal etmek üzeresiniz.
                            </p>
                            
                            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 mb-6">
                                <div className="flex items-start gap-3">
                                    <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                                    <div className="text-left">
                                        <p className="text-lg font-semibold text-yellow-900 mb-2">Dikkat!</p>
                                        <p className="text-base text-yellow-800">
                                            Aboneliğinizi iptal ederseniz:
                                        </p>
                                        <ul className="list-disc list-inside text-base text-yellow-800 mt-2 space-y-1">
                                            <li>Yeni iş ilanları hakkında bilgi alamayacaksınız</li>
                                            <li>Özel kampanyalardan haberdar olamayacaksınız</li>
                                            <li>Haftalık bültenlerimizi alamayacaksınız</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                onClick={handleUnsubscribe}
                                variant="outline"
                                className="flex-1 h-16 text-xl border-2 border-red-300 text-red-600 hover:bg-red-50"
                            >
                                Evet, Abonelikten Çık
                            </Button>
                            <Button
                                onClick={() => router.visit('/')}
                                className="flex-1 h-16 text-xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                            >
                                Hayır, Abone Kalmak İstiyorum
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
