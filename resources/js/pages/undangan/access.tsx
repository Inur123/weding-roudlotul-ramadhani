import { Form, Head } from '@inertiajs/react';
import { ArrowUpRight, LockKeyhole, MailOpen } from 'lucide-react';
import { ProtectedText } from '@/components/protected-text';
import { claim } from '@/routes/undangan';
import { GardenScene } from './invitation-cover';
import { invitation } from './invitation-data';
import {
    JavaneseCorner,
    TruntumDivider,
    TruntumRosette,
} from './invitation-javanese';

type Props = {
    guestName: string;
    guestSlug: string;
    invitationAssets: { style: string; compat: string };
    locked: boolean;
};

export default function InvitationAccess({
    guestName,
    guestSlug,
    invitationAssets,
    locked,
}: Props) {
    return (
        <>
            <Head title="Undangan Pernikahan">
                <link
                    head-key="invitation-style"
                    rel="stylesheet"
                    href={invitationAssets.style}
                />
                <link
                    head-key="invitation-compat"
                    rel="stylesheet"
                    href={invitationAssets.compat}
                />
            </Head>
            <main className="garden-invitation">
                <section className="garden-cover" aria-label="Akses undangan">
                    <div className="cover-editorial">
                        <JavaneseCorner position="top-left" tone="raspberry" />
                        <JavaneseCorner position="top-right" tone="raspberry" />
                        <JavaneseCorner
                            position="bottom-left"
                            tone="raspberry"
                        />
                        <JavaneseCorner
                            position="bottom-right"
                            tone="raspberry"
                        />
                        <span className="wedding-monogram">
                            <TruntumRosette size="md" ambient={false} />
                            <span className="wedding-monogram__letters">
                                {invitation.monogram.first}
                                <span>&</span>
                                {invitation.monogram.second}
                            </span>
                        </span>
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
                                {locked
                                    ? 'Batas browser untuk undangan ini sudah penuh.'
                                    : 'Tekan tombol di bawah untuk membuka undangan pribadi Anda.'}
                            </p>
                        </div>
                        {locked ? (
                            <p className="access-locked">
                                <LockKeyhole size={16} />
                                Hubungi pengirim undangan agar akses browser
                                Anda direset.
                            </p>
                        ) : (
                            <Form
                                action={claim().url}
                                method={claim().method}
                                className="access-form"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <input
                                            type="hidden"
                                            name="guest_slug"
                                            value={guestSlug}
                                        />
                                        <button
                                            className="garden-button"
                                            type="submit"
                                            disabled={processing}
                                        >
                                            <MailOpen size={18} />
                                            {processing
                                                ? 'Membuka…'
                                                : 'Buka undangan'}
                                            <ArrowUpRight size={18} />
                                        </button>
                                        {errors.access && (
                                            <p
                                                className="form-error access-error"
                                                role="alert"
                                            >
                                                {errors.access}
                                            </p>
                                        )}
                                    </>
                                )}
                            </Form>
                        )}
                        <p className="cover-footnote">
                            Dua hati, satu cerita yang tumbuh bersama.
                        </p>
                    </div>
                    <div className="cover-art">
                        <GardenScene priority gates className="is-in-view" />
                        <span className="art-caption">
                            THE WEDDING OF D & R · 2027
                        </span>
                    </div>
                </section>
            </main>
        </>
    );
}
