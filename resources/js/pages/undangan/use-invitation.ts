import { useHttp } from '@inertiajs/react';
import {
    type FormEvent,
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';
import { index as indexRsvp, store as storeRsvp } from '@/routes/api/rsvp';
import { opened as markInvitationOpened } from '@/routes/undangan';
import type { Attendance, Wish } from './invitation-data';
import { onInvitationLoaderDismissed } from './invitation-loader';
import { useInvitationMusic } from './use-invitation-music';
import { useInvitationMotion } from './use-invitation-motion';

type WishForm = {
    to: string;
    name: string;
    attendance: Attendance | '';
    message: string;
};
type CoverPhase = 'closed' | 'exiting' | 'open';
type OpeningSceneBounds = {
    left: number;
    top: number;
    width: number;
    height: number;
    shiftX: number;
    shiftY: number;
    scale: number;
};

export function useInvitation(
    guestName: string,
    guestSlug: string,
    autoOpen: boolean,
    initialWishes: Wish[],
    initialNextCursor: string | null,
    initialTotal: number,
) {
    const rootRef = useRef<HTMLDivElement>(null);
    const mainTitleRef = useRef<HTMLHeadingElement>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const loadingRef = useRef(false);
    const openingTrackedRef = useRef(false);
    const [coverPhase, setCoverPhase] = useState<CoverPhase>('closed');
    const [openingScene, setOpeningScene] = useState<OpeningSceneBounds | null>(
        null,
    );
    const [wishes, setWishes] = useState(initialWishes);
    const [wishTotal, setWishTotal] = useState(initialTotal);
    const [nextWishCursor, setNextWishCursor] = useState(initialNextCursor);
    const [wishesLoading, setWishesLoading] = useState(false);
    const [wishesError, setWishesError] = useState('');
    const [formStatus, setFormStatus] = useState('');
    const [activeSection, setActiveSection] = useState('beranda');
    const form = useHttp<WishForm, { rsvp: Wish }>({
        to: guestSlug,
        name: guestName,
        attendance: '',
        message: '',
    });
    const wishPages = useHttp<
        Record<string, string>,
        { data: Wish[]; nextCursor: string | null }
    >({});
    const openingTracker = useHttp({ guest_slug: guestSlug });
    const music = useInvitationMusic();
    useInvitationMotion(rootRef, coverPhase === 'open');

    useEffect(() => {
        if (!autoOpen) return;
        let cancelled = false;
        const cleanups: Array<() => void> = [];
        const images = Array.from(
            document.querySelectorAll<HTMLImageElement>(
                'img[data-cover-critical]',
            ),
        );

        const waitForImages = Promise.all(
            images.map(
                (img) =>
                    new Promise<void>((resolve) => {
                        const finish = () => {
                            if (
                                typeof img.decode === 'function' &&
                                img.naturalWidth > 0
                            ) {
                                void img.decode().then(
                                    () => resolve(),
                                    () => resolve(),
                                );
                                return;
                            }
                            resolve();
                        };

                        if (img.complete) {
                            finish();
                            return;
                        }

                        const onSettled = () => {
                            img.removeEventListener('load', onSettled);
                            img.removeEventListener('error', onSettled);
                            finish();
                        };

                        img.addEventListener('load', onSettled, { once: true });
                        img.addEventListener('error', onSettled, {
                            once: true,
                        });
                        cleanups.push(() => {
                            img.removeEventListener('load', onSettled);
                            img.removeEventListener('error', onSettled);
                        });
                    }),
            ),
        );

        const unsubscribeLoader = onInvitationLoaderDismissed(() => {
            void waitForImages.then(() => {
                if (!cancelled) {
                    startInvitation(true);
                }
            });
        });

        return () => {
            cancelled = true;
            unsubscribeLoader();
            cleanups.forEach((cleanup) => cleanup());
        };
    }, []);

    useEffect(() => {
        if (coverPhase !== 'open') {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            mainTitleRef.current?.focus({ preventScroll: true });
        }
        if (coverPhase === 'exiting') {
            rootRef.current
                ?.querySelector<HTMLButtonElement>('.opening-skip')
                ?.focus({ preventScroll: true });
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [coverPhase]);

    useEffect(
        () => () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        },
        [],
    );

    useEffect(() => {
        if (coverPhase !== 'open') return;
        const sectionIds = ['beranda', 'mempelai', 'acara', 'galeri', 'ucapan'];
        const sections = sectionIds
            .map((id) => ({ id, element: document.getElementById(id) }))
            .filter(
                (item): item is { id: string; element: HTMLElement } =>
                    item.element !== null,
            );
        let frame = 0;
        const update = () => {
            const threshold = window.innerHeight * 0.45;
            let current = 'beranda';
            for (const { id, element } of sections) {
                if (element.getBoundingClientRect().top <= threshold) {
                    current = id;
                }
            }
            setActiveSection(current);
            frame = 0;
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, [coverPhase]);

    const finishOpening = useCallback(() => {
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = null;
        setCoverPhase('open');
    }, []);

    useEffect(() => {
        if (coverPhase !== 'exiting') return;
        window.addEventListener('resize', finishOpening, { once: true });
        return () => window.removeEventListener('resize', finishOpening);
    }, [coverPhase, finishOpening]);

    const startInvitation = (isAuto: boolean) => {
        if (coverPhase !== 'closed') return;
        if (!openingTrackedRef.current) {
            openingTrackedRef.current = true;
            void openingTracker.post(markInvitationOpened.url(), {
                onHttpException: () => false,
                onNetworkError: () => false,
            });
        }
        window.scrollTo(0, 0);
        void music.start({ silent: isAuto });
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            finishOpening();
            return;
        }
        const scene = rootRef.current
            ?.querySelector('.cover-art .garden-scene')
            ?.getBoundingClientRect();
        if (!scene || !scene.width || !scene.height) {
            finishOpening();
            return;
        }
        setOpeningScene({
            left: scene.left,
            top: scene.top,
            width: scene.width,
            height: scene.height,
            shiftX: window.innerWidth / 2 - scene.left - scene.width / 2,
            shiftY: window.innerHeight / 2 - scene.top - scene.height / 2,
            scale:
                Math.max(
                    window.innerWidth / scene.width,
                    window.innerHeight / scene.height,
                ) * 1.12,
        });
        setCoverPhase('exiting');
        timerRef.current = setTimeout(finishOpening, 3600);
    };

    const openInvitation = () => startInvitation(false);

    const loadMoreWishes = async () => {
        if (!nextWishCursor || loadingRef.current) return;
        loadingRef.current = true;
        setWishesLoading(true);
        setWishesError('');
        try {
            const page = await wishPages.get(
                indexRsvp.url({
                    query: { to: guestSlug, cursor: nextWishCursor },
                }),
            );
            if (!page) throw new Error('Ucapan belum tersedia.');
            setWishes((current) => {
                const ids = new Set(current.map((wish) => wish.id));
                return [
                    ...current,
                    ...page.data.filter((wish) => !ids.has(wish.id)),
                ];
            });
            setNextWishCursor(page.nextCursor);
        } catch {
            setWishesError(
                'Ucapan berikutnya belum berhasil dimuat. Silakan coba lagi.',
            );
        } finally {
            loadingRef.current = false;
            setWishesLoading(false);
        }
    };

    const submitWish = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (form.processing) return;
        const name = form.data.name.trim();
        const message = form.data.message.trim();
        if (!name || !message || !form.data.attendance) {
            setFormStatus('Lengkapi nama, kehadiran, dan ucapan Anda.');
            return;
        }
        setFormStatus('');
        form.transform((data) => ({ ...data, name, message }));
        void form.post(storeRsvp.url(), {
            onSuccess: ({ rsvp }) => {
                setWishes((current) => [rsvp, ...current]);
                setWishTotal((current) => current + 1);
                form.setData('message', '');
                setFormStatus(
                    'Terima kasih, konfirmasi dan ucapan Anda sudah tersimpan.',
                );
            },
            onError: () => {
                setFormStatus('Periksa kembali isian yang ditandai di bawah.');
            },
            onHttpException: (response) => {
                setFormStatus(
                    response.status === 429
                        ? 'Terlalu banyak kiriman. Tunggu sebentar lalu coba lagi.'
                        : response.status === 419
                          ? 'Sesi berakhir. Muat ulang halaman lalu coba lagi.'
                          : 'Ucapan belum tersimpan. Silakan coba lagi.',
                );
                return false;
            },
            onNetworkError: () => {
                setFormStatus(
                    'Koneksi terputus. Ucapan belum tersimpan, silakan coba lagi.',
                );
                return false;
            },
        });
    };

    return {
        rootRef,
        mainTitleRef,
        coverPhase,
        openingScene,
        openInvitation,
        finishOpening,
        activeSection,
        wishes,
        wishTotal,
        nextWishCursor,
        wishesLoading,
        wishesError,
        formStatus,
        form,
        music,
        submitWish,
        loadMoreWishes,
    };
}
