import { Component, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export default class AppErrorBoundary extends Component<Props, State> {
    state: State = { hasError: false };

    static getDerivedStateFromError(): State {
        return { hasError: true };
    }

    render(): ReactNode {
        if (this.state.hasError) {
            return (
                <main
                    style={{
                        minHeight: '100vh',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '48px 20px',
                        background: '#fff9ed',
                        color: '#442d34',
                        fontFamily:
                            "'Instrument Sans', ui-sans-serif, system-ui, sans-serif",
                        boxSizing: 'border-box',
                    }}
                >
                    <section
                        style={{
                            width: '100%',
                            maxWidth: '448px',
                            padding: '40px 28px',
                            border: '1px solid #e6c8cf',
                            borderRadius: '16px',
                            background: '#fffdf5',
                            boxShadow: '0 18px 50px rgba(83, 43, 28, .07)',
                            boxSizing: 'border-box',
                        }}
                    >
                        <div
                            style={{
                                width: '48px',
                                height: '4px',
                                marginBottom: '32px',
                                borderRadius: '99px',
                                background: '#8e2948',
                            }}
                            aria-hidden="true"
                        />
                        <p
                            style={{
                                margin: 0,
                                color: '#8e2948',
                                fontSize: '12px',
                                fontWeight: 600,
                                letterSpacing: '0.25em',
                                textTransform: 'uppercase',
                            }}
                        >
                            Undangan pernikahan
                        </p>
                        <h1
                            style={{
                                margin: '20px 0 0',
                                fontFamily:
                                    "ui-serif, Georgia, Cambria, 'Times New Roman', Times, serif",
                                fontSize: '24px',
                                fontWeight: 600,
                                lineHeight: 1.25,
                            }}
                        >
                            Halaman tidak dapat ditampilkan
                        </h1>
                        <p
                            style={{
                                margin: '12px 0 0',
                                color: '#786269',
                                fontSize: '14px',
                                lineHeight: '28px',
                            }}
                        >
                            Coba muat ulang halaman. Jika masih gagal, hubungi
                            pengelola undangan.
                        </p>
                        <button
                            type="button"
                            style={{
                                marginTop: '20px',
                                minHeight: '44px',
                                border: 0,
                                padding: 0,
                                background: 'transparent',
                                color: '#8e2948',
                                fontSize: '14px',
                                fontWeight: 600,
                                textDecoration: 'underline',
                                textUnderlineOffset: '4px',
                                cursor: 'pointer',
                            }}
                            onClick={() => window.location.reload()}
                        >
                            Muat ulang
                        </button>
                    </section>
                </main>
            );
        }

        return this.props.children;
    }
}
