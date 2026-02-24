import React, { useState, useMemo } from 'react';
import './EMICalculator.css';

const EMICalculator = ({ defaultAmount = 800000 }) => {
    const [loanAmount, setLoanAmount] = useState(Math.min(defaultAmount, 5000000));
    const [interestRate, setInterestRate] = useState(9.5);
    const [tenure, setTenure] = useState(60);
    const [downPayment, setDownPayment] = useState(20);

    const loanNeeded = useMemo(() => loanAmount * (1 - downPayment / 100), [loanAmount, downPayment]);

    const { emi, totalPayable, totalInterest } = useMemo(() => {
        const p = loanNeeded;
        const r = interestRate / 1200;
        const n = tenure;
        if (p <= 0 || r === 0) return { emi: 0, totalPayable: 0, totalInterest: 0 };
        const emi = p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
        const totalPayable = emi * n + loanAmount * (downPayment / 100);
        const totalInterest = totalPayable - loanAmount;
        return { emi: Math.round(emi), totalPayable: Math.round(totalPayable), totalInterest: Math.round(totalInterest) };
    }, [loanNeeded, interestRate, tenure]);

    const fmt = v => `₹${v.toLocaleString('en-IN')}`;

    const principalPct = Math.round((loanNeeded / totalPayable) * 100) || 0;
    const interestPct = 100 - principalPct;

    return (
        <div className="emi-calc card">
            <div className="emi-calc__header">
                <h3 className="emi-calc__title">🏦 EMI Calculator</h3>
                <div className="emi-calc__emi-display">
                    <div className="emi-calc__emi-val">{fmt(emi)}<span>/mo</span></div>
                    <div className="emi-calc__emi-label">Estimated Monthly EMI</div>
                </div>
            </div>

            <div className="emi-calc__body">
                {/* Sliders */}
                <div className="emi-slider-group">
                    <div className="emi-slider-group__header">
                        <label>Car Price</label>
                        <span className="emi-slider-group__val">{fmt(loanAmount)}</span>
                    </div>
                    <input
                        type="range"
                        min={200000} max={10000000} step={50000}
                        value={loanAmount}
                        onChange={e => setLoanAmount(+e.target.value)}
                        className="emi-slider"
                        style={{ '--pct': `${((loanAmount - 200000) / 9800000) * 100}%` }}
                    />
                    <div className="emi-slider-group__range"><span>₹2L</span><span>₹1Cr</span></div>
                </div>

                <div className="emi-slider-group">
                    <div className="emi-slider-group__header">
                        <label>Down Payment</label>
                        <span className="emi-slider-group__val">{downPayment}% ({fmt(loanAmount * downPayment / 100)})</span>
                    </div>
                    <input
                        type="range" min={0} max={50} step={5}
                        value={downPayment}
                        onChange={e => setDownPayment(+e.target.value)}
                        className="emi-slider"
                        style={{ '--pct': `${(downPayment / 50) * 100}%` }}
                    />
                    <div className="emi-slider-group__range"><span>0%</span><span>50%</span></div>
                </div>

                <div className="emi-slider-group">
                    <div className="emi-slider-group__header">
                        <label>Interest Rate</label>
                        <span className="emi-slider-group__val">{interestRate}% p.a.</span>
                    </div>
                    <input
                        type="range" min={6} max={18} step={0.5}
                        value={interestRate}
                        onChange={e => setInterestRate(+e.target.value)}
                        className="emi-slider"
                        style={{ '--pct': `${((interestRate - 6) / 12) * 100}%` }}
                    />
                    <div className="emi-slider-group__range"><span>6%</span><span>18%</span></div>
                </div>

                <div className="emi-slider-group">
                    <div className="emi-slider-group__header">
                        <label>Loan Tenure</label>
                        <span className="emi-slider-group__val">{tenure} months ({Math.round(tenure / 12)} years)</span>
                    </div>
                    <input
                        type="range" min={12} max={84} step={12}
                        value={tenure}
                        onChange={e => setTenure(+e.target.value)}
                        className="emi-slider"
                        style={{ '--pct': `${((tenure - 12) / 72) * 100}%` }}
                    />
                    <div className="emi-slider-group__range"><span>1 yr</span><span>7 yrs</span></div>
                </div>

                {/* Breakdown */}
                <div className="emi-breakdown">
                    <div className="emi-breakdown__row">
                        <span>Loan Amount</span>
                        <span className="emi-breakdown__val">{fmt(Math.round(loanNeeded))}</span>
                    </div>
                    <div className="emi-breakdown__row">
                        <span>Total Interest</span>
                        <span className="emi-breakdown__val emi-breakdown__val--interest">{fmt(totalInterest)}</span>
                    </div>
                    <div className="emi-breakdown__row emi-breakdown__row--total">
                        <span>Total Payable</span>
                        <span className="emi-breakdown__val">{fmt(totalPayable)}</span>
                    </div>
                </div>

                {/* Gauge bar */}
                <div className="emi-gauge">
                    <div className="emi-gauge__bar">
                        <div className="emi-gauge__principal" style={{ width: `${principalPct}%` }}></div>
                        <div className="emi-gauge__interest" style={{ width: `${interestPct}%` }}></div>
                    </div>
                    <div className="emi-gauge__legend">
                        <span className="emi-gauge__legend-item emi-gauge__legend-item--principal">● Principal {principalPct}%</span>
                        <span className="emi-gauge__legend-item emi-gauge__legend-item--interest">● Interest {interestPct}%</span>
                    </div>
                </div>

                <a href="tel:1800-123-4567" className="btn btn-primary" style={{ width: '100%', textAlign: 'center', display: 'block' }}>
                    🏦 Apply for Car Loan
                </a>
            </div>
        </div>
    );
};

export default EMICalculator;
