import { Head, router, Link } from '@inertiajs/react';
import { useState, useMemo } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Badge } from '@/Components/ui/badge';
import { Card } from '@/Components/ui/card';
import { 
    Phone, Plus, Search, Trash2, UserX, Users, CheckCircle,
    FileText, MessageSquare, Eye, Upload, Download, FolderPlus, Folder,
    Calendar, ArrowUpDown, Filter, Send, RefreshCw, Building2
} from 'lucide-react';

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

const formatDate = (d) => new Date(d).toLocaleDateString('tr-TR');
const formatDateKey = (d) => new Date(d).toISOString().split('T')[0];
const todayKey = () => new Date().toISOString().split('T')[0];

export default function Contacts({ contacts, groups = [], stats, sentPhones = [] }) {
    const [search, setSearch] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [showImportModal, setShowImportModal] = useState(false);
    const [showGroupModal, setShowGroupModal] = useState(false);
    const [showAddToGroupModal, setShowAddToGroupModal] = useState(false);
    const [selectedContacts, setSelectedContacts] = useState([]);
    const [filterGroup, setFilterGroup] = useState('');
    const [filterDate, setFilterDate] = useState('');
    const [filterSent, setFilterSent] = useState('');
    const [filterSource, setFilterSource] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [importFile, setImportFile] = useState(null);
    const [isSyncing, setIsSyncing] = useState(false);
    const [formData, setFormData] = useState({ phone: '', name: '', tags: '', notes: '' });
    const [groupForm, setGroupForm] = useState({ name: '', color: '#3b82f6', description: '' });

    const handleSyncApi = () => {
        if (!confirm('API\'den kişiler senkronize edilecek. Devam etmek istiyor musunuz?')) return;
        setIsSyncing(true);
        router.post('/admin/whatsapp/contacts/sync-api', {}, {
            onFinish: () => setIsSyncing(false),
        });
    };

    // Tarihe göre kişileri grupla
    const dateGroups = useMemo(() => {
        const map = {};
        contacts.forEach(c => {
            const key = formatDateKey(c.created_at);
            if (!map[key]) map[key] = { date: key, label: formatDate(c.created_at), count: 0 };
            map[key].count++;
        });
        return Object.values(map).sort((a, b) => b.date.localeCompare(a.date));
    }, [contacts]);

    // Mesaj almamış kişi sayısı
    const sentSet = useMemo(() => new Set(sentPhones), [sentPhones]);
    const neverSentCount = useMemo(() => contacts.filter(c => !sentSet.has(c.phone) && c.is_active && !c.is_opted_out).length, [contacts, sentSet]);

    // Filtreleme
    const filteredContacts = useMemo(() => {
        let list = [...contacts];

        if (search) {
            const s = search.toLowerCase();
            list = list.filter(c => c.phone.includes(s) || c.name?.toLowerCase().includes(s) || c.company_name?.toLowerCase().includes(s));
        }
        if (filterGroup) {
            list = list.filter(c => c.groups?.some(g => g.id === parseInt(filterGroup)));
        }
        if (filterDate) {
            list = list.filter(c => formatDateKey(c.created_at) === filterDate);
        }
        if (filterSent === 'never') {
            list = list.filter(c => !sentSet.has(c.phone));
        } else if (filterSent === 'sent') {
            list = list.filter(c => sentSet.has(c.phone));
        }
        if (filterSource) {
            list = list.filter(c => c.source === filterSource);
        }

        // Sıralama
        if (sortBy === 'newest') list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        else if (sortBy === 'oldest') list.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
        else if (sortBy === 'name') list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

        return list;
    }, [contacts, search, filterGroup, filterDate, filterSent, filterSource, sortBy, sentSet]);

    const handleSubmit = (e) => {
        e.preventDefault();
        router.post('/admin/whatsapp/contacts', formData, {
            onSuccess: () => { setShowAddModal(false); setFormData({ phone: '', name: '', tags: '', notes: '' }); }
        });
    };

    const handleImport = (e) => {
        e.preventDefault();
        if (!importFile) return;
        const fd = new FormData();
        fd.append('file', importFile);
        router.post('/admin/whatsapp/contacts/bulk-import', fd, {
            onSuccess: () => { setShowImportModal(false); setImportFile(null); }
        });
    };

    const handleDelete = (id) => {
        if (confirm('Bu kişiyi silmek istediğinizden emin misiniz?')) router.delete(`/admin/whatsapp/contacts/${id}`);
    };

    const handleCreateGroup = (e) => {
        e.preventDefault();
        router.post('/admin/whatsapp/groups', groupForm, {
            onSuccess: () => { setShowGroupModal(false); setGroupForm({ name: '', color: '#3b82f6', description: '' }); }
        });
    };

    const handleDeleteGroup = (id) => {
        if (confirm('Bu grubu silmek istediğinizden emin misiniz?')) router.delete(`/admin/whatsapp/groups/${id}`);
    };

    const handleAddToGroup = (groupId) => {
        if (selectedContacts.length === 0) return;
        router.post(`/admin/whatsapp/groups/${groupId}/contacts`, { contact_ids: selectedContacts }, {
            onSuccess: () => { setShowAddToGroupModal(false); setSelectedContacts([]); }
        });
    };

    const handleRemoveFromGroup = (groupId, contactId) => {
        router.delete(`/admin/whatsapp/groups/${groupId}/contacts/${contactId}`);
    };

    const handleAutoGroup = () => {
        // Bugün eklenen kişileri otomatik gruba ekle
        const date = filterDate || todayKey();
        router.post('/admin/whatsapp/groups/auto-create', { date }, {
            onSuccess: () => setFilterDate(date)
        });
    };

    const toggleSelect = (id) => setSelectedContacts(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
    const toggleSelectAll = () => {
        if (selectedContacts.length === filteredContacts.length) setSelectedContacts([]);
        else setSelectedContacts(filteredContacts.map(c => c.id));
    };

    return (
        <AdminLayout>
            <Head title="WhatsApp Kişiler" />
            <div className="space-y-6">
                <WhatsAppTabs active="contacts" />

                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">WhatsApp Kişiler</h1>
                        <p className="text-gray-600 mt-1">Kişileri tarihe göre filtreleyin, gruplayın ve mesaj gönderin</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={() => setShowGroupModal(true)}><FolderPlus className="w-4 h-4 mr-2" />Yeni Grup</Button>
                        <Button variant="outline" onClick={() => setShowImportModal(true)}><Upload className="w-4 h-4 mr-2" />Excel/CSV</Button>
                        <Button 
                            onClick={handleSyncApi} 
                            disabled={isSyncing}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            <RefreshCw className={`w-4 h-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
                            {isSyncing ? 'Senkronize ediliyor...' : 'API\'den Senkronize Et'}
                        </Button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                    <Card className="p-3"><p className="text-xs text-gray-500">Toplam</p><p className="text-xl font-bold">{stats.total}</p></Card>
                    <Card className="p-3"><p className="text-xs text-gray-500">Aktif</p><p className="text-xl font-bold text-green-600">{stats.active}</p></Card>
                    <Card className="p-3"><p className="text-xs text-gray-500">Opted Out</p><p className="text-xl font-bold text-red-600">{stats.opted_out}</p></Card>
                    <Card className="p-3"><p className="text-xs text-gray-500">Gruplar</p><p className="text-xl font-bold text-purple-600">{groups.length}</p></Card>
                    <Card className="p-3 border-blue-200 bg-blue-50">
                        <p className="text-xs text-blue-700">API'den Gelen</p>
                        <p className="text-xl font-bold text-blue-600">{stats.from_api || 0}</p>
                    </Card>
                    <Card className="p-3 border-amber-200 bg-amber-50">
                        <p className="text-xs text-amber-700">Hiç Mesaj Almamış</p>
                        <p className="text-xl font-bold text-amber-600">{neverSentCount}</p>
                    </Card>
                </div>
                
                {stats.last_sync && (
                    <p className="text-xs text-gray-500">Son senkronizasyon: {new Date(stats.last_sync).toLocaleString('tr-TR')}</p>
                )}

                {/* Tarih Bazlı Hızlı Filtreler */}
                <Card className="p-4">
                    <h3 className="font-semibold mb-3 flex items-center gap-2"><Calendar className="w-5 h-5" />Tarihe Göre Kişiler</h3>
                    <div className="flex flex-wrap gap-2">
                        <button onClick={() => setFilterDate('')}
                            className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${!filterDate ? 'bg-green-600 text-white border-green-600' : 'hover:bg-gray-100'}`}>
                            Tümü ({contacts.length})
                        </button>
                        <button onClick={() => setFilterDate(todayKey())}
                            className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${filterDate === todayKey() ? 'bg-blue-600 text-white border-blue-600' : 'bg-blue-50 border-blue-200 hover:bg-blue-100'}`}>
                            Bugün ({dateGroups.find(d => d.date === todayKey())?.count || 0})
                        </button>
                        {dateGroups.filter(d => d.date !== todayKey()).slice(0, 7).map(dg => (
                            <button key={dg.date} onClick={() => setFilterDate(dg.date)}
                                className={`px-3 py-1.5 rounded-lg text-sm border transition-all ${filterDate === dg.date ? 'bg-gray-800 text-white border-gray-800' : 'hover:bg-gray-100'}`}>
                                {dg.label} ({dg.count})
                            </button>
                        ))}
                    </div>
                    {filterDate && (
                        <div className="mt-3 flex gap-2">
                            <Button size="sm" variant="outline" onClick={handleAutoGroup}>
                                <FolderPlus className="w-4 h-4 mr-1" />Bu tarihi otomatik gruba ekle
                            </Button>
                        </div>
                    )}
                </Card>

                {/* Gruplar */}
                {groups.length > 0 && (
                    <Card className="p-4">
                        <h3 className="font-semibold mb-3 flex items-center gap-2"><Folder className="w-5 h-5" />Gruplar</h3>
                        <div className="flex flex-wrap gap-2">
                            {groups.map(group => (
                                <div key={group.id} className="flex items-center gap-2 px-3 py-2 rounded-lg border" style={{ borderColor: group.color }}>
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: group.color }}></div>
                                    <span className="font-medium text-sm">{group.name}</span>
                                    <Badge variant="secondary">{group.contacts_count}</Badge>
                                    <button onClick={() => handleDeleteGroup(group.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-3 h-3" /></button>
                                </div>
                            ))}
                        </div>
                    </Card>
                )}

                {/* Filtreler */}
                <div className="flex flex-wrap gap-3 items-center">
                    <div className="relative flex-1 min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <Input type="text" placeholder="Telefon veya isim..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 h-9" />
                    </div>
                    <select className="border rounded-md p-1.5 text-sm h-9" value={filterGroup} onChange={(e) => setFilterGroup(e.target.value)}>
                        <option value="">Tüm Gruplar</option>
                        {groups.map(g => <option key={g.id} value={g.id}>{g.name} ({g.contacts_count})</option>)}
                    </select>
                    <select className="border rounded-md p-1.5 text-sm h-9" value={filterSent} onChange={(e) => setFilterSent(e.target.value)}>
                        <option value="">Mesaj Durumu</option>
                        <option value="never">Hiç mesaj almamış</option>
                        <option value="sent">Mesaj almış</option>
                    </select>
                    <select className="border rounded-md p-1.5 text-sm h-9" value={filterSource} onChange={(e) => setFilterSource(e.target.value)}>
                        <option value="">Tüm Kaynaklar</option>
                        <option value="api">API'den Gelen</option>
                        <option value="manual">Manuel Eklenen</option>
                    </select>
                    <select className="border rounded-md p-1.5 text-sm h-9" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="newest">En yeni</option>
                        <option value="oldest">En eski</option>
                        <option value="name">İsme göre</option>
                    </select>
                    <input type="date" className="border rounded-md p-1.5 text-sm h-9" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} />
                    {selectedContacts.length > 0 && (
                        <Button size="sm" variant="outline" onClick={() => setShowAddToGroupModal(true)}>
                            <FolderPlus className="w-4 h-4 mr-1" />{selectedContacts.length} kişiyi gruba ekle
                        </Button>
                    )}
                </div>

                {/* Sonuç bilgisi */}
                <div className="text-sm text-gray-500">
                    {filteredContacts.length} kişi gösteriliyor
                    {filterDate && ` (${formatDate(filterDate + 'T00:00:00')} tarihli)`}
                    {filterSent === 'never' && ' - hiç mesaj almamış'}
                    {filterSent === 'sent' && ' - mesaj almış'}
                </div>

                {/* Tablo */}
                <Card>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-3 py-3 text-left w-8"><input type="checkbox" checked={selectedContacts.length === filteredContacts.length && filteredContacts.length > 0} onChange={toggleSelectAll} /></th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Telefon</th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">İsim / Şirket</th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Şehir</th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Gruplar</th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mesaj</th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kaynak</th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Eklenme</th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durum</th>
                                    <th className="px-3 py-3 text-right text-xs font-medium text-gray-500 uppercase w-16">Sil</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {filteredContacts.map((c) => (
                                    <tr key={c.id} className="hover:bg-gray-50">
                                        <td className="px-3 py-3"><input type="checkbox" checked={selectedContacts.includes(c.id)} onChange={() => toggleSelect(c.id)} /></td>
                                        <td className="px-3 py-3"><span className="font-mono text-sm">{c.phone}</span></td>
                                        <td className="px-3 py-3">
                                            <div className="text-sm font-medium">{c.name || '-'}</div>
                                            {c.company_name && <div className="text-xs text-gray-500 flex items-center gap-1"><Building2 className="w-3 h-3" />{c.company_name}</div>}
                                        </td>
                                        <td className="px-3 py-3 text-sm text-gray-600">{c.city || '-'}</td>
                                        <td className="px-3 py-3">
                                            <div className="flex gap-1 flex-wrap">
                                                {c.groups?.map(g => (
                                                    <span key={g.id} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs" style={{ backgroundColor: g.color + '20', color: g.color }}>
                                                        {g.name}<button onClick={() => handleRemoveFromGroup(g.id, c.id)} className="hover:text-red-600">×</button>
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td className="px-3 py-3">
                                            {sentSet.has(c.phone)
                                                ? <Badge variant="secondary" className="text-xs">Almış</Badge>
                                                : <Badge className="bg-amber-100 text-amber-700 text-xs">Yeni</Badge>
                                            }
                                        </td>
                                        <td className="px-3 py-3">
                                            {c.source === 'api' 
                                                ? <Badge className="bg-blue-100 text-blue-700 text-xs">API</Badge>
                                                : <Badge variant="secondary" className="text-xs">Manuel</Badge>
                                            }
                                        </td>
                                        <td className="px-3 py-3 text-xs text-gray-500">{formatDate(c.created_at)}</td>
                                        <td className="px-3 py-3">
                                            {c.is_opted_out ? <Badge variant="destructive" className="text-xs">Opted Out</Badge> : c.is_active ? <Badge variant="success" className="text-xs">Aktif</Badge> : <Badge variant="secondary" className="text-xs">Pasif</Badge>}
                                        </td>
                                        <td className="px-3 py-3 text-right">
                                            <button onClick={() => handleDelete(c.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredContacts.length === 0 && <p className="text-center py-8 text-gray-500">Kişi bulunamadı</p>}
                    </div>
                </Card>

                {/* Kişi Ekle Modal */}
                {showAddModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <Card className="w-full max-w-md p-6">
                            <h2 className="text-xl font-bold mb-4">Yeni Kişi Ekle</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div><label className="block text-sm font-medium mb-1">Telefon *</label><Input placeholder="+905551234567" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required /></div>
                                <div><label className="block text-sm font-medium mb-1">İsim</label><Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} /></div>
                                <div><label className="block text-sm font-medium mb-1">Etiketler</label><Input placeholder="müşteri, vip" value={formData.tags} onChange={(e) => setFormData({...formData, tags: e.target.value})} /></div>
                                <div><label className="block text-sm font-medium mb-1">Notlar</label><textarea className="w-full border rounded-md p-2" rows="2" value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} /></div>
                                <div className="flex gap-2 justify-end"><Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>İptal</Button><Button type="submit">Kaydet</Button></div>
                            </form>
                        </Card>
                    </div>
                )}

                {/* Import Modal */}
                {showImportModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <Card className="w-full max-w-lg p-6">
                            <h2 className="text-xl font-bold mb-4">Excel/CSV İçe Aktar</h2>
                            <div className="mb-4 p-3 bg-blue-50 rounded-lg text-sm">
                                <p className="font-medium mb-1">Format: Telefon, İsim, Etiketler, Notlar</p>
                                <p className="text-gray-600">Excel (.xlsx) ve CSV (.csv) desteklenir</p>
                            </div>
                            <form onSubmit={handleImport} className="space-y-4">
                                <input type="file" accept=".xlsx,.xls,.csv,.txt" onChange={(e) => setImportFile(e.target.files[0])} className="w-full border rounded-md p-2" required />
                                {importFile && <div className="p-2 bg-green-50 rounded text-sm">Seçilen: {importFile.name}</div>}
                                <div className="flex gap-2 justify-end"><Button type="button" variant="outline" onClick={() => { setShowImportModal(false); setImportFile(null); }}>İptal</Button><Button type="submit" disabled={!importFile}><Upload className="w-4 h-4 mr-2" />İçe Aktar</Button></div>
                            </form>
                        </Card>
                    </div>
                )}

                {/* Grup Oluştur Modal */}
                {showGroupModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <Card className="w-full max-w-md p-6">
                            <h2 className="text-xl font-bold mb-4">Yeni Grup</h2>
                            <form onSubmit={handleCreateGroup} className="space-y-4">
                                <div><label className="block text-sm font-medium mb-1">Grup Adı *</label><Input placeholder="Örn: 22 Mart Yeni Kişiler" value={groupForm.name} onChange={(e) => setGroupForm({...groupForm, name: e.target.value})} required /></div>
                                <div><label className="block text-sm font-medium mb-1">Renk</label><input type="color" value={groupForm.color} onChange={(e) => setGroupForm({...groupForm, color: e.target.value})} className="w-full h-10 rounded border" /></div>
                                <div><label className="block text-sm font-medium mb-1">Açıklama</label><textarea className="w-full border rounded-md p-2" rows="2" value={groupForm.description} onChange={(e) => setGroupForm({...groupForm, description: e.target.value})} /></div>
                                <div className="flex gap-2 justify-end"><Button type="button" variant="outline" onClick={() => setShowGroupModal(false)}>İptal</Button><Button type="submit"><FolderPlus className="w-4 h-4 mr-2" />Oluştur</Button></div>
                            </form>
                        </Card>
                    </div>
                )}

                {/* Gruba Ekle Modal */}
                {showAddToGroupModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                        <Card className="w-full max-w-md p-6">
                            <h2 className="text-xl font-bold mb-4">{selectedContacts.length} Kişiyi Gruba Ekle</h2>
                            {groups.length === 0 ? <p className="text-gray-500 mb-4">Henüz grup yok. Önce oluşturun.</p> : (
                                <div className="space-y-2 mb-4">
                                    {groups.map(g => (
                                        <button key={g.id} onClick={() => handleAddToGroup(g.id)} className="w-full flex items-center gap-3 p-3 rounded-lg border hover:bg-gray-50">
                                            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: g.color }}></div>
                                            <span className="font-medium">{g.name}</span>
                                            <Badge variant="secondary" className="ml-auto">{g.contacts_count}</Badge>
                                        </button>
                                    ))}
                                </div>
                            )}
                            <div className="flex justify-end"><Button variant="outline" onClick={() => setShowAddToGroupModal(false)}>Kapat</Button></div>
                        </Card>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
