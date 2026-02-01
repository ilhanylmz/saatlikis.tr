import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { Button } from "@/Components/ui/button";
import { 
    ArrowLeft, Mail, MailOpen, User, Phone, Calendar, 
    MapPin, Globe, Trash2, CheckCircle, XCircle 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactShow({ message }) {
    const handleMarkAsRead = () => {
        router.post(route('admin.contact.read', message.id), {}, {
            preserveScroll: true,
        });
    };

    const handleMarkAsUnread = () => {
        router.post(route('admin.contact.unread', message.id), {}, {
            preserveScroll: true,
        });
    };

    const handleDelete = () => {
        if (confirm('Bu mesajı silmek istediğinizden emin misiniz?')) {
            router.delete(route('admin.contact.destroy', message.id), {
                onSuccess: () => {
                    router.visit(route('admin.contact.index'));
                }
            });
        }
    };

    return (
        <AdminLayout title="Mesaj Detayı">
            <Head title={`Mesaj: ${message.first_name} ${message.last_name}`} />

            <div className="space-y-6">
                {/* Back Button */}
                <Link href={route('admin.contact.index')}>
                    <Button variant="outline" className="flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        Geri Dön
                    </Button>
                </Link>

                {/* Message Header Card */}
                <Card className="border-slate-200 shadow-lg">
                    <CardHeader className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                        <div className="flex items-start justify-between">
                            <div className="flex items-start gap-4">
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                                    !message.is_read 
                                        ? 'bg-gradient-to-br from-orange-500 to-orange-600' 
                                        : 'bg-gradient-to-br from-slate-400 to-slate-500'
                                }`}>
                                    <User className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <CardTitle className="text-2xl mb-2">
                                        {message.first_name} {message.last_name}
                                    </CardTitle>
                                    <div className="flex items-center gap-3 flex-wrap">
                                        {!message.is_read ? (
                                            <Badge className="bg-orange-100 text-orange-600 border-orange-200 flex items-center gap-1">
                                                <Mail className="w-3 h-3" />
                                                Okunmadı
                                            </Badge>
                                        ) : (
                                            <Badge className="bg-emerald-100 text-emerald-600 border-emerald-200 flex items-center gap-1">
                                                <MailOpen className="w-3 h-3" />
                                                Okundu
                                            </Badge>
                                        )}
                                        <span className="text-sm text-slate-500 flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            {new Date(message.created_at).toLocaleString('tr-TR', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-2">
                                {!message.is_read ? (
                                    <Button
                                        onClick={handleMarkAsRead}
                                        variant="outline"
                                        size="sm"
                                        className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                                    >
                                        <CheckCircle className="w-4 h-4" />
                                        Okundu İşaretle
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={handleMarkAsUnread}
                                        variant="outline"
                                        size="sm"
                                        className="flex items-center gap-2 text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                                    >
                                        <XCircle className="w-4 h-4" />
                                        Okunmadı İşaretle
                                    </Button>
                                )}
                                <Button
                                    onClick={handleDelete}
                                    variant="outline"
                                    size="sm"
                                    className="flex items-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                    <Trash2 className="w-4 h-4" />
                                    Sil
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Message Content */}
                    <div className="lg:col-span-2">
                        <Card className="border-slate-200 shadow-lg">
                            <CardHeader className="border-b border-slate-100">
                                <CardTitle className="flex items-center gap-2">
                                    <Mail className="w-5 h-5 text-orange-600" />
                                    Mesaj İçeriği
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="prose prose-slate max-w-none"
                                >
                                    <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                                        {message.message}
                                    </p>
                                </motion.div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-6">
                        {/* Contact Details */}
                        <Card className="border-slate-200 shadow-lg">
                            <CardHeader className="border-b border-slate-100">
                                <CardTitle className="flex items-center gap-2">
                                    <User className="w-5 h-5 text-orange-600" />
                                    İletişim Bilgileri
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-4">
                                <div className="space-y-3">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                                            <User className="w-5 h-5 text-slate-600" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs text-slate-500 mb-1">Ad Soyad</p>
                                            <p className="text-sm font-medium text-slate-900">
                                                {message.first_name} {message.last_name}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                                            <Mail className="w-5 h-5 text-slate-600" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs text-slate-500 mb-1">E-posta</p>
                                            <a 
                                                href={`mailto:${message.email}`}
                                                className="text-sm font-medium text-orange-600 hover:text-orange-700 break-all"
                                            >
                                                {message.email}
                                            </a>
                                        </div>
                                    </div>

                                    {message.phone && (
                                        <div className="flex items-start gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                                                <Phone className="w-5 h-5 text-slate-600" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs text-slate-500 mb-1">Telefon</p>
                                                <a 
                                                    href={`tel:${message.phone}`}
                                                    className="text-sm font-medium text-orange-600 hover:text-orange-700"
                                                >
                                                    {message.phone}
                                                </a>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Metadata */}
                        <Card className="border-slate-200 shadow-lg">
                            <CardHeader className="border-b border-slate-100">
                                <CardTitle className="flex items-center gap-2">
                                    <Globe className="w-5 h-5 text-orange-600" />
                                    Teknik Bilgiler
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 space-y-4">
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-xs text-slate-500 mb-1">Gönderim Tarihi</p>
                                        <p className="text-sm font-medium text-slate-900">
                                            {new Date(message.created_at).toLocaleString('tr-TR', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                                second: '2-digit'
                                            })}
                                        </p>
                                    </div>

                                    {message.read_at && (
                                        <div>
                                            <p className="text-xs text-slate-500 mb-1">Okunma Tarihi</p>
                                            <p className="text-sm font-medium text-slate-900">
                                                {new Date(message.read_at).toLocaleString('tr-TR', {
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                    second: '2-digit'
                                                })}
                                            </p>
                                        </div>
                                    )}

                                    {message.ip_address && (
                                        <div>
                                            <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                                                <MapPin className="w-3 h-3" />
                                                IP Adresi
                                            </p>
                                            <p className="text-sm font-mono text-slate-900">
                                                {message.ip_address}
                                            </p>
                                        </div>
                                    )}

                                    {message.user_agent && (
                                        <div>
                                            <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                                                <Globe className="w-3 h-3" />
                                                Tarayıcı
                                            </p>
                                            <p className="text-xs text-slate-600 break-all">
                                                {message.user_agent}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
