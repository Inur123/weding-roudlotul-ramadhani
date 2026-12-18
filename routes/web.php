<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\GuestController;
use App\Http\Controllers\InvitationAccessController;
use App\Http\Controllers\InvitationOpeningController;
use App\Http\Controllers\InvitationSettingsController;
use App\Http\Controllers\RsvpController;
use App\Http\Controllers\UndanganController;
use Illuminate\Support\Facades\Route;

$routePrefix = (string) config('fortify.prefix');

Route::prefix($routePrefix)->group(function () use ($routePrefix) {
    // Root subpath (mis. /dotul-rama) diarahkan ke halaman login project ini.
    Route::redirect('/', $routePrefix === '' ? '/login' : "/{$routePrefix}/login")->name('home');

    // Halaman undangan publik (tanpa auth)
    Route::get('mengundang', [UndanganController::class, 'show'])->name('undangan');
    Route::post('mengundang/akses', [InvitationAccessController::class, 'store'])->name('undangan.claim')->middleware('throttle:10,1');
    Route::post('mengundang/dibuka', [InvitationOpeningController::class, 'store'])->name('undangan.opened')->middleware('throttle:120,1');

    // Daftar ucapan publik dimuat bertahap; pengiriman RSVP dibatasi per IP.
    Route::get('api/rsvp', [RsvpController::class, 'publicIndex'])->name('api.rsvp.index');
    Route::post('api/rsvp', [RsvpController::class, 'store'])->name('api.rsvp.store')->middleware('throttle:3,1');

    // Dashboard (auth required)
    Route::middleware(['auth', 'verified'])->group(function () {
        Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

        Route::get('dashboard/guests', [GuestController::class, 'index'])->name('guests.index');
        Route::post('dashboard/guests', [GuestController::class, 'store'])->name('guests.store');
        Route::delete('dashboard/guests/{guest}', [GuestController::class, 'destroy'])->name('guests.destroy');
        Route::delete('dashboard/guests/{guest}/access', [GuestController::class, 'resetAccess'])->name('guests.access.reset');

        Route::get('dashboard/rsvps', [RsvpController::class, 'index'])->name('rsvps.index');

        Route::get('dashboard/settings', [InvitationSettingsController::class, 'edit'])->name('invitation-settings.edit');
        Route::put('dashboard/settings', [InvitationSettingsController::class, 'update'])->name('invitation-settings.update');
        Route::put('dashboard/settings/access', [InvitationSettingsController::class, 'updateAccess'])->name('invitation-settings.access.update');
    });
});

require __DIR__.'/settings.php';
