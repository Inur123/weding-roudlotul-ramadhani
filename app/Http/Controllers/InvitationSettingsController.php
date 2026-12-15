<?php

namespace App\Http\Controllers;

use App\Models\Guest;
use App\Models\InvitationSetting;
use Closure;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class InvitationSettingsController extends Controller
{
    public function edit(): Response
    {
        $previewGuest = Guest::query()->oldest('id')->first();
        $settings = InvitationSetting::current();

        return Inertia::render('invitation-settings/edit', [
            'messageTemplate' => $settings->message_template,
            'accessEnabled' => $settings->access_enabled,
            'maxDevices' => $settings->max_devices,
            'previewName' => $previewGuest !== null ? $previewGuest->name : 'Nama Tamu',
            'previewUrl' => $previewGuest?->getInvitationUrl()
                ?? route('undangan', ['to' => 'nama-tamu']),
            'previewIsExample' => $previewGuest === null,
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'message_template' => [
                'required',
                'string',
                'max:6000',
                function (string $attribute, mixed $value, Closure $fail): void {
                    if (! is_string($value)) {
                        return;
                    }

                    foreach (['{{nama_tamu}}', '{{link_undangan}}'] as $marker) {
                        if (substr_count($value, $marker) !== 1) {
                            $fail("Penanda {$marker} harus ada tepat satu kali.");
                        }
                    }

                    preg_match_all('/\{\{[^{}]+\}\}/u', $value, $matches);

                    foreach ($matches[0] as $marker) {
                        if (! in_array($marker, ['{{nama_tamu}}', '{{link_undangan}}'], true)) {
                            $fail("Penanda {$marker} tidak dikenal.");
                        }
                    }
                },
            ],
        ]);

        $settings = InvitationSetting::current();
        $settings->id = 1;
        $settings->message_template = $validated['message_template'];
        $settings->save();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Pesan undangan berhasil disimpan.',
        ]);

        return back();
    }

    public function updateAccess(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'access_enabled' => ['required', 'boolean'],
            'max_devices' => ['required', 'integer', 'in:1,2'],
        ]);

        DB::transaction(function () use ($validated): void {
            $settings = InvitationSetting::current();
            $previousLimit = $settings->max_devices;
            $settings->id = 1;
            $settings->access_enabled = $validated['access_enabled'];
            $settings->max_devices = $validated['max_devices'];
            $settings->save();

            if ($validated['max_devices'] < $previousLimit) {
                $excessIds = DB::table('guest_devices')
                    ->select('id', 'guest_id')
                    ->orderBy('guest_id')
                    ->orderBy('id')
                    ->get()
                    ->groupBy('guest_id')
                    ->flatMap(fn ($devices) => $devices->skip($validated['max_devices'])->pluck('id'))
                    ->all();

                if ($excessIds !== []) {
                    DB::table('guest_devices')->whereIn('id', $excessIds)->delete();
                }
            }
        });

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Aturan akses tamu berhasil disimpan.',
        ]);

        return back();
    }
}
