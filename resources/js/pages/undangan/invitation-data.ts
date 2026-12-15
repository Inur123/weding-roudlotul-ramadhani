import gardenScene from '../../../images/wedding-garden.jpg';
import gardenStage from '../../../images/wedding-stage.jpg';
import coupleLayer from '../../../images/wedding-couple.webp';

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
        parents: 'Bapak M. Ainur Rofik & Ibu Latifatun Dzikriyah',
    },
    groom: {
        short: 'Rama',
        first: 'Ramadani',
        last: 'Abdullah',
        full: 'Ramadani Abdullah',
        parents: 'Bapak Supriyadi & Ibu Ida Khoiriyah',
    },
    monogram: {
        first: 'D',
        second: 'R',
    },
    scene: gardenScene,
    stage: gardenStage,
    couple: coupleLayer,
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
