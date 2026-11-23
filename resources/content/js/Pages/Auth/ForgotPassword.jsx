import React from 'react';
import InputError from '@/Components/InputError';
import AuthLayout from '@/Layouts/AuthLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Send } from 'lucide-react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    const inputClasses = "block w-full px-4 py-4 text-sm font-bold bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#EA580C] focus:border-transparent transition-all outline-none placeholder:text-transparent peer";
    const labelClasses = "absolute left-4 -top-2.5 px-1 bg-white text-[11px] font-black text-slate-400 peer-focus:text-[#EA580C] transition-all pointer-events-none uppercase tracking-widest";

    return (
        <AuthLayout
            title="Şifrenizi mi Unuttunuz?"
            subtitle="E-posta adresinizi girin, size şifre sıfırlama bağlantısı gönderelim."
        >
            <Head title="Şifremi Unuttum">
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
                    <label htmlFor="email" className={labelClasses}>E-POSTA ADRESİ <span className="text-red-500">*</span></label>
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <button
                    className="w-full h-14 bg-[#EA580C] text-white rounded-[20px] font-black text-sm uppercase tracking-[0.1em] shadow-lg shadow-orange-500/20 hover:bg-[#F97316] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    disabled={processing}
                >
                    BAĞLANTIYI GÖNDER
                    <Send size={20} />
                </button>

                <div className="text-center pt-4">
                    <Link
                        href={route('login')}
                        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#EA580C] transition-colors"
                    >
                        <ArrowLeft size={18} />
                        Giriş Sayfasına Dön
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
