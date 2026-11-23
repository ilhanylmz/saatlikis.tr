import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { CheckCircle, Home } from 'lucide-react';

export default function Unsubscribed({ email }) {
    return (
        <>
            <Head title="Abonelik İptal Edildi" />
            
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
                <Card className="w-full max-w-2xl border-2 border-slate-200 shadow-2xl">
                    <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 border-b-2 border-green-200">
                        <div className="flex items-center justify-center mb-4">
                            <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center">
                                <CheckCircle className="w-10 h-10 text-white" />
                            </div>
                        </div>
                        <CardTitle className="text-3xl font-bold text-center text-slate-900">
                            Aboneliğiniz İptal Edildi
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-8">
                        <div className="text-center mb-8">
                            <p className="text-xl text-slate-700 mb-6">
                                <strong>{email}</strong> adresine artık e-posta göndermeyeceğiz.
                            </p>
                            
                            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
                                <p className="text-lg text-blue-900 mb-3">
                                    Fikrinizi değiştirirseniz, istediğiniz zaman tekrar abone olabilirsiniz!
                                </p>
                                <p className="text-base text-blue-700">
                                    Saatlik İş ailesinin bir parçası olduğunuz için teşekkür ederiz. 💙
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-center">
                            <Link href="/">
                                <Button className="h-16 px-8 text-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700">
                                    <Home className="w-6 h-6 mr-2" />
                                    Ana Sayfaya Dön
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
