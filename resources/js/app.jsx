import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

import SmoothScroll from './Components/SmoothScroll';
import ErrorBoundary from './Components/ErrorBoundary';
import CookieConsent from './Components/CookieConsent';

const appName = import.meta.env.VITE_APP_NAME || 'Saatlik İş';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <ErrorBoundary>
                <SmoothScroll>
                    <App {...props} />
                    <CookieConsent />
                </SmoothScroll>
            </ErrorBoundary>
        );
    },

    progress: {
        color: '#4B5563',
    },
});
