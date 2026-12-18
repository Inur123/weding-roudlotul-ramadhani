let dismissed = false;
const listeners = new Set<() => void>();

export function dismissInvitationLoader(): void {
    const loader = document.getElementById('invitation-boot-loader');
    if (loader && !loader.classList.contains('is-hiding')) {
        loader.classList.add('is-hiding');
        window.setTimeout(() => loader.remove(), 300);
    }

    if (!dismissed) {
        dismissed = true;
        listeners.forEach((listener) => listener());
        listeners.clear();
    }
}

export function onInvitationLoaderDismissed(listener: () => void): () => void {
    if (dismissed || !document.getElementById('invitation-boot-loader')) {
        listener();
        return () => {};
    }

    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}
