import {
    ArrowDown,
    ArrowUpRight,
    CalendarDays,
    Check,
    ChevronDown,
    Copy,
    Flower2,
    Gift,
    Heart,
    House,
    Images,
    MapPin,
    MessageCircle,
    Pause,
    Play,
    Send,
    Sparkles,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ProtectedText } from '@/components/protected-text';
import {
    attendanceLabels,
    formatAccountNumber,
    getGoogleCalendarUrl,
    invitation,
} from './invitation-data';
import { GardenScene, InvitationCover } from './invitation-cover';
import { GardenOrnament, GardenPetals } from './invitation-atmosphere';
import {
    JavaneseCorner,
    JavaneseGunungan,
    TruntumDivider,
    TruntumRosette,
} from './invitation-javanese';
import {
    MUSIC_PROGRESS_CIRCUMFERENCE,
    MUSIC_PROGRESS_RADIUS,
} from './use-invitation-music';
import type { useInvitation } from './use-invitation';

const navigation = [
    { id: 'beranda', label: 'Awal', icon: House },
    { id: 'mempelai', label: 'Mempelai', icon: Heart },
    { id: 'acara', label: 'Acara', icon: CalendarDays },
    { id: 'galeri', label: 'Galeri', icon: Images },
    { id: 'ucapan', label: 'RSVP', icon: MessageCircle },
];

function useIsMobileLayout(): boolean {
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined'
            ? window.matchMedia('(max-width: 960px)').matches
            : false,
    );

    useEffect(() => {
        const media = window.matchMedia('(max-width: 960px)');
        const sync = () => setIsMobile(media.matches);
        sync();
        if (typeof media.addEventListener === 'function') {
            media.addEventListener('change', sync);
            return () => media.removeEventListener('change', sync);
        }
        media.addListener(sync);
        return () => media.removeListener(sync);
    }, []);

    return isMobile;
}

function CopyButton({
    value,
    label,
    ariaLabel,
}: {
    value: string;
    label: string;
    ariaLabel: string;
}) {
    const [copied, setCopied] = useState(false);
    const [failed, setFailed] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
        () => () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        },
        [],
    );

    const handleCopy = async () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        let success = false;

        try {
            await navigator.clipboard.writeText(value);
            success = true;
        } catch {
            const focused = document.activeElement as HTMLElement | null;
            const input = document.createElement('textarea');
            input.value = value;
            input.readOnly = true;
            input.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
            document.body.append(input);
            input.select();
            try {
                success = document.execCommand('copy');
            } catch {
                success = false;
            } finally {
                input.remove();
                focused?.focus({ preventScroll: true });
            }
        }

        setCopied(success);
        setFailed(!success);
        timerRef.current = setTimeout(() => {
            setCopied(false);
            setFailed(false);
        }, 2500);
    };

    return (
        <button
            type="button"
            className="copy-button"
            aria-label={ariaLabel}
            onClick={() => void handleCopy()}
        >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Tersalin' : failed ? 'Salin manual' : label}</span>
        </button>
    );
}

export function InvitationMarkup({
    guestName,
    model,
}: {
    guestName: string;
    model: ReturnType<typeof useInvitation>;
}) {
    const opened = model.coverPhase === 'open';
    const shellMounted = model.coverPhase !== 'closed';
    const isMobileLayout = useIsMobileLayout();
    return (
        <>
            {!opened && <InvitationCover guestName={guestName} model={model} />}
            {shellMounted && (
                <div
                    className="invitation-shell"
                    inert={!opened}
                    aria-hidden={!opened || undefined}
                >
                    <aside
                        className="invitation-aside"
                        aria-label="Dotul dan Rama"
                    >
                        <div className="aside-heading">
                            <p className="eyebrow">The wedding of</p>
                            <ProtectedText as="p">
                                {invitation.bride.short} <em>&</em>
                                <br />
                                {invitation.groom.short}
                            </ProtectedText>
                        </div>
                        {!isMobileLayout && <GardenScene />}
                        <div className="aside-bottom">
                            <span>28 MARET 2027</span>
                            <span>WITH LOVE, D & R</span>
                        </div>
                    </aside>
                    <main className="invitation-content">
                        <section
                            id="beranda"
                            className="welcome-section section-paper"
                        >
                            <GardenOrnament />
                            <div className="page-topline">
                                <span>
                                    {invitation.monogram.first} &{' '}
                                    {invitation.monogram.second}
                                </span>
                                <span>UNDANGAN PERNIKAHAN</span>
                                <TruntumRosette size="sm" />
                            </div>
                            <div className="welcome-copy">
                                <JavaneseGunungan
                                    tone="raspberry"
                                    size={62}
                                    className="welcome-gunungan"
                                />
                                <p className="eyebrow">
                                    Bismillahirrahmanirrahim
                                </p>
                                <h1 ref={model.mainTitleRef} tabIndex={-1}>
                                    We are
                                    <br />
                                    <em>Getting Married!</em>
                                </h1>
                                <TruntumDivider
                                    tone="raspberry"
                                    className="welcome-truntum"
                                />
                                <p>
                                    Dengan memohon rahmat dan rida Allah SWT,
                                    <br />
                                    kami mengundang Anda merayakan pernikahan
                                </p>
                                <ProtectedText
                                    as="div"
                                    className="welcome-names"
                                >
                                    {invitation.bride.short}
                                    <span>&</span>
                                    {invitation.groom.short}
                                </ProtectedText>
                                <p className="welcome-date">
                                    Minggu, 28 Maret 2027
                                </p>
                                <a className="text-link" href="#mempelai">
                                    Lihat mempelai <ArrowDown size={16} />
                                </a>
                            </div>
                            <div className="mobile-scene">
                                {isMobileLayout && <GardenScene />}
                            </div>
                            <div className="quote-block" data-reveal>
                                <JavaneseGunungan
                                    tone="raspberry"
                                    size={66}
                                    className="quote-gunungan"
                                />
                                <blockquote>“{invitation.quote}”</blockquote>
                                <cite>{invitation.quoteSource}</cite>
                            </div>
                        </section>

                        <section
                            id="mempelai"
                            className="couple-section section-paper section-spacing"
                        >
                            <GardenOrnament side="left" />
                            <div className="section-heading" data-reveal>
                                <p className="eyebrow">Dua nama, satu doa</p>
                                <h2>Yang berbahagia</h2>
                                <TruntumDivider tone="raspberry" />
                            </div>
                            <div className="couple-details" data-reveal>
                                <article className="couple-person">
                                    <p className="eyebrow">Mempelai wanita</p>
                                    <ProtectedText as="h3">
                                        {invitation.bride.full}
                                    </ProtectedText>
                                    <p className="couple-parents">
                                        Putri dari
                                        <br />
                                        <ProtectedText>
                                            {invitation.bride.father}
                                        </ProtectedText>
                                        <br />
                                        <ProtectedText>
                                            &amp; {invitation.bride.mother}
                                        </ProtectedText>
                                    </p>
                                </article>
                                <div
                                    className="couple-connector"
                                    aria-hidden="true"
                                >
                                    <span className="couple-connector__line" />
                                    <span className="couple-connector__amp">
                                        &amp;
                                    </span>
                                    <span className="couple-connector__line" />
                                </div>
                                <article className="couple-person">
                                    <p className="eyebrow">Mempelai pria</p>
                                    <ProtectedText as="h3">
                                        {invitation.groom.full}
                                    </ProtectedText>
                                    <p className="couple-parents">
                                        Putra dari
                                        <br />
                                        <ProtectedText>
                                            {invitation.groom.father}
                                        </ProtectedText>
                                        <br />
                                        <ProtectedText>
                                            &amp; {invitation.groom.mother}
                                        </ProtectedText>
                                    </p>
                                </article>
                            </div>
                        </section>

                        <section
                            id="acara"
                            className="events-section section-spacing"
                        >
                            <div className="section-heading" data-reveal>
                                <p className="eyebrow">Lingkari tanggalnya</p>
                                <h2>
                                    Dua hari
                                    <br />
                                    <em>penuh bahagia.</em>
                                </h2>
                                <TruntumDivider tone="olive" />
                                <p>
                                    Kehadiran dan doa Anda akan melengkapi
                                    <br />
                                    hari istimewa kami.
                                </p>
                            </div>
                            <div className="event-list">
                                {invitation.events.map((event, index) => (
                                    <article
                                        className="event-card"
                                        key={event.name}
                                        data-reveal
                                    >
                                        <span className="event-number">
                                            0{index + 1}
                                        </span>
                                        {index === 0 ? (
                                            <JavaneseGunungan
                                                tone="olive"
                                                size={58}
                                                className="event-gunungan"
                                            />
                                        ) : (
                                            <Flower2
                                                size={30}
                                                strokeWidth={1}
                                            />
                                        )}
                                        <JavaneseCorner
                                            position="bottom-left"
                                            tone="olive"
                                        />
                                        <JavaneseCorner
                                            position="bottom-right"
                                            tone="olive"
                                        />
                                        <h3>{event.name}</h3>
                                        <div className="event-date">
                                            <span>{event.day}</span>
                                            <strong>{event.date}</strong>
                                            <span>{event.month}</span>
                                        </div>
                                        <div className="event-info">
                                            <p>{event.time}</p>
                                            <h4>{event.venue}</h4>
                                            <ProtectedText as="p">
                                                {event.address}
                                            </ProtectedText>
                                        </div>
                                        <a
                                            className="location-link"
                                            href={event.mapsUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            <MapPin size={16} /> Buka Google
                                            Maps <ArrowUpRight size={15} />
                                        </a>
                                    </article>
                                ))}
                            </div>
                            <a
                                className="garden-button garden-button--outline"
                                href={getGoogleCalendarUrl()}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <CalendarDays size={17} /> Simpan ke Google
                                Calendar <ArrowUpRight size={17} />
                            </a>
                            <p className="calendar-note">
                                Tambahkan pengingat Resepsi (Minggu, 28 Maret
                                2027) ke Google Calendar.
                            </p>
                        </section>

                        <section
                            id="galeri"
                            className="gallery-section section-spacing"
                            aria-label="Galeri foto"
                        >
                            <div className="gallery-grid" data-reveal>
                                {invitation.gallery.map((photo) => (
                                    <figure
                                        key={photo.id}
                                        className={`gallery-photo${photo.wide ? ' gallery-photo--wide' : ''} gallery-photo--tilt-${photo.tilt}`}
                                    >
                                        <img
                                            src={photo.src}
                                            alt={photo.alt}
                                            loading="lazy"
                                            decoding="async"
                                            width={photo.width}
                                            height={photo.height}
                                        />
                                        <figcaption>
                                            <span>{photo.id}</span>{' '}
                                            {photo.caption}
                                        </figcaption>
                                    </figure>
                                ))}
                            </div>
                        </section>

                        <section
                            id="hadiah"
                            className="gift-section section-spacing section-paper"
                        >
                            <GardenOrnament side="left" />
                            <div className="section-heading" data-reveal>
                                <Gift size={32} strokeWidth={1} />
                                <p className="eyebrow">Tanda kasih</p>
                                <h2>
                                    Doa Anda,
                                    <br />
                                    <em>hadiah terindah.</em>
                                </h2>
                                <TruntumDivider tone="raspberry" />
                                <p>
                                    Kehadiran dan doa restu sudah sangat
                                    berarti.
                                    <br />
                                    Bagi yang ingin berbagi tanda kasih:
                                </p>
                            </div>
                            <div className="gift-details" data-reveal>
                                <details open>
                                    <summary>
                                        <span>01</span> Hadiah pernikahan{' '}
                                        <ChevronDown size={18} />
                                    </summary>
                                    <div className="gift-detail-body gift-account-list">
                                        {invitation.gifts.map((account) => (
                                            <div
                                                className="gift-account-item"
                                                key={account.id}
                                            >
                                                <ProtectedText className="eyebrow">
                                                    {account.provider}
                                                </ProtectedText>
                                                <ProtectedText
                                                    as="strong"
                                                    className="account-number"
                                                >
                                                    {formatAccountNumber(
                                                        account.number,
                                                    )}
                                                </ProtectedText>
                                                <p>
                                                    a.n.{' '}
                                                    <ProtectedText>
                                                        {account.holder}
                                                    </ProtectedText>
                                                </p>
                                                <CopyButton
                                                    value={account.number}
                                                    label="Salin nomor"
                                                    ariaLabel={`Salin nomor ${account.provider}`}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </details>
                                <details>
                                    <summary>
                                        <span>02</span> Kirim hadiah{' '}
                                        <ChevronDown size={18} />
                                    </summary>
                                    <div className="gift-detail-body">
                                        <p>
                                            Penerima:{' '}
                                            <ProtectedText>
                                                {
                                                    invitation.giftDelivery
                                                        .recipient
                                                }
                                            </ProtectedText>
                                        </p>
                                        <ProtectedText as="p">
                                            {invitation.giftDelivery.address}
                                        </ProtectedText>
                                        <CopyButton
                                            value={`${invitation.giftDelivery.recipient} — ${invitation.giftDelivery.address}`}
                                            label="Salin alamat"
                                            ariaLabel="Salin alamat kirim hadiah"
                                        />
                                    </div>
                                </details>
                            </div>
                        </section>

                        <section
                            id="ucapan"
                            className="rsvp-section section-spacing"
                        >
                            <div className="section-heading" data-reveal>
                                <p className="eyebrow">
                                    Sampai jumpa di hari bahagia
                                </p>
                                <h2>
                                    Datang &<br />
                                    <em>titipkan doa.</em>
                                </h2>
                                <p>
                                    Kabari kami tentang kehadiran Anda
                                    <br />
                                    dan tinggalkan sepatah doa untuk perjalanan
                                    ini.
                                </p>
                            </div>
                            <form
                                className="rsvp-form"
                                onSubmit={model.submitWish}
                            >
                                <label htmlFor="wish-name">Nama Anda</label>
                                <input
                                    id="wish-name"
                                    name="name"
                                    autoComplete="name"
                                    required
                                    maxLength={255}
                                    value={model.form.data.name}
                                    onChange={(event) =>
                                        model.form.setData(
                                            'name',
                                            event.target.value,
                                        )
                                    }
                                    aria-invalid={Boolean(
                                        model.form.errors.name,
                                    )}
                                    aria-describedby={
                                        model.form.errors.name
                                            ? 'name-error'
                                            : undefined
                                    }
                                />
                                {model.form.errors.name && (
                                    <p id="name-error" className="form-error">
                                        {model.form.errors.name}
                                    </p>
                                )}
                                <fieldset>
                                    <legend>Rencana kehadiran</legend>
                                    <div className="attendance-options">
                                        {Object.entries(attendanceLabels).map(
                                            ([value, label]) => (
                                                <label key={value}>
                                                    <input
                                                        type="radio"
                                                        name="attendance"
                                                        value={value}
                                                        required
                                                        checked={
                                                            model.form.data
                                                                .attendance ===
                                                            value
                                                        }
                                                        onChange={() =>
                                                            model.form.setData(
                                                                'attendance',
                                                                value as keyof typeof attendanceLabels,
                                                            )
                                                        }
                                                    />
                                                    <span>{label}</span>
                                                </label>
                                            ),
                                        )}
                                    </div>
                                </fieldset>
                                {model.form.errors.attendance && (
                                    <p className="form-error">
                                        {model.form.errors.attendance}
                                    </p>
                                )}
                                <label htmlFor="wish-message">
                                    Ucapan & doa
                                </label>
                                <textarea
                                    id="wish-message"
                                    name="message"
                                    rows={4}
                                    required
                                    maxLength={1000}
                                    placeholder="Tuliskan doa baik Anda di sini…"
                                    value={model.form.data.message}
                                    onChange={(event) =>
                                        model.form.setData(
                                            'message',
                                            event.target.value,
                                        )
                                    }
                                    aria-invalid={Boolean(
                                        model.form.errors.message,
                                    )}
                                    aria-describedby={
                                        model.form.errors.message
                                            ? 'message-error'
                                            : undefined
                                    }
                                />
                                {model.form.errors.message && (
                                    <p
                                        id="message-error"
                                        className="form-error"
                                    >
                                        {model.form.errors.message}
                                    </p>
                                )}
                                <p className="form-hint">
                                    Nama, kehadiran, dan ucapan akan tampil di
                                    undangan.
                                </p>
                                <button
                                    className="garden-button"
                                    disabled={model.form.processing}
                                    type="submit"
                                >
                                    <Send size={16} />{' '}
                                    {model.form.processing
                                        ? 'Mengirim…'
                                        : 'Kirim konfirmasi & ucapan'}
                                </button>
                                <p className="form-status" role="status">
                                    {model.formStatus}
                                </p>
                            </form>
                            <div className="wish-heading">
                                <h3>Doa-doa baik</h3>
                                <span>{model.wishTotal} ucapan</span>
                            </div>
                            <div className="wish-list">
                                {model.wishes.length ? (
                                    model.wishes.map((wish) => (
                                        <article className="wish" key={wish.id}>
                                            <div
                                                className="wish-avatar"
                                                aria-hidden="true"
                                            >
                                                {wish.name
                                                    .slice(0, 1)
                                                    .toLocaleUpperCase('id')}
                                            </div>
                                            <div>
                                                <h4 translate="no">
                                                    {wish.name}
                                                </h4>
                                                <span className="wish-attendance">
                                                    {
                                                        attendanceLabels[
                                                            wish.attendance
                                                        ]
                                                    }
                                                </span>
                                                <p>{wish.message}</p>
                                            </div>
                                        </article>
                                    ))
                                ) : (
                                    <div className="wishes-empty">
                                        <Sparkles size={26} strokeWidth={1} />
                                        <p>
                                            Jadilah yang pertama menitipkan doa.
                                            <br />
                                            Kami senang mendengar kabar dari
                                            Anda.
                                        </p>
                                    </div>
                                )}
                            </div>
                            {model.nextWishCursor && (
                                <button
                                    className="text-link"
                                    onClick={() => void model.loadMoreWishes()}
                                    disabled={model.wishesLoading}
                                >
                                    {model.wishesLoading
                                        ? 'Memuat ucapan…'
                                        : 'Baca ucapan lainnya'}{' '}
                                    <ChevronDown size={16} />
                                </button>
                            )}
                            {model.wishesError && (
                                <p className="form-error" role="alert">
                                    {model.wishesError}
                                </p>
                            )}
                        </section>

                        <footer className="invitation-footer">
                            <GardenOrnament />
                            <JavaneseGunungan
                                tone="cream"
                                size={68}
                                className="footer-gunungan"
                            />
                            <p className="eyebrow">
                                Dengan cinta & rasa syukur
                            </p>
                            <ProtectedText as="h2">
                                {invitation.bride.short}
                                <span>&</span>
                                {invitation.groom.short}
                            </ProtectedText>
                            <p>
                                Terima kasih sudah menjadi bagian
                                <br />
                                dari hari bahagia kami.
                            </p>
                            <p className="footer-date">28 MARET 2027</p>
                            <a className="text-link" href="#beranda">
                                Kembali ke awal <ArrowUpRight size={16} />
                            </a>
                        </footer>
                    </main>
                </div>
            )}
            {opened && (
                <>
                    <GardenPetals className="page-petals" />
                    <nav className="garden-nav" aria-label="Bagian undangan">
                        {navigation.map(({ id, label, icon: Icon }) => (
                            <a
                                key={id}
                                href={`#${id}`}
                                aria-current={
                                    model.activeSection === id
                                        ? 'location'
                                        : undefined
                                }
                            >
                                <Icon size={18} strokeWidth={1.6} />
                                <span>{label}</span>
                            </a>
                        ))}
                    </nav>
                    <div className="music-control">
                        <button
                            type="button"
                            className={
                                model.music.starting && !model.music.playing
                                    ? 'is-starting'
                                    : undefined
                            }
                            onClick={model.music.toggle}
                            disabled={model.music.starting}
                            aria-label={
                                model.music.playing
                                    ? 'Jeda musik undangan'
                                    : 'Putar musik undangan'
                            }
                            aria-pressed={model.music.playing}
                        >
                            <svg
                                className="music-progress"
                                viewBox="0 0 50 50"
                                aria-hidden="true"
                            >
                                <circle
                                    className="music-progress__track"
                                    cx="25"
                                    cy="25"
                                    r={MUSIC_PROGRESS_RADIUS}
                                />
                                <circle
                                    ref={model.music.setProgressRing}
                                    className="music-progress__bar"
                                    cx="25"
                                    cy="25"
                                    r={MUSIC_PROGRESS_RADIUS}
                                    strokeDasharray={
                                        MUSIC_PROGRESS_CIRCUMFERENCE
                                    }
                                    strokeDashoffset={
                                        MUSIC_PROGRESS_CIRCUMFERENCE
                                    }
                                />
                            </svg>
                            <span className="music-control__icon">
                                {model.music.playing ? (
                                    <Pause size={17} />
                                ) : (
                                    <Play size={17} />
                                )}
                            </span>
                        </button>
                        {model.music.error && (
                            <p role="alert">{model.music.error}</p>
                        )}
                    </div>
                </>
            )}
        </>
    );
}
