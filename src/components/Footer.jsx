import React from 'react';
import { Link } from 'react-router-dom';
import { brands } from '../data/carsData';
import './Footer.css';

const Footer = () => {
    const year = new Date().getFullYear();
    const contacts = [
        { name: 'Vishal Jain', phone: '9868238075' },
        { name: 'Vineet Gupta', phone: '9868239639' },
        { name: 'Sarash Jain', phone: '9650033348' },
        { name: 'Aviral Gupta', phone: '8375858427' },
    ];

    return (
        <footer className="footer">
            {/* Top Footer */}
            <div className="footer__top">
                <div className="container footer__grid">
                    {/* Brand Column */}
                    <div className="footer__col footer__col--brand">
                        <div className="footer__logo">
                            <div className="footer__logo-icon">
                                <span className="logo-mm">MM</span>
                            </div>
                            <div>
                                <div className="footer__logo-name">MAX <span>MOTORS</span></div>
                                <div className="footer__logo-tagline">A Trusted Name · Est. 2002</div>
                            </div>
                        </div>
                        <p className="footer__brand-desc">
                            Delhi's most trusted car dealership since 2002. We offer new, used, and certified cars at the best prices with easy financing options.
                        </p>
                        <div className="footer__address">
                            <div className="footer__address-line">
                                <span>📍</span>
                                <div>G-9/10, Sikka Complex,<br />Preet Vihar, Delhi – 110092</div>
                            </div>
                            <div className="footer__address-line">
                                <span>⏰</span>
                                <div>Mon–Sat: 9:00 AM – 7:00 PM<br />Sunday: 10:00 AM – 5:00 PM</div>
                            </div>
                        </div>
                        <div className="footer__contacts">
                            {contacts.map(c => (
                                <a key={c.phone} href={`tel:${c.phone}`} className="footer__contact-item">
                                    <span className="footer__contact-name">{c.name}:</span>
                                    <span className="footer__contact-phone">{c.phone}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* All Cars */}
                    <div className="footer__col">
                        <h4 className="footer__col-title">Browse Cars</h4>
                        <ul className="footer__links">
                            {[
                                { label: 'New Cars', to: '/cars' },
                                { label: 'Used Cars', to: '/cars?type=used' },
                                { label: 'Electric Cars', to: '/cars?fuel=Electric' },
                                { label: 'Upcoming Cars', to: '/upcoming' },
                                { label: 'Compare Cars', to: '/compare' },
                                { label: 'Budget Cars (Under ₹5L)', to: '/cars?priceMax=500000' },
                                { label: 'Luxury Cars', to: '/cars?priceMax=99999999' },
                                { label: 'SUV Cars', to: '/cars?bodyType=SUV' },
                            ].map(l => (
                                <li key={l.to}><Link to={l.to} className="footer__link">{l.label}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Popular Brands */}
                    <div className="footer__col">
                        <h4 className="footer__col-title">Popular Brands</h4>
                        <ul className="footer__links">
                            {brands.slice(0, 9).map(b => (
                                <li key={b.name}>
                                    <Link to={`/cars?brand=${b.name}`} className="footer__link">
                                        {b.logo} {b.name} Cars
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Tools */}
                    <div className="footer__col">
                        <h4 className="footer__col-title">Quick Tools</h4>
                        <ul className="footer__links">
                            {[
                                { label: '🧮 EMI Calculator', to: '/cars' },
                                { label: '💸 Sell Your Car', to: '/sell' },
                                { label: '🏦 Car Loan', to: '/cars' },
                                { label: '🛡️ Car Insurance', to: '/cars' },
                                { label: '📋 RTO Guidelines', to: '/cars' },
                            ].map(l => (
                                <li key={l.label}><Link to={l.to} className="footer__link">{l.label}</Link></li>
                            ))}
                        </ul>
                        <h4 className="footer__col-title" style={{ marginTop: '1.5rem' }}>Company</h4>
                        <ul className="footer__links">
                            {[
                                { label: 'About Max Motors', to: '/about' },
                                { label: 'Contact Us', to: '/contact' },
                                { label: 'Privacy Policy', to: '/' },
                                { label: 'Terms & Conditions', to: '/' },
                            ].map(l => (
                                <li key={l.label}><Link to={l.to} className="footer__link">{l.label}</Link></li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="footer__divider" />

            {/* Bottom Bar */}
            <div className="footer__bottom">
                <div className="container footer__bottom-inner">
                    <p className="footer__copy">
                        © {year} <strong>Max Motors</strong>, Preet Vihar, Delhi. All Rights Reserved.
                    </p>
                    <div className="footer__badges">
                        <span className="footer__badge">🇮🇳 Made in India</span>
                        <span className="footer__badge">⭐ 4.9 Google Rated</span>
                        <span className="footer__badge">✅ Certified Dealer</span>
                    </div>
                    <div className="footer__social">
                        <a href="#" className="footer__social-btn" title="Facebook">📘</a>
                        <a href="#" className="footer__social-btn" title="Instagram">📸</a>
                        <a href="#" className="footer__social-btn" title="YouTube">📺</a>
                        <a href="#" className="footer__social-btn" title="WhatsApp">💬</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
