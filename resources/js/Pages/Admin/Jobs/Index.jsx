import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Plus, Edit, Trash2, Eye, Copy, MapPin, Clock, DollarSign, Briefcase, ToggleLeft, ToggleRight } from 'lucide-react';

export default function JobsIndex({ jobs, stats = {} }) {
    const jobList = Array.isArray(jobs) ? jobs : (jobs.data || []);
    const [selectedJobs, setSelectedJobs] = useState([]);

    const toggleJob = (id) => {
        setSelectedJobs(prev => prev.includes(id) ? prev.filter(j => j !== id) : [...prev, id]);
    };

    const handleToggleStatus = (id) => {
        router.post(`/admin/jobs/${id}/toggle-status`);
    };

    const handleDelete = (id) => {
        if (confirm('Bu ilanı silmek istediğinize emin misiniz?')) {
            router.delete(`/admin/jobs/${id}`, {
                onSuccess: () => alert('İlan silindi!')
            });
        }
    };

    const handleDuplicate = (id) => {
        router.post(`/admin/jobs/${id}/duplicate`, {}, {
            onSuccess: () => alert('İlan kopyalandı!')
        });
    };

    return (
        <AdminLayout title="İş İlanları">
            <Head title="İş İlanları" />

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                    { label: 'Toplam', value: stats.total || 0, color: 'blue' },
                    { label: 'Aktif', value: stats.active || 0, color: 'green' },
                    { label: 'Pasif', value: stats.inactive || 0, color: 'orange' },
                    { label: 'Bugün', value: stats.today || 0, color: 'purple' },
                ].map((stat, i) => (
                    <Card key={i} className="border-0 shadow-sm">
                        <CardContent className="p-6">
                            <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold">{stat.value}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Toolbar */}
            <Card className="border-0 shadow-sm mb-6">
                <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                            {selectedJobs.length > 0 && (
                                <>
                                    <Badge className="px-4 py-2">{selectedJobs.length} seçili</Badge>
                                    <Button size="sm" variant="outline" onClick={() => setSelectedJobs([])}>Temizle</Button>
                                </>
                            )}
                        </div>
                        <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => router.visit('/admin/jobs/settings')}>
                                API Ayarları
                            </Button>
                            <Button size="sm" onClick={() => router.visit('/admin/jobs/create')} className="bg-green-500">
                                <Plus className="w-4 h-4 mr-2" />
                                Yeni İlan
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Jobs Grid */}
            <div className="grid grid-cols-2 gap-4">
                {jobList.length === 0 ? (
                    <div className="col-span-2 text-center py-20">
                        <Briefcase className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                        <p className="text-xl text-slate-500">Henüz ilan yok</p>
                    </div>
                ) : (
                    jobList.map(job => (
                        <Card key={job.id} className={`border hover:shadow-lg transition-all ${selectedJobs.includes(job.id) ? 'border-orange-500 bg-orange-50' : ''}`}>
                            <CardContent className="p-4">
                                <div className="flex items-start gap-3 mb-3">
                                    <input
                                        type="checkbox"
                                        checked={selectedJobs.includes(job.id)}
                                        onChange={() => toggleJob(job.id)}
                                        className="mt-1 w-5 h-5"
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-2">
                                            <h3 className="font-bold text-lg">{job.title}</h3>
                                            <Badge variant={job.is_active ? 'success' : 'secondary'}>
                                                {job.is_active ? 'Aktif' : 'Pasif'}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-slate-600 mb-2">{job.company_name}</p>
                                        <div className="flex flex-wrap gap-2 text-xs text-slate-500 mb-3">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="w-3 h-3" />
                                                {job.location}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <DollarSign className="w-3 h-3" />
                                                {job.hourly_rate} TL/saat
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {job.work_type}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => router.visit(`/admin/jobs/${job.id}/edit`)}
                                        className="flex-1"
                                    >
                                        <Edit className="w-3 h-3 mr-1" />
                                        Düzenle
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleToggleStatus(job.id)}
                                        className={job.is_active ? 'text-orange-600' : 'text-green-600'}
                                    >
                                        {job.is_active ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleDuplicate(job.id)}
                                        className="text-blue-600"
                                    >
                                        <Copy className="w-3 h-3" />
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleDelete(job.id)}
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
        </AdminLayout>
    );
}
