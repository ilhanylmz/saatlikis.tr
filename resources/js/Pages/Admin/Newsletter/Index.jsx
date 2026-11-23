import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Users, Search, Trash2, Power, Mail } from 'lucide-react';

export default function Index({ subscribers, filters }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [selectedSubs, setSelectedSubs] = useState([]);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/admin/newsletter', { search }, { preserveState: true });
    };

    const handleToggle = (id) => {
        router.post(`/admin/newsletter/${id}/toggle`, {}, {
            onSuccess: () => alert('Durum güncellendi!')
        });
    };

    const handleDelete = (id) => {
        if (confirm('Bu aboneyi tamamen silmek istediğinizden emin misiniz?')) {
            router.delete(`/admin/newsletter/${id}`, {
                onSuccess: () => alert('Abone silindi!')
            });
        }
    };

    const toggleSub = (id) => {
        setSelectedSubs(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
    };

    const handleBulkDelete = () => {
        if (selectedSubs.length === 0) return;
        const message = selectedSubs.length + ' aboneyi silmek istediğinizden emin misiniz?';
        if (confirm(message)) {
            router.post('/admin/newsletter/bulk-delete', { ids: selectedSubs }, {
                onSuccess: () => {
                    setSelectedSubs([]);
                    alert('Aboneler silindi!');
                }
            });
        }
    };

    return (
        <AdminLayout title="Abone Yönetimi">
            <Head title="Abone Yönetimi" />

            <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                    { label: 'Toplam', value: subscribers.total, color: 'blue' },
                    { label: 'Aktif', value: subscribers.data.filter(s => s.is_active).length, color: 'green' },
                    { label: 'Pasif', value: subscribers.data.filter(s => !s.is_active).length, color: 'orange' },
                ].map((stat, i) => (
                    <Card key={i} className="border-0 shadow-sm">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold">{stat.value}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="border-0 shadow-sm mb-6">
                <CardContent className="p-4">
                    <div className="flex items-center justify-between gap-4">
                        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="E-posta ara..."
                                    className="w-full pl-10 pr-4 h-12 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                />
                            </div>
                            <Button type="submit" size="sm" className="bg-slate-900">Ara</Button>
                        </form>

                        {selectedSubs.length > 0 && (
                            <div className="flex gap-2">
                                <Badge className="px-4 py-2">{selectedSubs.length} seçili</Badge>
                                <Button size="sm" variant="outline" onClick={() => setSelectedSubs([])}>Temizle</Button>
                                <Button size="sm" variant="outline" onClick={handleBulkDelete} className="text-red-600">
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Toplu Sil
                                </Button>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-3 gap-4">
                {subscribers.data.length === 0 ? (
                    <div className="col-span-3 text-center py-20">
                        <Users className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                        <p className="text-xl text-slate-500">Henüz abone yok</p>
                    </div>
                ) : (
                    subscribers.data.map((sub) => (
                        <Card key={sub.id} className={'border hover:shadow-lg transition-all ' + (selectedSubs.includes(sub.id) ? 'border-orange-500 bg-orange-50' : '')}>
                            <CardContent className="p-4">
                                <div className="flex items-start gap-3 mb-3">
                                    <input
                                        type="checkbox"
                                        checked={selectedSubs.includes(sub.id)}
                                        onChange={() => toggleSub(sub.id)}
                                        className="mt-1 w-5 h-5"
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                <Mail className="w-4 h-4 text-slate-400" />
                                                <p className="font-bold text-sm">{sub.email}</p>
                                            </div>
                                            <Badge variant={sub.is_active ? 'success' : 'secondary'}>
                                                {sub.is_active ? 'Aktif' : 'Pasif'}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-slate-500">
                                            {new Date(sub.created_at).toLocaleDateString('tr-TR')}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleToggle(sub.id)}
                                        className={'flex-1 ' + (sub.is_active ? 'text-orange-600' : 'text-green-600')}
                                    >
                                        <Power className="w-3 h-3 mr-1" />
                                        {sub.is_active ? 'Durdur' : 'Aktif Et'}
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleDelete(sub.id)}
                                        className="text-red-600"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>

            {subscribers.links && subscribers.links.length > 3 && (
                <div className="flex justify-center gap-2 mt-6">
                    {subscribers.links.map((link, i) => (
                        <button
                            key={i}
                            onClick={() => link.url && router.get(link.url)}
                            disabled={!link.url || link.active}
                            className={'px-4 py-2 rounded-lg text-sm font-medium transition-all ' + (link.active ? 'bg-orange-600 text-white' : link.url ? 'bg-white border border-slate-200 text-slate-600 hover:border-orange-500' : 'opacity-50 cursor-not-allowed')}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
