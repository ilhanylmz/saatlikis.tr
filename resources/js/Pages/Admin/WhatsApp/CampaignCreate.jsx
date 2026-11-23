import { Head, router, Link } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Card } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { ArrowLeft, Send, Users, FileText, MessageSquare, Eye, Folder, AlertTriangle } from 'lucide-react';

const WhatsAppTabs = ({ active }) => {
    const tabs = [
        { name: 'Kişiler', href: '/admin/whatsapp/contacts', icon: Users, key: 'contacts' },
        { name: 'Şablonlar', href: '/admin/whatsapp/templates', icon: FileText, key: 'templates' },
        { name: 'Kampanyalar', href: '/admin/whatsapp/campaigns', icon: MessageSquare, key: 'campaigns' },
        { name: 'Loglar', href: '/admin/whatsapp/logs', icon: Eye, key: 'logs' },
    ];
    return (
        <div className="flex gap-2 mb-6 border-b pb-4">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                    <Link key={tab.key} href={tab.href}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                            active === tab.key ? 'bg-green-600 text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}>
                        <Icon className="w-4 h-4" />{tab.name}
                    </Link>
                );
            })}
        </div>
    );
};

export default function CampaignCreate({ templates, contacts, groups = [] }) {
    const [formData, setFormData] = useState({
        name: '',
        template_id: '',
        group_id: '',
        scheduled_at: ''
    });

    const selectedGroup = groups.find(g => g.id === parseInt(formData.group_id));
    const recipientCount = formData.group_id ? (selectedGroup?.contacts_count || 0) : contacts.length;

    const handleSubmit = (e) => {
        e.preventDefault();
        router.post('/admin/whatsapp/campaigns', formData);
    };

    return (
        <AdminLayout>
            <Head title="Yeni Kampanya Oluştur" />
            <div className="space-y-6">
                <WhatsAppTabs active="campaigns" />

                <div className="flex items-center gap-4">
                    <Link href="/admin/whatsapp/campaigns">
                        <Button variant="outline" size="sm"><ArrowLeft className="w-4 h-4 mr-2" />Geri</Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold">Yeni Kampanya Oluştur</h1>
                        <p className="text-gray-600 mt-1">Gruba veya tüm kişilere mesaj gönderin</p>
                    </div>
                </div>

                <Card className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium mb-2">Kampanya Adı *</label>
                            <Input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="Örn: Hoşgeldin Mesajı - Mart 2026" required />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Mesaj Şablonu *</label>
                            <select className="w-full border rounded-md p-2" value={formData.template_id} onChange={(e) => setFormData({...formData, template_id: e.target.value})} required>
                                <option value="">Şablon Seçin</option>
                                {templates.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.category})</option>)}
                            </select>
                            {templates.length === 0 && <p className="text-sm text-red-600 mt-2">Henüz şablon yok. <Link href="/admin/whatsapp/templates" className="underline">Şablon oluşturun</Link></p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Alıcı Grubu</label>
                            <select className="w-full border rounded-md p-2" value={formData.group_id} onChange={(e) => setFormData({...formData, group_id: e.target.value})}>
                                <option value="">Tüm Aktif Kişiler ({contacts.length} kişi)</option>
                                {groups.map((g) => (
                                    <option key={g.id} value={g.id}>{g.name} ({g.contacts_count} kişi)</option>
                                ))}
                            </select>
                            <div className="mt-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                                <div className="flex items-center gap-2">
                                    <Users className="w-4 h-4 text-blue-600" />
                                    <span className="text-sm font-medium text-blue-800">
                                        {formData.group_id ? `"${selectedGroup?.name}" grubundaki` : 'Tüm aktif'} {recipientCount} kişiye gönderilecek
                                    </span>
                                </div>
                            </div>
                            <div className="mt-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
                                <div className="flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                                    <span className="text-sm text-amber-800">
                                        Aynı şablonu daha önce almış kişiler otomatik olarak atlanır
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Zamanlama (Opsiyonel)</label>
                            <Input type="datetime-local" value={formData.scheduled_at} onChange={(e) => setFormData({...formData, scheduled_at: e.target.value})} />
                            <p className="text-xs text-gray-500 mt-1">Boş bırakırsanız hemen gönderilir</p>
                        </div>

                        <div className="flex gap-3 pt-4 border-t">
                            <Button type="submit" disabled={templates.length === 0}>
                                <Send className="w-4 h-4 mr-2" />Kampanya Oluştur
                            </Button>
                            <Link href="/admin/whatsapp/campaigns">
                                <Button type="button" variant="outline">İptal</Button>
                            </Link>
                        </div>
                    </form>
                </Card>
            </div>
        </AdminLayout>
    );
}
