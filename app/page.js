import Link from 'next/link';

export default function Home() {
    const features = [
        ['01', '500 USDT ENTRY THRESHOLD', 'Begin participation with a minimum allocation of 500 USDT.'],
        ['02', 'DAILY RETURN', 'Structured 1% daily return calculation across active contract days.'],
        ['03', 'MONTHLY RETURN MILESTONE', '20% monthly return benchmark tracked on a consistent cycle.'],
        ['04', 'ANNUAL 240% HORIZON', 'Cumulative 240% yearly return over the full one year term.'],
        ['05', 'TRANSACTION MODE USDT ONLY', 'Deposits and return payouts are processed strictly in USDT.'],
        ['06', 'CAPITAL PROTECTION', 'Your Capital Protection is Guaranteed.']
    ];

    const plans = [
        {
            title: 'Conservative',
            badge: 'LOW RISK',
            points: ['Starts at 500 USDT', 'Steady daily tracking', 'One year horizon', 'Returns paid in USDT']
        },
        {
            title: 'Balanced',
            badge: 'MEDIUM RISK',
            points: ['500 USDT minimum entry', 'Aligned with 20% monthly pace', 'Full one year schedule', 'Principal not returned']
        },
        {
            title: 'Aggressive',
            badge: 'HIGH RISK',
            points: ['500 USDT allocation floor', 'Built around 240% yearly target', 'One year contract lock', 'Payouts limited to returns']
        },
        {
            title: 'Custom Plan',
            badge: 'TAILORED FOR YOU',
            points: ['Above 500 USDT allocations', 'Custom pacing & review', 'One year agreement basis', 'USDT only settlement']
        }
    ];

    const processSteps = [
        'Verify 500 USDT entry',
        'Send payment in USDT',
        'Start one year contract',
        'Track 1% daily & 20% monthly',
        'Complete 240% yearly cycle',
        'Collect returns'
    ];

    const importantNotes = [
        'Every allocation starts at a minimum of 500 USDT and uses USDT exclusively.',
        'Return figures are set at 1% daily, 20% monthly, and 240% yearly over a one year contract.',
        'Under the return only model, payouts come from returns and you get 240% ROI while initial capital is not returned.',
        'Check the Conditions and Returns pages before committing any USDT.'
    ];

    return <>
        <section className="hero">
            <div>
                <span className="eyebrow">CAPITAL ALLOCATION & RETURNS</span>
                <h1>
                    Structured approach to do forex{' '}
                    <em className="accent-text">trading and earn heavy returns.</em>
                </h1>
                <p>Allocate capital for forex trading starting from minimum 500 USDT under a one year contract and receive scheduled returns from forex trading.</p>
                <Link className="btn" href="/conditions">Explore conditions →</Link>
            </div>
            <div className="chart">
                <span>Illustrative market movement</span>
                <div className="candles">
                    {[35, 55, 42, 70, 49, 80, 64, 44, 59, 38, 68, 86, 55, 76].map((h, i) => (
                        <i
                            key={i}
                            style={{
                                height: h + '%',
                                background: i % 3 === 2 ? '#dc6666' : '#49c79b',
                                animationDelay: i * 0.12 + 's'
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>

        <section>
            <span className="eyebrow">WHAT YOU GET?</span>
            <h2>CORE BENEFITS OF OUR MODEL</h2>
            <div className="grid">
                {features.map(([n, t, d]) => (
                    <article key={n}>
                        <em>{n}</em>
                        <h3>{t}</h3>
                        <p>{d}</p>
                    </article>
                ))}
            </div>
        </section>

        <section>
            <span className="eyebrow">ALLOCATION TIERS</span>
            <h2>OUR MANAGEMENT PLANS</h2>
            <div className="grid four">
                {plans.map((plan) => (
                    <article key={plan.title}>
                        <span className="badge">{plan.badge}</span>
                        <h3>{plan.title}</h3>
                        <ul>
                            {plan.points.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </section>

        <section>
            <span className="eyebrow">STEP-BY-STEP</span>
            <h2>OUR PROCESS</h2>
            <div className="grid">
                {processSteps.map((t, i) => (
                    <article key={t}>
                        <em>0{i + 1}</em>
                        <h3>{t}</h3>
                    </article>
                ))}
            </div>
        </section>

        <section>
            <span className="eyebrow">TRANSPARENCY & TERMS</span>
            <h2>IMPORTANT NOTES</h2>
            <div className="grid">
                {importantNotes.map((note, i) => (
                    <article key={i}>
                        <em>0{i + 1}</em>
                        <p>{note}</p>
                    </article>
                ))}
            </div>
        </section>
    </>;
}