import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useCompare } from '../context/CompareContext';
import { brands } from '../data/carsData';
import './Navbar.css';

const megaMenus = {
    'New Cars': {
        cols: [
            {
                title: 'By Budget',
                items: [
                    { label: 'Under ₹5 Lakh', to: '/cars?priceMax=500000' },
                    { label: '₹5L – ₹10L', to: '/cars?priceMax=1000000' },
                    { label: '₹10L – ₹20L', to: '/cars?priceMax=2000000' },
                    { label: '₹20L – ₹40L', to: '/cars?priceMax=4000000' },
                    { label: 'Luxury (₹40L+)', to: '/cars?priceMax=99999999' },
                ],
            },
            {
                title: 'By Body Type',
                items: [
                    { label: 'SUV', to: '/cars?bodyType=SUV' },
                    { label: 'Sedan', to: '/cars?bodyType=Sedan' },
                    { label: 'Hatchback', to: '/cars?bodyType=Hatchback' },
                    { label: 'MUV / MPV', to: '/cars?bodyType=MUV' },
                    { label: 'Coupe', to: '/cars?bodyType=Coupe' },
                ],
            },
            {
                title: 'By Fuel',
                items: [
                    { label: 'Petrol Cars', to: '/cars?fuel=Petrol' },
                    { label: 'Diesel Cars', to: '/cars?fuel=Diesel' },
                    { label: 'Hybrid Cars', to: '/cars?fuel=Hybrid' },
                    { label: 'CNG Cars', to: '/cars?fuel=CNG' },
                ],
            },
        ],
    },
    'Electric Cars': {
        cols: [
            {
                title: 'Top EV Brands',
                items: [
                    { label: 'Tata EV', to: '/cars?brand=Tata&fuel=Electric' },
                    { label: 'Kia EV', to: '/cars?brand=Kia&fuel=Electric' },
                    { label: 'MG EV', to: '/cars?brand=MG&fuel=Electric' },
                    { label: 'Hyundai EV', to: '/cars?brand=Hyundai&fuel=Electric' },
                ],
            },
            {
                title: 'By Range',
                items: [
                    { label: 'Under 300 km', to: '/cars?fuel=Electric' },
                    { label: '300 – 500 km', to: '/cars?fuel=Electric' },
                    { label: 'Above 500 km', to: '/cars?fuel=Electric' },
                ],
            },
        ],
    },
    'Used Cars': {
        cols: [
            {
                title: 'By Budget',
                items: [
                    { label: 'Under ₹3 Lakh', to: '/cars?type=used&priceMax=300000' },
                    { label: '₹3L – ₹7L', to: '/cars?type=used&priceMax=700000' },
                    { label: '₹7L – ₹15L', to: '/cars?type=used&priceMax=1500000' },
                    { label: 'Above ₹15L', to: '/cars?type=used' },
                ],
            },
            {
                title: 'Certified',
                items: [
                    { label: 'Max Motors Certified', to: '/cars?type=used' },
                    { label: 'Single Owner', to: '/cars?type=used' },
                    { label: 'Under 50,000 km', to: '/cars?type=used' },
                ],
            },
        ],
    },
    'Upcoming': {
        cols: [
            {
                title: 'Launching Soon',
                items: [
                    { label: 'Upcoming SUVs', to: '/upcoming?type=SUV' },
                    { label: 'Upcoming EVs', to: '/upcoming?type=Electric' },
                    { label: 'Upcoming Sedans', to: '/upcoming?type=Sedan' },
                    { label: 'Launch Alerts', to: '/upcoming' },
                ],
            },
        ],
    },
};

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const { compareList } = useCompare();
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeMega, setActiveMega] = useState(null);
    const [location, setLocation] = useState('Delhi');
    const megaRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (megaRef.current && !megaRef.current.contains(e.target)) {
                setActiveMega(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/cars?search=${encodeURIComponent(searchQuery.trim())}`);
            setMenuOpen(false);
            setSearchQuery('');
        }
    };

    const navItems = [
        { label: 'New Cars', mega: 'New Cars' },
        { label: 'Used Cars', mega: 'Used Cars', to: '/cars?type=used' },
        { label: 'Electric', mega: 'Electric Cars' },
        { label: 'Upcoming', mega: 'Upcoming', to: '/upcoming' },
        { label: 'Compare', to: '/compare' },
    ];

    const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata'];

    return (
        <>
            {/* Top Bar */}
            <div className="topbar">
                <div className="topbar__inner container">
                    <div className="topbar__left">
                        <span>📞 Vishal Jain: 9868238075</span>
                        <span className="topbar__divider">|</span>
                        <span>Vineet Gupta: 9868239639</span>
                        <span className="topbar__divider">|</span>
                        <span>📍 G-9/10 Sikka Complex, Preet Vihar, Delhi</span>
                    </div>
                    <div className="topbar__right">
                        <Link to="/cars?type=used" className="topbar__link">Sell Car</Link>
                        <span className="topbar__divider">|</span>
                        <Link to="/about" className="topbar__link">About Us</Link>
                        <span className="topbar__divider">|</span>
                        <Link to="/contact" className="topbar__link">Contact</Link>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} ref={megaRef}>
                <div className="navbar__inner container">
                    {/* Logo */}
                    <Link to="/" className="navbar__logo" onClick={() => setActiveMega(null)}>
                        <div className="navbar__logo-icon">
                            <span className="logo-mm">MM</span>
                        </div>
                        <div className="navbar__logo-text-wrap">
                            <span className="navbar__logo-brand">MAX <span className="navbar__logo-gold">MOTORS</span></span>
                            <span className="navbar__logo-tagline">A Trusted Name · Est. 2002</span>
                        </div>
                    </Link>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="navbar__search">
                        <select
                            className="navbar__location-select"
                            value={location}
                            onChange={e => setLocation(e.target.value)}
                        >
                            {cities.map(c => <option key={c}>{c}</option>)}
                        </select>
                        <div className="navbar__search-divider" />
                        <input
                            type="text"
                            placeholder="Search car brand, model..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="navbar__search-input"
                        />
                        <button type="submit" className="navbar__search-btn" aria-label="Search">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                        </button>
                    </form>

                    {/* Right Actions */}
                    <div className="navbar__actions">
                        <button className="navbar__theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>
                        <Link to="/compare" className="navbar__compare-btn">
                            ⚖️ Compare
                            {compareList.length > 0 && (
                                <span className="navbar__compare-badge">{compareList.length}</span>
                            )}
                        </Link>
                        <Link to="/sell" className="btn btn-primary btn-sm navbar__sell-btn">
                            + Sell Car
                        </Link>
                        <button
                            className={`navbar__hamburger ${menuOpen ? 'open' : ''}`}
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                        >
                            <span /><span /><span />
                        </button>
                    </div>
                </div>

                {/* Mega Menu Nav Items */}
                <div className="navbar__mega-bar">
                    <div className="container navbar__mega-bar-inner">
                        {navItems.map(item => (
                            <div
                                key={item.label}
                                className={`navbar__mega-item ${activeMega === item.label ? 'active' : ''}`}
                                onMouseEnter={() => item.mega && setActiveMega(item.label)}
                                onMouseLeave={() => setActiveMega(null)}
                            >
                                {item.to && !item.mega ? (
                                    <NavLink
                                        to={item.to}
                                        className={({ isActive }) => `navbar__mega-link ${isActive ? 'active-link' : ''}`}
                                        onClick={() => setActiveMega(null)}
                                    >
                                        {item.label}
                                        {item.label === 'Compare' && compareList.length > 0 && (
                                            <span className="navbar__compare-badge">{compareList.length}</span>
                                        )}
                                    </NavLink>
                                ) : (
                                    <button className="navbar__mega-link">
                                        {item.label}
                                        <svg className="dropdown-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
                                    </button>
                                )}

                                {/* Mega Dropdown */}
                                {item.mega && activeMega === item.label && megaMenus[item.mega] && (
                                    <div className="mega-dropdown animate-slideIn">
                                        <div className="mega-dropdown__inner">
                                            {megaMenus[item.mega].cols.map((col, ci) => (
                                                <div key={ci} className="mega-col">
                                                    <div className="mega-col__title">{col.title}</div>
                                                    <ul className="mega-col__list">
                                                        {col.items.map(it => (
                                                            <li key={it.label}>
                                                                <Link
                                                                    to={it.to}
                                                                    className="mega-col__link"
                                                                    onClick={() => setActiveMega(null)}
                                                                >
                                                                    {it.label}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                            {/* Popular Brands block */}
                                            <div className="mega-brands">
                                                <div className="mega-col__title">Popular Brands</div>
                                                <div className="mega-brands__grid">
                                                    {brands.slice(0, 6).map(b => (
                                                        <Link key={b.name} to={`/cars?brand=${b.name}`} className="mega-brand-item" onClick={() => setActiveMega(null)}>
                                                            <span className="mega-brand-item__logo">{b.logo}</span>
                                                            <span className="mega-brand-item__name">{b.name}</span>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}

                        <NavLink to="/cars" className={({ isActive }) => `navbar__mega-link ${isActive ? 'active-link' : ''}`}>All Listings</NavLink>
                        <NavLink to="/about" className={({ isActive }) => `navbar__mega-link ${isActive ? 'active-link' : ''}`}>About</NavLink>
                        <NavLink to="/contact" className={({ isActive }) => `navbar__mega-link ${isActive ? 'active-link' : ''}`}>Contact</NavLink>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="navbar__mobile-menu">
                    <form onSubmit={handleSearch} className="navbar__mobile-search">
                        <input
                            type="text"
                            placeholder="Search cars..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="form-input"
                        />
                        <button type="submit" className="btn btn-primary btn-sm">Search</button>
                    </form>
                    <ul className="navbar__mobile-links">
                        {[
                            { to: '/', label: 'Home' },
                            { to: '/cars', label: 'All Cars' },
                            { to: '/cars?type=used', label: 'Used Cars' },
                            { to: '/cars?fuel=Electric', label: 'Electric Cars' },
                            { to: '/upcoming', label: 'Upcoming Cars' },
                            { to: '/compare', label: 'Compare Cars' },
                            { to: '/sell', label: 'Sell Your Car' },
                            { to: '/about', label: 'About Us' },
                            { to: '/contact', label: 'Contact' },
                        ].map(link => (
                            <li key={link.to}>
                                <NavLink
                                    to={link.to}
                                    className={({ isActive }) => `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`}
                                    end={link.to === '/'}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {link.label}
                                    {link.to === '/compare' && compareList.length > 0 && (
                                        <span className="navbar__compare-badge">{compareList.length}</span>
                                    )}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                    <Link to="/sell" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={() => setMenuOpen(false)}>
                        + Sell Your Car — FREE
                    </Link>
                </div>
            )}
        </>
    );
};

export default Navbar;
