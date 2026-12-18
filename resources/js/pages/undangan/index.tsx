import { Head } from '@inertiajs/react';
import { InvitationMarkup } from './invitation-markup';
import type { Wish } from './invitation-data';
import { useInvitation } from './use-invitation';

interface UndanganProps {
    guestName: string;
    guestSlug: string;
    autoOpen: boolean;
    invitationAssets: {
        style: string;
        compat: string;
    };
    rsvps: Wish[];
    rsvpNextCursor: string | null;
    rsvpTotal: number;
}

export default function UndanganIndex({
    guestName,
    guestSlug,
    autoOpen,
    invitationAssets,
    rsvps,
    rsvpNextCursor,
    rsvpTotal,
}: UndanganProps) {
    const model = useInvitation(
        guestName,
        guestSlug,
        autoOpen,
        rsvps,
        rsvpNextCursor,
        rsvpTotal,
    );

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
            <div
                ref={model.rootRef}
                className="undangan-wrapper garden-invitation"
                data-open={model.coverPhase === 'open'}
                data-phase={model.coverPhase}
            >
                <InvitationMarkup guestName={guestName} model={model} />
            </div>
        </>
    );
}
