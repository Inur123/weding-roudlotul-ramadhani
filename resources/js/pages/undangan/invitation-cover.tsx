import { ArrowUpRight, MailOpen } from 'lucide-react';
import {
    useEffect,
    useRef,
    type CSSProperties,
    type PointerEvent,
} from 'react';
import { ProtectedText } from '@/components/protected-text';
import { invitation } from './invitation-data';
import { dismissInvitationLoader } from './invitation-loader';
import type { useInvitation } from './use-invitation';
import {
    GardenBloom,
    GardenButterfly,
    GardenPetals,
} from './invitation-atmosphere';
import {
    JavaneseCorner,
    TruntumDivider,
    TruntumRosette,
} from './invitation-javanese';

export function GardenScene({
    className = '',
    priority = false,
    gates = false,
}: {
    className?: string;
    priority?: boolean;
    gates?: boolean;
}) {
    const sceneRef = useRef<HTMLDivElement>(null);
    const stageImgRef = useRef<HTMLImageElement>(null);
    const frameImgRef = useRef<HTMLImageElement>(null);
    const coupleImgRef = useRef<HTMLImageElement>(null);
    const tiltFrameRef = useRef(0);
    const pointerRef = useRef<{ x: number; y: number } | null>(null);

    useEffect(() => {
        if (!priority) return;

        let cancelled = false;
        let raf1 = 0;
        let raf2 = 0;
        let fontTimer = 0;
        const cleanups: Array<() => void> = [];

        const criticalImages = [
            stageImgRef.current,
            gates ? frameImgRef.current : null,
            coupleImgRef.current,
        ].filter((img): img is HTMLImageElement => img !== null);

        const waitForImage = (img: HTMLImageElement): Promise<void> =>
            new Promise((resolve) => {
                const decodeAndResolve = () => {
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
                    decodeAndResolve();
                    return;
                }

                const onSettled = () => {
                    img.removeEventListener('load', onSettled);
                    img.removeEventListener('error', onSettled);
                    decodeAndResolve();
                };

                img.addEventListener('load', onSettled, { once: true });
                img.addEventListener('error', onSettled, { once: true });
                cleanups.push(() => {
                    img.removeEventListener('load', onSettled);
                    img.removeEventListener('error', onSettled);
                });
            });

        const waitForImages = Promise.all(criticalImages.map(waitForImage));

        const waitForFonts =
            'fonts' in document && document.fonts?.ready
                ? Promise.race([
                      document.fonts.ready.catch(() => undefined),
                      new Promise<void>((resolve) => {
                          fontTimer = window.setTimeout(resolve, 2500);
                      }),
                  ])
                : Promise.resolve();

        void Promise.all([waitForImages, waitForFonts]).then(() => {
            if (cancelled) return;
            // Tunggu 2 frame agar seluruh layer sampul dan font sudah benar-benar
            // ter-paint penuh di belakang overlay sebelum layar loading memudar.
            raf1 = window.requestAnimationFrame(() => {
                raf2 = window.requestAnimationFrame(() => {
                    if (!cancelled) {
                        dismissInvitationLoader();
                    }
                });
            });
        });

        return () => {
            cancelled = true;
            cleanups.forEach((cleanup) => cleanup());
            if (fontTimer) window.clearTimeout(fontTimer);
            if (raf1) window.cancelAnimationFrame(raf1);
            if (raf2) window.cancelAnimationFrame(raf2);
        };
    }, [priority, gates]);

    useEffect(
        () => () => {
            if (tiltFrameRef.current) {
                window.cancelAnimationFrame(tiltFrameRef.current);
            }
        },
        [],
    );

    const tilt = (event: PointerEvent<HTMLDivElement>) => {
        if (
            event.pointerType !== 'mouse' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        )
            return;
        const target = event.currentTarget;
        pointerRef.current = { x: event.clientX, y: event.clientY };
        if (tiltFrameRef.current) return;
        tiltFrameRef.current = window.requestAnimationFrame(() => {
            tiltFrameRef.current = 0;
            const point = pointerRef.current;
            const depth = sceneRef.current;
            if (!point || !depth) return;
            const bounds = target.getBoundingClientRect();
            if (!bounds.width || !bounds.height) return;
            depth.style.setProperty(
                '--rotate-y',
                `${((point.x - bounds.left) / bounds.width - 0.5) * 7}deg`,
            );
            depth.style.setProperty(
                '--rotate-x',
                `${-((point.y - bounds.top) / bounds.height - 0.5) * 5}deg`,
            );
        });
    };
    const reset = () => {
        if (tiltFrameRef.current) {
            window.cancelAnimationFrame(tiltFrameRef.current);
            tiltFrameRef.current = 0;
        }
        pointerRef.current = null;
        sceneRef.current?.style.setProperty('--rotate-y', '0deg');
        sceneRef.current?.style.setProperty('--rotate-x', '0deg');
    };
    return (
        <div
            className={`garden-scene ${className}`}
            data-ambient
            onPointerMove={tilt}
            onPointerLeave={reset}
        >
            <div className="garden-scene__depth" ref={sceneRef}>
                <div className="garden-scene__stage" data-loop>
                    <img
                        ref={stageImgRef}
                        id={priority ? 'cover-portrait' : undefined}
                        data-cover-critical={priority ? '' : undefined}
                        src={invitation.stage}
                        alt="Gerbang ivory tiga dimensi dengan bunga merah muda dan taman pistachio"
                        width="900"
                        height="1350"
                        decoding={priority ? 'sync' : 'async'}
                        fetchPriority={priority ? 'high' : 'auto'}
                        loading={priority ? 'eager' : 'lazy'}
                    />
                    {gates && (
                        <>
                            <div className="garden-gates" aria-hidden="true">
                                <div className="garden-gate garden-gate--left">
                                    <span>{invitation.monogram.first}</span>
                                </div>
                                <div className="garden-gate garden-gate--right">
                                    <span>{invitation.monogram.second}</span>
                                </div>
                                <span className="gate-seal">&</span>
                            </div>
                            <img
                                ref={frameImgRef}
                                data-cover-critical={priority ? '' : undefined}
                                className="garden-scene__frame"
                                src={invitation.stageFrame}
                                alt=""
                                aria-hidden="true"
                                width="900"
                                height="1350"
                                decoding={priority ? 'sync' : 'async'}
                                fetchPriority={priority ? 'high' : 'auto'}
                                loading={priority ? 'eager' : 'lazy'}
                            />
                        </>
                    )}
                </div>
                <div className="garden-scene__couple">
                    <img
                        ref={coupleImgRef}
                        data-cover-critical={priority ? '' : undefined}
                        src={invitation.couple}
                        alt="Ilustrasi Dotul dan Rama dalam busana pernikahan"
                        width="640"
                        height="960"
                        decoding={priority ? 'sync' : 'async'}
                        fetchPriority={priority ? 'high' : 'auto'}
                        loading={priority ? 'eager' : 'lazy'}
                        data-loop
                    />
                </div>
                <span className="garden-scene__date" aria-hidden="true">
                    28
                    <br />
                    <em>Maret</em>
                    <br />
                    2027
                </span>
                <GardenPetals />
                <GardenButterfly className="garden-butterfly--one" />
                <GardenButterfly className="garden-butterfly--two" />
                <GardenBloom className="scene-bloom scene-bloom--left" />
                <GardenBloom className="scene-bloom scene-bloom--right" />
            </div>
        </div>
    );
}

export function InvitationCover({
    guestName,
    model,
}: {
    guestName: string;
    model: ReturnType<typeof useInvitation>;
}) {
    return (
        <section
            id="cover"
            className={`garden-cover garden-cover--${model.coverPhase}`}
            aria-label="Sampul undangan"
        >
            <div className="cover-editorial">
                <JavaneseCorner position="top-left" tone="raspberry" />
                <JavaneseCorner position="top-right" tone="raspberry" />
                <JavaneseCorner position="bottom-left" tone="raspberry" />
                <JavaneseCorner position="bottom-right" tone="raspberry" />
                <a
                    className="wedding-monogram"
                    href="#cover"
                    aria-label="Dotul dan Rama"
                >
                    <TruntumRosette size="md" ambient={false} />
                    <span className="wedding-monogram__letters">
                        {invitation.monogram.first}
                        <span>&</span>
                        {invitation.monogram.second}
                    </span>
                </a>
                <p className="eyebrow">Sebuah undangan bahagia</p>
                <ProtectedText as="h1">
                    {invitation.bride.short}
                    <span>&</span>
                    {invitation.groom.short}
                </ProtectedText>
                <div className="cover-date">
                    <span>28</span>
                    <span>MARET 2027</span>
                </div>
                <TruntumDivider
                    tone="raspberry"
                    className="cover-truntum"
                    ambient={false}
                />
                <div className="guest-letter">
                    <p>Kepada Bapak/Ibu/Saudara/i</p>
                    <strong translate="no">{guestName}</strong>
                    <p>
                        Dengan hangat, kami mengundang Anda
                        <br className="desktop-break" /> menjadi bagian dari
                        cerita kami.
                    </p>
                </div>
                {model.coverPhase === 'closed' ? (
                    <button
                        className="garden-button"
                        onClick={model.openInvitation}
                    >
                        <MailOpen size={18} /> Buka undangan{' '}
                        <ArrowUpRight size={18} />
                    </button>
                ) : (
                    <span className="cover-opening-label" role="status">
                        Membuka undangan…
                    </span>
                )}
                <p className="cover-footnote">
                    Dua hati, satu cerita yang tumbuh bersama.
                </p>
            </div>
            <div className="cover-art">
                <GardenScene priority gates />
                <span className="art-caption">THE WEDDING OF D & R · 2027</span>
            </div>
            {model.coverPhase === 'exiting' && model.openingScene && (
                <>
                    <div
                        className="opening-stage"
                        aria-hidden="true"
                        style={
                            {
                                left: model.openingScene.left,
                                top: model.openingScene.top,
                                width: model.openingScene.width,
                                height: model.openingScene.height,
                                '--opening-shift-x': `${model.openingScene.shiftX}px`,
                                '--opening-shift-y': `${model.openingScene.shiftY}px`,
                                '--opening-scale': model.openingScene.scale,
                            } as CSSProperties
                        }
                        onAnimationEnd={(event) => {
                            if (
                                event.target === event.currentTarget &&
                                event.animationName === 'opening-flight'
                            )
                                model.finishOpening();
                        }}
                    >
                        <GardenScene
                            className="opening-stage__scene is-in-view"
                            gates
                        />
                    </div>
                    <button
                        type="button"
                        className="opening-skip"
                        onClick={model.finishOpening}
                    >
                        Lewati animasi <ArrowUpRight size={15} />
                    </button>
                </>
            )}
        </section>
    );
}
