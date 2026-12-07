export default function Conditions() {
    const conditions = [
        [
            '01',
            'MINIMUM INVESTMENT (500 USDT)',
            'The minimum entry allocation is 500 USDT. Participants should confirm supported network details, transfer fees, and eligibility before proceeding.'
        ],
        [
            '02',
            'TRANSACTION MODE USDT ONLY',
            'All investments, deposits, and return payouts are processed exclusively in USDT. Other cryptocurrencies or fiat currencies are not accepted.'
        ],
        [
            '03',
            'RETURN ONLY PAYOUT STRUCTURE',
            'Under this model, only generated returns are distributed in USDT when eligible the original principal investment amount is not returned to the participant.'
        ],
        [
            '04',
            'ONE YEAR CONTRACT TERM',
            'The standard contract duration is one year (12 months) from the agreed start date, governing strategy execution, reporting intervals, and distribution terms.'
        ],
        [
            '05',
            'NO PRINCIPAL REPAYMENT & CAPITAL RISK',
            'Because the initial investment is not refunded at the end of the term, your original 500 USDT (or higher allocation) carries full exposure to market fluctuations and potential profit.'
        ],
    
            
        [
            '06',
            'ACCOUNT ACCESS, COSTS & COMPLIANCE',
            'All applicable fees, profit-sharing rules, wallet/network accuracy, and regional regulatory requirements must be reviewed and confirmed prior to participation.'
        ]
    ];

    return (
        <section>
            <span className="eyebrow">KEY TERMS & CONDITIONS</span>
            <h1>INVESTMENT CONDITIONS</h1>
            <p className="lead">
                Review the core terms carefully before participating including the 500 USDT minimum requirement, USDT only transactions, the one year contract duration, and the return only payout structure.
            </p>
            <div className="grid">
                {conditions.map(([num, title, desc]) => (
                    <article key={num}>
                        <em>{num}</em>
                        <h3>{title}</h3>
                        <p>{desc}</p>
                    </article>
                ))}
            </div>
          
        </section>
    );
}