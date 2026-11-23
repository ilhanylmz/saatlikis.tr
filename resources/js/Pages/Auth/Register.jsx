import React, { useState } from 'react';
import InputError from '@/Components/InputError';
import AuthLayout from '@/Layouts/AuthLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff, ArrowRight, ArrowLeft, MapPin, Check } from 'lucide-react';

export default function Register() {
    const [step, setStep] = useState(1);
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        password_confirmation: '',
        location: '',
        postal_code: '',
        terms: true,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const nextStep = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const prevStep = () => {
        setStep(1);
    };

    const inputClasses = "block w-full px-4 py-4 text-sm font-bold bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#EA580C] focus:border-transparent transition-all outline-none placeholder:text-transparent peer";
    const labelClasses = "absolute left-4 -top-2.5 px-1 bg-white text-[11px] font-black text-slate-400 peer-focus:text-[#EA580C] transition-all pointer-events-none uppercase tracking-widest";

    return (
        <AuthLayout
            title={step === 1 ? "Hemen Aramıza Katılın" : "Neredesiniz?"}
            subtitle={step === 1 ? "Bilgilerinizi girerek en uygun saatlik işleri keşfetmeye başlayın." : "Size en yakın işleri gösterebilmemiz için konum bilgilerinizi girin."}
        >
            <Head title="Kayıt Ol">
                <meta name="robots" content="noindex,nofollow" />
            </Head>

            {/* Progress Bars */}
            <div className="flex gap-2 mb-12">
                <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 1 ? 'bg-[#EA580C]' : 'bg-slate-100'}`} />
                <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-[#EA580C]' : 'bg-slate-100'}`} />
                <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 bg-slate-100`} />
                <div className={`h-1.5 flex-1 rounded-full bg-slate-100`} />
            </div>

            <form onSubmit={step === 1 ? nextStep : submit} className="space-y-6">
                {step === 1 ? (
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <input
                                    id="first_name"
                                    name="first_name"
                                    value={data.first_name}
                                    placeholder="Ad"
                                    className={inputClasses}
                                    onChange={(e) => setData('first_name', e.target.value)}
                                    required
                                />
                                <label htmlFor="first_name" className={labelClasses}>AD <span className="text-red-500">*</span></label>
                                <InputError message={errors.first_name} className="mt-2" />
                            </div>
                            <div className="relative">
                                <input
                                    id="last_name"
                                    name="last_name"
                                    value={data.last_name}
                                    placeholder="Soyad"
                                    className={inputClasses}
                                    onChange={(e) => setData('last_name', e.target.value)}
                                    required
                                />
                                <label htmlFor="last_name" className={labelClasses}>SOYAD <span className="text-red-500">*</span></label>
                                <InputError message={errors.last_name} className="mt-2" />
                            </div>
                        </div>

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
                            <label htmlFor="password" className={labelClasses}>ŞİFRE <span className="text-red-500">*</span></label>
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

                        <button
                            type="submit"
                            className="w-full h-14 bg-[#EA580C] text-white rounded-[20px] font-black text-sm uppercase tracking-[0.1em] shadow-lg shadow-orange-500/20 hover:bg-[#F97316] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                        >
                            İLERLE
                            <ArrowRight size={20} />
                        </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="relative">
                            <input
                                id="location"
                                name="location"
                                value={data.location}
                                placeholder="Şehir / İlçe"
                                className={inputClasses}
                                onChange={(e) => setData('location', e.target.value)}
                                required
                            />
                            <label htmlFor="location" className={labelClasses}>KONUM <span className="text-red-500">*</span></label>
                            <InputError message={errors.location} className="mt-2" />
                        </div>

                        <div className="relative">
                            <input
                                id="postal_code"
                                name="postal_code"
                                value={data.postal_code}
                                placeholder="Posta Kodu"
                                className={inputClasses}
                                onChange={(e) => setData('postal_code', e.target.value)}
                            />
                            <label htmlFor="postal_code" className={labelClasses}>POSTA KODU</label>
                            <InputError message={errors.postal_code} className="mt-2" />
                        </div>

                        <div className="flex items-center gap-4">
                            <button
                                type="button"
                                onClick={prevStep}
                                className="h-14 px-8 bg-slate-50 text-slate-400 rounded-[20px] font-black text-sm uppercase tracking-[0.1em] hover:bg-slate-100 transition-all flex items-center justify-center gap-3"
                            >
                                <ArrowLeft size={20} />
                                GERİ
                            </button>
                            <button
                                type="submit"
                                className="flex-1 h-14 bg-[#EA580C] text-white rounded-[20px] font-black text-sm uppercase tracking-[0.1em] shadow-lg shadow-orange-500/20 hover:bg-[#F97316] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                                disabled={processing}
                            >
                                {processing ? 'KAYDEDİLİYOR...' : 'KAYDI TAMAMLA'}
                                {!processing && <Check size={20} />}
                            </button>
                        </div>
                    </div>
                )}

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
                    Google ile Kayıt Ol
                </button>

                <div className="text-center pt-4">
                    <p className="text-sm font-bold text-slate-500">
                        Zaten hesabınız var mı?{' '}
                        <Link href={route('login')} className="text-[#EA580C] hover:underline">
                            Giriş Yapın
                        </Link>
                    </p>
                </div>
            </form>
        </AuthLayout>
    );
}
