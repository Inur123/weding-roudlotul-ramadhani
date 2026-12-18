import { type RefObject, useEffect } from 'react';

export function useInvitationMotion(
    rootRef: RefObject<HTMLDivElement | null>,
    opened: boolean,
) {
    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const updateVisibility = () => {
            root.dataset.tabHidden = String(document.hidden);
        };
        updateVisibility();
        document.addEventListener('visibilitychange', updateVisibility);
        const observer =
            'IntersectionObserver' in window
                ? new IntersectionObserver(
                      (entries) => {
                          entries.forEach((entry) =>
                              entry.target.classList.toggle(
                                  'is-in-view',
                                  entry.isIntersecting,
                              ),
                          );
                      },
                      { rootMargin: '50px' },
                  )
                : null;
        const observeAmbient = () => {
            observer?.disconnect();
            root.querySelectorAll('[data-ambient]').forEach((element) => {
                if (observer) observer.observe(element);
                else element.classList.add('is-in-view');
            });
        };
        observeAmbient();

        const media = window.matchMedia('(max-width: 960px)');
        const onBreakpointChange = () => {
            window.requestAnimationFrame(observeAmbient);
        };
        if (typeof media.addEventListener === 'function') {
            media.addEventListener('change', onBreakpointChange);
        } else {
            media.addListener(onBreakpointChange);
        }

        return () => {
            observer?.disconnect();
            if (typeof media.removeEventListener === 'function') {
                media.removeEventListener('change', onBreakpointChange);
            } else {
                media.removeListener(onBreakpointChange);
            }
            document.removeEventListener('visibilitychange', updateVisibility);
            delete root.dataset.tabHidden;
        };
    }, [rootRef, opened]);

    useEffect(() => {
        const root = rootRef.current;
        if (!root || !opened || !('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                }
            },
            { threshold: 0.08 },
        );
        root.querySelectorAll('[data-reveal]').forEach((element) =>
            observer.observe(element),
        );
        return () => observer.disconnect();
    }, [rootRef, opened]);
}
