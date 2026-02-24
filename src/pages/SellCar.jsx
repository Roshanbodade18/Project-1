import React, { useState } from 'react';
import './SellCar.css';

const STEPS = ['Car Details', 'Photos & Price', 'Contact Info', 'Review'];

const initialForm = {
    brand: '', model: '', year: '', fuelType: '', transmission: '', bodyType: '',
    kmsDriven: '', color: '', price: '', description: '', sellerName: '',
    sellerPhone: '', sellerEmail: '', sellerLocation: '', photos: []
};

const SellCar = () => {
    const [step, setStep] = useState(0);
    const [form, setForm] = useState(initialForm);
    const [submitted, setSubmitted] = useState(false);
    const [estimatedPrice, setEstimatedPrice] = useState(null);
    const [errors, setErrors] = useState({});

    const brands = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda', 'Kia', 'BMW', 'Mercedes-Benz', 'MG', 'Volkswagen', 'Skoda', 'Jeep', 'Renault', 'Other'];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const estimatePrice = () => {
        const basePrice = {
            'BMW': 4000000, 'Mercedes-Benz': 4500000, 'Toyota': 1500000, 'Honda': 1200000,
            'Hyundai': 1000000, 'Kia': 1200000, 'Tata': 900000, 'Mahindra': 1100000,
            'Maruti Suzuki': 700000, 'MG': 1300000
        }[form.brand] || 800000;

        const yearFactor = Math.max(0.5, 1 - (2024 - parseInt(form.year || 2022)) * 0.12);
        const kmFactor = Math.max(0.6, 1 - (parseInt(form.kmsDriven || 0) / 200000) * 0.3);
        const fuelMultiplier = form.fuelType === 'Electric' ? 1.15 : form.fuelType === 'Diesel' ? 1.08 : 1;
        const est = Math.round(basePrice * yearFactor * kmFactor * fuelMultiplier / 10000) * 10000;
        setEstimatedPrice(est);
    };

    const validate = () => {
        const e = {};
        if (step === 0) {
            if (!form.brand) e.brand = 'Brand is required';
            if (!form.model) e.model = 'Model is required';
            if (!form.year) e.year = 'Year is required';
            if (!form.fuelType) e.fuelType = 'Fuel type is required';
            if (!form.kmsDriven) e.kmsDriven = 'KMs driven is required';
        }
        if (step === 1) {
            if (!form.price) e.price = 'Asking price is required';
        }
        if (step === 2) {
            if (!form.sellerName) e.sellerName = 'Name is required';
            if (!form.sellerPhone || form.sellerPhone.length < 10) e.sellerPhone = 'Valid phone is required';
            if (!form.sellerLocation) e.sellerLocation = 'Location is required';
        }
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const nextStep = () => {
        if (validate()) {
            if (step === 1) estimatePrice();
            setStep(s => Math.min(s + 1, STEPS.length - 1));
        }
    };

    const prevStep = () => setStep(s => Math.max(s - 1, 0));

    const handleSubmit = (e) => {
        e.preventDefault();
        if (step === STEPS.length - 2) nextStep();
        else { setSubmitted(true); }
    };

    const fmt = (v) => v >= 100000 ? `₹${(v / 100000).toFixed(1)} Lakh` : `₹${v?.toLocaleString('en-IN')}`;

    if (submitted) {
        return (
            <div className="page-wrapper sell-page">
                <div className="container">
                    <div className="sell-success">
                        <div className="sell-success__icon">🎉</div>
                        <h2 className="sell-success__title">Listing Submitted!</h2>
                        <p className="sell-success__text">Your car has been listed successfully. Our team will review and publish it within 24 hours.</p>
                        <div className="sell-success__id">Listing ID: #AE{Math.floor(Math.random() * 90000) + 10000}</div>
                        <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm(initialForm); setStep(0); }}>
                            List Another Car
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page-wrapper sell-page">
            <div className="container">
                <div className="sell-header">
                    <div className="section-tag">💰 Free Listing</div>
                    <h1 className="section-title">Sell Your <span>Car</span></h1>
                    <p className="section-subtitle">List your car for free and connect with 10,000+ verified buyers across India.</p>
                </div>

                {/* Progress */}
                <div className="sell-progress">
                    <div className="sell-progress__bar">
                        <div className="sell-progress__fill" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}></div>
                    </div>
                    <div className="sell-progress__steps">
                        {STEPS.map((s, i) => (
                            <div key={s} className={`sell-progress__step ${i <= step ? 'sell-progress__step--done' : ''} ${i === step ? 'sell-progress__step--active' : ''}`}>
                                <div className="sell-progress__step-num">{i < step ? '✓' : i + 1}</div>
                                <div className="sell-progress__step-label">{s}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="sell-form">
                    {/* Step 0: Car Details */}
                    {step === 0 && (
                        <div className="sell-form__section animate-fadeInUp">
                            <h3 className="sell-form__section-title">🚗 Car Details</h3>
                            <div className="sell-form__grid">
                                <div className="sell-form__field">
                                    <label>Brand *</label>
                                    <select name="brand" value={form.brand} onChange={handleChange} className="form-input">
                                        <option value="">Select Brand</option>
                                        {brands.map(b => <option key={b}>{b}</option>)}
                                    </select>
                                    {errors.brand && <span className="sell-form__error">{errors.brand}</span>}
                                </div>

                                <div className="sell-form__field">
                                    <label>Model *</label>
                                    <input name="model" value={form.model} onChange={handleChange} className="form-input" placeholder="e.g. Creta, Swift, Nexon" />
                                    {errors.model && <span className="sell-form__error">{errors.model}</span>}
                                </div>

                                <div className="sell-form__field">
                                    <label>Year *</label>
                                    <select name="year" value={form.year} onChange={handleChange} className="form-input">
                                        <option value="">Select Year</option>
                                        {Array.from({ length: 15 }, (_, i) => 2024 - i).map(y => <option key={y}>{y}</option>)}
                                    </select>
                                    {errors.year && <span className="sell-form__error">{errors.year}</span>}
                                </div>

                                <div className="sell-form__field">
                                    <label>Fuel Type *</label>
                                    <select name="fuelType" value={form.fuelType} onChange={handleChange} className="form-input">
                                        <option value="">Select Fuel Type</option>
                                        {['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'].map(f => <option key={f}>{f}</option>)}
                                    </select>
                                    {errors.fuelType && <span className="sell-form__error">{errors.fuelType}</span>}
                                </div>

                                <div className="sell-form__field">
                                    <label>Transmission</label>
                                    <select name="transmission" value={form.transmission} onChange={handleChange} className="form-input">
                                        <option value="">Select</option>
                                        <option>Manual</option>
                                        <option>Automatic</option>
                                    </select>
                                </div>

                                <div className="sell-form__field">
                                    <label>Body Type</label>
                                    <select name="bodyType" value={form.bodyType} onChange={handleChange} className="form-input">
                                        <option value="">Select</option>
                                        {['SUV', 'Sedan', 'Hatchback', 'MUV'].map(b => <option key={b}>{b}</option>)}
                                    </select>
                                </div>

                                <div className="sell-form__field">
                                    <label>KMs Driven *</label>
                                    <input name="kmsDriven" type="number" value={form.kmsDriven} onChange={handleChange} className="form-input" placeholder="e.g. 25000" />
                                    {errors.kmsDriven && <span className="sell-form__error">{errors.kmsDriven}</span>}
                                </div>

                                <div className="sell-form__field">
                                    <label>Color</label>
                                    <input name="color" value={form.color} onChange={handleChange} className="form-input" placeholder="e.g. White, Silver" />
                                </div>
                            </div>

                            <div className="sell-form__field" style={{ marginTop: 16 }}>
                                <label>Description</label>
                                <textarea name="description" value={form.description} onChange={handleChange} className="form-input" rows={4} placeholder="Describe your car's condition, service history, accessories..." />
                            </div>
                        </div>
                    )}

                    {/* Step 1: Photos & Price */}
                    {step === 1 && (
                        <div className="sell-form__section animate-fadeInUp">
                            <h3 className="sell-form__section-title">📸 Photos & Pricing</h3>

                            <div className="photo-upload">
                                <div className="photo-upload__area">
                                    <div className="photo-upload__icon">📷</div>
                                    <p className="photo-upload__text">Click to upload car photos</p>
                                    <p className="photo-upload__hint">JPG, PNG up to 10MB each (Max 10 photos)</p>
                                    <button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 12 }}>+ Add Photos</button>
                                </div>
                                <div className="photo-upload__tips">
                                    <p className="photo-upload__tip-title">📌 Photo Tips</p>
                                    {['Front view in daylight', 'Interior dashboard & seats', 'Boot space', 'Engine bay', 'All 4 tyres'].map(t => (
                                        <p key={t} className="photo-upload__tip">✓ {t}</p>
                                    ))}
                                </div>
                            </div>

                            <div className="sell-form__field" style={{ marginTop: 24 }}>
                                <label>Asking Price (₹) *</label>
                                <input name="price" type="number" value={form.price} onChange={handleChange} className="form-input" placeholder="e.g. 750000" />
                                {errors.price && <span className="sell-form__error">{errors.price}</span>}
                            </div>

                            {estimatedPrice && (
                                <div className="price-estimate">
                                    <div className="price-estimate__label">🤖 AutoElite Price Estimate</div>
                                    <div className="price-estimate__value">{fmt(estimatedPrice)}</div>
                                    <div className="price-estimate__note">Based on your car's specs and current market data</div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Step 2: Contact */}
                    {step === 2 && (
                        <div className="sell-form__section animate-fadeInUp">
                            <h3 className="sell-form__section-title">📞 Contact Information</h3>
                            <div className="sell-form__grid">
                                <div className="sell-form__field">
                                    <label>Your Name *</label>
                                    <input name="sellerName" value={form.sellerName} onChange={handleChange} className="form-input" placeholder="Full name" />
                                    {errors.sellerName && <span className="sell-form__error">{errors.sellerName}</span>}
                                </div>

                                <div className="sell-form__field">
                                    <label>Phone Number *</label>
                                    <input name="sellerPhone" type="tel" value={form.sellerPhone} onChange={handleChange} className="form-input" placeholder="+91 XXXXX XXXXX" />
                                    {errors.sellerPhone && <span className="sell-form__error">{errors.sellerPhone}</span>}
                                </div>

                                <div className="sell-form__field">
                                    <label>Email Address</label>
                                    <input name="sellerEmail" type="email" value={form.sellerEmail} onChange={handleChange} className="form-input" placeholder="your@email.com" />
                                </div>

                                <div className="sell-form__field">
                                    <label>City / Location *</label>
                                    <input name="sellerLocation" value={form.sellerLocation} onChange={handleChange} className="form-input" placeholder="e.g. Mumbai, Delhi" />
                                    {errors.sellerLocation && <span className="sell-form__error">{errors.sellerLocation}</span>}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Review */}
                    {step === 3 && (
                        <div className="sell-form__section animate-fadeInUp">
                            <h3 className="sell-form__section-title">✅ Review Your Listing</h3>
                            <div className="review-grid">
                                {[
                                    { label: 'Car', value: `${form.brand} ${form.model} (${form.year})` },
                                    { label: 'Fuel Type', value: form.fuelType },
                                    { label: 'Transmission', value: form.transmission || '—' },
                                    { label: 'KMs Driven', value: `${parseInt(form.kmsDriven || 0).toLocaleString('en-IN')} km` },
                                    { label: 'Asking Price', value: form.price ? fmt(parseInt(form.price)) : '—' },
                                    { label: 'Est. Market Value', value: estimatedPrice ? fmt(estimatedPrice) : 'Click Next to estimate' },
                                    { label: 'Seller', value: form.sellerName },
                                    { label: 'Phone', value: form.sellerPhone },
                                    { label: 'Location', value: form.sellerLocation },
                                ].map(item => (
                                    <div key={item.label} className="review-item">
                                        <span className="review-item__label">{item.label}</span>
                                        <span className="review-item__value">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="review-agree">
                                <label className="filter-check">
                                    <input type="checkbox" required />
                                    <span className="filter-check__box"></span>
                                    <span className="filter-check__label">
                                        I agree to AutoElite's <a href="#" style={{ color: 'var(--color-accent)' }}>Terms of Service</a> and confirm all details are accurate.
                                    </span>
                                </label>
                            </div>
                        </div>
                    )}

                    {/* Form navigation */}
                    <div className="sell-form__nav">
                        {step > 0 && (
                            <button type="button" className="btn btn-outline" onClick={prevStep}>← Back</button>
                        )}
                        {step < STEPS.length - 1 ? (
                            <button type="button" className="btn btn-primary" onClick={nextStep}>
                                {step === 0 ? 'Save & Continue' : 'Next Step'} →
                            </button>
                        ) : (
                            <button type="submit" className="btn btn-primary">
                                🚀 Submit Listing
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SellCar;
