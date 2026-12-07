
'use client';

import { useState } from 'react';

export default function Contact() {
    const [done, setDone] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fieldBoxStyle = {
        display: 'block',
        width: '100%',
        minWidth: 0,
        height: '46px',
        lineHeight: '1.2',
        marginTop: '0.45rem',
        padding: '0 0.9rem',
        borderRadius: '8px',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        background: 'rgba(255, 255, 255, 0.03)',
        color: 'inherit',
        fontSize: '0.95rem',
        boxSizing: 'border-box'
    };

    const optionStyle = {
        backgroundColor: '#0c1622',
        color: '#ffffff'
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setDone(false);
        setError('');

        try {
            const formData = new FormData(e.currentTarget);
    


            const response = await fetch('/api/investor-enquiry', {
                method: 'POST',
                body: formData,
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || 'Submission failed.');
            }

            setDone(true);
             const message = `Hello, I have successfully submitted an Investor Enquiry.

Name: ${formData.get('name')}
Email: ${formData.get('email')}
Mobile: ${formData.get('countryCode')} ${formData.get('mobile')}
Proposed Investment: ${formData.get('proposedAmount')} USDT

Please contact me regarding my enquiry.`;

        const whatsappUrl = `https://wa.me/447984140168?text=${encodeURIComponent(message)}`;

window.location.href = whatsappUrl;
        } catch (err) {
            setError(
                err.message || 'Something went wrong. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section style={{ paddingTop: '2.5rem' }}>
            <span className="eyebrow">
                INVESTOR ENQUIRY & KYC
            </span>

            <h1>INVESTOR ENQUIRY</h1>

            <form onSubmit={handleSubmit}>
                <div className="grid two">

                    <label style={{ minWidth: 0 }}>
                        Full Name *
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            required
                        />
                    </label>

                    <label style={{ minWidth: 0 }}>
                        Father's Name *
                        <input
                            type="text"
                            name="fatherName"
                            placeholder="Enter your father's full name"
                            required
                        />
                    </label>

                    <label style={{ minWidth: 0 }}>
                        Date of Birth (DOB) *
                        <input
                            type="date"
                            name="dob"
                            required
                        />
                    </label>

                    <label style={{ minWidth: 0 }}>
                        Mobile Number *

                        <div style={{
                            display: 'flex',
                            gap: '0.5rem',
                            marginTop: '0.45rem',
                            alignItems: 'center'
                        }}>
                            <select
                                name="countryCode"
                                defaultValue="44"
                                aria-label="Country code"
                                style={{
                                    ...fieldBoxStyle,
                                    width: '125px',
                                    flexShrink: 0,
                                    marginTop: 0,
                                    padding: '0 0.65rem'
                                }}
                            >
                                <option value="44" style={optionStyle}>🇬🇧 +44 (UK)</option>
                                <option value="91" style={optionStyle}>🇮🇳 +91 (IN)</option>
                                <option value="1" style={optionStyle}>🇺🇸 +1 (US/CA)</option>
                                <option value="971" style={optionStyle}>🇦🇪 +971 (AE)</option>
                                <option value="966" style={optionStyle}>🇸🇦 +966 (SA)</option>
                                <option value="65" style={optionStyle}>🇸🇬 +65 (SG)</option>
                                <option value="61" style={optionStyle}>🇦🇺 +61 (AU)</option>
                                <option value="49" style={optionStyle}>🇩🇪 +49 (DE)</option>
                                <option value="33" style={optionStyle}>🇫🇷 +33 (FR)</option>
                                <option value="81" style={optionStyle}>🇯🇵 +81 (JP)</option>
                                <option value="82" style={optionStyle}>🇰🇷 +82 (KR)</option>
                            </select>

                            <input
                                type="tel"
                                name="mobile"
                                placeholder="Enter mobile number"
                                pattern="[0-9]{6,15}"
                                inputMode="tel"
                                required
                                style={{
                                    marginTop: 0,
                                    flex: 1,
                                    minWidth: 0
                                }}
                            />
                        </div>
                    </label>

                    <label style={{ minWidth: 0 }}>
                        Email ID *
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email address"
                            required
                        />
                    </label>

                    <label style={{ minWidth: 0 }}>
                        Country / City of Residence *
                        <input
                            type="text"
                            name="residence"
                            placeholder="e.g. United Kingdom / London"
                            required
                        />
                    </label>

                    <label style={{ minWidth: 0 }}>
                        Current Occupation *
                        <input
                            type="text"
                            name="occupation"
                            placeholder="e.g. Business, IT Professional, Trader"
                            required
                        />
                    </label>

                    <label style={{ minWidth: 0 }}>
                        Employment Status *

                        <select
                            name="employment"
                            required
                            defaultValue=""
                            style={fieldBoxStyle}
                        >
                            <option value="" disabled style={optionStyle}>
                                Select employment status
                            </option>
                            <option value="Salaried" style={optionStyle}>Salaried</option>
                            <option value="Self-Employed" style={optionStyle}>Self-Employed</option>
                            <option value="Business Owner" style={optionStyle}>Business Owner</option>
                            <option value="Student" style={optionStyle}>Student</option>
                            <option value="Retired" style={optionStyle}>Retired</option>
                            <option value="Other" style={optionStyle}>Other</option>
                        </select>
                    </label>

                    <label style={{ minWidth: 0 }}>
                        Annual Income *
                        <input
                            type="text"
                            name="annualIncome"
                            placeholder="Enter your annual income"
                            required
                        />
                    </label>

                    <label style={{ minWidth: 0 }}>
                        Proposed Amount for Investment (USDT) *
                        <input
                            type="number"
                            name="proposedAmount"
                            min="500"
                            step="0.01"
                            placeholder="Minimum 500 USDT"
                            required
                        />
                    </label>

                    {/* Optional Identity Document */}

                    <label style={{ minWidth: 0 }}>
                        PAN Card / National ID *

                        <input
                            type="file"
                            required
                            name="identityDocument"
                            accept=".pdf,.jpg,.jpeg,.png"
                            style={{
                                ...fieldBoxStyle,
                                height: 'auto',
                                padding: '0.7rem',
                                cursor: 'pointer'
                            }}
                        />

                        <small style={{
                            display: 'block',
                            marginTop: '0.35rem',
                            opacity: 0.7
                        }}>
                            Accepted formats: PDF, JPG, JPEG, PNG.
                            Maximum size: 5MB.
                        </small>
                    </label>

                </div>

                <label style={{
                    display: 'block',
                    marginTop: '1rem'
                }}>
                    Full Residential Address *

                    <textarea
                        name="address"
                        rows={3}
                        placeholder="House/Flat No., Street, City, State, PIN Code"
                        required
                        style={{
                            width: '100%',
                            marginTop: '0.4rem'
                        }}
                    />
                </label>

                <label style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    marginTop: '1rem'
                }}>
                    <input
                        type="checkbox"
                        name="consent"
                        required
                        style={{ marginTop: '4px' }}
                    />

                    <span>
                        I confirm that the details provided above are accurate
                        and consent to the secure processing and storage of
                        my information and optional identity document for
                        the purpose of reviewing my enquiry.
                    </span>
                </label>

                {/* Error Message */}

                {error && (
                    <p
                        role="alert"
                        style={{
                            color: '#ff5555',
                            marginTop: '1rem'
                        }}
                    >
                        {error}
                    </p>
                )}

                {/* Success Message */}

                {done && (
                    <p
                        role="status"
                        style={{
                            color: '#22c55e',
                            marginTop: '1rem'
                        }}
                    >
                        Thank you! Your investment enquiry has been
                        submitted successfully. Our team will review
                        your details and connect with you shortly.
                    </p>
                )}

                <button
                    type="submit"
                    className="btn"
                    disabled={loading}
                    style={{
                        marginTop: '1rem',
                        opacity: loading ? 0.6 : 1,
                        cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                >
                    {loading ? 'Submitting...' : 'Submit Enquiry →'}
                </button>

            </form>

            <aside>
                All transactions and payouts are processed strictly
                in USDT (minimum 500 USDT for at least one year).
                Please ensure your identity and contact details
                match your official records.
            </aside>
        </section>
    );
}
