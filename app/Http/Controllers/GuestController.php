<?php

namespace App\Http\Controllers;

use App\Models\Guest;
use App\Models\InvitationSetting;
use App\Support\GuestAccess;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class GuestController extends Controller
{
    public function index(): Response
    {
        $paginator = Guest::orderByDesc('created_at')->paginate(10);
        $settings = InvitationSetting::current();
        $messageTemplate = $settings->message_template;
        $usedSlots = DB::table('guest_devices')
            ->whereIn('guest_id', $paginator->getCollection()->pluck('id'))
            ->selectRaw('guest_id, COUNT(*) as total')
            ->groupBy('guest_id')
            ->pluck('total', 'guest_id');

        $guests = $paginator->through(fn (Guest $guest): array => [
            'id' => $guest->id,
            'name' => $guest->name,
            'slug' => $guest->slug,
            'invitation_url' => $guest->getInvitationUrl(),
            'whatsapp_url' => $guest->getWhatsappShareUrl($messageTemplate),
            'share_message' => $guest->getShareMessage($messageTemplate),
            'used_devices' => (int) ($usedSlots[$guest->id] ?? 0),
            'opened_at' => $guest->opened_at?->toIso8601String(),
        ]);

        return Inertia::render('guests/index', [
            'guests' => $guests,
            'accessEnabled' => $settings->access_enabled,
            'maxDevices' => $settings->max_devices,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
        ]);

        Guest::create($validated);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Tamu berhasil ditambahkan.']);

        return back();
    }

    public function destroy(Guest $guest): RedirectResponse
    {
        $guest->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Tamu berhasil dihapus.']);

        return back();
    }

    public function resetAccess(Guest $guest, GuestAccess $access): RedirectResponse
    {
        $access->reset($guest);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => "Akses browser untuk {$guest->name} sudah direset.",
        ]);

        return back();
    }
}
