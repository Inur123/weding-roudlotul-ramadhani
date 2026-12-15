<?php

use App\Models\Guest;
use App\Models\InvitationSetting;
use App\Models\User;

beforeEach(function () {
    Guest::query()->delete();
    InvitationSetting::query()->delete();
});

test('opening the public link alone does not mark the invitation as opened', function () {
    $guest = Guest::factory()->create();
    InvitationSetting::factory()->create(['id' => 1, 'access_enabled' => false]);

    $this->get(route('undangan', ['to' => $guest->slug]))->assertOk();

    expect($guest->fresh()->opened_at)->toBeNull();
});

test('first opening is saved and shown to the admin when access lock is off', function () {
    $guest = Guest::factory()->create();
    InvitationSetting::factory()->create(['id' => 1, 'access_enabled' => false]);

    $this->postJson(route('undangan.opened'), ['guest_slug' => $guest->slug])
        ->assertNoContent();
    $firstOpenedAt = $guest->fresh()->opened_at;
    expect($firstOpenedAt)->not->toBeNull();

    $this->travel(1)->hour();
    $this->postJson(route('undangan.opened'), ['guest_slug' => $guest->slug])
        ->assertNoContent();

    expect($guest->fresh()->opened_at->equalTo($firstOpenedAt))->toBeTrue();

    $this->actingAs(User::factory()->create())
        ->get(route('guests.index'))
        ->assertInertia(fn ($page) => $page
            ->component('guests/index')
            ->where('guests.data.0.opened_at', $firstOpenedAt->toIso8601String()));
});

test('locked invitation cannot be marked opened without claiming a browser slot', function () {
    $guest = Guest::factory()->create();
    InvitationSetting::factory()->create(['id' => 1, 'access_enabled' => true]);

    $this->get(route('undangan', ['to' => $guest->slug]))
        ->assertInertia(fn ($page) => $page->component('undangan/access'));
    expect($guest->fresh()->opened_at)->toBeNull();

    $this->postJson(route('undangan.opened'), ['guest_slug' => $guest->slug])
        ->assertForbidden();
    expect($guest->fresh()->opened_at)->toBeNull();

    $this->post(route('undangan.claim'), ['guest_slug' => $guest->slug])
        ->assertRedirect();

    expect($guest->fresh()->opened_at)->not->toBeNull();
});

test('resetting browser slots does not erase the first opening time', function () {
    $guest = Guest::factory()->create();
    InvitationSetting::factory()->create(['id' => 1, 'access_enabled' => true]);
    $this->post(route('undangan.claim'), ['guest_slug' => $guest->slug]);
    $firstOpenedAt = $guest->fresh()->opened_at;

    $this->actingAs(User::factory()->create())
        ->delete(route('guests.access.reset', $guest))
        ->assertRedirect();

    $this->assertDatabaseCount('guest_devices', 0);
    expect($guest->fresh()->opened_at->equalTo($firstOpenedAt))->toBeTrue();
});
