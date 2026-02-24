import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

    const handleSubmit = e => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="page-wrapper contact-page">
            <div className="container">
                <div className="contact-header text-center">
                    <div className="section-tag">📞 Get In Touch</div>
                    <h1 className="section-title">Contact <span>Us</span></h1>
                    <p className="section-subtitle">Our car experts are here to help. Reach out anytime.</p>
                </div>

                <div className="contact-layout">
                    {/* Info Cards */}
                    <div className="contact-info">
                        {[
                            { icon: '📞', title: 'Phone', lines: ['1800-123-4567 (Toll Free)', '+91-80-4567-8901'], sub: 'Mon–Sat: 9AM–8PM' },
                            { icon: '📧', title: 'Email', lines: ['support@autoelite.in', 'dealers@autoelite.in'], sub: 'Reply within 24 hours' },
                            { icon: '📍', title: 'Head Office', lines: ['AutoElite HQ, 6th Floor', 'Prestige Tech Park, Bangalore'], sub: 'Karnataka 560103' },
                            { icon: '💬', title: 'Live Chat', lines: ['Available inside the app', '24×7 AI + Human Support'], sub: 'Average wait: 2 mins' },
                        ].map(info => (
                            <div key={info.title} className="contact-info-card">
                                <div className="contact-info-card__icon">{info.icon}</div>
                                <div>
                                    <h4 className="contact-info-card__title">{info.title}</h4>
                                    {info.lines.map(l => <p key={l} className="contact-info-card__line">{l}</p>)}
                                    <p className="contact-info-card__sub">{info.sub}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Form */}
                    <div className="contact-form-wrap">
                        {submitted ? (
                            <div className="contact-success">
                                <div className="contact-success__icon">✅</div>
                                <h3>Message Sent!</h3>
                                <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                                <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}>
                                    Send Another
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="contact-form">
                                <h3 className="contact-form__title">Send us a Message</h3>
                                <div className="contact-form__grid">
                                    <div className="sell-form__field">
                                        <label>Full Name *</label>
                                        <input name="name" value={form.name} onChange={handleChange} className="form-input" placeholder="Your name" required />
                                    </div>
                                    <div className="sell-form__field">
                                        <label>Email *</label>
                                        <input name="email" type="email" value={form.email} onChange={handleChange} className="form-input" placeholder="your@email.com" required />
                                    </div>
                                    <div className="sell-form__field">
                                        <label>Phone</label>
                                        <input name="phone" type="tel" value={form.phone} onChange={handleChange} className="form-input" placeholder="+91 XXXXX XXXXX" />
                                    </div>
                                    <div className="sell-form__field">
                                        <label>Subject *</label>
                                        <select name="subject" value={form.subject} onChange={handleChange} className="form-input" required>
                                            <option value="">Select subject</option>
                                            {['Buying a Car', 'Selling a Car', 'Technical Support', 'Dealer Partnership', 'Other'].map(s => <option key={s}>{s}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="sell-form__field" style={{ marginTop: 8 }}>
                                    <label>Message *</label>
                                    <textarea name="message" value={form.message} onChange={handleChange} className="form-input" rows={5} placeholder="How can we help you?" required />
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ marginTop: 16, width: '100%' }}>
                                    📨 Send Message
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
