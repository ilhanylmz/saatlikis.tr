import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { 
    Globe, 
    CheckCircle, 
    AlertCircle,
    Loader2,
    Eye,
    Code
} from 'lucide-react';

export default function ApiTest() {
    const [testResult, setTestResult] = useState(null);
    const [testing, setTesting] = useState(false);
    const [apiData, setApiData] = useState(null);

    const testApiEndpoint = async () => {
        setTesting(true);
        setTestResult(null);
        setApiData(null);

        try {
            const response = await fetch('https://panel.saatlikis.tr/api/jobs', {
                method: 'GET',
                headers: {
                    'Accept': 'application/json',
                },
            });
            
            if (response.ok) {
                const data = await response.json();
                setApiData(data);
                
                const jobCount = Array.isArray(data) ? data.length : (data.data ? data.data.length : 'Bilinmeyen');
                
                setTestResult({
                    success: true,
                    message: `API başarılı! ${jobCount} ilan bulundu.`,
                    status: response.status
                });
            } else {
                setTestResult({
                    success: false,
                    message: `API hatası: HTTP ${response.status}`,
                    status: response.status
                });
            }
        } catch (error) {
            setTestResult({
                success: false,
                message: `Bağlantı hatası: ${error.message}. Not: CORS veya SSL sertifika sorunu olabilir.`,
                status: null
            });
        } finally {
            setTesting(false);
        }
    };

    const renderApiData = () => {
        if (!apiData) return null;

        const jobs = Array.isArray(apiData) ? apiData : (apiData.data || []);
        const firstJob = jobs[0];

        return (
            <Card className="border-slate-200 mt-6">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Code className="w-5 h-5 text-blue-600" />
                        API Yanıt Yapısı
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <h4 className="font-semibold text-sm text-slate-700 mb-2">Genel Bilgiler</h4>
                            <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Toplam İlan:</span>
                                    <Badge variant="outline">{jobs.length}</Badge>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-600">Veri Yapısı:</span>
                                    <Badge variant="outline">
                                        {Array.isArray(apiData) ? 'Array' : 'Object'}
                                    </Badge>
                                </div>
                            </div>
                        </div>

                        {firstJob && (
                            <div>
                                <h4 className="font-semibold text-sm text-slate-700 mb-2">İlk İlan Alanları</h4>
                                <div className="space-y-1 text-xs">
                                    {Object.keys(firstJob).slice(0, 8).map((key) => (
                                        <div key={key} className="flex justify-between">
                                            <span className="text-slate-600 font-mono">{key}:</span>
                                            <span className="text-slate-800 truncate max-w-24" title={String(firstJob[key])}>
                                                {typeof firstJob[key] === 'object' ? 'Object' : String(firstJob[key]).substring(0, 20)}
                                            </span>
                                        </div>
                                    ))}
                                    {Object.keys(firstJob).length > 8 && (
                                        <div className="text-slate-500 text-center">
                                            +{Object.keys(firstJob).length - 8} alan daha...
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {firstJob && (
                        <div className="mt-4">
                            <h4 className="font-semibold text-sm text-slate-700 mb-2">Örnek İlan Verisi</h4>
                            <div className="bg-slate-50 p-3 rounded-lg">
                                <pre className="text-xs text-slate-700 overflow-x-auto">
                                    {JSON.stringify(firstJob, null, 2)}
                                </pre>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        );
    };

    return (
        <AdminLayout title="API Test">
            <Head title="API Test" />

            <div className="space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">API Endpoint Test</h1>
                    <p className="text-slate-600">panel.saatlikis.tr/api/jobs endpoint'ini test edin</p>
                </div>

                <Card className="border-slate-200">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Globe className="w-5 h-5 text-orange-600" />
                            API Test
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-4">
                            <Button
                                onClick={testApiEndpoint}
                                disabled={testing}
                                className="bg-orange-600 hover:bg-orange-700"
                            >
                                {testing ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Test Ediliyor...
                                    </>
                                ) : (
                                    <>
                                        <Globe className="w-4 h-4 mr-2" />
                                        API'yi Test Et
                                    </>
                                )}
                            </Button>

                            <div className="text-sm text-slate-600">
                                <code className="bg-slate-100 px-2 py-1 rounded">
                                    GET https://panel.saatlikis.tr/api/jobs
                                </code>
                            </div>
                        </div>

                        {testResult && (
                            <div className={`flex items-center gap-2 p-3 rounded-lg ${
                                testResult.success 
                                    ? 'bg-green-50 text-green-800 border border-green-200' 
                                    : 'bg-red-50 text-red-800 border border-red-200'
                            }`}>
                                {testResult.success ? (
                                    <CheckCircle className="w-5 h-5" />
                                ) : (
                                    <AlertCircle className="w-5 h-5" />
                                )}
                                <div>
                                    <p className="font-medium">{testResult.message}</p>
                                    {testResult.status && (
                                        <p className="text-sm opacity-75">HTTP Status: {testResult.status}</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {renderApiData()}

                <Card className="border-blue-200 bg-blue-50">
                    <CardContent className="p-4">
                        <div className="flex gap-3">
                            <Eye className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                            <div className="text-sm text-blue-800">
                                <p className="font-medium mb-1">Test Sonuçları:</p>
                                <ul className="space-y-1 text-blue-700">
                                    <li>• API yanıt yapısını analiz edin</li>
                                    <li>• Veri alanlarını kontrol edin</li>
                                    <li>• Mapping işlemi için gerekli alanları belirleyin</li>
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}