import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Database, Download, Trash2, Shield, FileArchive, Clock } from 'lucide-react';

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
                {message && (
                    <div className={`p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                        <p className="font-bold text-lg">{message.text}</p>
                    </div>
                )}

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <div className="text-3xl font-black text-slate-900">{backups.length}</div>
                        <div className="text-slate-600 mt-1">Toplam Yedek</div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <div className="text-3xl font-black text-slate-900">{diskSpace.used}</div>
                        <div className="text-slate-600 mt-1">Kullanılan Alan</div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                        <div className="text-3xl font-black text-slate-900">{diskSpace.percentage}%</div>
                        <div className="text-slate-600 mt-1">Disk Kullanımı</div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-2xl font-black text-slate-900 mb-6">Yeni Yedek Oluştur</h2>
                    <div className="grid grid-cols-2 gap-6">
                        <button
                            onClick={() => createBackup('database')}
                            disabled={loading}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-lg font-bold text-lg disabled:opacity-50 flex items-center justify-center gap-3"
                        >
                            <Database className="w-6 h-6" />
                            {loading ? 'Yedekleniyor...' : 'Veritabanı Yedeği Al'}
                        </button>
                        <button
                            onClick={() => createBackup('full')}
                            disabled={loading}
                            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-4 rounded-lg font-bold text-lg disabled:opacity-50 flex items-center justify-center gap-3"
                        >
                            <Shield className="w-6 h-6" />
                            {loading ? 'Yedekleniyor...' : 'Tam Sistem Yedeği Al'}
                        </button>
                    </div>
                </div>

                {/* Backup List */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200">
                    <h2 className="text-2xl font-black text-slate-900 mb-6">Mevcut Yedekler</h2>
                    {backups.length === 0 ? (
                        <div className="text-center py-12">
                            <FileArchive className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <p className="text-slate-500 text-lg">Henüz yedek oluşturulmamış</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {backups.map((backup, index) => (
                                <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:bg-slate-50">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${backup.type === 'database' ? 'bg-purple-100 text-purple-600' : 'bg-orange-100 text-orange-600'}`}>
                                            {backup.type === 'database' ? <Database className="w-6 h-6" /> : <Shield className="w-6 h-6" />}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900">{backup.name}</p>
                                            <div className="flex items-center gap-4 text-sm text-slate-600 mt-1">
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    {backup.created_at}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <FileArchive className="w-4 h-4" />
                                                    {backup.size_formatted}
                                                </span>
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${backup.type === 'database' ? 'bg-purple-100 text-purple-700' : 'bg-orange-100 text-orange-700'}`}>
                                                    {backup.type === 'database' ? 'Veritabanı' : 'Tam Yedek'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => window.location.href = route('admin.backup.download', backup.name)}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2"
                                        >
                                            <Download className="w-5 h-5" />
                                            İndir
                                        </button>
                                        <button
                                            onClick={() => deleteBackup(backup.name)}
                                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                            Sil
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
