
import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { Button } from '@/Components/ui/button';
import { Input } from '@/Components/ui/input';
import { Label } from '@/Components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/Components/ui/card';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        username: '',
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.authenticate'));
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-950 px-4 relative overflow-hidden">
            <Head title="Admin Giriş - Saatlikİş" />

            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950 pointer-events-none" />
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-sm relative z-10"
            >
                <Card className="border-slate-800 bg-slate-950/50 backdrop-blur-sm shadow-2xl">
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-2xl font-bold tracking-tight text-white text-center">Giriş Yap</CardTitle>
                        <CardDescription className="text-center text-slate-400">
                            Yönetici paneline erişmek için kimlik bilgilerinizi girin.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="username" className="text-white">Kullanıcı Adı</Label>
                                <Input
                                    id="username"
                                    placeholder="admin"
                                    value={data.username}
                                    onChange={(e) => setData('username', e.target.value)}
                                    className="bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-indigo-500"
                                />
                                {errors.username && <span className="text-destructive text-xs">{errors.username}</span>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-white">Şifre</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-indigo-500"
                                />
                                {errors.password && <span className="text-destructive text-xs">{errors.password}</span>}
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                                disabled={processing}
                            >
                                {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Giriş Yap
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <p className="text-xs text-center text-slate-500 w-full">
                            Güvenli giriş sistemi. Tüm eylemler kaydedilir.
                        </p>
                    </CardFooter>
                </Card>
            </motion.div>
        </div>
    );
}
