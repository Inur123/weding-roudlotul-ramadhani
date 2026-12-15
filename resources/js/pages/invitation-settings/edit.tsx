import { Head, useForm } from '@inertiajs/react';
import { Check, MessageCircle, Save, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes';
import { edit, update } from '@/routes/invitation-settings';
import { update as updateAccess } from '@/routes/invitation-settings/access';

const markers = ['{{nama_tamu}}', '{{link_undangan}}'] as const;

type Props = {
    messageTemplate: string;
    previewName: string;
    previewUrl: string;
    previewIsExample: boolean;
    accessEnabled: boolean;
    maxDevices: number;
};

export default function InvitationSettings({
    messageTemplate,
    previewName,
    previewUrl,
    previewIsExample,
    accessEnabled,
    maxDevices,
}: Props) {
    const [activePanel, setActivePanel] = useState<'access' | 'message'>(
        'access',
    );
    const form = useForm({ message_template: messageTemplate });
    const accessForm = useForm({
        access_enabled: accessEnabled,
        max_devices: maxDevices,
    });
    const preview = form.data.message_template
        .replaceAll('{{nama_tamu}}', `*${previewName}*`)
        .replaceAll('{{link_undangan}}', previewUrl);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.put(update().url, {
            preserveScroll: true,
        });
    }

    function submitAccess(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        accessForm.put(updateAccess().url, { preserveScroll: true });
    }

    return (
        <>
            <Head title="Pengaturan Undangan" />
            <div className="flex w-full min-w-0 flex-col gap-5 p-4 md:gap-6 md:p-6">
                <div>
                    <h1 className="text-xl font-semibold tracking-tight text-slate-950 md:text-2xl md:font-bold">
                        Pengaturan Undangan
                    </h1>
                    <p className="mt-1 text-[13px] text-slate-500 md:text-sm">
                        Atur akses tamu dan pesan yang dikirim bersama undangan.
                    </p>
                </div>

                <div
                    className="flex w-full max-w-lg gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1"
                    aria-label="Bagian pengaturan undangan"
                >
                    <button
                        type="button"
                        aria-pressed={activePanel === 'access'}
                        onClick={() => setActivePanel('access')}
                        className={`flex min-h-10 flex-1 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors ${activePanel === 'access' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-950'}`}
                    >
                        <ShieldCheck className="size-4" /> Akses Tamu
                    </button>
                    <button
                        type="button"
                        aria-pressed={activePanel === 'message'}
                        onClick={() => setActivePanel('message')}
                        className={`flex min-h-10 flex-1 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors ${activePanel === 'message' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600 hover:text-slate-950'}`}
                    >
                        <MessageCircle className="size-4" /> Pesan WhatsApp
                    </button>
                </div>

                {activePanel === 'access' ? (
                    <Card className="max-w-3xl gap-0 rounded-xl border-slate-200 py-0 shadow-sm">
                        <CardContent className="p-4 md:p-6">
                            <form onSubmit={submitAccess} className="space-y-6">
                                <div>
                                    <h2 className="text-base font-semibold text-slate-950">
                                        Kunci akses undangan
                                    </h2>
                                    <p className="mt-1 text-sm leading-6 text-slate-600">
                                        Saat aktif, browser pertama yang menekan
                                        “Buka undangan” mendapat slot akses.
                                        Browser lain ditolak setelah batas
                                        penuh.
                                    </p>
                                </div>
                                <fieldset className="space-y-2">
                                    <legend className="text-sm font-semibold text-slate-900">
                                        Status fitur
                                    </legend>
                                    <div className="grid gap-2 sm:grid-cols-2">
                                        {[
                                            {
                                                value: true,
                                                label: 'Aktif',
                                                detail: 'Batasi akses setiap tamu.',
                                            },
                                            {
                                                value: false,
                                                label: 'Nonaktif',
                                                detail: 'Link bebas dibuka seperti sekarang.',
                                            },
                                        ].map((option) => (
                                            <label
                                                key={String(option.value)}
                                                className={`flex cursor-pointer gap-3 rounded-lg border p-4 ${accessForm.data.access_enabled === option.value ? 'border-emerald-700 bg-emerald-50' : 'border-slate-200 bg-white'}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="access_enabled"
                                                    checked={
                                                        accessForm.data
                                                            .access_enabled ===
                                                        option.value
                                                    }
                                                    onChange={() =>
                                                        accessForm.setData(
                                                            'access_enabled',
                                                            option.value,
                                                        )
                                                    }
                                                    className="mt-1 accent-emerald-700"
                                                />
                                                <span>
                                                    <strong className="block text-sm text-slate-900">
                                                        {option.label}
                                                    </strong>
                                                    <span className="mt-1 block text-xs text-slate-600">
                                                        {option.detail}
                                                    </span>
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </fieldset>
                                {accessForm.data.access_enabled && (
                                    <>
                                        <fieldset className="space-y-2">
                                            <legend className="text-sm font-semibold text-slate-900">
                                                Batas browser per tamu
                                            </legend>
                                            <div className="grid gap-2 sm:grid-cols-2">
                                                {[1, 2].map((count) => (
                                                    <label
                                                        key={count}
                                                        className={`flex cursor-pointer gap-3 rounded-lg border p-4 ${accessForm.data.max_devices === count ? 'border-emerald-700 bg-emerald-50' : 'border-slate-200 bg-white'}`}
                                                    >
                                                        <input
                                                            type="radio"
                                                            name="max_devices"
                                                            value={count}
                                                            checked={
                                                                accessForm.data
                                                                    .max_devices ===
                                                                count
                                                            }
                                                            onChange={() =>
                                                                accessForm.setData(
                                                                    'max_devices',
                                                                    count,
                                                                )
                                                            }
                                                            className="mt-1 accent-emerald-700"
                                                        />
                                                        <span>
                                                            <strong className="block text-sm text-slate-900">
                                                                {count} browser
                                                            </strong>
                                                            <span className="mt-1 block text-xs text-slate-600">
                                                                {count === 2
                                                                    ? 'WhatsApp dan Chrome di satu HP bisa memakai dua slot.'
                                                                    : 'Hanya browser pertama yang dapat membuka.'}
                                                            </span>
                                                        </span>
                                                    </label>
                                                ))}
                                            </div>
                                        </fieldset>
                                        <p className="rounded-lg bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">
                                            Jika fitur dinonaktifkan, semua link
                                            langsung bebas dibuka. Slot lama
                                            tetap tersimpan dan berlaku lagi
                                            saat fitur diaktifkan. Reset slot
                                            tamu tertentu dari menu Tamu
                                            Undangan.
                                        </p>
                                    </>
                                )}
                                {(accessForm.errors.access_enabled ||
                                    accessForm.errors.max_devices) && (
                                    <p
                                        role="alert"
                                        className="text-destructive text-sm"
                                    >
                                        {accessForm.errors.access_enabled ||
                                            accessForm.errors.max_devices}
                                    </p>
                                )}
                                <div className="flex flex-wrap items-center gap-3">
                                    <Button
                                        type="submit"
                                        disabled={accessForm.processing}
                                    >
                                        <Save className="size-4" />
                                        {accessForm.processing
                                            ? 'Menyimpan…'
                                            : 'Simpan pengaturan'}
                                    </Button>
                                    {accessForm.recentlySuccessful && (
                                        <span
                                            role="status"
                                            className="text-sm text-emerald-700"
                                        >
                                            Pengaturan tersimpan.
                                        </span>
                                    )}
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,.9fr)]">
                        <Card className="min-w-0 gap-0 rounded-xl border-slate-200 py-0 shadow-sm">
                            <CardContent className="p-4 md:p-6">
                                <form
                                    onSubmit={submit}
                                    className="flex flex-col gap-4"
                                >
                                    <div>
                                        <h2 className="text-base font-semibold text-slate-950">
                                            Pesan WhatsApp
                                        </h2>
                                        <p className="mt-1 text-sm text-slate-600">
                                            Ubah kalimat dan susunannya sesuai
                                            kebutuhan.
                                        </p>
                                    </div>

                                    <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-3 text-sm text-amber-950">
                                        <p className="font-semibold">
                                            Penanda wajib — jangan dihapus
                                        </p>
                                        <p className="mt-1 text-xs leading-5 text-amber-900">
                                            Nama dan tautan undangan diisi
                                            otomatis untuk tiap tamu. Keduanya
                                            harus muncul tepat sekali.
                                        </p>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {markers.map((marker) => {
                                                const count =
                                                    form.data.message_template.split(
                                                        marker,
                                                    ).length - 1;
                                                return (
                                                    <span
                                                        key={marker}
                                                        className={`rounded-md border px-2 py-1 font-mono text-xs ${count === 1 ? 'border-amber-300 bg-white text-amber-950' : 'border-red-300 bg-red-50 text-red-800'}`}
                                                    >
                                                        {count === 1 && (
                                                            <Check className="mr-1 inline size-3" />
                                                        )}
                                                        {marker}
                                                    </span>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <Label htmlFor="message-template">
                                            Isi pesan
                                        </Label>
                                        <textarea
                                            id="message-template"
                                            name="message_template"
                                            value={form.data.message_template}
                                            onChange={(event) =>
                                                form.setData(
                                                    'message_template',
                                                    event.target.value,
                                                )
                                            }
                                            maxLength={6000}
                                            spellCheck={false}
                                            aria-describedby="message-template-help"
                                            aria-invalid={Boolean(
                                                form.errors.message_template,
                                            )}
                                            className="border-input bg-background focus-visible:border-ring focus-visible:ring-ring/50 min-h-96 w-full resize-y rounded-md border px-3 py-3 font-mono text-xs leading-6 outline-none focus-visible:ring-2 md:min-h-128"
                                        />
                                        <p
                                            id="message-template-help"
                                            className="text-xs text-slate-500"
                                        >
                                            Baris baru dan tanda *tebal* akan
                                            terbawa ke WhatsApp.{' '}
                                            {form.data.message_template.length}
                                            /6000 karakter.
                                        </p>
                                        {form.errors.message_template && (
                                            <p
                                                className="text-destructive text-sm"
                                                role="alert"
                                            >
                                                {form.errors.message_template}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3">
                                        <Button
                                            type="submit"
                                            disabled={form.processing}
                                        >
                                            <Save className="size-4" />
                                            {form.processing
                                                ? 'Menyimpan…'
                                                : 'Simpan pesan'}
                                        </Button>
                                        {form.recentlySuccessful && (
                                            <span
                                                className="text-sm text-emerald-700"
                                                role="status"
                                            >
                                                Pesan tersimpan.
                                            </span>
                                        )}
                                    </div>
                                </form>
                            </CardContent>
                        </Card>

                        <div className="min-w-0 xl:sticky xl:top-6 xl:self-start">
                            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                                <MessageCircle className="size-4 text-emerald-700" />
                                Pratinjau pesan
                            </div>
                            <p className="mb-3 text-xs text-slate-500">
                                {previewIsExample
                                    ? 'Data contoh; isi pesan berubah sesuai tamu yang dipilih.'
                                    : `Menggunakan data tamu: ${previewName}`}
                            </p>
                            <div className="min-w-0 rounded-xl bg-[#e9e3d7] p-3 md:p-5">
                                <div className="ml-auto max-w-full rounded-xl rounded-br-sm bg-[#d9fdd3] px-4 py-3 shadow-sm">
                                    <p
                                        className="text-[13px] leading-6 break-words whitespace-pre-wrap text-slate-900"
                                        translate="no"
                                    >
                                        {preview}
                                    </p>
                                </div>
                            </div>
                            <p className="mt-3 text-xs text-slate-500">
                                Pratinjau mengikuti isi yang sedang diedit.
                                Perubahan berlaku pada pesan tamu setelah
                                disimpan.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

InvitationSettings.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard().url },
        { title: 'Pengaturan Undangan', href: edit().url },
    ],
};
