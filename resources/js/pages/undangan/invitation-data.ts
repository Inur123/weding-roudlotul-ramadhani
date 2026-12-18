import gardenStage from '../../../images/wedding-stage.jpg';
import gardenStageFrame from '../../../images/wedding-stage-frame.webp';
import coupleLayer from '../../../images/wedding-couple.webp';
import gallery01 from '../../../images/prewedding/galeri-01.jpg';
import gallery02 from '../../../images/prewedding/galeri-02.jpg';
import gallery03 from '../../../images/prewedding/galeri-03.jpg';
import gallery04 from '../../../images/prewedding/galeri-04.jpg';
import gallery05 from '../../../images/prewedding/galeri-05.jpg';
import gallery06 from '../../../images/prewedding/galeri-06.jpg';

export type Attendance = 'hadir' | 'tidak' | 'belum';
export type Wish = {
    id: number;
    name: string;
    attendance: Attendance;
    message: string;
};

const venueAddress =
    'Gesing, Randupitu, Kec. Gempol, Pasuruan, Jawa Timur 67155';
const venueMapsUrl = 'https://share.google/mxBkoxAhuduii7tFc';

export const invitation = {
    bride: {
        short: 'Dotul',
        first: 'Roudlotul',
        last: 'Fadiyah',
        full: 'Roudlotul Fadiyah',
        father: 'Bapak M. Ainur Rofik',
        mother: 'Ibu Latifatun Dzikriyah',
    },
    groom: {
        short: 'Rama',
        first: 'Ramadani',
        last: 'Abdullah',
        full: 'Ramadani Abdullah',
        father: 'Bapak Supriyadi',
        mother: 'Ibu Ida Khoiriyah',
    },
    monogram: {
        first: 'D',
        second: 'R',
    },
    stage: gardenStage,
    stageFrame: gardenStageFrame,
    couple: coupleLayer,
    gallery: [
        {
            id: '01',
            src: gallery01,
            alt: 'Potret berdua Roudlotul dan Ramadani dalam busana adat Jawa hitam emas',
            caption: 'Potret berdua',
            wide: true,
            tilt: 'left' as const,
            width: 1400,
            height: 933,
        },
        {
            id: '02',
            src: gallery02,
            alt: 'Roudlotul dan Ramadani berpose hangat dengan payung tradisional berlatar senja keemasan',
            caption: 'Hangat bersama',
            wide: false,
            tilt: 'left' as const,
            width: 1000,
            height: 1250,
        },
        {
            id: '03',
            src: gallery03,
            alt: 'Roudlotul dan Ramadani duduk bersimpuh saling menggenggam tangan dalam busana adat Jawa',
            caption: 'Dalam doa',
            wide: false,
            tilt: 'right' as const,
            width: 1000,
            height: 1250,
        },
        {
            id: '04',
            src: gallery04,
            alt: 'Roudlotul memegang kipas lipat berdiri di samping Ramadani di kursi ukir Jawa',
            caption: 'Senyum berdua',
            wide: false,
            tilt: 'left' as const,
            width: 1000,
            height: 1250,
        },
        {
            id: '05',
            src: gallery05,
            alt: 'Potret berdiri penuh Roudlotul dan Ramadani mengenakan kebaya beludru dan beskap',
            caption: 'Langkah searah',
            wide: false,
            tilt: 'right' as const,
            width: 1000,
            height: 1250,
        },
        {
            id: '06',
            src: gallery06,
            alt: 'Ramadani berdiri mendampingi Roudlotul yang duduk anggun di kursi ukir Jawa',
            caption: 'Harmoni Jawa',
            wide: true,
            tilt: 'right' as const,
            width: 1400,
            height: 933,
        },
    ],
    quote: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.',
    quoteSource: 'Q.S. Ar-Rum : 21',
    events: [
        {
            name: 'Akad Nikah',
            day: 'Sabtu',
            date: '27',
            month: 'Maret 2027',
            time: '18.00 WIB – Selesai',
            venue: 'Kediaman Mempelai Wanita',
            address: venueAddress,
            mapsUrl: venueMapsUrl,
            calendarStart: '20270327',
            calendarEnd: '20270328',
        },
        {
            name: 'Resepsi',
            day: 'Minggu',
            date: '28',
            month: 'Maret 2027',
            time: 'Jam bebas',
            venue: 'Kediaman Mempelai Wanita',
            address: venueAddress,
            mapsUrl: venueMapsUrl,
            calendarStart: '20270328',
            calendarEnd: '20270329',
        },
    ],
    gifts: [
        {
            id: 'bni',
            provider: 'Bank BNI',
            number: '1385116168',
            holder: 'Roudlotul Fadiyah',
        },
        {
            id: 'ewallet',
            provider: 'GoPay & ShopeePay',
            number: '08885657297',
            holder: 'Roudlotul Fadiyah',
        },
    ],
    giftDelivery: {
        recipient: 'Roudlotul Fadiyah',
        address: venueAddress,
    },
};

export const attendanceLabels: Record<Attendance, string> = {
    hadir: 'Hadir',
    tidak: 'Berhalangan',
    belum: 'Belum pasti',
};

export function formatAccountNumber(number: string): string {
    return number
        .replace(/\D/g, '')
        .replace(/(.{4})/g, '$1 ')
        .trim();
}

export function getGoogleCalendarUrl(): string {
    const [akad, reception] = invitation.events;
    const parameters = new URLSearchParams({
        action: 'TEMPLATE',
        text: `Pernikahan ${invitation.bride.short} & ${invitation.groom.short}`,
        dates: `${reception.calendarStart}/${reception.calendarEnd}`,
        ctz: 'Asia/Jakarta',
        details: [
            `Pernikahan ${invitation.bride.full} & ${invitation.groom.full}`,
            '',
            `${akad.name}: ${akad.day}, ${akad.date} ${akad.month} · ${akad.time}`,
            `${reception.name}: ${reception.day}, ${reception.date} ${reception.month} · ${reception.time}`,
            `Lokasi: ${reception.venue}, ${reception.address}`,
            `Google Maps: ${reception.mapsUrl}`,
        ].join('\n'),
        location: `${reception.venue}, ${reception.address}`,
    });

    return `https://calendar.google.com/calendar/render?${parameters.toString()}`;
}
