import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { Mail, MailOpen, Search, Trash2, Eye, User } from 'lucide-react';

export default function ContactIndex({ messages, unreadCount, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');
    const [selectedMessages, setSelectedMessages] = useState([]);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/admin/contact', { 
            ...filters, 
            search: searchTerm 
        }, { preserveState: true });
    };

    const handleFilterStatus = (status) => {
        router.get('/admin/contact', { 
            ...filters, 
            status: filters.status === status ? null : status 
        }, { preserveState: true });
    };

    const handleDelete = (id) => {
        if (confirm('Bu mesajı silmek istediğinizden emin misiniz?')) {
            router.delete(`/admin/contact/${id}`, {
                preserveScroll: true,
                onSuccess: () => alert('Mesaj silindi!')
            });
        }
    };

    const handleBulkDelete = () => {
        if (selectedMessages.length === 0) return;
        
        if (confirm(`${selectedMessages.length} mesajı silmek istediğinizden emin misiniz?`)) {
            router.post('/admin/contact/bulk-delete', {
                ids: selectedMessages
            }, {
                preserveScroll: true,
                onSuccess: () => {
                    setSelectedMessages([]);
                    alert('Mesajlar silindi!');
                }
            });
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

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                    { label: 'Toplam', value: messages.total, color: 'blue', icon: Mail },
                    { label: 'Okunmamış', value: unreadCount, color: 'orange', icon: Mail },
                    { label: 'Okundu', value: messages.total - unreadCount, color: 'green', icon: MailOpen },
                ].map((stat, i) => (
                    <Card key={i} className="border-0 shadow-sm">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                                    <p className="text-3xl font-bold">{stat.value}</p>
                                </div>
                                <stat.icon className={`w-10 h-10 text-${stat.color}-500 opacity-20`} />
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Toolbar */}
            <Card className="border-0 shadow-sm mb-6">
                <CardContent className="p-4">
                    <div className="flex items-center justify-between gap-4">
                        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Ad, email veya mesaj içeriğinde ara..."
                                    className="w-full pl-10 pr-4 h-12 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none"
                                />
                            </div>
                            <Button type="submit" size="sm" className="bg-slate-900">Ara</Button>
                        </form>

                        <div className="flex gap-2">
                            {selectedMessages.length > 0 && (
                                <>
                                    <Badge className="px-4 py-2">{selectedMessages.length} seçili</Badge>
                                    <Button size="sm" variant="outline" onClick={() => setSelectedMessages([])}>Temizle</Button>
                                    <Button size="sm" variant="outline" onClick={handleBulkDelete} className="text-red-600">
                                        <Trash2 className="w-4 h-4 mr-2" />
                                        Toplu Sil
                                    </Button>
                                </>
                            )}
                            <Button
                                size="sm"
                                variant={filters.status === 'unread' ? 'default' : 'outline'}
                                onClick={() => handleFilterStatus('unread')}
                            >
                                Okunmamış
                            </Button>
                            <Button
                                size="sm"
                                variant={filters.status === 'read' ? 'default' : 'outline'}
                                onClick={() => handleFilterStatus('read')}
                            >
                                Okundu
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Messages Grid */}
            <div className="grid grid-cols-2 gap-4">
                {messages.data.length === 0 ? (
                    <div className="col-span-2 text-center py-20">
                        <Mail className="w-20 h-20 mx-auto mb-4 text-slate-300" />
                        <p className="text-xl text-slate-500">Henüz mesaj yok</p>
                    </div>
                ) : (
                    messages.data.map((message) => (
                        <Card key={message.id} className={`border hover:shadow-lg transition-all ${selectedMessages.includes(message.id) ? 'border-orange-500 bg-orange-50' : ''} ${!message.is_read ? 'bg-orange-50/30' : ''}`}>
                            <CardContent className="p-4">
                                <div className="flex items-start gap-3 mb-3">
                                    <input
                                        type="checkbox"
                                        checked={selectedMessages.includes(message.id)}
                                        onChange={() => toggleSelect(message.id)}
                                        className="mt-1 w-5 h-5"
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-2">
                                            <div>
                                                <h3 className="font-bold text-lg">{message.first_name} {message.last_name}</h3>
                                                <p className="text-sm text-slate-600">{message.email}</p>
                                            </div>
                                            <div className="flex gap-1">
                                                {!message.is_read && (
                                                    <Badge className="bg-orange-500">Yeni</Badge>
                                                )}
                                                <span className="text-xs text-slate-400">
                                                    {new Date(message.created_at).toLocaleDateString('tr-TR')}
                                                </span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-slate-600 mb-3 line-clamp-2">{message.message}</p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2">
                                    <Link href={route('admin.contact.show', message.id)} className="flex-1">
                                        <Button size="sm" variant="outline" className="w-full">
                                            <Eye className="w-3 h-3 mr-1" />
                                            Görüntüle
                                        </Button>
                                    </Link>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleDelete(message.id)}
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

            {/* Pagination */}
            {messages.links && messages.links.length > 3 && (
                <div className="flex justify-center gap-2 mt-6">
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
        </AdminLayout>
    );
}
