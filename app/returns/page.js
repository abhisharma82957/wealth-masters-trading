'use client';
import { useState } from 'react';

export default function Returns() {
    const [amount, setAmount] = useState(500);
    const a = Math.max(0, Number(amount) || 0);

    const dailyReturn = a * 0.01;
    const monthlyReturn = a * 0.20;
    const yearlyReturn = a * 2.40;

    const f = (n) => `${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT`;

    return (
        <section style={{ position: 'relative' }}>
            {/* Right-edge corner slanted note */}
            <div
                style={{
                    position: 'fixed',
                    top: '40%',
                    right: '0.90rem',
                    transform: 'translateY(-50%) rotate(-90deg)',
                    transformOrigin: 'right center',
                    userSelect: 'none',
                    fontStyle: 'italic',
                    fontSize: '0.75rem',
                    color: '#9aa5b1',
                    letterSpacing: '0.10em',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    zIndex: 10
                }}
            >
                *ROI subject to market conditions
            </div>

            <span className="eyebrow">RETURN STRUCTURE</span>
            <h1>RETURN ON INVESTMENT</h1>
            <p className="lead">
                Calculate your payouts in USDT across daily, monthly, and one year contract cycles. All transactions and return distributions are processed exclusively in USDT.
            </p>

            {/* Fixed Return Highlights */}
            <div className="grid">
                <article>
                    <em>DAILY</em>
                    <h3>1% Daily Return</h3>
                    <p>Consistent daily return credited on your active USDT allocation.</p>
                </article>
                <article>
                    <em>MONTHLY</em>
                    <h3>20% Monthly Return</h3>
                    <p>Accumulated monthly payout over standard 20 trading day cycles.</p>
                </article>
                <article>
                    <em>YEARLY (ONE YEAR TERM)</em>
                    <h3>240% Yearly Return</h3>
                    <p>Total scheduled return generated across the full one year contract.</p>
                </article>
            </div>

            {/* Interactive USDT Calculator */}
            <article>
                <label>
                    Investment amount (USDT — Minimum 500 USDT)
                    <input
                        type="number"
                        min="500"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </label>

                <div className="grid">
                    <article>
                        <p>DAILY RETURN (1%)</p>
                        <h2>{f(dailyReturn)}</h2>
                    </article>
                    <article>
                        <p>MONTHLY RETURN (20%)</p>
                        <h2>{f(monthlyReturn)}</h2>
                    </article>
                    <article>
                        <p>YEARLY RETURN (240%)</p>
                        <h2>{f(yearlyReturn)}</h2>
                    </article>
                </div>

                <div className="grid">
                    <article>
                        <p>PRINCIPAL RETURNED</p>
                        <h2>0.00 USDT</h2>
                    </article>
                    <article>
                        <p>TOTAL PAYOUT (ONE YEAR)</p>
                        <h2>{f(yearlyReturn)}</h2>
                    </article>
                    <article>
                        <p>NET PROFIT (AFTER PRINCIPAL)</p>
                        <h2>{f(yearlyReturn - a)}</h2>
                    </article>
                </div>
            </article>

            <aside>
                Note: Returns of 1% daily, 20% monthly, and 240% yearly are scheduled from minimum 500 USDT for at least one year. In accordance with our return only payout model, the initial investment amount is not refunded at the end of the contract.
            </aside>
        </section>
    );
}