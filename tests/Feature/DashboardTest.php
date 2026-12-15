<?php

use App\Models\User;

test('dashboard routes use the local root path', function () {
    expect(route('dashboard', absolute: false))
        ->toBe('/dashboard');
    expect(route('guests.index', absolute: false))
        ->toBe('/dashboard/guests');
    expect(route('rsvps.index', absolute: false))
        ->toBe('/dashboard/rsvps');
});

test('local root opens the login page without a client prefix', function () {
    $this->get('/')->assertRedirect('/login');
    $this->get('/login')->assertOk();
    $this->get('/dotul-rama/login')->assertNotFound();
});

test('guests are redirected to the login page', function () {
    $response = $this->get(route('dashboard'));
    $response->assertRedirect(route('login'));
});

test('authenticated users can visit the dashboard', function () {
    $user = User::factory()->create();
    $this->actingAs($user);

    $response = $this->get(route('dashboard'));
    $response->assertOk();
});
