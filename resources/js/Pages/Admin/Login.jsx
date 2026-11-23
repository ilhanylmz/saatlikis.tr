import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Lock, Mail, Sparkles, Shield, TrendingUp, Users } from 'lucide-react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        username: '',
        password: '',
    });

    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/login', {
            preserveScroll: true,
            onError: (errors) => {
                console.error('Login errors:', errors);
            }
        });
    };

    return (
        <>
            <Head title="Admin Giriş" />

            <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
                </div>

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

                <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center relative z-10">

                    {/* Left Side - Branding */}
                    <div className="hidden lg:block space-y-8 text-white">
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20">
                                <Sparkles className="w-4 h-4 text-orange-400" />
                                <span className="text-sm font-medium text-orange-300">Admin Panel v2.0</span>
                            </div>

                            <h1 className="text-6xl font-black tracking-tight">
                                <span className="bg-gradient-to-r from-white via-orange-200 to-orange-500 bg-clip-text text-transparent">
                                    Saatlik İş
                                </span>
                            </h1>

                            <p className="text-xl text-slate-400 leading-relaxed">
                                Yönetim panelinize hoş geldiniz. Platformunuzu buradan kontrol edin.
                            </p>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all">
                                <Users className="w-8 h-8 text-blue-400 mb-2" />
                                <div className="text-2xl font-bold">1.2K+</div>
                                <div className="text-xs text-slate-400">Kullanıcı</div>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all">
                                <TrendingUp className="w-8 h-8 text-green-400 mb-2" />
                                <div className="text-2xl font-bold">850+</div>
                                <div className="text-xs text-slate-400">Aktif İlan</div>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all">
                                <Shield className="w-8 h-8 text-orange-400 mb-2" />
                                <div className="text-2xl font-bold">%99.9</div>
                                <div className="text-xs text-slate-400">Uptime</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Login Form */}
                    <div className="w-full">
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-12 shadow-2xl">
                            {/* Mobile Logo */}
                            <div className="lg:hidden mb-8 text-center">
                                <h2 className="text-3xl font-bold text-white mb-2">Saatlik İş</h2>
                                <p className="text-slate-400">Admin Panel</p>
                            </div>

                            <div className="space-y-6">
                                <div className="text-center lg:text-left">
                                    <h2 className="text-3xl font-bold text-white mb-2">Giriş Yap</h2>
                                    <p className="text-slate-400">Hesabınıza erişmek için bilgilerinizi girin</p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="space-y-2">
                                        <Label htmlFor="username" className="text-white font-medium">
                                            E-posta Adresi
                                        </Label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                            <Input
                                                id="username"
                                                type="email"
                                                placeholder="admin@saatlikis.tr"
                                                value={data.username}
                                                onChange={(e) => setData('username', e.target.value)}
                                                className="pl-12 h-14 bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-orange-500 focus:ring-orange-500/20"
                                                required
                                            />
                                        </div>
                                        {errors.username && (
                                            <p className="text-red-400 text-sm mt-1">{errors.username}</p>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="password" className="text-white font-medium">
                                            Şifre
                                        </Label>
                                        <div className="relative">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                            <Input
                                                id="password"
                                                type={showPassword ? "text" : "password"}
                                                placeholder="••••••••"
                                                value={data.password}
                                                onChange={(e) => setData('password', e.target.value)}
                                                className="pl-12 h-14 bg-white/5 border-white/10 text-white placeholder:text-slate-500 focus:border-orange-500 focus:ring-orange-500/20"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors text-sm"
                                            >
                                                {showPassword ? 'Gizle' : 'Göster'}
                                            </button>
                                        </div>
                                        {errors.password && (
                                            <p className="text-red-400 text-sm mt-1">{errors.password}</p>
                                        )}
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full h-14 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold text-lg shadow-lg shadow-orange-500/25 transition-all hover:shadow-xl hover:shadow-orange-500/40"
                                    >
                                        {processing ? (
                                            <div className="flex items-center gap-2">
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                Giriş yapılıyor...
                                            </div>
                                        ) : (
                                            'Giriş Yap'
                                        )}
                                    </Button>
                                </form>

                                <div className="pt-6 border-t border-white/10">
                                    <p className="text-center text-sm text-slate-400">
                                        <Shield className="inline w-4 h-4 mr-1" />
                                        Güvenli bağlantı ile korunuyorsunuz
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <p className="text-center text-slate-500 text-sm mt-6">
                            © 2026 Saatlik İş. Tüm hakları saklıdır.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}
