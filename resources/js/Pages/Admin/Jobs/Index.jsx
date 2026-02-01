import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { 
    Search, 
    Plus, 
    Edit, 
    Trash2, 
    Eye, 
    Copy, 
    Filter,
    MapPin,
    Building,
    Calendar,
    DollarSign,
    Users,
    Briefcase,
    Clock,
    Star,
    AlertCircle,
    Settings,
    Globe
} from 'lucide-react';

const StatusBadge = ({ status }) => {
    const variants = {
        active: 'bg-green-100 text-green-800 border-green-200',
        inactive: 'bg-gray-100 text-gray-800 border-gray-200',
        pending: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };

    const labels = {
        active: 'Aktif',
        inactive: 'Pasif',
        pending: 'Beklemede'
    };

    return (
        <Badge className={`${variants[status]} border`}>
            {labels[status]}
        </Badge>
    );
};

const TypeBadge = ({ type }) => {
    const variants = {
        'full-time': 'bg-blue-100 text-blue-800',
        'part-time': 'bg-purple-100 text-purple-800',
        'contract': 'bg-orange-100 text-orange-800',
        'internship': 'bg-pink-100 text-pink-800',
        'remote': 'bg-emerald-100 text-emerald-800'
    };

    const labels = {
        'full-time': 'Tam Zamanlı',
        'part-time': 'Yarı Zamanlı',
        'contract': 'Sözleşmeli',
        'internship': 'Staj',
        'remote': 'Uzaktan'
    };

    return (
        <Badge className={variants[type]}>
            {labels[type]}
        </Badge>
    );
};

const JobCard = ({ job, onToggleStatus, onDelete, onDuplicate }) => {
    const [isLoading, setIsLoading] = useState(false);

    const handleToggleStatus = async () => {
        setIsLoading(true);
        try {
            await onToggleStatus(job.id);
        } finally {
            setIsLoading(false);
        }
    };

    const formatSalary = (min, max) => {
        if (!min && !max) return 'Belirtilmemiş';
        if (min && max) return `${min.toLocaleString()} - ${max.toLocaleString()} TL`;
        if (min) return `${min.toLocaleString()} TL+`;
        return `${max.toLocaleString()} TL'ye kadar`;
    };

    return (
        <Card className="hover:shadow-lg transition-all duration-200 border-slate-200">
            <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-bold text-slate-900 hover:text-orange-600 transition-colors">
                                {job.title}
                            </h3>
                            {job.is_featured && (
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            )}
                            {job.is_urgent && (
                                <AlertCircle className="w-4 h-4 text-red-500" />
                            )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                            <div className="flex items-center gap-1">
                                <Building className="w-4 h-4" />
                                {job.company?.name}
                            </div>
                            <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {job.location}
                            </div>
                            <div className="flex items-center gap-1">
                                <DollarSign className="w-4 h-4" />
                                {formatSalary(job.salary_min, job.salary_max)}
                            </div>
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                            <StatusBadge status={job.status} />
                            <TypeBadge type={job.type} />
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Calendar className="w-3 h-3" />
                        {new Date(job.created_at).toLocaleDateString('tr-TR')}
                        {job.expires_at && (
                            <>
                                <span className="mx-1">•</span>
                                <Clock className="w-3 h-3" />
                                Son: {new Date(job.expires_at).toLocaleDateString('tr-TR')}
                            </>
                        )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <Link href={`/ilanlar/${job.id}`} target="_blank">
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                                <Eye className="w-4 h-4" />
                            </Button>
                        </Link>
                        <Link href={`/admin/jobs/${job.id}/edit`}>
                            <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                                <Edit className="w-4 h-4" />
                            </Button>
                        </Link>
                        <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0"
                            onClick={() => onDuplicate(job.id)}
                        >
                            <Copy className="w-4 h-4" />
                        </Button>
                        <Button 
                            variant={job.status === 'active' ? 'destructive' : 'default'}
                            size="sm"
                            onClick={handleToggleStatus}
                            disabled={isLoading}
                            className="text-xs px-3"
                        >
                            {job.status === 'active' ? 'Pasifleştir' : 'Aktifleştir'}
                        </Button>
                        <Button 
                            variant="destructive" 
                            size="sm" 
                            className="h-8 w-8 p-0"
                            onClick={() => onDelete(job.id)}
                        >
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default function JobsIndex({ jobs, filters, companies, locations, stats }) {
    const [searchTerm, setSearchTerm] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/admin/jobs', { ...filters, search: searchTerm });
    };

    const handleFilterChange = (key, value) => {
        router.get('/admin/jobs', { ...filters, [key]: value });
    };

    const handleToggleStatus = async (jobId) => {
        try {
            await fetch(`/admin/jobs/${jobId}/toggle`, {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').content,
                    'Content-Type': 'application/json',
                },
            });
            router.reload();
        } catch (error) {
            console.error('Status toggle failed:', error);
        }
    };

    const handleDelete = (jobId) => {
        if (confirm('Bu iş ilanını silmek istediğinizden emin misiniz?')) {
            router.delete(`/admin/jobs/${jobId}`);
        }
    };

    const handleDuplicate = (jobId) => {
        router.post(`/admin/jobs/${jobId}/duplicate`);
    };

    return (
        <AdminLayout title="İlan Yönetimi">
            <Head title="İlan Yönetimi" />

            <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card className="border-slate-200">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-600">Toplam İlan</p>
                                    <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
                                </div>
                                <Briefcase className="w-8 h-8 text-blue-500" />
                            </div>
                        </CardContent>
                    </Card>
                    
                    <Card className="border-slate-200">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-600">Aktif İlan</p>
                                    <p className="text-2xl font-bold text-green-600">{stats.active}</p>
                                </div>
                                <Users className="w-8 h-8 text-green-500" />
                            </div>
                        </CardContent>
                    </Card>
                    
                    <Card className="border-slate-200">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-600">Pasif İlan</p>
                                    <p className="text-2xl font-bold text-gray-600">{stats.inactive}</p>
                                </div>
                                <Clock className="w-8 h-8 text-gray-500" />
                            </div>
                        </CardContent>
                    </Card>
                    
                    <Card className="border-slate-200">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-600">Bekleyen İlan</p>
                                    <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                                </div>
                                <AlertCircle className="w-8 h-8 text-yellow-500" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Header Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                    <div className="flex-1 max-w-md">
                        <form onSubmit={handleSearch} className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                            <Input
                                type="text"
                                placeholder="İlan ara..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </form>
                    </div>
                    
                    <div className="flex gap-2">
                        <Link href="/admin/jobs/api-test">
                            <Button variant="outline">
                                <Globe className="w-4 h-4 mr-2" />
                                API Test
                            </Button>
                        </Link>
                        <Link href="/admin/jobs/settings">
                            <Button variant="outline">
                                <Settings className="w-4 h-4 mr-2" />
                                Veri Kaynağı Ayarları
                            </Button>
                        </Link>
                        <Link href="/admin/jobs/create">
                            <Button className="bg-orange-600 hover:bg-orange-700">
                                <Plus className="w-4 h-4 mr-2" />
                                Yeni İlan
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Filters */}
                <Card className="border-slate-200">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium flex items-center gap-2">
                            <Filter className="w-4 h-4" />
                            Filtreler
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <select
                                value={filters.status}
                                onChange={(e) => handleFilterChange('status', e.target.value)}
                                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
                            >
                                <option value="all">Tüm Durumlar</option>
                                <option value="active">Aktif</option>
                                <option value="inactive">Pasif</option>
                                <option value="pending">Beklemede</option>
                            </select>

                            <select
                                value={filters.type}
                                onChange={(e) => handleFilterChange('type', e.target.value)}
                                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
                            >
                                <option value="all">Tüm Türler</option>
                                <option value="full-time">Tam Zamanlı</option>
                                <option value="part-time">Yarı Zamanlı</option>
                                <option value="contract">Sözleşmeli</option>
                                <option value="internship">Staj</option>
                                <option value="remote">Uzaktan</option>
                            </select>

                            <select
                                value={filters.location}
                                onChange={(e) => handleFilterChange('location', e.target.value)}
                                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
                            >
                                <option value="all">Tüm Lokasyonlar</option>
                                {locations.map((location) => (
                                    <option key={location} value={location}>{location}</option>
                                ))}
                            </select>

                            <Button 
                                variant="outline" 
                                onClick={() => router.get('/admin/jobs')}
                                className="text-sm"
                            >
                                Filtreleri Temizle
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Jobs List */}
                <div className="space-y-4">
                    {jobs.data.length > 0 ? (
                        jobs.data.map((job) => (
                            <JobCard
                                key={job.id}
                                job={job}
                                onToggleStatus={handleToggleStatus}
                                onDelete={handleDelete}
                                onDuplicate={handleDuplicate}
                            />
                        ))
                    ) : (
                        <Card className="border-slate-200">
                            <CardContent className="p-12 text-center">
                                <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-slate-900 mb-2">İlan bulunamadı</h3>
                                <p className="text-slate-600 mb-4">
                                    {filters.search || filters.status !== 'all' || filters.type !== 'all' || filters.location !== 'all'
                                        ? 'Arama kriterlerinize uygun ilan bulunamadı.'
                                        : 'Henüz hiç ilan eklenmemiş.'}
                                </p>
                                <Link href="/admin/jobs/create">
                                    <Button className="bg-orange-600 hover:bg-orange-700">
                                        <Plus className="w-4 h-4 mr-2" />
                                        İlk İlanı Oluştur
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Pagination */}
                {jobs.last_page > 1 && (
                    <div className="flex justify-center">
                        <div className="flex gap-2">
                            {jobs.links.map((link, index) => (
                                <Button
                                    key={index}
                                    variant={link.active ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => link.url && router.get(link.url)}
                                    disabled={!link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}