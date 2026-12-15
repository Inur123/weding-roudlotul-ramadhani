<?php

use App\Models\Guest;
use App\Models\InvitationSetting;
use App\Models\User;

beforeEach(function () {
    Guest::query()->delete();
    InvitationSetting::query()->delete();
});

test('only an admin session can edit the invitation message', function () {
    $this->get(route('invitation-settings.edit'))->assertRedirect(route('login'));
    $this->put(route('invitation-settings.update'), [
        'message_template' => '{{nama_tamu}} {{link_undangan}}',
    ])->assertRedirect(route('login'));

    $this->assertDatabaseCount('invitation_settings', 0);
});

test('settings page displays the existing message and protected markers', function () {
    $guest = Guest::factory()->create(['name' => 'Ibu Sari']);
    $this->actingAs(User::factory()->create());

    $this->get(route('invitation-settings.edit'))
        ->assertInertia(fn ($page) => $page
            ->component('invitation-settings/edit')
            ->where('messageTemplate', InvitationSetting::DEFAULT_MESSAGE_TEMPLATE)
            ->where('previewName', 'Ibu Sari')
            ->where('previewUrl', $guest->getInvitationUrl())
            ->where('previewIsExample', false));
});

test('saved message appears in each guest share action with their own name and link', function () {
    $guest = Guest::factory()->create(['name' => 'Ibu Sari']);
    $this->actingAs(User::factory()->create());

    $this->from(route('invitation-settings.edit'))
        ->put(route('invitation-settings.update'), [
            'message_template' => "Halo {{nama_tamu}}!\nBuka undangan: {{link_undangan}}",
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('invitation-settings.edit'));

    $this->assertDatabaseHas('invitation_settings', [
        'id' => 1,
        'message_template' => "Halo {{nama_tamu}}!\nBuka undangan: {{link_undangan}}",
    ]);

    $this->get(route('guests.index'))
        ->assertInertia(fn ($page) => $page
            ->where('guests.data.0.share_message', "Halo *Ibu Sari*!\nBuka undangan: {$guest->getInvitationUrl()}")
            ->where('guests.data.0.whatsapp_url', 'https://api.whatsapp.com/send?text='.rawurlencode("Halo *Ibu Sari*!\nBuka undangan: {$guest->getInvitationUrl()}")));
});

test('message cannot be saved without each automatic marker exactly once', function (string $template, string $error) {
    $this->actingAs(User::factory()->create());

    $this->from(route('invitation-settings.edit'))
        ->put(route('invitation-settings.update'), ['message_template' => $template])
        ->assertRedirect(route('invitation-settings.edit'))
        ->assertSessionHasErrors(['message_template' => $error]);

    $this->assertDatabaseCount('invitation_settings', 0);
})->with([
    'missing guest name' => ['Halo {{link_undangan}}', 'Penanda {{nama_tamu}} harus ada tepat satu kali.'],
    'missing invitation link' => ['Halo {{nama_tamu}}', 'Penanda {{link_undangan}} harus ada tepat satu kali.'],
    'duplicate guest name' => ['{{nama_tamu}} {{nama_tamu}} {{link_undangan}}', 'Penanda {{nama_tamu}} harus ada tepat satu kali.'],
    'unknown marker' => ['{{nama_tamu}} {{link_undangan}} {{tanggal}}', 'Penanda {{tanggal}} tidak dikenal.'],
]);
