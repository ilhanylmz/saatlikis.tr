import React from 'react';
import { AlertTriangle } from 'lucide-react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({
            error: error,
            errorInfo: errorInfo
        });

        console.error('Error Boundary caught an error:', error, errorInfo);

        // Backend'e hata logla (production'da stack trace gönderme)
        try {
            const payload = {
                event_type: 'js_error',
                page_url: window.location.href,
                page_path: window.location.pathname,
            };

            // Sadece dev ortamında detaylı hata bilgisi gönder
            if (!import.meta.env.PROD) {
                payload.element_text = error?.toString()?.substring(0, 255);
            }

            fetch('/api/track', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content'),
                },
                body: JSON.stringify(payload)
            }).catch(() => {});
        } catch (e) {}
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null, errorInfo: null });
        window.location.href = '/';
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-6 font-jakarta">
                    <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
                        <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <AlertTriangle size={40} className="text-orange-600" />
                        </div>

                        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
                            Bir Şeyler Ters Gitti
                        </h1>

                        <p className="text-lg text-slate-600 mb-8 font-medium">
                            Üzgünüz, bir hata oluştu. Ekibimize bildirim gönderildi ve sorunu en kısa sürede çözeceğiz.
                        </p>

                        {!import.meta.env.PROD && this.state.error && (
                            <details className="mb-8 text-left bg-slate-50 p-4 rounded-lg">
                                <summary className="cursor-pointer font-bold text-sm text-slate-700 mb-2">
                                    Hata Detayları (Sadece Geliştirme Modunda Görünür)
                                </summary>
                                <div className="text-xs text-slate-600 overflow-auto max-h-64">
                                    <p className="font-bold text-red-600 mb-2">
                                        {this.state.error.toString()}
                                    </p>
                                    <pre className="whitespace-pre-wrap">
                                        {this.state.errorInfo?.componentStack}
                                    </pre>
                                </div>
                            </details>
                        )}

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => window.history.back()}
                                className="px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                            >
                                Geri Dön
                            </button>
                            <button
                                onClick={this.handleReset}
                                className="px-6 py-3 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-colors shadow-lg shadow-orange-500/20"
                            >
                                Ana Sayfaya Git
                            </button>
                        </div>

                        <p className="mt-8 text-sm text-slate-500">
                            Sorun devam ediyorsa, lütfen{' '}
                            <a href="/iletisim" className="text-orange-600 hover:underline font-bold">
                                bizimle iletişime geçin
                            </a>
                            .
                        </p>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
