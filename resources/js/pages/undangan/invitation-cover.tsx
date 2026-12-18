import { ArrowUpRight, MailOpen } from 'lucide-react';
import { useRef, type CSSProperties, type PointerEvent } from 'react';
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
    const tilt = (event: PointerEvent<HTMLDivElement>) => {
        if (
            event.pointerType !== 'mouse' ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        )
            return;
        const bounds = event.currentTarget.getBoundingClientRect();
        sceneRef.current?.style.setProperty(
            '--rotate-y',
            `${((event.clientX - bounds.left) / bounds.width - 0.5) * 7}deg`,
        );
        sceneRef.current?.style.setProperty(
            '--rotate-x',
            `${-((event.clientY - bounds.top) / bounds.height - 0.5) * 5}deg`,
        );
    };
    const reset = () => {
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
                        id={priority ? 'cover-portrait' : undefined}
                        src={invitation.stage}
                        alt="Gerbang ivory tiga dimensi dengan bunga merah muda dan taman pistachio"
                        width="1024"
                        height="1536"
                        fetchPriority={priority ? 'high' : 'auto'}
                        loading={priority ? 'eager' : 'lazy'}
                        onLoad={priority ? dismissInvitationLoader : undefined}
                        onError={priority ? dismissInvitationLoader : undefined}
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
                                className="garden-scene__frame"
                                src={invitation.stageFrame}
                                alt=""
                                aria-hidden="true"
                                width="1024"
                                height="1536"
                                fetchPriority={priority ? 'high' : 'auto'}
                                loading={priority ? 'eager' : 'lazy'}
                            />
                        </>
                    )}
                </div>
                <div className="garden-scene__couple">
                    <img
                        src={invitation.couple}
                        alt="Ilustrasi Dotul dan Rama dalam busana pernikahan"
                        width="1024"
                        height="1536"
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
