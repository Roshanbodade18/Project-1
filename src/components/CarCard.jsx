import React from 'react';
import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { formatPrice } from '../data/carsData';
import './CarCard.css';

const FuelBadgeClass = {
    Petrol: 'badge-petrol',
    Diesel: 'badge-diesel',
    Electric: 'badge-ev',
    Hybrid: 'badge-hybrid',
    CNG: 'badge-cng',
};

const StarRating = ({ rating }) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    return (
        <div className="car-card__stars">
            {[1, 2, 3, 4, 5].map(i => (
                <span key={i} className={i <= full ? 'star filled' : (i === full + 1 && half ? 'star half' : 'star empty')}>★</span>
            ))}
        </div>
    );
};

const CarCard = ({ car, compact = false }) => {
    const { compareList, addToCompare, removeFromCompare } = useCompare();
    const inCompare = compareList.some(c => c.id === car.id);

    const handleCompare = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (inCompare) {
            removeFromCompare(car.id);
        } else if (compareList.length < 3) {
            addToCompare(car);
        }
    };

    const isHot = car.reviews > 1000 && car.rating >= 4.5;
    const isEV = car.fuelType === 'Electric';

    return (
        <div className={`car-card ${compact ? 'car-card--compact' : ''}`}>
            {/* Image */}
            <div className="car-card__img-wrap">
                <img
                    src={car.images?.[0] || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&auto=format&fit=crop'}
                    alt={car.name}
                    className="car-card__img"
                    loading="lazy"
                />
                {/* Badges overlaid on image */}
                <div className="car-card__badges-top">
                    {isHot && <span className="badge badge-hot">🔥 HOT DEAL</span>}
                    {isEV && <span className="badge badge-ev">⚡ EV</span>}
                    {car.isNew ? (
                        <span className="badge badge-new">NEW</span>
                    ) : (
                        <span className="badge badge-used">USED</span>
                    )}
                </div>
                {/* Compare checkbox */}
                <button
                    className={`car-card__compare-btn ${inCompare ? 'active' : ''}`}
                    onClick={handleCompare}
                    title={inCompare ? 'Remove from compare' : 'Add to compare'}
                >
                    <span className="car-card__compare-icon">{inCompare ? '✓' : '+'}</span>
                    {inCompare ? 'Added' : 'Compare'}
                </button>
                {/* Wishlist */}
                <button className="car-card__wishlist" title="Save">
                    ♡
                </button>
            </div>

            {/* Body */}
            <div className="car-card__body">
                <div className="car-card__brand">{car.brand}</div>
                <h3 className="car-card__name">{car.name}</h3>

                {/* Rating */}
                <div className="car-card__rating-row">
                    <StarRating rating={car.rating || 4} />
                    <span className="car-card__rating-val">{car.rating}</span>
                    <span className="car-card__reviews">({car.reviews?.toLocaleString()} reviews)</span>
                </div>

                {/* Price */}
                <div className="car-card__price-row">
                    <div className="car-card__price">{formatPrice(car.price)}</div>
                    {car.onRoadPrice && car.onRoadPrice !== car.price && (
                        <div className="car-card__on-road">On Road: {formatPrice(car.onRoadPrice)}</div>
                    )}
                </div>

                {/* Key Specs */}
                <div className="car-card__specs">
                    <div className="car-card__spec">
                        <span className="car-card__spec-icon">⛽</span>
                        <span className={`badge ${FuelBadgeClass[car.fuelType] || 'badge-petrol'}`}>{car.fuelType}</span>
                    </div>
                    <div className="car-card__spec">
                        <span className="car-card__spec-icon">📊</span>
                        <span>{car.mileage}</span>
                    </div>
                    <div className="car-card__spec">
                        <span className="car-card__spec-icon">⚙️</span>
                        <span>{car.transmission}</span>
                    </div>
                    {car.isNew === false && car.kmsDriven > 0 && (
                        <div className="car-card__spec">
                            <span className="car-card__spec-icon">🏁</span>
                            <span>{car.kmsDriven?.toLocaleString()} km</span>
                        </div>
                    )}
                </div>

                {/* Location */}
                <div className="car-card__location">
                    <span>📍</span> {car.sellerLocation}
                    <span className="car-card__year"> · {car.year}</span>
                </div>

                {/* CTAs */}
                <div className="car-card__actions">
                    <Link to={`/car/${car.id}`} className="btn btn-primary car-card__cta">
                        View Details
                    </Link>
                    <Link to={`/car/${car.id}#emi`} className="btn btn-outline car-card__cta-secondary">
                        Get EMI
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CarCard;
