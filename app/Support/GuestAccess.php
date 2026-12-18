<?php

namespace App\Support;

use App\Models\Guest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class GuestAccess
{
    /** @return non-empty-string */
    public function cookieName(Guest $guest): string
    {
        $prefix = trim((string) config('app.path_prefix', ''), '/');
        $namespace = $prefix !== '' ? Str::slug($prefix, '_').'_' : '';

        return "{$namespace}invitation_guest_{$guest->id}";
    }

    public function hasAccess(Request $request, Guest $guest): bool
    {
        $token = $request->cookie($this->cookieName($guest));

        if (! is_string($token) || preg_match('/^[a-f0-9]{64}$/', $token) !== 1) {
            return false;
        }

        return DB::table('guest_devices')
            ->where('guest_id', $guest->id)
            ->where('token_hash', hash('sha256', $token))
            ->exists();
    }

    public function usedSlots(Guest $guest): int
    {
        return DB::table('guest_devices')->where('guest_id', $guest->id)->count();
    }

    public function claim(Request $request, Guest $guest, int $maxDevices): ?string
    {
        $existingToken = $request->cookie($this->cookieName($guest));

        if ($this->hasAccess($request, $guest) && is_string($existingToken)) {
            return $existingToken;
        }

        return DB::transaction(function () use ($guest, $maxDevices): ?string {
            Guest::query()->whereKey($guest->id)->lockForUpdate()->firstOrFail();

            if ($this->usedSlots($guest) >= $maxDevices) {
                return null;
            }

            $token = bin2hex(random_bytes(32));

            DB::table('guest_devices')->insert([
                'guest_id' => $guest->id,
                'token_hash' => hash('sha256', $token),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            return $token;
        });
    }

    public function reset(Guest $guest): void
    {
        DB::table('guest_devices')->where('guest_id', $guest->id)->delete();
    }
}
