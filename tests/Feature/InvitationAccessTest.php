<?php

use App\Models\Guest;
use App\Models\InvitationSetting;
use App\Models\Rsvp;
use App\Models\User;

beforeEach(function () {
    Rsvp::query()->delete();
    Guest::query()->delete();
    InvitationSetting::query()->delete();
});

test('access settings require admin login and preserve the message template', function () {
    $this->put(route('invitation-settings.access.update'), [
        'access_enabled' => true,
        'max_devices' => 2,
    ])->assertRedirect(route('login'));

    $this->actingAs(User::factory()->create());

    $this->put(route('invitation-settings.update'), [
        'message_template' => 'Halo {{nama_tamu}} {{link_undangan}}',
    ])->assertSessionHasNoErrors();

    $this->put(route('invitation-settings.access.update'), [
        'access_enabled' => true,
        'max_devices' => 2,
    ])->assertSessionHasNoErrors();

    $this->assertDatabaseHas('invitation_settings', [
        'id' => 1,
        'message_template' => 'Halo {{nama_tamu}} {{link_undangan}}',
        'access_enabled' => 1,
        'max_devices' => 2,
    ]);

    $this->put(route('invitation-settings.access.update'), [
        'access_enabled' => true,
        'max_devices' => 3,
    ])->assertSessionHasErrors('max_devices');
});

test('first two browsers can claim and the third is locked out', function () {
    $guest = Guest::factory()->create(['name' => 'Ibu Sari']);
    InvitationSetting::factory()->create(['id' => 1, 'access_enabled' => true]);
    $url = route('undangan', ['to' => $guest->slug]);

    $this->get($url)->assertInertia(fn ($page) => $page
        ->component('undangan/access')
        ->where('guestName', 'Ibu Sari')
        ->where('locked', false));

    $first = $this->post(route('undangan.claim'), ['guest_slug' => $guest->slug])
        ->assertRedirect(route('undangan', ['to' => $guest->slug, 'open' => 1]));
    $cookieName = "invitation_guest_{$guest->id}";
    $firstToken = $first->getCookie($cookieName)?->getValue();

    expect($firstToken)->not->toBeNull();
    $this->assertDatabaseCount('guest_devices', 1);
    $this->withCookie($cookieName, $firstToken)->get($url)
        ->assertInertia(fn ($page) => $page->component('undangan/index'));

    $this->withCookie($cookieName, '');
    $this->post(route('undangan.claim'), ['guest_slug' => $guest->slug])
        ->assertRedirect();
    $this->assertDatabaseCount('guest_devices', 2);

    $this->get($url)->assertInertia(fn ($page) => $page
        ->component('undangan/access')
        ->where('locked', true));
    $this->from($url)->post(route('undangan.claim'), ['guest_slug' => $guest->slug])
        ->assertRedirect($url)
        ->assertSessionHasErrors('access');
    $this->assertDatabaseCount('guest_devices', 2);
});

test('disabling access opens every link while preserving registered browser slots', function () {
    $guest = Guest::factory()->create();
    $settings = InvitationSetting::factory()->create(['id' => 1, 'access_enabled' => true]);
    $url = route('undangan', ['to' => $guest->slug]);
    $this->post(route('undangan.claim'), ['guest_slug' => $guest->slug]);
    $this->assertDatabaseCount('guest_devices', 1);

    $settings->update(['access_enabled' => false]);

    $this->get($url)->assertInertia(fn ($page) => $page->component('undangan/index'));
    $this->assertDatabaseCount('guest_devices', 1);

    $settings->update(['access_enabled' => true]);

    $this->get($url)->assertInertia(fn ($page) => $page->component('undangan/access'));
    $this->assertDatabaseCount('guest_devices', 1);
});

test('reducing the limit keeps the first browser and releases later slots', function () {
    $guest = Guest::factory()->create();
    InvitationSetting::factory()->create(['id' => 1, 'access_enabled' => true]);
    $cookieName = "invitation_guest_{$guest->id}";
    $first = $this->post(route('undangan.claim'), ['guest_slug' => $guest->slug]);
    $firstToken = $first->getCookie($cookieName)?->getValue();
    $second = $this->post(route('undangan.claim'), ['guest_slug' => $guest->slug]);
    $secondToken = $second->getCookie($cookieName)?->getValue();
    $this->assertDatabaseCount('guest_devices', 2);

    $this->actingAs(User::factory()->create())
        ->put(route('invitation-settings.access.update'), [
            'access_enabled' => true,
            'max_devices' => 1,
        ])->assertSessionHasNoErrors();

    $this->assertDatabaseCount('guest_devices', 1);
    $url = route('undangan', ['to' => $guest->slug]);
    $this->withCookie($cookieName, $firstToken)->get($url)
        ->assertInertia(fn ($page) => $page->component('undangan/index'));
    $this->withCookie($cookieName, $secondToken)->get($url)
        ->assertInertia(fn ($page) => $page->component('undangan/access')->where('locked', true));
});

test('admin can reset a guests browser slots', function () {
    $guest = Guest::factory()->create();
    InvitationSetting::factory()->create(['id' => 1, 'access_enabled' => true]);
    $this->post(route('undangan.claim'), ['guest_slug' => $guest->slug]);
    $this->assertDatabaseCount('guest_devices', 1);
    $this->delete(route('guests.access.reset', $guest))->assertRedirect(route('login'));

    $this->actingAs(User::factory()->create())
        ->delete(route('guests.access.reset', $guest))
        ->assertRedirect();

    $this->assertDatabaseCount('guest_devices', 0);
});

test('protected invitation also blocks unclaimed RSVP requests', function () {
    $guest = Guest::factory()->create(['name' => 'Ibu Sari']);
    InvitationSetting::factory()->create(['id' => 1, 'access_enabled' => true]);

    $this->get(route('api.rsvp.index', ['to' => $guest->slug]))->assertForbidden();
    $this->post(route('api.rsvp.store'), [
        'to' => $guest->slug,
        'name' => $guest->name,
        'attendance' => 'hadir',
        'message' => 'Semoga bahagia.',
    ])->assertForbidden();
    $this->assertDatabaseCount('rsvps', 0);

    $claim = $this->post(route('undangan.claim'), ['guest_slug' => $guest->slug]);
    $token = $claim->getCookie("invitation_guest_{$guest->id}")?->getValue();
    $this->withCookie("invitation_guest_{$guest->id}", $token)
        ->get(route('api.rsvp.index', ['to' => $guest->slug]))
        ->assertOk();
    $this->post(route('api.rsvp.store'), [
        'to' => $guest->slug,
        'name' => $guest->name,
        'attendance' => 'hadir',
        'message' => 'Semoga bahagia.',
    ])->assertCreated();
    $this->assertDatabaseCount('rsvps', 1);
});
