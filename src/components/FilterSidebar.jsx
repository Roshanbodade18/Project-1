import React from 'react';
import { carsData } from '../data/carsData';
import './FilterSidebar.css';

const brands = [...new Set(carsData.map(c => c.brand))].sort();
const fuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'];
const transmissions = ['Manual', 'Automatic'];
const bodyTypes = ['SUV', 'Sedan', 'Hatchback', 'MUV'];
const years = [2024, 2023, 2022, 2021, 2020, 2019];
const seatOptions = [5, 7];
const priceSlabs = [
    { label: 'Under ₹5L', max: 500000 },
    { label: 'Under ₹10L', max: 1000000 },
    { label: 'Under ₹20L', max: 2000000 },
    { label: 'Under ₹50L', max: 5000000 },
    { label: 'All budgets', max: 10000000 },
];

const CheckboxGroup = ({ title, options, selected, onChange }) => {
    const toggle = (v) => {
        const next = selected.includes(v) ? selected.filter(s => s !== v) : [...selected, v];
        onChange(next);
    };
    return (
        <div className="filter-group">
            <h4 className="filter-group__title">{title}</h4>
            <div className="filter-options">
                {options.map(opt => (
                    <label key={opt.value || opt} className="filter-check">
                        <input
                            type="checkbox"
                            checked={selected.includes(opt.value !== undefined ? opt.value : opt)}
                            onChange={() => toggle(opt.value !== undefined ? opt.value : opt)}
                        />
                        <span className="filter-check__box"></span>
                        <span className="filter-check__label">{opt.label || opt}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};

const FilterSidebar = ({ filters, onChange, onReset }) => {
    const update = (key, val) => onChange(prev => ({ ...prev, [key]: val }));

    return (
        <div className="filter-sidebar">
            <div className="filter-sidebar__header">
                <span className="filter-sidebar__title">🎯 Filters</span>
                <button className="filter-sidebar__reset" onClick={onReset}>Reset All</button>
            </div>

            {/* Car Type */}
            <div className="filter-group">
                <h4 className="filter-group__title">Car Type</h4>
                <div className="filter-type-btns">
                    {['all', 'new', 'used'].map(t => (
                        <button
                            key={t}
                            className={`filter-type-btn ${filters.carType === t ? 'filter-type-btn--active' : ''}`}
                            onClick={() => update('carType', t)}
                        >
                            {t === 'all' ? '🚗 All' : t === 'new' ? '✨ New' : '🔄 Used'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Price */}
            <div className="filter-group">
                <h4 className="filter-group__title">Max Budget</h4>
                <div className="filter-options">
                    {priceSlabs.map(s => (
                        <label key={s.label} className="filter-check">
                            <input
                                type="radio"
                                name="priceMax"
                                checked={filters.priceMax === s.max}
                                onChange={() => update('priceMax', s.max)}
                            />
                            <span className="filter-check__box filter-check__box--radio"></span>
                            <span className="filter-check__label">{s.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <CheckboxGroup title="Brand" options={brands} selected={filters.brands || []} onChange={v => update('brands', v)} />
            <CheckboxGroup title="Fuel Type" options={fuelTypes} selected={filters.fuelTypes || []} onChange={v => update('fuelTypes', v)} />
            <CheckboxGroup title="Transmission" options={transmissions} selected={filters.transmissions || []} onChange={v => update('transmissions', v)} />
            <CheckboxGroup title="Body Type" options={bodyTypes} selected={filters.bodyTypes || []} onChange={v => update('bodyTypes', v)} />
            <CheckboxGroup title="Year" options={years.map(y => ({ label: y.toString(), value: y }))} selected={filters.years || []} onChange={v => update('years', v)} />
            <CheckboxGroup title="Seating" options={seatOptions.map(s => ({ label: `${s} Seats`, value: s }))} selected={filters.seats || []} onChange={v => update('seats', v)} />
        </div>
    );
};

export default FilterSidebar;
