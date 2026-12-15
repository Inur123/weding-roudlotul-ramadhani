import type { CSSProperties } from 'react';

export function GardenPetals({ className = '' }: { className?: string }) {
    return (
        <div className={`garden-petals ${className}`} aria-hidden="true">
            {Array.from({ length: 10 }, (_, index) => (
                <span
                    key={index}
                    className={`garden-petal garden-petal--${index % 3}`}
                    data-loop
                    style={
                        {
                            '--petal-left': `${7 + ((index * 29) % 87)}%`,
                            '--petal-delay': `${-index * 2.7}s`,
                            '--petal-duration': `${12 + (index % 4) * 3}s`,
                            '--petal-drift': `${index % 2 === 0 ? 54 : -65}px`,
                            '--petal-size': `${8 + (index % 3) * 5}px`,
                        } as CSSProperties
                    }
                />
            ))}
        </div>
    );
}

export function GardenBloom({ className = '' }: { className?: string }) {
    return (
        <span className={`garden-bloom ${className}`} aria-hidden="true">
            <span className="bloom-leaf bloom-leaf--one" />
            <span className="bloom-leaf bloom-leaf--two" />
            <span className="bloom-head" data-loop>
                {Array.from({ length: 6 }, (_, index) => (
                    <i
                        key={index}
                        style={
                            {
                                '--petal-turn': `${index * 60}deg`,
                            } as CSSProperties
                        }
                    />
                ))}
                <b />
            </span>
        </span>
    );
}

export function GardenOrnament({
    side = 'right',
}: {
    side?: 'left' | 'right';
}) {
    return (
        <div
            className={`section-ornament section-ornament--${side}`}
            data-ambient
            aria-hidden="true"
        >
            <GardenBloom />
            <GardenBloom className="garden-bloom--small" />
        </div>
    );
}

export function GardenButterfly({ className = '' }: { className?: string }) {
    return (
        <span
            className={`garden-butterfly ${className}`}
            data-loop
            aria-hidden="true"
        >
            <i className="butterfly-wing butterfly-wing--left" data-loop />
            <i className="butterfly-wing butterfly-wing--right" data-loop />
            <b />
        </span>
    );
}
