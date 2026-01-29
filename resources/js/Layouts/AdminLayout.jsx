import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    Settings,
    LogOut,
    Menu,
    Search,
    Bell,
    User,
    BarChart3,
    FileText,
    Briefcase,
    Shield,
    Send,
    Users
} from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from "@/Components/ui/sheet";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/Components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/Components/ui/dropdown-menu";
import { Separator } from "@/Components/ui/separator";
import { cn } from "@/lib/utils";

const SidebarContent = ({ activeUrl }) => (
    <div className="flex flex-col h-full bg-slate-950 text-slate-300">
        <div className="p-6">
            <Link href="/admin/dashboard" className="flex items-center gap-3 font-bold text-xl text-white tracking-tight">
                <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                </div>
                <span>Admin<span className="text-orange-500">Panel</span></span>
            </Link>
        </div>

        <div className="flex-1 px-4 space-y-6 overflow-y-auto py-4">
            <div>
                <h4 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Genel Bakış
                </h4>
                <div className="space-y-1">
                    <SidebarItem icon={LayoutDashboard} label="Dashboard" href="/admin/dashboard" active={activeUrl.startsWith('/admin/dashboard')} />
                    <SidebarItem icon={FileText} label="Blog Yönetimi" href="/admin/blog" active={activeUrl.startsWith('/admin/blog') && !activeUrl.startsWith('/admin/blog-reminder')} />
                    <SidebarItem icon={Bell} label="Blog Hatırlatıcı" href="/admin/blog-reminder" active={activeUrl.startsWith('/admin/blog-reminder')} />
                    <SidebarItem icon={Send} label="Kampanyalar" href="/admin/campaigns" active={activeUrl.startsWith('/admin/campaigns')} />
                    <SidebarItem icon={Users} label="Abone Yönetimi" href="/admin/newsletter" active={activeUrl.startsWith('/admin/newsletter')} />
                </div>
            </div>

            <div>
                <h4 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Sistem
                </h4>
                <div className="space-y-1">
                    <SidebarItem icon={Settings} label="Site Ayarları" href="/admin/settings" active={activeUrl.startsWith('/admin/settings')} />
                    <SidebarItem icon={LogOut} label="Oturumu Kapat" href="/logout" method="post" as="button" />
                </div>
            </div>

            <div>
                <h4 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Yönetim & AI
                </h4>
                <div className="space-y-1">
                    <SidebarItem icon={BarChart3} label="Rakip Analizi (AI)" href="/admin/analysis" active={activeUrl.startsWith('/admin/analysis')} />
                </div>
            </div>

            {/* Future Modules Placeholder */}
            <div>
                <h4 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    İlan Yönetimi
                </h4>
                <div className="space-y-1 opacity-50 pointer-events-none">
                    <SidebarItem icon={Briefcase} label="İlanlar (Yakında)" href="#" />
                </div>
            </div>
        </div>

        <div className="p-4 mt-auto border-t border-slate-800">
            <Link
                href="/admin/logout"
                method="post"
                as="button"
                className="flex items-center gap-3 w-full px-4 py-2 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-md transition-colors"
            >
                <LogOut size={16} />
                Çıkış Yap
            </Link>
        </div>
    </div>
);

const SidebarItem = ({ icon: Icon, label, href, active }) => (
    <Link
        href={href}
        className={cn(
            "flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-md transition-all",
            active
                ? "bg-orange-600 text-white shadow-lg shadow-orange-900/20"
                : "hover:bg-slate-900 hover:text-white"
        )}
    >
        <Icon size={18} className={active ? "text-white" : "text-slate-500 group-hover:text-white"} />
        {label}
    </Link>
);


export default function AdminLayout({ children, title }) {
    const { url, props } = usePage();
    const { auth } = props;
    const user = auth.user;

    return (
        <div className="min-h-screen bg-slate-50/50 flex font-sans text-slate-900">
            {/* Desktop Sidebar */}
            <aside className="hidden md:block w-72 border-r border-slate-200 bg-slate-950 flex-shrink-0 fixed h-full z-30">
                <SidebarContent activeUrl={url} />
            </aside>

            <div className="flex-1 flex flex-col md:ml-72 min-h-screen transition-all">
                {/* Navbar */}
                <header className="sticky top-0 z-20 w-full h-16 bg-white/80 backdrop-blur border-b border-slate-200 px-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="md:hidden">
                                    <Menu className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="p-0 w-72 bg-slate-950 border-r-slate-800 text-slate-300">
                                <SidebarContent activeUrl={url} />
                            </SheetContent>
                        </Sheet>

                        <div className="hidden md:flex items-center relative max-w-sm w-full">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                            <Input
                                type="search"
                                placeholder="Ara..."
                                className="pl-9 w-[300px] bg-slate-100 border-none focus-visible:ring-offset-0 focus-visible:bg-white transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="relative text-slate-500">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-orange-600 rounded-full border-2 border-white"></span>
                        </Button>

                        <div className="h-8 w-px bg-slate-200 mx-2 hidden sm:block"></div>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                    <Avatar className="h-9 w-9">
                                        <AvatarImage src={`https://ui-avatars.com/api/?name=${user?.name}&background=0D8ABC&color=fff`} alt={user?.name} />
                                        <AvatarFallback>AD</AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end" forceMount>
                                <DropdownMenuLabel className="font-normal">
                                    <div className="flex flex-col space-y-1">
                                        <p className="text-sm font-medium leading-none">{user?.name}</p>
                                        <p className="text-xs leading-none text-muted-foreground">
                                            {user?.email}
                                        </p>
                                    </div>
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href={route('profile.edit')}>Profil</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href={route('admin.settings.index')}>Ayarlar</Link>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600 focus:text-red-600 cursor-pointer" asChild>
                                    <Link href={route('admin.logout')} method="post" as="button" className="w-full text-left">Çıkış Yap</Link>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 p-6 md:p-8 overflow-y-auto">
                    {title && (
                        <div className="flex items-center justify-between mb-8">
                            <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
                            {/* Breadcrumbs or Actions could go here */}
                        </div>
                    )}

                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
