<?php

namespace App\Http\Controllers;

use App\Models\Guest;
use App\Models\InvitationSetting;
use App\Support\GuestAccess;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class InvitationAccessController extends Controller
{
    public function store(Request $request, GuestAccess $access): RedirectResponse
    {
        $validated = $request->validate([
            'guest_slug' => ['required', 'string', 'max:120'],
        ]);
        $guest = Guest::query()->where('slug', $validated['guest_slug'])->firstOrFail();
        $settings = InvitationSetting::current();
        $destination = route('undangan', ['to' => $guest->slug, 'open' => 1]);

        if (! $settings->access_enabled) {
            return redirect()->to($destination);
        }

        $token = $access->claim($request, $guest, $settings->max_devices);

        if ($token === null) {
            return back()->withErrors([
                'access' => 'Batas browser untuk undangan ini sudah penuh. Hubungi pengirim untuk mereset akses.',
            ]);
        }

        $guest->markOpened();

        return redirect()->to($destination)->cookie(cookie(
            $access->cookieName($guest),
            $token,
            60 * 24 * 365,
            (string) config('session.path', '/'),
            null,
            $request->isSecure(),
            true,
            false,
            'lax',
        ));
    }
}
