import { useId } from 'react';

type JavaneseTone = 'raspberry' | 'olive' | 'cream';

const gununganPalette: Record<
    JavaneseTone,
    {
        back: string;
        bodyTop: string;
        bodyBottom: string;
        stroke: string;
        inner: string;
        accent: string;
        jewelLight: string;
        jewelMid: string;
        jewelDark: string;
    }
> = {
    raspberry: {
        back: '#d998a8',
        bodyTop: '#fffdf8',
        bodyBottom: '#f2cfd7',
        stroke: '#8e2948',
        inner: '#8e2948',
        accent: '#d6a23e',
        jewelLight: '#fff6d6',
        jewelMid: '#e79ab0',
        jewelDark: '#7a1f3c',
    },
    olive: {
        back: '#b7c792',
        bodyTop: '#fffef8',
        bodyBottom: '#dfe8c4',
        stroke: '#50623e',
        inner: '#50623e',
        accent: '#c59944',
        jewelLight: '#fff6d6',
        jewelMid: '#b5c983',
        jewelDark: '#3f502f',
    },
    cream: {
        back: '#541327',
        bodyTop: '#fffdf5',
        bodyBottom: '#efc2ce',
        stroke: '#fff9ed',
        inner: '#8e2948',
        accent: '#e6c773',
        jewelLight: '#fff7d6',
        jewelMid: '#e9a4b7',
        jewelDark: '#7a1f3c',
    },
};

const GUNUNGAN_OUTER_PATH =
    'M40 5 C47 21 67 43 68 65 C68.5 76 62 82 58 85 H63 V91 H67 V96 H13 V91 H17 V85 H22 C18 82 11.5 76 12 65 C13 43 33 21 40 5 Z';

export function JavaneseGunungan({
    tone = 'raspberry',
    size = 54,
    className = '',
}: {
    tone?: JavaneseTone;
    size?: number;
    className?: string;
}) {
    const id = useId();
    const bodyGradId = `${id}-body`;
    const jewelGradId = `${id}-jewel`;
    const colors = gununganPalette[tone];
    const width = Math.round(size * (80 / 104));

    return (
        <span
            className={`javanese-gunungan javanese-gunungan--${tone} ${className}`}
            style={{ width, height: size }}
            data-ambient
            aria-hidden="true"
        >
            <span className="javanese-gunungan__stage" data-loop>
                <svg
                    className="javanese-gunungan__layer javanese-gunungan__layer--back"
                    viewBox="0 0 80 104"
                    fill="none"
                >
                    <path d={GUNUNGAN_OUTER_PATH} fill={colors.back} />
                </svg>

                <svg
                    className="javanese-gunungan__layer javanese-gunungan__layer--main"
                    viewBox="0 0 80 104"
                    fill="none"
                >
                    <defs>
                        <linearGradient
                            id={bodyGradId}
                            x1="18"
                            y1="8"
                            x2="64"
                            y2="96"
                            gradientUnits="userSpaceOnUse"
                        >
                            <stop offset="0%" stopColor={colors.bodyTop} />
                            <stop offset="100%" stopColor={colors.bodyBottom} />
                        </linearGradient>
                    </defs>
                    <path
                        d={GUNUNGAN_OUTER_PATH}
                        fill={`url(#${bodyGradId})`}
                        stroke={colors.stroke}
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M40 12.5 C45.5 26 61 44.5 61.8 64 C62 72.5 57.5 77.5 53.5 80.5 H26.5 C22.5 77.5 18 72.5 18.2 64 C19 44.5 34.5 26 40 12.5 Z"
                        stroke={colors.inner}
                        strokeWidth="1"
                        strokeOpacity="0.65"
                    />
                    <g
                        stroke={colors.inner}
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M40 80 V27" />
                        <path d="M40 43 C34 41.5 29.5 37 29.5 33 C29.5 30.5 32 30 33.5 32" />
                        <path d="M40 43 C46 41.5 50.5 37 50.5 33 C50.5 30.5 48 30 46.5 32" />
                        <path d="M40 57 C31.5 55.5 23.5 49.5 23.5 43.5 C23.5 40 27 39.5 28.8 42" />
                        <path d="M40 57 C48.5 55.5 56.5 49.5 56.5 43.5 C56.5 40 53 39.5 51.2 42" />
                        <path d="M40 71 C31.5 70 23.5 65 23.5 59.5 C23.5 56.5 26.5 56 28.5 58" />
                        <path d="M40 71 C48.5 70 56.5 65 56.5 59.5 C56.5 56.5 53.5 56 51.5 58" />
                        <path d="M31 85 V79 C31 75.5 35 73.5 40 73.5 C45 73.5 49 75.5 49 79 V85" />
                    </g>
                    <line
                        x1="21"
                        y1="90.5"
                        x2="59"
                        y2="90.5"
                        stroke={colors.inner}
                        strokeWidth="1"
                        strokeOpacity="0.55"
                    />
                    <circle
                        cx="28"
                        cy="66.5"
                        r="1.35"
                        fill={colors.accent}
                        opacity="0.85"
                    />
                    <circle
                        cx="52"
                        cy="66.5"
                        r="1.35"
                        fill={colors.accent}
                        opacity="0.85"
                    />
                </svg>

                <svg
                    className="javanese-gunungan__layer javanese-gunungan__layer--front"
                    viewBox="0 0 80 104"
                    fill="none"
                >
                    <defs>
                        <radialGradient
                            id={jewelGradId}
                            cx="35%"
                            cy="30%"
                            r="70%"
                        >
                            <stop offset="0%" stopColor={colors.jewelLight} />
                            <stop offset="52%" stopColor={colors.jewelMid} />
                            <stop offset="100%" stopColor={colors.jewelDark} />
                        </radialGradient>
                    </defs>
                    <path
                        d="M40 16.5 C43.2 21 43.2 26 40 29.5 C36.8 26 36.8 21 40 16.5 Z"
                        fill={`url(#${jewelGradId})`}
                    />
                    <circle
                        cx="40"
                        cy="57"
                        r="5.2"
                        fill={`url(#${jewelGradId})`}
                        stroke={colors.bodyTop}
                        strokeWidth="1.1"
                    />
                    <circle cx="40" cy="57" r="1.8" fill={colors.jewelLight} />
                </svg>
            </span>
        </span>
    );
}

export function TruntumRosette({
    tone = 'raspberry',
    size = 'md',
    ambient = true,
}: {
    tone?: 'raspberry' | 'olive';
    size?: 'sm' | 'md';
    ambient?: boolean;
}) {
    return (
        <span
            className={`truntum-rosette truntum-rosette--${tone} truntum-rosette--${size}`}
            data-ambient={ambient ? '' : undefined}
            aria-hidden="true"
        >
            <span className="truntum-rosette__body" data-loop>
                {[0, 90, 180, 270].map((angle) => (
                    <i
                        key={`petal-${angle}`}
                        className="truntum-petal"
                        style={{ transform: `rotate(${angle}deg)` }}
                    />
                ))}
                {[45, 135, 225, 315].map((angle) => (
                    <i
                        key={`bud-${angle}`}
                        className="truntum-bud"
                        style={{ transform: `rotate(${angle}deg)` }}
                    />
                ))}
                <b className="truntum-core" />
            </span>
        </span>
    );
}

export function TruntumDivider({
    tone = 'raspberry',
    className = '',
    ambient = true,
}: {
    tone?: 'raspberry' | 'olive';
    className?: string;
    ambient?: boolean;
}) {
    return (
        <div
            className={`truntum-divider truntum-divider--${tone} ${className}`}
            aria-hidden="true"
        >
            <svg
                className="truntum-divider__ukel"
                viewBox="0 0 88 22"
                fill="none"
            >
                <path
                    d="M2 11 H54 C60 11 64 5 70 5 C74 5 76.5 7.8 75.5 11.2 C74.7 14 71.5 15 69.5 13 C68 11.5 68.8 9.2 70.8 9.2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path
                    d="M36 11 C42 11 45 16.5 51 16.5 C54.5 16.5 56.5 14.2 55.5 11.8"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    opacity="0.78"
                />
                <circle cx="82" cy="11" r="2" fill="currentColor" />
            </svg>
            <TruntumRosette tone={tone} size="md" ambient={ambient} />
            <svg
                className="truntum-divider__ukel truntum-divider__ukel--right"
                viewBox="0 0 88 22"
                fill="none"
            >
                <path
                    d="M2 11 H54 C60 11 64 5 70 5 C74 5 76.5 7.8 75.5 11.2 C74.7 14 71.5 15 69.5 13 C68 11.5 68.8 9.2 70.8 9.2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path
                    d="M36 11 C42 11 45 16.5 51 16.5 C54.5 16.5 56.5 14.2 55.5 11.8"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    opacity="0.78"
                />
                <circle cx="82" cy="11" r="2" fill="currentColor" />
            </svg>
        </div>
    );
}

export function JavaneseCorner({
    position,
    tone = 'raspberry',
}: {
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    tone?: 'raspberry' | 'olive';
}) {
    const stroke = tone === 'olive' ? '#50623e' : '#8e2948';
    const fill = tone === 'olive' ? '#d9e3bc' : '#f1cbd4';
    const dot = '#d6a23e';

    return (
        <span
            className={`javanese-corner javanese-corner--${position} javanese-corner--${tone}`}
            aria-hidden="true"
        >
            <svg viewBox="0 0 72 72" fill="none">
                <g transform="translate(2 2.5)" opacity="0.32">
                    <path
                        d="M6 66 V24 C6 12 12 6 24 6 H66"
                        stroke={stroke}
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                    <path
                        d="M14 52 C14 34 18 22 28 16 C35 12 45 12 52 14 C40 16 32 22 26 28 C21 34 18 42 14 52 Z"
                        fill={stroke}
                    />
                </g>
                <path
                    d="M6 66 V24 C6 12 12 6 24 6 H66"
                    stroke={stroke}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                />
                <path
                    d="M14 52 C14 34 18 22 28 16 C35 12 45 12 52 14 C40 16 32 22 26 28 C21 34 18 42 14 52 Z"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                />
                <path
                    d="M22 40 C26 32 32 26 40 22"
                    stroke={stroke}
                    strokeWidth="1.3"
                    strokeLinecap="round"
                />
                <path
                    d="M16 26 C16 19 20 15 27 15"
                    stroke={stroke}
                    strokeWidth="1.3"
                    strokeLinecap="round"
                />
                <circle
                    cx="14"
                    cy="14"
                    r="3.4"
                    fill={dot}
                    stroke={stroke}
                    strokeWidth="1"
                />
                <circle cx="31" cy="12" r="1.6" fill={stroke} opacity="0.65" />
                <circle cx="12" cy="31" r="1.6" fill={stroke} opacity="0.65" />
            </svg>
        </span>
    );
}
