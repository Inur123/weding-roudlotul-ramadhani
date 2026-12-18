@use('App\Support\InvitationAssets')

@php
    // Seluruh konten undangan dan dashboard berbahasa Indonesia, jadi bahasa dokumen
    // tidak boleh mengikuti APP_LOCALE agar browser tidak salah mendeteksi dan
    // menawarkan terjemahan. Hanya halaman starter "welcome" yang berbahasa Inggris.
    $documentLanguage = ($page['component'] ?? null) === 'welcome' ? 'en' : 'id';
    $isPublicInvitation = in_array($page['component'] ?? null, ['undangan/index', 'undangan/access'], true);
@endphp

<!DOCTYPE html>
<html lang="{{ $documentLanguage }}">
    <head>
        @php
            $invitationGuestName = data_get($page, 'props.guestName');
            $invitationCoverImage = InvitationAssets::coverImageUrl();
            $invitationShareImage = InvitationAssets::shareImageUrl();
            $invitationStageImage = InvitationAssets::stageImageUrl();
            $invitationStageFrameImage = InvitationAssets::stageFrameImageUrl();
            $invitationCoupleImage = InvitationAssets::coupleImageUrl();
            $invitationStyles = InvitationAssets::styleUrls();
        @endphp

        <meta charset="utf-8">
        <meta http-equiv="content-language" content="{{ $documentLanguage }}">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="color-scheme" content="light only">
        <meta name="supported-color-schemes" content="light">
        <meta name="theme-color" content="{{ $isPublicInvitation ? '#fff9ed' : '#ffffff' }}">

        {{-- Force light mode across all devices and prevent OS/browser dark mode overrides --}}
        <script>
            (function() {
                document.documentElement.classList.remove('dark');
                document.documentElement.style.colorScheme = 'light';
            })();
        </script>

        {{-- Inline style to lock light color-scheme and prevent dark background flash --}}
        <style>
            :root, html, body {
                color-scheme: light;
                color-scheme: only light;
            }

            html {
                background-color: #ffffff;
                background-color: oklch(1 0 0);
            }
        </style>

        <style>
            #app-load-error[hidden] { display: none; }
            #app-load-error { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 48px 20px; background: #fff9ed; color: #442d34; font-family: 'Instrument Sans', ui-sans-serif, system-ui, sans-serif; box-sizing: border-box; }
            #app-load-error *, #app-load-error *::before, #app-load-error *::after { box-sizing: border-box; }
            #app-load-error > div { width: 100%; max-width: 448px; padding: 40px 28px; border: 1px solid #e6c8cf; border-radius: 16px; background: #fffdf5; box-shadow: 0 18px 50px rgba(83, 43, 28, .07); }
            #app-load-error .error-rule { width: 48px; height: 4px; margin-bottom: 32px; border-radius: 99px; background: #8e2948; }
            #app-load-error .error-eyebrow { margin: 0; color: #8e2948; font-size: 12px; font-weight: 600; letter-spacing: .25em; text-transform: uppercase; }
            #app-load-error h1 { margin: 20px 0 0; font-family: ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif; font-size: 24px; font-weight: 600; line-height: 1.25; }
            #app-load-error .error-description { margin: 12px 0 0; color: #786269; font-size: 14px; line-height: 28px; }
            #app-load-error a { display: inline-flex; min-height: 44px; align-items: center; margin-top: 20px; color: #8e2948; font-size: 14px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
            #app-load-error a:focus-visible { outline: 2px solid #8e2948; outline-offset: 3px; }
            @media (min-width: 640px) {
                #app-load-error > div { padding-right: 40px; padding-left: 40px; }
            }
        </style>

        @if ($isPublicInvitation)
            <link rel="preload" as="image" href="{{ $invitationStageImage }}" fetchpriority="high">
            <link rel="preload" as="image" href="{{ $invitationStageFrameImage }}" fetchpriority="high">
            <link rel="preload" as="image" href="{{ $invitationCoupleImage }}" fetchpriority="high">
            <link rel="stylesheet" href="{{ $invitationStyles['style'] }}" data-inertia="invitation-style">
            <link rel="stylesheet" href="{{ $invitationStyles['compat'] }}" data-inertia="invitation-compat">
            <style>
                html, body {
                    background-color: #fff9ed;
                    color-scheme: light;
                    color-scheme: only light;
                }

                #invitation-boot-loader {
                    position: fixed;
                    z-index: 10000;
                    top: 0;
                    right: 0;
                    bottom: 0;
                    left: 0;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #fff9ed;
                    color: #8e2948;
                    opacity: 1;
                    transition: opacity 250ms ease, visibility 250ms ease;
                }

                #invitation-boot-loader.is-hiding {
                    visibility: hidden;
                    pointer-events: none;
                    opacity: 0;
                }

                .invitation-boot-loader__content {
                    text-align: center;
                    opacity: 1;
                }

                .invitation-boot-loader__spinner {
                    width: 38px;
                    height: 38px;
                    margin: 0 auto 14px;
                    border: 2px solid #e6c8cf;
                    border-top-color: #8e2948;
                    border-radius: 50%;
                    animation: invitation-loader-spin 800ms linear infinite;
                }

                .invitation-boot-loader__label {
                    margin: 0;
                    font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                    font-size: 12px;
                    letter-spacing: 0.18em;
                    text-transform: uppercase;
                }

                @keyframes invitation-loader-spin {
                    to {
                        transform: rotate(360deg);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    #invitation-boot-loader {
                        transition: none;
                    }

                    .invitation-boot-loader__content {
                        opacity: 1;
                        animation: none;
                    }

                    .invitation-boot-loader__spinner {
                        animation: none;
                    }
                }
            </style>

            <script>
                window.setTimeout(function() {
                    var loader = document.getElementById('invitation-boot-loader');

                    if (!loader) {
                        return;
                    }

                    loader.classList.add('is-hiding');

                    window.setTimeout(function() {
                        if (loader.parentNode) {
                            loader.parentNode.removeChild(loader);
                        }
                    }, 300);
                }, 25000);
            </script>
        @endif

        <link rel="icon" type="image/jpeg" href="{{ InvitationAssets::faviconUrl() }}">
        <link rel="apple-touch-icon" href="{{ $invitationCoverImage }}">

        {{-- Open Graph Meta Tags untuk WhatsApp/Facebook --}}
        <meta property="og:title" content="Undangan Pernikahan Dotul & Rama" />
        <meta property="og:description" content="{{ is_string($invitationGuestName) ? "Kepada Yth. {$invitationGuestName}, kami mengundang Anda untuk menghadiri pernikahan Dotul & Rama." : 'Tanpa mengurangi rasa hormat, kami mengundang Anda untuk menghadiri pernikahan Dotul & Rama.' }}" />
        <meta property="og:image" content="{{ $invitationShareImage }}" />
        <meta property="og:image:secure_url" content="{{ $invitationShareImage }}" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1024" />
        <meta property="og:image:height" content="1536" />
        <meta property="og:image:alt" content="Ilustrasi undangan pernikahan Dotul dan Rama" />
        <meta property="og:url" content="{{ url()->full() }}" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="{{ $invitationShareImage }}" />

        @fonts

        @viteReactRefresh
        @if ($isPublicInvitation)
            @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @else
            @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @endif
        <x-inertia::head>
            <title>Dotul & Rama</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        @if ($isPublicInvitation)
            <div id="invitation-boot-loader" role="status" aria-live="polite">
                <div class="invitation-boot-loader__content">
                    <div class="invitation-boot-loader__spinner" aria-hidden="true"></div>
                    <p class="invitation-boot-loader__label">Menyiapkan undangan</p>
                </div>
            </div>
        @endif

        <x-inertia::app />

        <div id="app-load-error" hidden role="alert">
            <div>
                <div class="error-rule" aria-hidden="true"></div>
                <p class="error-eyebrow">Undangan pernikahan</p>
                <h1>Halaman tidak dapat dimuat</h1>
                <p class="error-description">Coba muat ulang halaman. Jika masih gagal, hubungi pengelola undangan.</p>
                <a href="">Muat ulang</a>
            </div>
        </div>
        <script>
            document.addEventListener('DOMContentLoaded', function () {
                var app = document.getElementById('app');
                var error = document.getElementById('app-load-error');

                if (!app || !error) {
                    return;
                }

                window.setTimeout(function () {
                    if (!app.firstElementChild) {
                        var loader = document.getElementById('invitation-boot-loader');

                        if (loader && loader.parentNode) {
                            loader.parentNode.removeChild(loader);
                        }

                        error.hidden = false;
                    }
                }, 10000);

                if (typeof MutationObserver === 'function') {
                    var observer = new MutationObserver(function () {
                        if (app.firstElementChild) {
                            error.hidden = true;
                            observer.disconnect();
                        }
                    });

                    observer.observe(app, { childList: true });
                }
            });
        </script>
    </body>
</html>
