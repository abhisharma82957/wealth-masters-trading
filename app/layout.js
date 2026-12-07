import './style.css';
import Link from 'next/link';

export const metadata = {
    title: 'Wealth Masters Trading | Concept Website',
    description: 'Illustrative investment website concept',
    robots: { index: false, follow: false },
    icons: {
        icon: '/favicon.png',
        shortcut: '/favicon.png',
        apple: '/favicon.png'
    }
};

const links = [
    ['Home', '/'],
    ['Conditions', '/conditions'],
    ['Returns', '/returns'],
    ['Contact Us', '/contact']
];

const brandTitleStyle = {
    display: 'inline-flex',
    alignItems: 'baseline',
    gap: '0.35rem',
    flexWrap: 'wrap'
};

export default function Layout({ children }) {
    return (
        <html lang="en-GB">
            <body>
                <header>
                    <Link href="/" className="brand">
                        <img src="/logo.png" alt="Wealth Masters Trading" />
                        <span>
                            <span style={brandTitleStyle}>
                                WEALTH
                                <b>MASTERS</b>
                            </span>
                            <small>TRADING</small>
                        </span>
                    </Link>
                    <nav>
                        {links.map(([n, p]) => (
                            <Link key={p} href={p}>
                                {n}
                            </Link>
                        ))}
                    </nav>
                </header>

                <main>{children}</main>

                <footer
                    style={{
                        display: 'block',
                        width: '100%',
                        padding: '2.25rem 2.5rem 1.25rem',
                        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                        boxSizing: 'border-box'
                    }}
                >
                    <div
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                            gap: '2rem',
                            alignItems: 'start',
                            maxWidth: '1200px',
                            margin: '0 auto'
                        }}
                    >
                        {/* Column 1: Brand */}
                        <div style={{ display: 'block' }}>
                            <Link href="/" className="brand">
                                <img src="/logo.png" alt="Wealth Masters Trading" />
                                <span>
                                    <span style={brandTitleStyle}>
                                        WEALTH
                                        <b>MASTERS</b>
                                    </span>
                                    <small>TRADING</small>
                                </span>
                            </Link>
                            <p style={{ margin: '0.65rem 0 0', fontSize: '0.85rem', lineHeight: 1.5, opacity: 0.82 }}>
                                Built for clarity, clear schedules, and direct communication before any commitment is made.
                            </p>
                        </div>

                        {/* Column 2: Pages */}
                        <div style={{ display: 'block' }}>
                            <h3 style={{ margin: '0 0 0.65rem', fontSize: '0.95rem' }}>Pages</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem' }}>
                                {links.map(([n, p]) => (
                                    <Link key={p} href={p} style={{ display: 'inline-block', padding: 0, margin: 0 }}>
                                        {n}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Column 3: Investor Desk */}
                        <div style={{ display: 'block' }}>
                            <h3 style={{ margin: '0 0 0.65rem', fontSize: '0.95rem' }}>Investor Desk</h3>
                            <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: 1.5, opacity: 0.82 }}>
                                Have questions on schedules or contract terms? Connect directly with our support team.
                            </p>
                            <Link
                                href="/contact"
                                style={{ display: 'inline-block', marginTop: '0.65rem', fontSize: '0.85rem', fontWeight: 600 }}
                            >
                                Contact Support →
                            </Link>
                        </div>

                        {/* Column 4: Office Address */}
<div style={{ display: 'block' }}>
    <h3 style={{ margin: '0 0 0.65rem', fontSize: '0.95rem' }}>Office Address</h3>
    <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55 }}>
        84C Birmingham Street, Oldbury, B69 4EB, United Kingdom
    </p>
</div>
                    </div>

                    <div
                        style={{
                            maxWidth: '1200px',
                            margin: '1.5rem auto 0',
                            paddingTop: '0.9rem',
                            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '0.5rem',
                            fontSize: '0.8rem',
                            opacity: 0.72
                        }}
                    >
                        <small>© 2026 Wealth Masters Trading · All rights reserved</small>
                        <small>Transparent terms · Dedicated support</small>
                    </div>
                </footer>
            </body>
        </html>
    );
}