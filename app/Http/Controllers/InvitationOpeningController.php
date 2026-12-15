<?php

namespace App\Http\Controllers;

use App\Models\Guest;
use App\Models\InvitationSetting;
use App\Support\GuestAccess;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class InvitationOpeningController extends Controller
{
    public function store(Request $request, GuestAccess $access): Response
    {
        $validated = $request->validate([
            'guest_slug' => ['required', 'string', 'max:120'],
        ]);
        $guest = Guest::query()->where('slug', $validated['guest_slug'])->firstOrFail();

        if (InvitationSetting::current()->access_enabled && ! $access->hasAccess($request, $guest)) {
            abort(403);
        }

        $guest->markOpened();

        return response()->noContent();
    }
}
