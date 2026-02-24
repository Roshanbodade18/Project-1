import React, { useState } from 'react';
import { carsData, formatPrice } from '../data/carsData';
import './CompareCars.css';

const CompareCars = () => {
    const [selected, setSelected] = useState([null, null, null]);

    const setCar = (slot, carId) => {
        const updated = [...selected];
        updated[slot] = carId ? carsData.find(c => c.id === parseInt(carId)) : null;
        setSelected(updated);
    };

    const activeCars = selected.filter(Boolean);

    const comparisonRows = [
        { label: 'Price (Ex-Showroom)', key: 'exShowroomPrice', format: v => formatPrice(v) },
        { label: 'On-Road Price (est.)', key: 'onRoadPrice', format: v => formatPrice(v) },
        { label: 'Engine', key: 'engine', format: v => v },
        { label: 'Power', key: 'power', format: v => v },
        { label: 'Torque', key: 'torque', format: v => v },
        { label: 'Mileage', key: 'mileage', format: v => v },
        { label: 'Fuel Type', key: 'fuelType', format: v => v },
        { label: 'Transmission', key: 'transmission', format: v => v },
        { label: 'Body Type', key: 'bodyType', format: v => v },
        { label: 'Seating', key: 'seating', format: v => `${v} Seats` },
        { label: 'Boot Space', key: 'bootSpace', format: v => v },
        { label: 'Safety Rating', key: 'safetyRating', format: v => `${v}/5 ★` },
        { label: 'Year', key: 'year', format: v => v },
        { label: 'Rating', key: 'rating', format: v => `${v}/5 ⭐` },
    ];

    const getBest = (key) => {
        if (activeCars.length < 2) return null;
        const vals = activeCars.map(c => parseFloat(c[key]));
        const max = Math.max(...vals);
        return max;
    };

    return (
        <div className="page-wrapper compare-page">
            <div className="container">
                <div className="compare-header text-center">
                    <div className="section-tag">⚖️ Side by Side</div>
                    <h1 className="section-title">Compare <span>Cars</span></h1>
                    <p className="section-subtitle">Select up to 3 cars to compare their specs, features, and prices side-by-side</p>
                </div>

                {/* Car selectors */}
                <div className="compare-selectors">
                    {[0, 1, 2].map(slot => (
                        <div key={slot} className="compare-selector-card">
                            <div className="compare-selector-card__num">{slot + 1}</div>
                            <select
                                className="form-input compare-selector-card__select"
                                value={selected[slot]?.id || ''}
                                onChange={e => setCar(slot, e.target.value)}
                            >
                                <option value="">+ Select Car {slot + 1}</option>
                                {carsData
                                    .filter(c => !selected.some((s, i) => i !== slot && s?.id === c.id))
                                    .map(c => (
                                        <option key={c.id} value={c.id}>
                                            {c.name} ({c.year}) — {formatPrice(c.price)}
                                        </option>
                                    ))}
                            </select>
                            {selected[slot] && (
                                <div className="compare-selector-card__preview">
                                    <img
                                        src={selected[slot].images?.[0]}
                                        alt={selected[slot].name}
                                        className="compare-selector-card__img"
                                        onError={e => e.target.src = 'https://via.placeholder.com/300x180/0A1628/3B82F6?text=Car'}
                                    />
                                    <div className="compare-selector-card__name">{selected[slot].name}</div>
                                    <div className="compare-selector-card__price">{formatPrice(selected[slot].price)}</div>
                                    <button
                                        className="compare-selector-card__remove"
                                        onClick={() => setCar(slot, '')}
                                    >
                                        ✕ Remove
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Comparison Table */}
                {activeCars.length >= 2 && (
                    <div className="compare-table-wrap">
                        <table className="compare-table">
                            <thead>
                                <tr>
                                    <th className="compare-table__attr-col">Specification</th>
                                    {activeCars.map(car => (
                                        <th key={car.id} className="compare-table__car-col">{car.name}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonRows.map((row, i) => (
                                    <tr key={row.key} className={i % 2 === 0 ? 'compare-table__row--alt' : ''}>
                                        <td className="compare-table__label">{row.label}</td>
                                        {activeCars.map(car => {
                                            const val = car[row.key];
                                            const numVal = parseFloat(val);
                                            const best = getBest(row.key);
                                            const isBest = activeCars.length >= 2 && !isNaN(numVal) && numVal === best && ['exShowroomPrice', 'power', 'mileage', 'seating', 'safetyRating', 'rating'].includes(row.key);
                                            const isLowest = ['exShowroomPrice', 'onRoadPrice'].includes(row.key) && !isNaN(numVal) && activeCars.length >= 2 && numVal === Math.min(...activeCars.map(c => parseFloat(c[row.key])));

                                            return (
                                                <td
                                                    key={car.id}
                                                    className={`compare-table__val ${isBest && !['exShowroomPrice', 'onRoadPrice'].includes(row.key) ? 'compare-table__val--best' : ''} ${isLowest ? 'compare-table__val--lowest' : ''}`}
                                                >
                                                    {row.format(val)}
                                                    {(isBest && !['exShowroomPrice', 'onRoadPrice'].includes(row.key)) && <span className="compare-table__best-badge">Best</span>}
                                                    {isLowest && <span className="compare-table__best-badge compare-table__best-badge--green">Lowest</span>}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                ))}
                                {/* Features row */}
                                <tr>
                                    <td className="compare-table__label">Key Features</td>
                                    {activeCars.map(car => (
                                        <td key={car.id} className="compare-table__features">
                                            {car.features?.slice(0, 5).map(f => (
                                                <div key={f} className="compare-feature">✓ {f}</div>
                                            ))}
                                        </td>
                                    ))}
                                </tr>
                                {/* Action row */}
                                <tr>
                                    <td className="compare-table__label">Action</td>
                                    {activeCars.map(car => (
                                        <td key={car.id} style={{ textAlign: 'center', padding: '1rem' }}>
                                            <a href={`/car/${car.id}`} className="btn btn-primary btn-sm">View Details</a>
                                        </td>
                                    ))}
                                </tr>
                            </tbody>
                        </table>
                    </div>
                )}

                {activeCars.length < 2 && (
                    <div className="compare-empty">
                        <div className="compare-empty__icon">⚖️</div>
                        <h3>Select at least 2 cars to compare</h3>
                        <p>Use the dropdowns above to pick cars you want to compare side-by-side</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CompareCars;
