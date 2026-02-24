import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { carsData, formatPrice } from '../data/carsData';
import EMICalculator from '../components/EMICalculator';
import CarCard from '../components/CarCard';
import { useCompare } from '../context/CompareContext';
import './CarDetail.css';

const CarDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const car = carsData.find(c => c.id === parseInt(id));
    const [activeImg, setActiveImg] = useState(0);
    const [imgError, setImgError] = useState(false);
    const { addToCompare, isInCompare, removeFromCompare } = useCompare();

    if (!car) {
        return (
            <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚗</div>
                    <h2>Car not found</h2>
                    <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>This car listing may have been removed.</p>
                    <Link to="/cars" className="btn btn-primary">Browse Cars</Link>
                </div>
            </div>
        );
    }

    const similarCars = carsData.filter(c => c.id !== car.id && (c.brand === car.brand || c.bodyType === car.bodyType)).slice(0, 4);
    const inCompare = isInCompare(car.id);

    const fuelBadgeClass = {
        Petrol: 'badge-petrol', Diesel: 'badge-diesel', Electric: 'badge-electric', Hybrid: 'badge-hybrid', CNG: 'badge-cng'
    };

    const specs = [
        { label: 'Engine', value: car.engine, icon: '🔧' },
        { label: 'Power', value: car.power, icon: '⚡' },
        { label: 'Torque', value: car.torque, icon: '🔄' },
        { label: 'Mileage', value: car.mileage, icon: '⛽' },
        { label: 'Transmission', value: car.transmission, icon: '⚙️' },
        { label: 'Seating', value: `${car.seating} Persons`, icon: '👥' },
        { label: 'Boot Space', value: car.bootSpace, icon: '🧳' },
        { label: 'Safety Rating', value: `${car.safetyRating}/5 ★`, icon: '🛡️' },
        { label: 'Fuel Type', value: car.fuelType, icon: '💧' },
        { label: 'Body Type', value: car.bodyType, icon: '🚗' },
        { label: 'Year', value: car.year.toString(), icon: '📅' },
        { label: 'Color', value: car.color, icon: '🎨' },
    ];

    return (
        <div className="page-wrapper car-detail-page">
            <div className="container">
                {/* Breadcrumb */}
                <div className="breadcrumb">
                    <Link to="/">Home</Link> <span>›</span>
                    <Link to="/cars">Cars</Link> <span>›</span>
                    <span>{car.name}</span>
                </div>

                <div className="car-detail-layout">
                    {/* Left: Gallery + Specs */}
                    <div className="car-detail-main">
                        {/* Gallery */}
                        <div className="gallery">
                            <div className="gallery__main">
                                <img
                                    src={imgError ? 'https://via.placeholder.com/800x500/0A1628/3B82F6?text=Car+Image' : (car.images?.[activeImg] || '')}
                                    alt={car.name}
                                    className="gallery__main-img"
                                    onError={() => setImgError(true)}
                                />
                                <span className={`badge ${car.isNew ? 'badge-new' : 'badge-used'} gallery__badge`}>
                                    {car.isNew ? '✨ New' : '🔄 Used'}
                                </span>
                                <span className={`badge ${fuelBadgeClass[car.fuelType]} gallery__fuel-badge`}>
                                    {car.fuelType}
                                </span>
                            </div>
                            <div className="gallery__thumbs">
                                {car.images?.map((img, i) => (
                                    <button
                                        key={i}
                                        className={`gallery__thumb ${i === activeImg ? 'gallery__thumb--active' : ''}`}
                                        onClick={() => { setActiveImg(i); setImgError(false); }}
                                    >
                                        <img src={img} alt={`View ${i + 1}`} />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Specs Table */}
                        <div className="specs-section">
                            <h2 className="specs-section__title">📊 Specifications</h2>
                            <div className="specs-grid">
                                {specs.map(s => (
                                    <div key={s.label} className="spec-item">
                                        <span className="spec-item__icon">{s.icon}</span>
                                        <div>
                                            <div className="spec-item__label">{s.label}</div>
                                            <div className="spec-item__value">{s.value}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Features */}
                        <div className="features-section">
                            <h2 className="features-section__title">✨ Key Features</h2>
                            <div className="features-grid">
                                {car.features?.map(f => (
                                    <div key={f} className="feature-tag">
                                        <span>✓</span> {f}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Info + EMI */}
                    <div className="car-detail-sidebar">
                        {/* Price Card */}
                        <div className="price-card card">
                            <div className="price-card__body">
                                <h1 className="price-card__name">{car.name}</h1>
                                <div className="price-card__rating">
                                    {Array(5).fill(0).map((_, i) => (
                                        <span key={i} style={{ color: i < Math.floor(car.rating) ? '#f59e0b' : '#d1d5db' }}>★</span>
                                    ))}
                                    <span className="price-card__rating-val">{car.rating} ({car.reviews} reviews)</span>
                                </div>

                                <div className="price-card__prices">
                                    <div className="price-card__price-main">
                                        <span className="price-card__price-val">{formatPrice(car.exShowroomPrice)}</span>
                                        <span className="price-card__price-label">Ex-Showroom</span>
                                    </div>
                                    <div className="price-card__price-onroad">
                                        <span>{formatPrice(car.onRoadPrice)}</span>
                                        <span className="price-card__price-label">On-Road (est.)</span>
                                    </div>
                                </div>

                                <div className="price-card__quick-specs">
                                    <div className="price-card__qs-item"><span>⛽</span>{car.fuelType}</div>
                                    <div className="price-card__qs-item"><span>⚙️</span>{car.transmission}</div>
                                    <div className="price-card__qs-item"><span>🏎️</span>{car.power}</div>
                                    <div className="price-card__qs-item"><span>📅</span>{car.year}</div>
                                </div>

                                {!car.isNew && (
                                    <div className="price-card__kms">
                                        🛣️ <strong>{car.kmsDriven.toLocaleString('en-IN')} km</strong> driven
                                    </div>
                                )}

                                <div className="price-card__actions">
                                    <a href={`tel:${car.sellerPhone}`} className="btn btn-primary">
                                        📞 Contact Seller
                                    </a>
                                    <button
                                        className={`btn ${inCompare ? 'btn-compare-active' : 'btn-outline'}`}
                                        onClick={() => inCompare ? removeFromCompare(car.id) : addToCompare(car)}
                                    >
                                        {inCompare ? '✓ Comparing' : '⚖️ Compare'}
                                    </button>
                                </div>

                                <button className="btn btn-outline" style={{ width: '100%' }} onClick={() => navigate('/sell')}>
                                    💰 Get Sell Estimate
                                </button>
                            </div>

                            {/* Seller info */}
                            <div className="seller-info">
                                <div className="seller-info__avatar">{car.sellerName.charAt(0)}</div>
                                <div>
                                    <div className="seller-info__name">{car.sellerName}</div>
                                    <div className="seller-info__location">📍 {car.sellerLocation}</div>
                                    <div className="seller-info__badge badge badge-new">{car.isNew ? '✅ Verified Dealer' : '✅ Verified Seller'}</div>
                                </div>
                            </div>
                        </div>

                        {/* EMI Calculator */}
                        <EMICalculator defaultAmount={car.onRoadPrice} />
                    </div>
                </div>

                {/* Similar Cars */}
                {similarCars.length > 0 && (
                    <div className="similar-section">
                        <div className="section-header">
                            <div className="section-tag">🔍 You May Also Like</div>
                            <h2 className="section-title">Similar <span>Cars</span></h2>
                        </div>
                        <div className="similar-grid">
                            {similarCars.map(c => <CarCard key={c.id} car={c} />)}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CarDetail;
