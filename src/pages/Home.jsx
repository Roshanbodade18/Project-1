import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { carsData, brands, newsArticles, testimonials, formatPrice } from '../data/carsData';
import CarCard from '../components/CarCard';
import './Home.css';

// ==========================
//  DATA
// ==========================
const budgetCards = [
    { label: 'Under ₹5 Lakh', icon: '💰', sub: 'Budget Friendly', to: '/cars?priceMax=500000', color: '#10B981' },
    { label: '₹5L – ₹10L', icon: '🚗', sub: '150+ Cars', to: '/cars?priceMax=1000000', color: '#3B82F6' },
    { label: '₹10L – ₹20L', icon: '🚙', sub: 'Mid-Range', to: '/cars?priceMax=2000000', color: '#8B5CF6' },
    { label: '₹20L – ₹40L', icon: '🏎️', sub: 'Premium', to: '/cars?priceMax=4000000', color: '#F59E0B' },
    { label: '₹40L+', icon: '✨', sub: 'Luxury', to: '/cars?priceMax=99999999', color: '#D4A017' },
];

const bodyTypes = [
    { label: 'SUV', icon: '🛻', img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&auto=format&fit=crop', to: '/cars?bodyType=SUV' },
    { label: 'Sedan', icon: '🚘', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&auto=format&fit=crop', to: '/cars?bodyType=Sedan' },
    { label: 'Hatchback', icon: '🚗', img: 'https://images.unsplash.com/photo-1593950315186-76a92975b60c?w=400&auto=format&fit=crop', to: '/cars?bodyType=Hatchback' },
    { label: 'MUV', icon: '🚐', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&auto=format&fit=crop', to: '/cars?bodyType=MUV' },
    { label: 'Electric', icon: '⚡', img: 'https://images.unsplash.com/photo-1617704548623-340376564e68?w=400&auto=format&fit=crop', to: '/cars?fuel=Electric' },
    { label: 'Coupe', icon: '🏎️', img: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&auto=format&fit=crop', to: '/cars?bodyType=Coupe' },
];

const upcomingCars = [
    { id: 'u1', name: 'Mahindra BE 6e', brand: 'Mahindra', expectedPrice: '₹18.90 Lakh', launchDate: 'Mar 2025', img: 'https://images.unsplash.com/photo-1617704548623-340376564e68?w=400&auto=format&fit=crop', type: 'Electric SUV' },
    { id: 'u2', name: 'Tata Curvv EV', brand: 'Tata', expectedPrice: '₹17.49 Lakh', launchDate: 'Q2 2025', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop', type: 'Electric Coupe-SUV' },
    { id: 'u3', name: 'Hyundai Creta EV', brand: 'Hyundai', expectedPrice: '₹16.82 Lakh', launchDate: 'Apr 2025', img: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=400&auto=format&fit=crop', type: 'Electric SUV' },
    { id: 'u4', name: 'Maruti e Vitara', brand: 'Maruti', expectedPrice: '₹19 Lakh', launchDate: 'Jun 2025', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&auto=format&fit=crop', type: 'Electric SUV' },
];

const tools = [
    { icon: '🧮', title: 'EMI Calculator', desc: 'Calculate your monthly EMI instantly', to: '/cars', cta: 'Calculate Now', color: '#D4A017' },
    { icon: '🏦', title: 'Car Loan', desc: 'Get the best loan rates from 10+ banks', to: '/cars', cta: 'Check Eligibility', color: '#3B82F6' },
    { icon: '📍', title: 'Find Dealer', desc: 'Locate Max Motors dealer near you', to: '/contact', cta: 'Locate Now', color: '#10B981' },
    { icon: '💸', title: 'Sell Your Car', desc: 'Get instant price & sell in 24 hours', to: '/sell', cta: 'Get Price', color: '#8B5CF6' },
    { icon: '🛡️', title: 'Insurance', desc: 'Compare & buy best car insurance plans', to: '/cars', cta: 'Get Quote', color: '#F59E0B' },
    { icon: '🔧', title: 'Service Centre', desc: 'Book service at authorised centres', to: '/contact', cta: 'Book Now', color: '#EF4444' },
];

const TABS = ['Popular', 'Latest', 'Best Mileage', 'Top Rated', 'Used Cars'];

// ==========================
//  COMPONENT
// ==========================
const Home = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchBrand, setSearchBrand] = useState('');
    const [searchBudget, setSearchBudget] = useState('');
    const [searchBodyType, setSearchBodyType] = useState('');
    const [activeTab, setActiveTab] = useState('Popular');
    const [testimonialIdx, setTestimonialIdx] = useState(0);
    const [heroIdx, setHeroIdx] = useState(0);
    const navigate = useNavigate();

    const heroCars = carsData.filter(c => c.isNew && c.rating >= 4.5).slice(0, 5);

    const getTabCars = () => {
        switch (activeTab) {
            case 'Popular': return [...carsData].sort((a, b) => b.reviews - a.reviews).slice(0, 8);
            case 'Latest': return [...carsData].sort((a, b) => b.year - a.year).slice(0, 8);
            case 'Best Mileage': return [...carsData].filter(c => c.fuelType !== 'Electric').sort((a, b) => parseFloat(b.mileage) - parseFloat(a.mileage)).slice(0, 8);
            case 'Top Rated': return [...carsData].sort((a, b) => b.rating - a.rating).slice(0, 8);
            case 'Used Cars': return carsData.filter(c => !c.isNew).slice(0, 8);
            default: return carsData.slice(0, 8);
        }
    };

    const evCars = carsData.filter(c => c.fuelType === 'Electric').slice(0, 3);

    useEffect(() => {
        const t = setInterval(() => setHeroIdx(p => (p + 1) % heroCars.length), 4500);
        return () => clearInterval(t);
    }, [heroCars.length]);

    useEffect(() => {
        const t = setInterval(() => setTestimonialIdx(p => (p + 1) % testimonials.length), 5000);
        return () => clearInterval(t);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (searchQuery) params.set('search', searchQuery);
        if (searchBrand) params.set('brand', searchBrand);
        if (searchBudget) params.set('priceMax', searchBudget);
        if (searchBodyType) params.set('bodyType', searchBodyType);
        navigate(`/cars?${params.toString()}`);
    };

    const stats = [
        { val: '3,500+', label: 'Cars in Stock' },
        { val: '22+', label: 'Years Trusted' },
        { val: '4.9★', label: 'Google Rating' },
        { val: '₹500Cr+', label: 'Transactions' },
    ];

    return (
        <div className="home">
            {/* ── HERO ── */}
            <section className="hero">
                {/* Background slider */}
                <div className="hero__bg">
                    {heroCars.map((car, i) => (
                        <div
                            key={car.id}
                            className={`hero__slide ${i === heroIdx ? 'active' : ''}`}
                            style={{ backgroundImage: `url(${car.images?.[0]})` }}
                        />
                    ))}
                    <div className="hero__overlay" />
                </div>

                {/* Content */}
                <div className="hero__content container">
                    <div className="hero__text animate-fadeInUp">
                        <div className="hero__eyebrow">
                            <span className="hero__eyebrow-badge">⭐ Estd. 2002 — A Trusted Name</span>
                        </div>
                        <h1 className="hero__title">
                            Find Your <span className="gold-gradient-text">Perfect Car</span><br />
                            At Max Motors
                        </h1>
                        <p className="hero__subtitle">
                            Delhi's most trusted car dealer since 2002. Buy, sell & finance certified new & used cars at the best prices.
                        </p>

                        {/* Search Box */}
                        <div className="hero__search-box">
                            <div className="hero__search-tabs">
                                {['All Cars', 'New Cars', 'Used Cars', 'Electric'].map(tab => (
                                    <button
                                        key={tab}
                                        type="button"
                                        className={`hero__tab ${searchBodyType === tab ? 'active' : ''}`}
                                        onClick={() => setSearchBodyType(prev => prev === tab ? '' : tab)}
                                    >{tab}</button>
                                ))}
                            </div>
                            <form onSubmit={handleSearch} className="hero__search-form">
                                <div className="hero__search-field hero__search-field--main">
                                    <span className="hero__search-icon">🔍</span>
                                    <input
                                        type="text"
                                        placeholder="Search by car name, model..."
                                        value={searchQuery}
                                        onChange={e => setSearchQuery(e.target.value)}
                                        className="hero__search-input"
                                    />
                                </div>
                                <select
                                    value={searchBrand}
                                    onChange={e => setSearchBrand(e.target.value)}
                                    className="hero__search-select"
                                >
                                    <option value="">🚗 All Brands</option>
                                    {brands.map(b => <option key={b.name} value={b.name}>{b.name}</option>)}
                                </select>
                                <select
                                    value={searchBudget}
                                    onChange={e => setSearchBudget(e.target.value)}
                                    className="hero__search-select"
                                >
                                    <option value="">💰 Budget</option>
                                    {[
                                        { label: 'Under ₹5L', value: 500000 },
                                        { label: '₹5L–₹10L', value: 1000000 },
                                        { label: '₹10L–₹20L', value: 2000000 },
                                        { label: '₹20L–₹40L', value: 4000000 },
                                        { label: '₹40L+', value: 99999999 },
                                    ].map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                                </select>
                                <button type="submit" className="btn btn-primary hero__search-btn">
                                    Search Cars
                                </button>
                            </form>
                            {/* Quick Links */}
                            <div className="hero__quick-links">
                                <span>Popular:</span>
                                {['SUV', 'Sedan', 'Electric Cars', 'Under ₹10L', 'Automatic'].map(q => (
                                    <Link key={q} to={`/cars?search=${q}`} className="hero__quick-link">{q}</Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Car Info Card */}
                    <div className="hero__car-card animate-fadeIn">
                        {heroCars[heroIdx] && (
                            <div className="hero__featured">
                                <div className="hero__featured-label">⭐ Trending Now</div>
                                <img src={heroCars[heroIdx].images?.[0]} alt={heroCars[heroIdx].name} className="hero__featured-img" />
                                <h3 className="hero__featured-name">{heroCars[heroIdx].name}</h3>
                                <div className="hero__featured-price">{formatPrice(heroCars[heroIdx].price)}</div>
                                <div className="hero__featured-specs">
                                    <span>⛽ {heroCars[heroIdx].fuelType}</span>
                                    <span>📅 {heroCars[heroIdx].year}</span>
                                    <span>🏎️ {heroCars[heroIdx].power}</span>
                                </div>
                                <Link to={`/car/${heroCars[heroIdx].id}`} className="btn btn-primary" style={{ width: '100%', marginTop: '0.75rem' }}>
                                    View Details →
                                </Link>
                                <div className="hero__dots">
                                    {heroCars.map((_, i) => (
                                        <button key={i} className={`hero__dot ${i === heroIdx ? 'active' : ''}`} onClick={() => setHeroIdx(i)} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Stats Ribbon */}
                <div className="hero__stats">
                    <div className="container">
                        <div className="hero__stats-grid">
                            {stats.map(s => (
                                <div key={s.label} className="hero__stat">
                                    <span className="hero__stat-val">{s.val}</span>
                                    <span className="hero__stat-label">{s.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── BROWSE BY BRAND ── */}
            <section className="section brands-section">
                <div className="container">
                    <div className="section-header flex-between" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                            <div className="section-tag">🏭 Top Brands</div>
                            <h2 className="section-title">Browse by <span>Brand</span></h2>
                        </div>
                        <Link to="/cars" className="btn btn-outline">View All Brands →</Link>
                    </div>
                    <div className="brands-grid">
                        {brands.map(b => (
                            <Link key={b.name} to={`/cars?brand=${b.name}`} className="brand-card">
                                <div className="brand-card__logo">{b.logo}</div>
                                <div className="brand-card__name">{b.name}</div>
                                <div className="brand-card__count">{b.count} Models</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── BROWSE BY BUDGET ── */}
            <section className="section budget-section">
                <div className="container">
                    <div className="section-header text-center">
                        <div className="section-tag">💰 Budget Range</div>
                        <h2 className="section-title">Browse by <span>Budget</span></h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>Find the perfect car that matches your budget</p>
                    </div>
                    <div className="budget-grid">
                        {budgetCards.map(b => (
                            <Link key={b.label} to={b.to} className="budget-card" style={{ '--accent': b.color }}>
                                <div className="budget-card__icon" style={{ color: b.color }}>{b.icon}</div>
                                <div className="budget-card__label">{b.label}</div>
                                <div className="budget-card__sub">{b.sub}</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── BROWSE BY BODY TYPE ── */}
            <section className="section body-type-section">
                <div className="container">
                    <div className="section-header text-center">
                        <div className="section-tag">🚗 Vehicle Type</div>
                        <h2 className="section-title">Browse by <span>Body Type</span></h2>
                    </div>
                    <div className="body-type-grid">
                        {bodyTypes.map(bt => (
                            <Link key={bt.label} to={bt.to} className="body-type-card">
                                <div className="body-type-card__img-wrap">
                                    <img src={bt.img} alt={bt.label} className="body-type-card__img" loading="lazy" />
                                    <div className="body-type-card__overlay">
                                        <span className="body-type-card__icon">{bt.icon}</span>
                                        <span className="body-type-card__label">{bt.label}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FEATURED CARS WITH TABS ── */}
            <section className="section featured-section">
                <div className="container">
                    <div className="section-header flex-between" style={{ flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                        <div>
                            <div className="section-tag">⭐ Hand-Picked</div>
                            <h2 className="section-title">Featured <span>Cars</span></h2>
                        </div>
                        <Link to="/cars" className="btn btn-outline">View All →</Link>
                    </div>
                    <div className="tabs">
                        {TABS.map(tab => (
                            <button
                                key={tab}
                                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >{tab}</button>
                        ))}
                    </div>
                    <div className="cars-grid">
                        {getTabCars().map(car => <CarCard key={car.id} car={car} />)}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                        <Link to="/cars" className="btn btn-outline btn-lg">Load More Cars →</Link>
                    </div>
                </div>
            </section>

            {/* ── ELECTRIC VEHICLES ── */}
            <section className="section ev-section">
                <div className="container">
                    <div className="section-header flex-between" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                            <div className="section-tag">⚡ Green Mobility</div>
                            <h2 className="section-title">Electric <span>Vehicles</span></h2>
                            <p className="section-subtitle">Go green with India's best electric cars</p>
                        </div>
                        <Link to="/cars?fuel=Electric" className="btn btn-outline">All EVs →</Link>
                    </div>
                    <div className="ev-grid">
                        {evCars.map(car => (
                            <div key={car.id} className="ev-card">
                                <div className="ev-card__img-wrap">
                                    <img src={car.images?.[0]} alt={car.name} className="ev-card__img" loading="lazy" />
                                    <span className="badge badge-ev ev-card__badge">⚡ ELECTRIC</span>
                                </div>
                                <div className="ev-card__body">
                                    <div className="ev-card__brand">{car.brand}</div>
                                    <h3 className="ev-card__name">{car.name}</h3>
                                    <div className="ev-card__stats">
                                        <div className="ev-stat">
                                            <span className="ev-stat__icon">🔋</span>
                                            <span className="ev-stat__val">{car.engine}</span>
                                            <span className="ev-stat__label">Battery</span>
                                        </div>
                                        <div className="ev-stat">
                                            <span className="ev-stat__icon">🗺️</span>
                                            <span className="ev-stat__val">{car.mileage}</span>
                                            <span className="ev-stat__label">Range</span>
                                        </div>
                                        <div className="ev-stat">
                                            <span className="ev-stat__icon">⚡</span>
                                            <span className="ev-stat__val">{car.power}</span>
                                            <span className="ev-stat__label">Power</span>
                                        </div>
                                    </div>
                                    <div className="ev-card__gov-tag">🇮🇳 Govt. FAME-II Subsidy Eligible</div>
                                    <div className="ev-card__footer">
                                        <div className="ev-card__price">{formatPrice(car.price)}</div>
                                        <Link to={`/car/${car.id}`} className="btn btn-primary btn-sm">View Details</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── UPCOMING CARS ── */}
            <section className="section upcoming-section">
                <div className="container">
                    <div className="section-header flex-between" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                            <div className="section-tag">🚀 Coming Soon</div>
                            <h2 className="section-title">Upcoming <span>Cars</span></h2>
                        </div>
                        <Link to="/upcoming" className="btn btn-outline">View All →</Link>
                    </div>
                    <div className="upcoming-grid">
                        {upcomingCars.map(car => (
                            <div key={car.id} className="upcoming-card">
                                <div className="upcoming-card__img-wrap">
                                    <img src={car.img} alt={car.name} className="upcoming-card__img" loading="lazy" />
                                    <div className="upcoming-card__launch-badge">🗓️ {car.launchDate}</div>
                                </div>
                                <div className="upcoming-card__body">
                                    <div className="upcoming-card__type">{car.type}</div>
                                    <h3 className="upcoming-card__name">{car.name}</h3>
                                    <div className="upcoming-card__price">Expected: <strong>{car.expectedPrice}</strong></div>
                                    <button className="btn btn-outline btn-sm upcoming-card__alert">
                                        🔔 Get Launch Alert
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SELL YOUR CAR CTA ── */}
            <section className="sell-cta-section">
                <div className="container">
                    <div className="sell-cta">
                        <div className="sell-cta__text">
                            <div className="sell-cta__badge">💸 Instant Price Estimation</div>
                            <h2 className="sell-cta__title">Sell Your Car in <span>3 Easy Steps</span></h2>
                            <p className="sell-cta__sub">Get instant valuation. List for FREE. Sell to 10,000+ verified buyers.</p>
                            <div className="sell-cta__steps">
                                {['📋 Enter Car Details', '📸 Add Photos', '💰 Get Best Offer'].map((s, i) => (
                                    <div key={i} className="sell-cta__step">
                                        <span className="sell-cta__step-num">{i + 1}</span>
                                        <span>{s}</span>
                                    </div>
                                ))}
                            </div>
                            <Link to="/sell" className="btn btn-primary btn-lg">
                                🚗 Sell Your Car — FREE
                            </Link>
                        </div>
                        <div className="sell-cta__right">
                            <div className="sell-cta__badge-card">
                                <div className="sell-cta__badge-val">₹12.5L</div>
                                <div className="sell-cta__badge-label">Estimated Value</div>
                                <div className="sell-cta__badge-brand">Max Motors Valuation</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── TOOLS & SERVICES ── */}
            <section className="section tools-section">
                <div className="container">
                    <div className="section-header text-center">
                        <div className="section-tag">🛠️ Services</div>
                        <h2 className="section-title">Tools & <span>Services</span></h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>Everything you need for a complete car buying experience</p>
                    </div>
                    <div className="tools-grid">
                        {tools.map(t => (
                            <Link key={t.title} to={t.to} className="tool-card">
                                <div className="tool-card__icon" style={{ background: t.color + '20', color: t.color }}>{t.icon}</div>
                                <div className="tool-card__body">
                                    <h3 className="tool-card__title">{t.title}</h3>
                                    <p className="tool-card__desc">{t.desc}</p>
                                </div>
                                <div className="tool-card__cta" style={{ color: t.color }}>{t.cta} →</div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── NEWS ── */}
            {newsArticles && newsArticles.length > 0 && (
                <section className="section news-section">
                    <div className="container">
                        <div className="section-header flex-between" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                            <div>
                                <div className="section-tag">📰 Latest Updates</div>
                                <h2 className="section-title">Car <span>News</span> & Reviews</h2>
                            </div>
                        </div>
                        <div className="news-grid">
                            {newsArticles.slice(0, 3).map(article => (
                                <article key={article.id} className="news-card">
                                    <div className="news-card__img-wrap">
                                        <img src={article.image} alt={article.title} className="news-card__img" loading="lazy" />
                                        <span className="badge badge-new news-card__cat">{article.category}</span>
                                    </div>
                                    <div className="news-card__body">
                                        <p className="news-card__date">📅 {article.date}</p>
                                        <h3 className="news-card__title">{article.title}</h3>
                                        <p className="news-card__excerpt">{article.excerpt}</p>
                                        <a href="#" className="news-card__link">Read More →</a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ── WHY MAX MOTORS ── */}
            <section className="section why-section">
                <div className="container">
                    <div className="section-header text-center">
                        <div className="section-tag">💎 Why Max Motors</div>
                        <h2 className="section-title">Why Choose <span>Max Motors</span></h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>Delhi's most trusted car dealer since 2002</p>
                    </div>
                    <div className="why-grid">
                        {[
                            { icon: '✅', title: 'Certified Quality', desc: 'Every car is thoroughly inspected and certified by our 150-point quality check system.' },
                            { icon: '📅', title: '22+ Years Experience', desc: 'Established in 2002, Max Motors has helped thousands of families drive their dream car.' },
                            { icon: '🏦', title: 'Easy Financing', desc: 'Get instant car loans with best interest rates from our 15+ banking partners.' },
                            { icon: '🔍', title: 'Wide Selection', desc: '3,500+ new and used cars across all brands and budgets always in stock.' },
                            { icon: '📞', title: 'Expert Support', desc: 'Our car experts guide you through every step of buying or selling your vehicle.' },
                            { icon: '💰', title: 'Best Pricing', desc: 'Guaranteed best market price on every car. No hidden charges, transparent deals.' },
                        ].map(item => (
                            <div key={item.title} className="why-card">
                                <div className="why-card__icon">{item.icon}</div>
                                <h3 className="why-card__title">{item.title}</h3>
                                <p className="why-card__desc">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── TESTIMONIALS ── */}
            {testimonials && testimonials.length > 0 && (
                <section className="section testimonials-section">
                    <div className="container">
                        <div className="section-header text-center">
                            <div className="section-tag">💬 Customer Reviews</div>
                            <h2 className="section-title">What Our <span>Customers Say</span></h2>
                        </div>
                        <div className="testimonials-slider">
                            {testimonials.map((t, i) => (
                                <div key={t.id} className={`testimonial-card ${i === testimonialIdx ? 'active' : ''}`}>
                                    <div className="testimonial-card__stars">
                                        {'⭐'.repeat(t.rating)}
                                    </div>
                                    <p className="testimonial-card__comment">"{t.comment}"</p>
                                    <div className="testimonial-card__author">
                                        <div className="testimonial-card__avatar">{t.name.charAt(0)}</div>
                                        <div>
                                            <div className="testimonial-card__name">{t.name}</div>
                                            <div className="testimonial-card__meta">{t.location} · {t.car}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <div className="testimonials-dots">
                                {testimonials.map((_, i) => (
                                    <button key={i} className={`hero__dot ${i === testimonialIdx ? 'active' : ''}`} onClick={() => setTestimonialIdx(i)} />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default Home;
