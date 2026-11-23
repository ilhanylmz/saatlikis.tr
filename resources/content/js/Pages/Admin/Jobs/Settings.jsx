import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { 
    Database, 
    Globe, 
    Zap, 
    CheckCircle, 
    AlertCircle,
    Info,
    RefreshCw
} from 'lucide-react';

export default function JobSettings({ currentSettings, flash }) {
    const { data, setData, post, processing } = useForm({
        data_source: 'api', // SABİT: Sadece API
        api_endpoint: currentSettings?.api_endpoint || 'https://panel.saatlikis.tr/api/jobs',
        api_key: currentSettings?.api_key || '',
        sync_interval: currentSettings?.sync_interval || 60,
        auto_sync: currentSettings?.auto_sync || false,
    });

    const [testResult, setTestResult] = useState(null);
    const [testing, setTesting] = useState(false);

    React.useEffect(() => {
        if (currentSettings) {
            setData({
                data_source: 'api', // SABİT
                api_endpoint: currentSettings.api_endpoint || 'https://panel.saatlikis.tr/api/jobs',
                api_key: currentSettings.api_key || '',
                sync_interval: currentSettings.sync_interval || 60,
                auto_sync: currentSettings.auto_sync || false,
            });
        }
    }, [currentSettings]);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        post('/admin/jobs/settings', {
            preserveScroll: true,
            preserveState: false,
            onSuccess: () => {
                alert('✅ API ayarları kaydedildi!');
                window.location.reload();
            },
            onError: (errors) => {
                alert('❌ Ayarlar kaydedilirken hata oluştu:\n' + JSON.stringify(errors));
            }
        });
    };

    const testApiConnection = async () => {
        setTesting(true);
        try {
            const response = await fetch('/admin/jobs/test-api', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                },
                body: JSON.stringify({
                    api_endpoint: data.api_endpoint,
                    api_key: data.api_key,
                }),
            });
            
            const result = await response.json();
            setTestResult(result);
        } catch (error) {
            setTestResult({
                success: false,
                message: 'Bağlantı testi sırasında hata oluştu.'
            });
        } finally {
            setTesting(false);
        }
    };

    return (
        <AdminLayout title="API Ayarları">
            <Head title="API Ayarları" />

            <div className="space-y-6">
                {flash?.success && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <p className="font-medium text-green-900">{flash.success}</p>
                    </div>
                )}
                
                {flash?.error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                        <AlertCircle className="w-5 h-5 text-red-600" />
                        <p className="text-red-900">{flash.error}</p>
                    </div>
                )}

                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">API Ayarları</h1>
                        <p className="text-slate-600">İş ilanları API'den çekilir</p>
                    </div>
                    
                    <Badge className="bg-blue-600 text-white">
                        <Globe className="w-3 h-3 mr-1" />
                        API Aktif
                    </Badge>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Globe className="w-5 h-5" />
                            API Yapılandırması
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Veri Kaynağı Bilgisi */}
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <div className="flex items-start gap-3">
                                    <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-semibold text-blue-900">Sadece API Modu</p>
                                        <p className="text-xs text-blue-700 mt-1">
                                            İlanlar sadece API'den çekilir. Veritabanı yönetimi kaldırıldı.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* API Endpoint */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    API Endpoint URL
                                </label>
                                <input
                                    type="url"
                                    value={data.api_endpoint}
                                    onChange={(e) => setData('api_endpoint', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="https://api.example.com/jobs"
                                    required
                                />
                            </div>

                            {/* API Key */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    API Key (Opsiyonel)
                                </label>
                                <input
                                    type="text"
                                    value={data.api_key}
                                    onChange={(e) => setData('api_key', e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Bearer token veya API key"
                                />
                            </div>

                            {/* Test Button */}
                            <div>
                                <Button
                                    type="button"
                                    onClick={testApiConnection}
                                    disabled={testing}
                                    className="w-full bg-gray-600 hover:bg-gray-700"
                                >
                                    {testing ? (
                                        <>
                                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                            Test Ediliyor...
                                        </>
                                    ) : (
                                        <>
                                            <Zap className="w-4 h-4 mr-2" />
                                            API Bağlantısını Test Et
                                        </>
                                    )}
                                </Button>
                            </div>

                            {/* Test Result */}
                            {testResult && (
                                <div className={`p-4 rounded-lg border ${
                                    testResult.success 
                                        ? 'bg-green-50 border-green-200' 
                                        : 'bg-red-50 border-red-200'
                                }`}>
                                    <div className="flex items-start gap-3">
                                        {testResult.success ? (
                                            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                                        ) : (
                                            <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                                        )}
                                        <div className="flex-1">
                                            <p className={`font-medium ${
                                                testResult.success ? 'text-green-900' : 'text-red-900'
                                            }`}>
                                                {testResult.message}
                                            </p>
                                            {testResult.job_count !== undefined && (
                                                <p className="text-sm text-gray-600 mt-1">
                                                    Bulunan İlan Sayısı: <strong>{testResult.job_count}</strong>
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Submit Button */}
                            <div className="flex gap-3 pt-4 border-t">
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                                >
                                    {processing ? 'Kaydediliyor...' : 'Ayarları Kaydet'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
