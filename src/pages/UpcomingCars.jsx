import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './UpcomingCars.css';

const upcomingData = [
    { id: 'u1', name: 'Mahindra BE 6e', brand: 'Mahindra', expectedPrice: '₹18.90 – ₹26.90 Lakh', launchDate: 'March 2025', type: 'Electric SUV', img: 'https://images.unsplash.com/photo-1617704548623-340376564e68?w=600&auto=format&fit=crop', range: '535 km', power: '228 bhp' },
    { id: 'u2', name: 'Tata Curvv EV', brand: 'Tata', expectedPrice: '₹17.49 – ₹21.99 Lakh', launchDate: 'Q2 2025', type: 'Electric Coupe-SUV', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop', range: '500+ km', power: '167 bhp' },
    { id: 'u3', name: 'Hyundai Creta EV', brand: 'Hyundai', expectedPrice: '₹16.82 – ₹23.50 Lakh', launchDate: 'April 2025', type: 'Electric SUV', img: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=600&auto=format&fit=crop', range: '473 km', power: '134 bhp' },
    { id: 'u4', name: 'Maruti e Vitara', brand: 'Maruti', expectedPrice: '₹19 – ₹27 Lakh', launchDate: 'June 2025', type: 'Electric SUV', img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop', range: '500+ km', power: '174 bhp' },
    { id: 'u5', name: 'Kia EV6 Refresh', brand: 'Kia', expectedPrice: '₹60 – ₹66 Lakh', launchDate: 'Q3 2025', type: 'Electric Crossover', img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&auto=format&fit=crop', range: '520 km', power: '226 bhp' },
    { id: 'u6', name: 'Toyota Urban Cruiser EV', brand: 'Toyota', expectedPrice: '₹20 – ₹25 Lakh', launchDate: 'H2 2025', type: 'Electric SUV', img: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600&auto=format&fit=crop', range: '420 km', power: '144 bhp' },
    { id: 'u7', name: 'Mahindra XEV 9e', brand: 'Mahindra', expectedPrice: '₹30 – ₹40 Lakh', launchDate: 'Q4 2025', type: 'Electric SUV Coupe', img: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&auto=format&fit=crop', range: '656 km', power: '286 bhp' },
    { id: 'u8', name: 'VW Taigun Facelift', brand: 'Volkswagen', expectedPrice: '₹12 – ₹20 Lakh', launchDate: 'Q3 2025', type: 'SUV', img: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&auto=format&fit=crop', range: '—', power: '150 bhp' },
];

const FILTERS = ['All', 'Electric', 'SUV', 'Sedan', '2025'];

const UpcomingCars = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [alerts, setAlerts] = useState([]);

    const filtered = upcomingData.filter(car => {
        if (activeFilter === 'All') return true;
        if (activeFilter === 'Electric') return car.type.includes('Electric');
        if (activeFilter === 'SUV') return car.type.includes('SUV');
        if (activeFilter === 'Sedan') return car.type.includes('Sedan');
        if (activeFilter === '2025') return car.launchDate.includes('2025');
        return true;
    });

    const toggleAlert = (id) => {
        setAlerts(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
    };

    return (
        <div className="upcoming-page page-wrapper">
            {/* Header */}
            <div className="upcoming-hero">
                <div className="container">
                    <div className="upcoming-hero__content">
                        <div className="section-tag">🚀 Coming Soon</div>
                        <h1 className="upcoming-hero__title">Upcoming Cars in India <span>2025</span></h1>
                        <p className="upcoming-hero__sub">Get early alerts on the most anticipated car launches. Be the first to know prices, specs & launch dates.</p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="container" style={{ paddingTop: '2rem' }}>
                <div className="tabs" style={{ marginBottom: '2rem' }}>
                    {FILTERS.map(f => (
                        <button
                            key={f}
                            className={`tab-btn ${activeFilter === f ? 'active' : ''}`}
                            onClick={() => setActiveFilter(f)}
                        >{f}</button>
                    ))}
                </div>

                {/* Grid */}
                <div className="upcoming-page__grid">
                    {filtered.map((car, i) => (
                        <div key={car.id} className="upcoming-detail-card animate-fadeInUp" style={{ animationDelay: `${i * 0.06}s` }}>
                            <div className="upcoming-detail-card__img-wrap">
                                <img src={car.img} alt={car.name} className="upcoming-detail-card__img" loading="lazy" />
                                <div className="upcoming-detail-card__launch">{car.launchDate}</div>
                            </div>
                            <div className="upcoming-detail-card__body">
                                <div className="upcoming-detail-card__type">{car.type}</div>
                                <h3 className="upcoming-detail-card__name">{car.name}</h3>
                                <div className="upcoming-detail-card__brand">{car.brand}</div>

                                <div className="upcoming-detail-card__specs">
                                    <div className="upcoming-spec">
                                        <span className="upcoming-spec__icon">💰</span>
                                        <div>
                                            <div className="upcoming-spec__label">Expected Price</div>
                                            <div className="upcoming-spec__val">{car.expectedPrice}</div>
                                        </div>
                                    </div>
                                    {car.range !== '—' && (
                                        <div className="upcoming-spec">
                                            <span className="upcoming-spec__icon">🗺️</span>
                                            <div>
                                                <div className="upcoming-spec__label">Range</div>
                                                <div className="upcoming-spec__val">{car.range}</div>
                                            </div>
                                        </div>
                                    )}
                                    <div className="upcoming-spec">
                                        <span className="upcoming-spec__icon">⚡</span>
                                        <div>
                                            <div className="upcoming-spec__label">Power</div>
                                            <div className="upcoming-spec__val">{car.power}</div>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    className={`btn ${alerts.includes(car.id) ? 'btn-primary' : 'btn-outline'} upcoming-detail-card__alert`}
                                    onClick={() => toggleAlert(car.id)}
                                >
                                    {alerts.includes(car.id) ? '✅ Alert Set' : '🔔 Get Launch Alert'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Banner */}
                <div className="upcoming-cta">
                    <div className="upcoming-cta__content">
                        <h2 className="upcoming-cta__title">Looking for Current Cars?</h2>
                        <p className="upcoming-cta__sub">While you wait for upcoming launches, explore our 3,500+ cars in stock today at the best prices.</p>
                        <Link to="/cars" className="btn btn-primary btn-lg">Browse All Cars →</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpcomingCars;
