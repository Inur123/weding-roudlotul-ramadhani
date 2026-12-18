import 'core-js/actual/array/at';
import 'core-js/actual/array/find-last';
import 'core-js/actual/array/find-last-index';
import 'core-js/actual/array/to-reversed';
import 'core-js/actual/array/to-sorted';
import 'core-js/actual/object/has-own';
import 'core-js/actual/structured-clone';
import { createInertiaApp } from '@inertiajs/react';
import AppErrorBoundary from '@/components/app-error-boundary';
import { initializeTheme } from '@/hooks/use-appearance';
import { AppLayout, AuthLayout, SettingsLayout } from '@/layouts/lazy-layouts';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    window.location.reload();
});

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name === 'welcome':
            case name.startsWith('undangan/'):
                return null;
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    strictMode: true,
    withApp(app) {
        return <AppErrorBoundary>{app}</AppErrorBoundary>;
    },
    progress: {
        color: '#4B5563',
    },
});

initializeTheme();
