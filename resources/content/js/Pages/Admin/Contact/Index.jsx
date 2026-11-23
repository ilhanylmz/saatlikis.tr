import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { 
    Mail, MailOpen, Search, Trash2, Eye, 
    Calendar, User, MessageSquare, Filter 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactIndex({ messages, unreadCount, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');
    const [selectedMessages, setSelectedMessages] = useState([]);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('admin.contact.index'), { 
            ...filters, 
            search: searchTerm 
        }, { preserveState: true });
    };

    const handleFilterStatus = (status) => {
        router.get(route('admin.contact.index'), { 
            ...filters, 
            status: filters.status === status ? null : status 
        }, { preserveState: true });
    };

    const handleDelete = (id) => {
        if (confirm('Bu mesajı silmek istediğinizden emin misiniz?')) {
            router.delete(route('admin.contact.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    const handleBulkDelete = () => {
        if (selectedMessages.length === 0) return;
        
        if (confirm(`${selectedMessages.length} mesajı silmek istediğinizden emin misiniz?`)) {
            router.post(route('admin.contact.bulk-delete'), {
                ids: selectedMessages
            }, {
                preserveScroll: true,
                onSuccess: () => setSelectedMessages([])
            });
        }
    };

    const toggleSelectAll = () => {
        if (selectedMessages.length === messages.data.length) {
            setSelectedMessages([]);
        } else {
            setSelectedMessages(messages.data.map(m => m.id));
        }
    };

    const toggleSelect = (id) => {
        if (selectedMessages.includes(id)) {
            setSelectedMessages(selectedMessages.filter(i => i !== id));
        } else {
            setSelectedMessages([...selectedMessages, id]);
        }
    };

    return (
        <AdminLayout title="İletişim Mesajları">
            <Head title="İletişim Mesajları" />

            <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="border-slate-200 shadow-lg">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-600">Toplam Mesaj</p>
                                    <p className="text-3xl font-bold text-slate-900 mt-2">{messages.total}</p>
                                </div>
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                                    <MessageSquare className="w-7 h-7 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 shadow-lg">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-600">Okunmamış</p>
                                    <p className="text-3xl font-bold text-orange-600 mt-2">{unreadCount}</p>
                                </div>
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                                    <Mail className="w-7 h-7 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-slate-200 shadow-lg">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-600">Okundu</p>
                                    <p className="text-3xl font-bold text-emerald-600 mt-2">{messages.total - unreadCount}</p>
                                </div>
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                                    <MailOpen className="w-7 h-7 text-white" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters & Search */}
                <Card className="border-slate-200 shadow-lg">
                    <CardHeader className="border-b border-slate-100">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <CardTitle className="flex items-center gap-2">
                                <Filter className="w-5 h-5 text-orange-600" />
                                Filtrele & Ara
                            </CardTitle>
                            
                            {selectedMessages.length > 0 && (
                                <Button
                                    onClick={handleBulkDelete}
                                    variant="destructive"
                                    size="sm"
                                    className="flex items-center gap-2"
                                >
                                    <Trash2 className="w-4 h-4" />
                                    {selectedMessages.length} Mesajı Sil
                                </Button>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="flex flex-col md:flex-row gap-4">
                            {/* Search */}
                            <form onSubmit={handleSearch} className="flex-1">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Ad, email veya mesaj içeriğinde ara..."
                                        className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                    />
                                </div>
                            </form>

                            {/* Status Filters */}
                            <div className="flex gap-2">
                                <Button
                                    onClick={() => handleFilterStatus('unread')}
                                    variant={filters.status === 'unread' ? 'default' : 'outline'}
                                    size="sm"
                                    className="flex items-center gap-2"
                                >
                                    <Mail className="w-4 h-4" />
                                    Okunmamış
                                </Button>
                                <Button
                                    onClick={() => handleFilterStatus('read')}
                                    variant={filters.status === 'read' ? 'default' : 'outline'}
                                    size="sm"
                                    className="flex items-center gap-2"
                                >
                                    <MailOpen className="w-4 h-4" />
                                    Okundu
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Messages List */}
                <Card className="border-slate-200 shadow-lg">
                    <CardHeader className="border-b border-slate-100">
                        <div className="flex items-center justify-between">
                            <CardTitle>Mesajlar</CardTitle>
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={selectedMessages.length === messages.data.length && messages.data.length > 0}
                                    onChange={toggleSelectAll}
                                    className="w-4 h-4 rounded border-slate-300"
                                />
                                <span className="text-sm text-slate-600">Tümünü Seç</span>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        {messages.data.length > 0 ? (
                            <div className="divide-y divide-slate-100">
                                {messages.data.map((message) => (
                                    <motion.div
                                        key={message.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={`p-6 hover:bg-slate-50 transition-colors ${!message.is_read ? 'bg-orange-50/30' : ''}`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <input
                                                type="checkbox"
                                                checked={selectedMessages.includes(message.id)}
                                                onChange={() => toggleSelect(message.id)}
                                                className="mt-1 w-4 h-4 rounded border-slate-300"
                                            />

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-4 mb-2">
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${!message.is_read ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-600'}`}>
                                                            <User className="w-5 h-5" />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-bold text-slate-900">
                                                                {message.first_name} {message.last_name}
                                                            </h3>
                                                            <p className="text-sm text-slate-500">{message.email}</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        {!message.is_read && (
                                                            <Badge className="bg-orange-100 text-orange-600 border-orange-200">
                                                                Yeni
                                                            </Badge>
                                                        )}
                                                        <span className="text-xs text-slate-400 flex items-center gap-1">
                                                            <Calendar className="w-3 h-3" />
                                                            {new Date(message.created_at).toLocaleDateString('tr-TR')}
                                                        </span>
                                                    </div>
                                                </div>

                                                <p className="text-sm text-slate-600 line-clamp-2 mb-3">
                                                    {message.message}
                                                </p>

                                                <div className="flex items-center gap-2">
                                                    <Link href={route('admin.contact.show', message.id)}>
                                                        <Button size="sm" variant="outline" className="flex items-center gap-2">
                                                            <Eye className="w-4 h-4" />
                                                            Görüntüle
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleDelete(message.id)}
                                                        className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                        Sil
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-12 text-center">
                                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <MessageSquare className="w-8 h-8 text-slate-300" />
                                </div>
                                <p className="text-slate-500 font-medium">Henüz mesaj yok.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Pagination */}
                {messages.links && messages.links.length > 3 && (
                    <div className="flex justify-center gap-2">
                        {messages.links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url || '#'}
                                preserveScroll
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                    link.active
                                        ? 'bg-orange-600 text-white'
                                        : 'bg-white border border-slate-200 text-slate-600 hover:border-orange-500'
                                } ${!link.url && 'opacity-50 cursor-not-allowed'}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
