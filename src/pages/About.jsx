import React from 'react';
import './About.css';

const About = () => {
    const team = [
        { name: 'Rohan Mehta', role: 'CEO & Co-Founder', emoji: '👨‍💼', desc: '15+ years in automotive industry' },
        { name: 'Priya Iyer', role: 'CTO', emoji: '👩‍💻', desc: 'Ex-Google, AI & Tech Lead' },
        { name: 'Vikram Nair', role: 'Head of Sales', emoji: '👨‍🤝‍👨', desc: '2,000+ car deals closed' },
        { name: 'Ananya Shah', role: 'Head of Design', emoji: '👩‍🎨', desc: 'Award-winning UX designer' },
    ];

    return (
        <div className="page-wrapper about-page">
            <div className="container">
                {/* Hero */}
                <div className="about-hero">
                    <div className="section-tag" style={{ display: 'inline-flex' }}>🏆 About Us</div>
                    <h1 className="about-hero__title">India's Most <span className="text-accent">Trusted</span> Car Platform</h1>
                    <p className="about-hero__subtitle">
                        AutoElite was founded in 2018 with a mission to make car buying and selling transparent, fair, and delightful for every Indian family.
                    </p>
                    <div className="about-stats">
                        {[
                            { val: '2018', label: 'Founded' },
                            { val: '25,000+', label: 'Cars Listed' },
                            { val: '1M+', label: 'Happy Users' },
                            { val: '₹200Cr+', label: 'Transactions Facilitated' },
                        ].map(s => (
                            <div key={s.label} className="about-stat">
                                <div className="about-stat__val">{s.val}</div>
                                <div className="about-stat__label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mission */}
                <div className="mission-section">
                    <div className="mission-card">
                        <div className="mission-card__icon">🎯</div>
                        <h3>Our Mission</h3>
                        <p>To make car ownership accessible to every Indian citizen by providing a fair, transparent, and intelligent marketplace that empowers both buyers and sellers.</p>
                    </div>
                    <div className="mission-card">
                        <div className="mission-card__icon">👁️</div>
                        <h3>Our Vision</h3>
                        <p>To become the most trusted automotive ecosystem in South Asia, connecting millions of car enthusiasts with the vehicles of their dreams.</p>
                    </div>
                    <div className="mission-card">
                        <div className="mission-card__icon">💎</div>
                        <h3>Our Values</h3>
                        <p>Transparency, trust, and technology. We believe every car transaction should be honest, data-driven, and backed by world-class customer support.</p>
                    </div>
                </div>

                {/* Team */}
                <div className="team-section">
                    <div className="section-header text-center">
                        <div className="section-tag">👥 Our Team</div>
                        <h2 className="section-title">Meet the <span>Leaders</span></h2>
                    </div>
                    <div className="team-grid">
                        {team.map(m => (
                            <div key={m.name} className="team-card">
                                <div className="team-card__avatar">{m.emoji}</div>
                                <h3 className="team-card__name">{m.name}</h3>
                                <div className="team-card__role">{m.role}</div>
                                <p className="team-card__desc">{m.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Timeline */}
                <div className="timeline-section">
                    <div className="section-header text-center">
                        <div className="section-tag">📖 Our Story</div>
                        <h2 className="section-title">Our <span>Journey</span></h2>
                    </div>
                    <div className="timeline">
                        {[
                            { year: '2018', event: 'AutoElite founded in Bangalore with 100 listings' },
                            { year: '2019', event: 'Expanded to 10 major cities, 5,000 cars listed' },
                            { year: '2021', event: 'Launched AI-powered price estimation tool' },
                            { year: '2022', event: 'Crossed 1 Million registered users milestone' },
                            { year: '2023', event: 'Introduced EV-dedicated marketplace section' },
                            { year: '2024', event: 'Launched mobile app with AR car visualization' },
                        ].map((item, i) => (
                            <div key={item.year} className={`timeline-item ${i % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right'}`}>
                                <div className="timeline-item__dot"></div>
                                <div className="timeline-item__card">
                                    <div className="timeline-item__year">{item.year}</div>
                                    <div className="timeline-item__event">{item.event}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
