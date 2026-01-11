'use client';

import { useState, useEffect } from 'react';
import { OPERATORS, PLANS } from '@/lib/data';

export default function RechargeFlow() {
    const [mobileNumber, setMobileNumber] = useState('');
    const [selectedOperator, setSelectedOperator] = useState<string | null>(null);
    const [step, setStep] = useState<'input' | 'plans' | 'payment' | 'success'>('input');
    const [selectedPlan, setSelectedPlan] = useState<typeof PLANS[0] | null>(null);
    const [loading, setLoading] = useState(false);

    // Auto-detect operator (Mock logic)
    useEffect(() => {
        if (mobileNumber.length >= 4) {
            // detailed mock logic can go here
            if (['6', '7'].includes(mobileNumber[0])) setSelectedOperator('jio');
            else if (['8', '9'].includes(mobileNumber[0])) setSelectedOperator('airtel');
        }
    }, [mobileNumber]);

    const handleProceedToPlans = () => {
        if (mobileNumber.length === 10 && selectedOperator) {
            setStep('plans');
            setLoading(true);
            setTimeout(() => setLoading(false), 800); // Fake loading effect
        }
    };

    const handleSelectPlan = (plan: typeof PLANS[0]) => {
        setSelectedPlan(plan);
        setStep('payment');
    };

    const handlePayment = async () => {
        setLoading(true);
        // Simulate API Call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setLoading(false);
        setStep('success');
    };

    const reset = () => {
        setMobileNumber('');
        setSelectedOperator(null);
        setStep('input');
        setSelectedPlan(null);
    };

    if (step === 'success') {
        return (
            <div className="glass-card animate-fade-in" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                <h2 className="title" style={{ fontSize: '2rem' }}>Recharge Successful!</h2>
                <p className="subtitle" style={{ color: '#fff' }}>
                    ₹{selectedPlan?.price} recharge for {mobileNumber} is pending confirmation.
                </p>
                <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '12px', marginBottom: '2rem' }}>
                    <p style={{ fontSize: '0.9rem', color: '#aaa' }}>Transaction ID</p>
                    <p style={{ fontFamily: 'monospace', fontSize: '1.2rem' }}>TXN_{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                </div>
                <button className="btn btn-primary" onClick={reset}>Recharge Another</button>
            </div>
        );
    }

    if (step === 'payment') {
        return (
            <div className="glass-card animate-fade-in">
                <button
                    onClick={() => setStep('plans')}
                    style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                    ← Back
                </button>
                <h2 className="title" style={{ fontSize: '1.8rem' }}>Payment</h2>
                <p className="subtitle">Secure Gateway</p>

                <div style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                        <span style={{ color: '#aaa' }}>Mobile</span>
                        <span style={{ fontWeight: 'bold' }}>{mobileNumber}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                        <span style={{ color: '#aaa' }}>Amount</span>
                        <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>₹{selectedPlan?.price}</span>
                    </div>
                </div>

                <button
                    className="btn btn-primary"
                    onClick={handlePayment}
                    disabled={loading}
                >
                    {loading ? 'Processing...' : `Pay ₹${selectedPlan?.price}`}
                </button>
            </div>
        );
    }

    if (step === 'plans') {
        return (
            <div className="glass-card animate-fade-in">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <button
                        onClick={() => setStep('input')}
                        style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', fontSize: '1.2rem' }}
                    >
                        ←
                    </button>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.9rem', color: '#aaa' }}>Recharging</div>
                        <div style={{ fontWeight: 'bold' }}>{mobileNumber}</div>
                    </div>
                </div>

                {loading ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: '#aaa' }}>Loading Plans...</div>
                ) : (
                    <div className="plans-container">
                        {PLANS.map((plan) => (
                            <div key={plan.id} className="plan-card" onClick={() => handleSelectPlan(plan)}>
                                <div className="plan-details">
                                    <div style={{ fontSize: '0.8rem', color: '#6366f1', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>{plan.type}</div>
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                                        <span className="plan-price">₹{plan.price}</span>
                                    </div>
                                    <div className="plan-data">{plan.data}</div>
                                    <div className="plan-validity">Validity: {plan.validity}</div>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem' }}>
                                    Select
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    // Step: Input
    return (
        <div className="glass-card animate-fade-in">
            <h1 className="title">Recharge</h1>
            <p className="subtitle">Enter details to proceed</p>

            <div className="input-group">
                <label className="input-label">Mobile Number</label>
                <input
                    type="tel"
                    className="input-field"
                    placeholder="Enter 10-digit number"
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                />
            </div>

            <div className="input-group">
                <label className="input-label">Select Operator</label>
                <div className="operator-grid">
                    {OPERATORS.map((op) => (
                        <div
                            key={op.id}
                            className={`operator-card ${selectedOperator === op.id ? 'selected' : ''}`}
                            onClick={() => setSelectedOperator(op.id)}
                        >
                            <div className="operator-icon" style={{ background: op.color, color: 'white' }}>
                                {op.name[0]}
                            </div>
                            <span className="operator-name">{op.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            <button
                className="btn btn-primary"
                disabled={mobileNumber.length !== 10 || !selectedOperator}
                onClick={handleProceedToPlans}
            >
                View Plans
            </button>
        </div>
    );
}
