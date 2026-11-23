import '../css/app.css';
import './bootstrap';

import { createInertiaApp, router } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

import SmoothScroll from './Components/SmoothScroll';
import ErrorBoundary from './Components/ErrorBoundary';
import CookieConsent from './Components/CookieConsent';
import { ToastProvider } from './Components/ToastProvider';

const appName = import.meta.env.VITE_APP_NAME || 'Saatlik İş';
const appSlogan = 'Esnek İş, Hızlı Kazanç';

// Google Analytics Advanced Tracking
router.on('navigate', (event) => {
    const url = new URL(event.detail.page.url, window.location.origin);
    const searchParams = Object.fromEntries(url.searchParams);
    const consent = localStorage.getItem('cookieConsent');
    const analyticsAllowed = consent === 'accepted';

    // Internal API tracking (always allowed - first party)
    const trackLocal = (data) => {
        fetch('/api/track', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content'),
            },
            body: JSON.stringify({
                page_url: window.location.href,
                page_path: window.location.pathname,
                ...data
            })
        }).catch(() => { });
    };

    // Track Search Queries
    if (searchParams.search || searchParams.q) {
        if (analyticsAllowed && window.gtag) {
            window.gtag('event', 'search', {
                search_term: searchParams.search || searchParams.q,
                city_filter: searchParams.city || searchParams.loc || 'all'
            });
        }
        trackLocal({
            event_type: 'search',
            search_term: searchParams.search || searchParams.q
        });
    }

    if (analyticsAllowed && window.gtag) {
        window.gtag('config', 'G-5MQ7H6H3T5', {
            page_path: event.detail.page.url,
            page_location: window.location.href,
            send_page_view: true
        });
    }

    trackLocal({ event_type: 'page_view' });
});

// Global Event Tracker for Buttons and CTAs
if (typeof window !== 'undefined') {
    // Global JS error logging (production'da detay gönderme)
    window.addEventListener('error', (event) => {
        const payload = {
            event_type: 'js_error',
            page_url: window.location.href,
            page_path: window.location.pathname,
        };

        if (!import.meta.env.PROD) {
            payload.element_text = (event.message || '').substring(0, 255);
        }

        fetch('/api/track', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content'),
            },
            body: JSON.stringify(payload)
        }).catch(() => {});
    });

    // Unhandled promise rejection logging (production'da detay gönderme)
    window.addEventListener('unhandledrejection', (event) => {
        const payload = {
            event_type: 'js_error',
            page_url: window.location.href,
            page_path: window.location.pathname,
        };

        if (!import.meta.env.PROD) {
            payload.element_text = (event.reason?.toString?.() || 'Unhandled Promise Rejection').substring(0, 255);
        }

        fetch('/api/track', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content'),
            },
            body: JSON.stringify(payload)
        }).catch(() => {});
    });

    window.addEventListener('click', (e) => {
        const target = e.target.closest('button, a');
        if (!target) return;

        const text = target.innerText?.trim() || target.getAttribute('aria-label');
        const href = target.getAttribute('href');

        if (text || href) {
            // GA Tracking
            if (window.gtag) {
                window.gtag('event', 'click_interaction', {
                    element_text: text,
                    element_url: href,
                    page_path: window.location.pathname
                });
            }

            // Local Tracking
            fetch('/api/track', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content'),
                },
                body: JSON.stringify({
                    event_type: 'click',
                    page_url: window.location.href,
                    page_path: window.location.pathname,
                    element_text: text,
                    element_url: href
                })
            }).catch(() => { });
        }
    }, true);
}

createInertiaApp({
    title: (title) => {
        if (!title) return appName;
        // Normalize strings for comparison (remove spaces, lowercase, handle Turkish chars roughly)
        const t = title.toString().toLowerCase().replace(/[^a-z0-9ğüşıöç]/g, '');
        const a = appName.toString().toLowerCase().replace(/[^a-z0-9ğüşıöç]/g, '');

        // Check if title contains appname or "saatlik" (very broad check to prevent any duplication)
        if (t.includes(a) || t.includes('saatlik')) {
            return title;
        }
        return `${title} - ${appName}`;
    },
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <ErrorBoundary>
                <ToastProvider>
                    <SmoothScroll>
                        <App {...props} />
                        <CookieConsent />
                    </SmoothScroll>
                </ToastProvider>
            </ErrorBoundary>
        );
    },

    progress: {
        color: '#4B5563',
    },
});
