import { useCallback, useEffect, useRef, useState } from 'react';
import invitationMusicSource from '../../../audio/musik-dotul.mp3';

export const MUSIC_PROGRESS_RADIUS = 22.5;
export const MUSIC_PROGRESS_CIRCUMFERENCE = 2 * Math.PI * MUSIC_PROGRESS_RADIUS;

export function useInvitationMusic() {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const ringRef = useRef<SVGCircleElement | null>(null);
    const startingRef = useRef(false);
    const [playing, setPlaying] = useState(false);
    const [starting, setStarting] = useState(false);
    const [error, setError] = useState('');

    const syncProgress = useCallback(() => {
        const ring = ringRef.current;
        if (!ring) {
            return;
        }

        const audio = audioRef.current;
        const duration = audio?.duration ?? 0;
        const currentTime = audio?.currentTime ?? 0;
        const ratio =
            Number.isFinite(duration) && duration > 0
                ? Math.min(Math.max(currentTime / duration, 0), 1)
                : 0;

        ring.style.strokeDashoffset = String(
            MUSIC_PROGRESS_CIRCUMFERENCE * (1 - ratio),
        );
        ring.style.opacity = ratio > 0.001 ? '1' : '0';
    }, []);

    const setProgressRing = useCallback(
        (node: SVGCircleElement | null) => {
            ringRef.current = node;
            if (node) {
                syncProgress();
            }
        },
        [syncProgress],
    );

    const stop = useCallback(() => {
        const audio = audioRef.current;
        if (audio) {
            audio.pause();
        }
        startingRef.current = false;
        setPlaying(false);
        setStarting(false);
        syncProgress();
    }, [syncProgress]);

    const start = useCallback(async (options?: { silent?: boolean }) => {
        const audio = audioRef.current;
        if (!audio || startingRef.current || !audio.paused) {
            return;
        }

        startingRef.current = true;
        setStarting(true);
        setError('');

        try {
            const playResult = audio.play();
            if (playResult !== undefined) {
                await playResult;
            }
            setPlaying(true);
        } catch {
            audio.pause();
            setPlaying(false);
            if (!options?.silent) {
                setError(
                    'Musik belum dapat diputar. Ketuk tombol musik untuk mencoba lagi.',
                );
            }
        } finally {
            startingRef.current = false;
            setStarting(false);
        }
    }, []);

    useEffect(() => {
        const audio = new Audio(invitationMusicSource);
        audio.loop = true;
        audio.preload = 'none';
        audio.volume = 0.6;

        const handlePlay = () => {
            setPlaying(true);
            setError('');
            syncProgress();
        };
        const handlePause = () => {
            setPlaying(false);
            syncProgress();
        };

        audio.addEventListener('play', handlePlay);
        audio.addEventListener('pause', handlePause);
        audio.addEventListener('timeupdate', syncProgress);
        audio.addEventListener('loadedmetadata', syncProgress);
        audio.addEventListener('durationchange', syncProgress);
        audio.addEventListener('seeked', syncProgress);
        audioRef.current = audio;

        const onVisibilityChange = () => {
            if (document.hidden) {
                stop();
            }
        };

        document.addEventListener('visibilitychange', onVisibilityChange);
        window.addEventListener('pagehide', stop);

        return () => {
            document.removeEventListener(
                'visibilitychange',
                onVisibilityChange,
            );
            window.removeEventListener('pagehide', stop);
            audio.removeEventListener('play', handlePlay);
            audio.removeEventListener('pause', handlePause);
            audio.removeEventListener('timeupdate', syncProgress);
            audio.removeEventListener('loadedmetadata', syncProgress);
            audio.removeEventListener('durationchange', syncProgress);
            audio.removeEventListener('seeked', syncProgress);
            audio.pause();
            audio.removeAttribute('src');
            audio.load();
            audioRef.current = null;
        };
    }, [stop, syncProgress]);

    useEffect(() => {
        if (!playing) {
            syncProgress();
            return;
        }

        let frame = 0;
        const tick = () => {
            syncProgress();
            frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);

        return () => {
            window.cancelAnimationFrame(frame);
        };
    }, [playing, syncProgress]);

    return {
        playing,
        starting,
        error,
        start,
        stop,
        setProgressRing,
        toggle: () => {
            if (playing) {
                stop();
            } else {
                void start();
            }
        },
    };
}
