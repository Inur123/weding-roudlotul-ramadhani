import { lazy, Suspense, type ComponentProps } from 'react';
import type AppLayoutType from '@/layouts/app-layout';
import type AuthLayoutType from '@/layouts/auth-layout';
import type SettingsLayoutType from '@/layouts/settings/layout';

const LazyAppLayout = lazy(() => import('@/layouts/app-layout'));
const LazyAuthLayout = lazy(() => import('@/layouts/auth-layout'));
const LazySettingsLayout = lazy(() => import('@/layouts/settings/layout'));

export function AppLayout(props: ComponentProps<typeof AppLayoutType>) {
    return (
        <Suspense fallback={null}>
            <LazyAppLayout {...props} />
        </Suspense>
    );
}

export function AuthLayout(props: ComponentProps<typeof AuthLayoutType>) {
    return (
        <Suspense fallback={null}>
            <LazyAuthLayout {...props} />
        </Suspense>
    );
}

export function SettingsLayout(
    props: ComponentProps<typeof SettingsLayoutType>,
) {
    return (
        <Suspense fallback={null}>
            <LazySettingsLayout {...props} />
        </Suspense>
    );
}
