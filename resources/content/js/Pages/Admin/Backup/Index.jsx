import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import {
    Database,
    HardDrive,
    Download,
    Trash2,
    Loader2,
    CheckCircle,
    AlertCircle,
    Clock,
    FileArchive,
    Shield
} from 'lucide-react';

export default function BackupIndex({ backups, diskSpace }) {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const createBackup = async (type) => {
        setLoading(true);
        setMessage(null);

        try {
            const endpoint = type === 'database' 
                ? route('admin.backup.database')
                : route('admin.backup.full');

            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                    'Accept': 'application/json',
                },
            });

            const data = await response.json();

            if (data.success) {
                setMessage({ type: 'success', text: data.message });
                router.reload({ only: ['backups'] });
            } else {
                setMessage({ type: 'error', text: data.message });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Bir hata oluştu!' });
        } finally {
            setLoading(false);
        }
    };

    const deleteBackup = async (filename) => {
        if (!confirm('Bu yedeği silmek istediğinizden emin misiniz?')) {
            return;
        }

        try {
            const response = await fetch(route('admin.backup.delete', filename), {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                    'Accept': 'application/json',
                },
            });

            const data = await response.json();

            if (data.success) {
                setMessage({ type: 'success', text: data.message });
                router.reload({ only: ['backups'] });
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'Silme işlemi başarısız!' });
        }
    };

    return (
        <AdminLayout title="Yedekleme">
            <Head title="Yedekleme" />

            <div className="space-y-6">
                {/* Alert Message */}
                {message && (
                    <div className={`p-4 rounded-lg flex items-center gap-3 ${
                        message.type === 'success' 
                            ? 'bg-green-50 text-green-800 border border-green-200' 
                            : 'bg-red-50 text-red-800 border border-red-200'
                    }`}>
                        {message.type === 'success' ? (
                            <CheckCircle className="w-5 h-5" />
                        ) : (
                            <AlertCircle className="w-5 h-5" />
                        )}
                        <span>{message.text}</span>
                    </div>
                )}

                {/* Disk Space */}
                <Card className="border-slate-200">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <HardDrive className="w-5 h-5 text-blue-600" />
                            Disk Kullanımı
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-600">Kullanılan</span>
                                <span className="text-sm font-semibold">{diskSpace.used}</span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-3">
                                <div
                                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all"
                                    style={{ width: `${diskSpace.percentage}%` }}
                                />
                            </div>
                            <div className="flex items-center justify-between text-xs text-slate-500">
                                <span>{diskSpace.used} / {diskSpace.total}</span>
                                <span>{diskSpace.percentage}% kullanımda</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Create Backup Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-purple-900">
                                <Database className="w-5 h-5" />
                                Veritabanı Yedeği
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-slate-600">
                                Sadece veritabanını yedekler. Hızlı ve küçük boyutlu.
                            </p>
                            <ul className="text-xs text-slate-500 space-y-1">
                                <li>✓ Tüm tablolar</li>
                                <li>✓ Sıkıştırılmış (.zip)</li>
                                <li>✓ Hızlı yedekleme</li>
                            </ul>
                            <Button
                                onClick={() => createBackup('database')}
                                disabled={loading}
                                className="w-full bg-purple-600 hover:bg-purple-700"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Yedekleniyor...
                                    </>
                                ) : (
                                    <>
                                        <Database className="w-4 h-4 mr-2" />
                                        Veritabanı Yedeği Al
                                    </>
                                )}
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-white">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-orange-900">
                                <Shield className="w-5 h-5" />
                                Tam Sistem Yedeği
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm text-slate-600">
                                Tüm sistem dosyalarını ve veritabanını yedekler.
                            </p>
                            <ul className="text-xs text-slate-500 space-y-1">
                                <li>✓ Uygulama dosyaları</li>
                                <li>✓ Veritabanı</li>
                                <li>✓ Konfigürasyonlar</li>
                            </ul>
                            <Button
                                onClick={() => createBackup('full')}
                                disabled={loading}
                                className="w-full bg-orange-600 hover:bg-orange-700"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        Yedekleniyor...
                                    </>
                                ) : (
                                    <>
                                        <Shield className="w-4 h-4 mr-2" />
                                        Tam Yedek Al
                                    </>
                                )}
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {/* Backup List */}
                <Card className="border-slate-200">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileArchive className="w-5 h-5 text-green-600" />
                            Mevcut Yedekler ({backups.length})
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {backups.length === 0 ? (
                            <div className="text-center py-12">
                                <FileArchive className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                                <p className="text-slate-500">Henüz yedek oluşturulmamış</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {backups.map((backup, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
                                    >
                                        <div className="flex items-center gap-4 flex-1">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                                backup.type === 'database' 
                                                    ? 'bg-purple-100 text-purple-600' 
                                                    : 'bg-orange-100 text-orange-600'
                                            }`}>
                                                {backup.type === 'database' ? (
                                                    <Database className="w-6 h-6" />
                                                ) : (
                                                    <Shield className="w-6 h-6" />
                                                )}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <p className="font-medium text-slate-900 truncate">
                                                        {backup.name}
                                                    </p>
                                                    <Badge variant="outline" className={
                                                        backup.type === 'database' 
                                                            ? 'bg-purple-50 text-purple-600 border-purple-200' 
                                                            : 'bg-orange-50 text-orange-600 border-orange-200'
                                                    }>
                                                        {backup.type === 'database' ? 'Veritabanı' : 'Tam Yedek'}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-4 text-xs text-slate-500">
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="w-3 h-3" />
                                                        {backup.created_at}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <FileArchive className="w-3 h-3" />
                                                        {backup.size_formatted}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => window.location.href = route('admin.backup.download', backup.name)}
                                                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                            >
                                                <Download className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => deleteBackup(backup.name)}
                                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Info Card */}
                <Card className="border-blue-200 bg-blue-50">
                    <CardContent className="p-4">
                        <div className="flex gap-3">
                            <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                            <div className="text-sm text-blue-800">
                                <p className="font-medium mb-2">Yedekleme Önerileri:</p>
                                <ul className="space-y-1 text-blue-700">
                                    <li>• Düzenli olarak yedek alın (haftada en az 1 kez)</li>
                                    <li>• Yedekleri güvenli bir yere indirin</li>
                                    <li>• Eski yedekleri temizleyerek disk alanı kazanın</li>
                                    <li>• Önemli güncellemelerden önce mutlaka yedek alın</li>
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
