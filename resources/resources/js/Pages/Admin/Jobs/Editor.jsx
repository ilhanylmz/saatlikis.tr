import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { 
    ArrowLeft, 
    Save, 
    Eye, 
    Building, 
    MapPin, 
    DollarSign, 
    Calendar,
    Star,
    AlertCircle,
    FileText,
    Users,
    Upload,
    X,
    Image as ImageIcon
} from 'lucide-react';

const slugify = (text) => (text || '').toLowerCase().replace(/[ıİ]/g, 'i').replace(/[şŞ]/g, 's').replace(/[çÇ]/g, 'c').replace(/[ğĞ]/g, 'g').replace(/[üÜ]/g, 'u').replace(/[öÖ]/g, 'o').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'ilan';

export default function JobEditor({ job, companies, isEdit }) {
    const { data, setData, post, processing, errors } = useForm({
        title: job?.title || '',
        description: job?.description || '',
        image_url: job?.image_url || '',
        company_id: job?.company_id || '',
        location: job?.location || '',
        type: job?.type || 'full-time',
        salary_min: job?.salary_min || '',
        salary_max: job?.salary_max || '',
        requirements: job?.requirements || '',
        benefits: job?.benefits || '',
        status: job?.status || 'active',
        expires_at: job?.expires_at ? job.expires_at.split('T')[0] : '',
        is_featured: job?.is_featured || false,
        is_urgent: job?.is_urgent || false,
    });

    const [activeTab, setActiveTab] = useState('basic');
    const [imagePreview, setImagePreview] = useState(job?.image_url || null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setData('image', null);
        setData('image_url', '');
        setImagePreview(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (isEdit) {
            post(`/admin/jobs/${job.id}`, {
                preserveScroll: true,
                forceFormData: true,
            });
        } else {
            post('/admin/jobs', {
                preserveScroll: true,
                forceFormData: true,
            });
        }
    };

    const tabs = [
        { id: 'basic', label: 'Temel Bilgiler', icon: FileText },
        { id: 'details', label: 'Detaylar', icon: Users },
        { id: 'settings', label: 'Ayarlar', icon: Star },
    ];

    return (
        <AdminLayout title={isEdit ? 'İlan Düzenle' : 'Yeni İlan Oluştur'}>
            <Head title={isEdit ? 'İlan Düzenle' : 'Yeni İlan Oluştur'} />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/admin/jobs">
                            <Button variant="outline" size="sm">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Geri Dön
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">
                                {isEdit ? 'İlan Düzenle' : 'Yeni İlan Oluştur'}
                            </h1>
                            <p className="text-slate-600">
                                {isEdit ? 'Mevcut iş ilanını düzenleyin' : 'Yeni bir iş ilanı oluşturun'}
                            </p>
                        </div>
                    </div>
                    
                    <div className="flex gap-2">
                        {isEdit && (
                            <Link href={`/ilanlar/${slugify(job.employer_name || job.company_name || 'firma')}/${slugify(job.title)}-${job.id}`} target="_blank">
                                <Button variant="outline">
                                    <Eye className="w-4 h-4 mr-2" />
                                    Önizle
                                </Button>
                            </Link>
                        )}
                        <Button 
                            onClick={handleSubmit}
                            disabled={processing}
                            className="bg-orange-600 hover:bg-orange-700"
                        >
                            <Save className="w-4 h-4 mr-2" />
                            {processing ? 'Kaydediliyor...' : 'Kaydet'}
                        </Button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Sidebar Tabs */}
                        <div className="lg:col-span-1">
                            <Card className="border-slate-200 sticky top-6">
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-sm">Bölümler</CardTitle>
                                </CardHeader>
                                <CardContent className="pt-0">
                                    <nav className="space-y-1">
                                        {tabs.map((tab) => {
                                            const Icon = tab.icon;
                                            return (
                                                <button
                                                    key={tab.id}
                                                    type="button"
                                                    onClick={() => setActiveTab(tab.id)}
                                                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors ${
                                                        activeTab === tab.id
                                                            ? 'bg-orange-100 text-orange-700 font-medium'
                                                            : 'text-slate-600 hover:bg-slate-100'
                                                    }`}
                                                >
                                                    <Icon className="w-4 h-4" />
                                                    {tab.label}
                                                </button>
                                            );
                                        })}
                                    </nav>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Main Content */}
                        <div className="lg:col-span-3 space-y-6">
                            {/* Basic Information */}
                            {activeTab === 'basic' && (
                                <Card className="border-slate-200">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <FileText className="w-5 h-5 text-orange-600" />
                                            Temel Bilgiler
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="md:col-span-2">
                                                <Label htmlFor="title">İlan Başlığı *</Label>
                                                <Input
                                                    id="title"
                                                    type="text"
                                                    value={data.title}
                                                    onChange={(e) => setData('title', e.target.value)}
                                                    placeholder="Örn: Senior Frontend Developer"
                                                    className="mt-1"
                                                />
                                                {errors.title && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.title}</p>
                                                )}
                                            </div>

                                            {/* Image Upload */}
                                            <div className="md:col-span-2">
                                                <Label>İlan Görseli</Label>
                                                <div className="mt-2">
                                                    {imagePreview ? (
                                                        <div className="relative inline-block">
                                                            <img 
                                                                src={imagePreview} 
                                                                alt="Preview" 
                                                                className="w-full max-w-md h-48 object-cover rounded-lg border-2 border-slate-200"
                                                            />
                                                            <button
                                                                type="button"
                                                                onClick={removeImage}
                                                                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
                                                            >
                                                                <X className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <label className="flex flex-col items-center justify-center w-full max-w-md h-48 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:border-orange-500 hover:bg-orange-50 transition-all">
                                                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                                <Upload className="w-10 h-10 text-slate-400 mb-3" />
                                                                <p className="mb-2 text-sm text-slate-600">
                                                                    <span className="font-semibold">Tıklayın</span> veya sürükleyin
                                                                </p>
                                                                <p className="text-xs text-slate-500">PNG, JPG, WEBP (MAX. 2MB)</p>
                                                            </div>
                                                            <input 
                                                                type="file" 
                                                                className="hidden" 
                                                                accept="image/*"
                                                                onChange={handleImageChange}
                                                            />
                                                        </label>
                                                    )}
                                                </div>
                                                {errors.image && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.image}</p>
                                                )}
                                            </div>

                                            <div>
                                                <Label htmlFor="company_id">Şirket *</Label>
                                                <select
                                                    id="company_id"
                                                    value={data.company_id}
                                                    onChange={(e) => setData('company_id', e.target.value)}
                                                    className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                                                >
                                                    <option value="">Şirket Seçin</option>
                                                    {companies.map((company) => (
                                                        <option key={company.id} value={company.id}>
                                                            {company.name}
                                                        </option>
                                                    ))}
                                                </select>
                                                {errors.company_id && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.company_id}</p>
                                                )}
                                            </div>

                                            <div>
                                                <Label htmlFor="location">Lokasyon *</Label>
                                                <div className="relative mt-1">
                                                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                                                    <Input
                                                        id="location"
                                                        type="text"
                                                        value={data.location}
                                                        onChange={(e) => setData('location', e.target.value)}
                                                        placeholder="Örn: İstanbul, Türkiye"
                                                        className="pl-10"
                                                    />
                                                </div>
                                                {errors.location && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.location}</p>
                                                )}
                                            </div>

                                            <div>
                                                <Label htmlFor="type">İş Türü *</Label>
                                                <select
                                                    id="type"
                                                    value={data.type}
                                                    onChange={(e) => setData('type', e.target.value)}
                                                    className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                                                >
                                                    <option value="full-time">Tam Zamanlı</option>
                                                    <option value="part-time">Yarı Zamanlı</option>
                                                    <option value="contract">Sözleşmeli</option>
                                                    <option value="internship">Staj</option>
                                                    <option value="remote">Uzaktan</option>
                                                </select>
                                                {errors.type && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.type}</p>
                                                )}
                                            </div>

                                            <div>
                                                <Label htmlFor="expires_at">Son Başvuru Tarihi</Label>
                                                <div className="relative mt-1">
                                                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                                                    <Input
                                                        id="expires_at"
                                                        type="date"
                                                        value={data.expires_at}
                                                        onChange={(e) => setData('expires_at', e.target.value)}
                                                        className="pl-10"
                                                    />
                                                </div>
                                                {errors.expires_at && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.expires_at}</p>
                                                )}
                                            </div>

                                            <div className="md:col-span-2">
                                                <Label htmlFor="description">İş Tanımı *</Label>
                                                <textarea
                                                    id="description"
                                                    value={data.description}
                                                    onChange={(e) => setData('description', e.target.value)}
                                                    placeholder="İş tanımını detaylı bir şekilde açıklayın..."
                                                    rows={6}
                                                    className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm resize-none"
                                                />
                                                {errors.description && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.description}</p>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Details */}
                            {activeTab === 'details' && (
                                <Card className="border-slate-200">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Users className="w-5 h-5 text-orange-600" />
                                            Detaylar
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <Label htmlFor="salary_min">Minimum Maaş (TL)</Label>
                                                <div className="relative mt-1">
                                                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                                                    <Input
                                                        id="salary_min"
                                                        type="number"
                                                        value={data.salary_min}
                                                        onChange={(e) => setData('salary_min', e.target.value)}
                                                        placeholder="15000"
                                                        className="pl-10"
                                                    />
                                                </div>
                                                {errors.salary_min && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.salary_min}</p>
                                                )}
                                            </div>

                                            <div>
                                                <Label htmlFor="salary_max">Maksimum Maaş (TL)</Label>
                                                <div className="relative mt-1">
                                                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                                                    <Input
                                                        id="salary_max"
                                                        type="number"
                                                        value={data.salary_max}
                                                        onChange={(e) => setData('salary_max', e.target.value)}
                                                        placeholder="25000"
                                                        className="pl-10"
                                                    />
                                                </div>
                                                {errors.salary_max && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.salary_max}</p>
                                                )}
                                            </div>

                                            <div className="md:col-span-2">
                                                <Label htmlFor="requirements">Gereksinimler</Label>
                                                <textarea
                                                    id="requirements"
                                                    value={data.requirements}
                                                    onChange={(e) => setData('requirements', e.target.value)}
                                                    placeholder="• 3+ yıl React deneyimi&#10;• TypeScript bilgisi&#10;• Git kullanımı"
                                                    rows={6}
                                                    className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm resize-none"
                                                />
                                                {errors.requirements && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.requirements}</p>
                                                )}
                                            </div>

                                            <div className="md:col-span-2">
                                                <Label htmlFor="benefits">Yan Haklar</Label>
                                                <textarea
                                                    id="benefits"
                                                    value={data.benefits}
                                                    onChange={(e) => setData('benefits', e.target.value)}
                                                    placeholder="• Sağlık sigortası&#10;• Yemek kartı&#10;• Esnek çalışma saatleri"
                                                    rows={6}
                                                    className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm resize-none"
                                                />
                                                {errors.benefits && (
                                                    <p className="text-red-600 text-sm mt-1">{errors.benefits}</p>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Settings */}
                            {activeTab === 'settings' && (
                                <Card className="border-slate-200">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Star className="w-5 h-5 text-orange-600" />
                                            Ayarlar
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-6">
                                        <div>
                                            <Label htmlFor="status">Durum</Label>
                                            <select
                                                id="status"
                                                value={data.status}
                                                onChange={(e) => setData('status', e.target.value)}
                                                className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
                                            >
                                                <option value="active">Aktif</option>
                                                <option value="inactive">Pasif</option>
                                                <option value="pending">Beklemede</option>
                                            </select>
                                            {errors.status && (
                                                <p className="text-red-600 text-sm mt-1">{errors.status}</p>
                                            )}
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    id="is_featured"
                                                    checked={data.is_featured}
                                                    onChange={(e) => setData('is_featured', e.target.checked)}
                                                    className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
                                                />
                                                <div>
                                                    <Label htmlFor="is_featured" className="flex items-center gap-2">
                                                        <Star className="w-4 h-4 text-yellow-500" />
                                                        Öne Çıkarılmış İlan
                                                    </Label>
                                                    <p className="text-sm text-slate-600">Bu ilan öne çıkarılmış olarak gösterilir</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    id="is_urgent"
                                                    checked={data.is_urgent}
                                                    onChange={(e) => setData('is_urgent', e.target.checked)}
                                                    className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500"
                                                />
                                                <div>
                                                    <Label htmlFor="is_urgent" className="flex items-center gap-2">
                                                        <AlertCircle className="w-4 h-4 text-red-500" />
                                                        Acil İlan
                                                    </Label>
                                                    <p className="text-sm text-slate-600">Bu ilan acil olarak işaretlenir</p>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}