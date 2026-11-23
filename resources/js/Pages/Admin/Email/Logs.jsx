import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Mail, CheckCircle, XCircle, Eye, MousePointer, Clock, User } from 'lucide-react';

export default function EmailLogs({ logs, stats, dateRange = '7d' }) {
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [range, setRange] = useState(dateRange);

    const handleRangeChange = (newRange) => {
        setRange(newRange);
        router.get('/admin/email/logs', { range: newRange }, { 
            preserveState: false,
            preserveScroll: true 
        });
    };

    const filteredLogs = logs.data.filter(log => {
        const matchesFilter = filter === 'all' || log.status === filter;
        const matchesSearch = log.recipient_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             log.subject.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <AdminLayout title="E-posta Logları">
            <Head title="E-posta Logları" />

            {/* Date Range Selector */}
            <div className="flex gap-2 mb-6">
                {[
                    { value: '1d', label: 'Bugün' },
                    { value: '7d', label: '7 Gün' },
                    { value: '30d', label: '30 Gün' },
                    { value: '90d', label: '90 Gün' },
                ].map(r => (
                    <button
                        key={r.value}
                        onClick={() => handleRangeChange(r.value)}
                        className={`px-6 py-2 rounded-lg font-medium transition-all ${
                            range === r.value
                                ? 'bg-orange-500 text-white shadow-lg'
                                : 'bg-white text-slate-700 border hover:bg-slate-50'
                        }`}
                    >
                        {r.label}
                    </button>
                ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-600 mb-1">Toplam Gönderim</p>
                                <p className="text-3xl font-bold">{stats.total || 0}</p>
                            </div>
                            <Mail className="w-10 h-10 text-blue-500 opacity-20" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-600 mb-1">Başarılı</p>
                                <p className="text-3xl font-bold text-green-600">{stats.sent || 0}</p>
                            </div>
                            <CheckCircle className="w-10 h-10 text-green-500 opacity-20" />
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-0 shadow-sm">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-slate-600 mb-1">Başarısız</p>
                                <p className="text-3xl font-bold text-red-600">{stats.failed || 0}</p>
                            </div>
                            <XCircle className="w-10 h-10 text-red-500 opacity-20" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card className="border-0 shadow-sm mb-6">
                <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                        <div className="flex gap-2">
                            {[
                                { value: 'all', label: 'Tümü', icon: Mail },
                                { value: 'sent', label: 'Başarılı', icon: CheckCircle },
                                { value: 'failed', label: 'Başarısız', icon: XCircle },
                            ].map(f => (
                                <button
                                    key={f.value}
                                    onClick={() => setFilter(f.value)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                                        filter === f.value
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}
                                >
                                    <f.icon className="w-4 h-4" />
                                    {f.label}
                                </button>
                            ))}
                        </div>
                        <input
                            type="text"
                            placeholder="Email veya konu ara..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex-1 px-4 py-2 border rounded-lg"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Logs List */}
            <Card className="border-0 shadow-sm">
                <CardContent className="p-6">
                    <div className="space-y-3">
                        {filteredLogs.length === 0 ? (
                            <div className="text-center py-20">
                                <Mail className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                                <p className="text-xl text-slate-500">Log bulunamadı</p>
                            </div>
                        ) : (
                            filteredLogs.map(log => (
                                <Card key={log.id} className="border hover:shadow-md transition-shadow">
                                    <CardContent className="p-4">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Badge variant={log.status === 'sent' ? 'success' : 'destructive'}>
                                                        {log.status === 'sent' ? (
                                                            <><CheckCircle className="w-3 h-3 mr-1" /> Gönderildi</>
                                                        ) : (
                                                            <><XCircle className="w-3 h-3 mr-1" /> Başarısız</>
                                                        )}
                                                    </Badge>
                                                    {log.opened_at && (
                                                        <Badge variant="outline" className="bg-blue-50 text-blue-700">
                                                            <Eye className="w-3 h-3 mr-1" /> Açıldı
                                                        </Badge>
                                                    )}
                                                    {log.clicked_at && (
                                                        <Badge variant="outline" className="bg-purple-50 text-purple-700">
                                                            <MousePointer className="w-3 h-3 mr-1" /> Tıklandı
                                                        </Badge>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <User className="w-4 h-4 text-slate-400" />
                                                    <p className="font-bold text-slate-900">{log.recipient_email}</p>
                                                </div>
                                                <p className="text-sm text-slate-700 mb-2">{log.subject}</p>
                                                <div className="flex items-center gap-4 text-xs text-slate-500">
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="w-3 h-3" />
                                                        Gönderim: {new Date(log.sent_at).toLocaleString('tr-TR')}
                                                    </span>
                                                    {log.opened_at && (
                                                        <span className="flex items-center gap-1">
                                                            <Eye className="w-3 h-3" />
                                                            Açılma: {new Date(log.opened_at).toLocaleString('tr-TR')}
                                                        </span>
                                                    )}
                                                </div>
                                                {log.error_message && (
                                                    <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-700">
                                                        <strong>Hata:</strong> {log.error_message}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))
                        )}
                    </div>

                    {/* Pagination */}
                    {logs.last_page > 1 && (
                        <div className="mt-6 flex items-center justify-center gap-2">
                            {logs.links.map((link, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => link.url && router.visit(link.url)}
                                    disabled={!link.url}
                                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                        link.active
                                            ? 'bg-orange-500 text-white'
                                            : link.url
                                            ? 'bg-white border text-slate-700 hover:bg-slate-50'
                                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </AdminLayout>
    );
}
