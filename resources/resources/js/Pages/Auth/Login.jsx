import React, { useState } from 'react';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import AuthLayout from '@/Layouts/AuthLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    const inputClasses = "block w-full px-4 py-4 text-sm font-bold bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#EA580C] focus:border-transparent transition-all outline-none placeholder:text-transparent peer";
    const labelClasses = "absolute left-4 -top-2.5 px-1 bg-white text-[11px] font-black text-slate-400 peer-focus:text-[#EA580C] transition-all pointer-events-none uppercase tracking-widest";

    return (
        <AuthLayout
            title="Sizi Tekrar Görmek Güzel"
            subtitle="Kariyer yolculuğunuza kaldığınız yerden devam etmek için bilgilerinizi girin."
        >
            <Head title="Giriş Yap">
                <meta name="robots" content="noindex,nofollow" />
            </Head>

            {status && (
                <div className="mb-6 p-4 rounded-xl bg-green-50 text-sm font-bold text-green-600 border border-green-100">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-6">
                <div className="relative">
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        placeholder="E-posta"
                        className={inputClasses}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />
                    <label htmlFor="email" className={labelClasses}>
                        E-POSTA ADRESİ <span className="text-red-500">*</span>
                    </label>
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="relative">
                    <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={data.password}
                        placeholder="Şifre"
                        className={inputClasses}
                        onChange={(e) => setData('password', e.target.value)}
                        required
                    />
                    <label htmlFor="password" className={labelClasses}>
                        ŞİFRE <span className="text-red-500">*</span>
                    </label>
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        {showPassword ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
                    </button>
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="flex items-center justify-between">
                    <label className="flex items-center group cursor-pointer">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="rounded-md border-slate-200 text-[#EA580C] focus:ring-[#EA580C]"
                        />
                        <span className="ms-2 text-sm font-bold text-slate-500 group-hover:text-slate-700 transition-colors">
                            Beni Hatırla
                        </span>
                    </label>

                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="text-sm font-bold text-[#EA580C] hover:text-[#EA580C] hover:underline transition-colors"
                        >
                            Şifremi Unuttum
                        </Link>
                    )}
                </div>

                <button
                    className="w-full h-14 bg-[#EA580C] text-white rounded-[20px] font-black text-sm uppercase tracking-[0.1em] shadow-lg shadow-orange-500/20 hover:bg-[#F97316] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    disabled={processing}
                >
                    GİRİŞ YAP
                    <ArrowRight size={20} />
                </button>

                <div className="relative py-4 flex items-center gap-4">
                    <div className="h-px bg-slate-100 flex-1"></div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">VEYA</span>
                    <div className="h-px bg-slate-100 flex-1"></div>
                </div>

                <button
                    type="button"
                    className="w-full h-14 bg-white border-2 border-slate-100 text-[#0F172A] rounded-[20px] font-black text-sm transition-all hover:bg-slate-50 flex items-center justify-center gap-3"
                >
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/smartlock/google.svg" alt="Google" className="w-5 h-5" />
                    Google ile Giriş Yap
                </button>

                <div className="text-center pt-4">
                    <p className="text-sm font-bold text-slate-500">
                        Hesabınız yok mu?{' '}
                        <Link href={route('register')} className="text-[#EA580C] hover:underline">
                            Hemen Kayıt Olun
                        </Link>
                    </p>
                </div>
            </form>
        </AuthLayout>
    );
}
