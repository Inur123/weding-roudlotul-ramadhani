export function dismissInvitationLoader(): void {
    const loader = document.getElementById('invitation-boot-loader');
    if (!loader || loader.classList.contains('is-hiding')) return;
    loader.classList.add('is-hiding');
    window.setTimeout(() => loader.remove(), 300);
}
