import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { carsData } from '../data/carsData';
import CarCard from '../components/CarCard';
import FilterSidebar from '../components/FilterSidebar';
import './CarListing.css';

const DEFAULT_FILTERS = {
    carType: 'all',
    brands: [],
    fuelTypes: [],
    transmissions: [],
    bodyTypes: [],
    years: [],
    seats: [],
    priceMax: 10000000,
};

const CarListing = () => {
    const [searchParams] = useSearchParams();
    const [filters, setFilters] = useState(DEFAULT_FILTERS);
    const [sortBy, setSortBy] = useState('default');
    const [layout, setLayout] = useState('grid');
    const [loading, setLoading] = useState(true);
    const [showMobileFilter, setShowMobileFilter] = useState(false);

    useEffect(() => {
        // Initialize filters from URL params
        const brand = searchParams.get('brand');
        const fuel = searchParams.get('fuel');
        const bodyType = searchParams.get('bodyType');
        const priceMax = searchParams.get('priceMax');
        const type = searchParams.get('type');
        const search = searchParams.get('search');

        setFilters(prev => ({
            ...prev,
            brands: brand ? [brand] : [],
            fuelTypes: fuel ? [fuel] : [],
            bodyTypes: bodyType && !['All Cars', 'New Cars', 'Used Cars'].includes(bodyType) ? [bodyType] : [],
            priceMax: priceMax ? +priceMax : 10000000,
            carType: type === 'new' ? 'new' : type === 'used' ? 'used' : 'all',
            searchText: search || '',
        }));
        setTimeout(() => setLoading(false), 400);
    }, [searchParams]);

    const filteredCars = useMemo(() => {
        let cars = [...carsData];

        if (filters.carType === 'new') cars = cars.filter(c => c.isNew);
        else if (filters.carType === 'used') cars = cars.filter(c => !c.isNew);

        if (filters.brands?.length > 0) cars = cars.filter(c => filters.brands.includes(c.brand));
        if (filters.fuelTypes?.length > 0) cars = cars.filter(c => filters.fuelTypes.includes(c.fuelType));
        if (filters.transmissions?.length > 0) cars = cars.filter(c => filters.transmissions.includes(c.transmission));
        if (filters.bodyTypes?.length > 0) cars = cars.filter(c => filters.bodyTypes.includes(c.bodyType));
        if (filters.years?.length > 0) cars = cars.filter(c => filters.years.includes(c.year));
        if (filters.seats?.length > 0) cars = cars.filter(c => filters.seats.includes(c.seating));
        if (filters.priceMax) cars = cars.filter(c => c.price <= filters.priceMax);

        if (filters.searchText) {
            const q = filters.searchText.toLowerCase();
            cars = cars.filter(c =>
                c.name.toLowerCase().includes(q) ||
                c.brand.toLowerCase().includes(q) ||
                c.model.toLowerCase().includes(q) ||
                c.fuelType.toLowerCase().includes(q) ||
                c.bodyType.toLowerCase().includes(q)
            );
        }

        if (sortBy === 'price-asc') cars.sort((a, b) => a.price - b.price);
        else if (sortBy === 'price-desc') cars.sort((a, b) => b.price - a.price);
        else if (sortBy === 'year') cars.sort((a, b) => b.year - a.year);
        else if (sortBy === 'rating') cars.sort((a, b) => b.rating - a.rating);
        else if (sortBy === 'popular') cars.sort((a, b) => b.reviews - a.reviews);

        return cars;
    }, [filters, sortBy]);

    const resetFilters = () => setFilters(DEFAULT_FILTERS);

    return (
        <div className="page-wrapper car-listing-page">
            <div className="container">
                {/* Page Header */}
                <div className="listing-header">
                    <div>
                        <h1 className="listing-header__title">
                            {filters.carType === 'new' ? '✨ New Cars' : filters.carType === 'used' ? '🔄 Used Cars' : '🚗 All Cars'}
                        </h1>
                        <p className="listing-header__count">{filteredCars.length} cars found</p>
                    </div>
                    <div className="listing-controls">
                        {/* Sort */}
                        <select
                            className="form-input listing-sort"
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value)}
                        >
                            <option value="default">Sort: Default</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="year">Year: Newest</option>
                            <option value="rating">Rating</option>
                            <option value="popular">Popularity</option>
                        </select>

                        {/* Layout toggle */}
                        <div className="layout-toggle">
                            <button
                                className={`layout-btn ${layout === 'grid' ? 'layout-btn--active' : ''}`}
                                onClick={() => setLayout('grid')}
                                title="Grid View"
                            >
                                ⊞
                            </button>
                            <button
                                className={`layout-btn ${layout === 'list' ? 'layout-btn--active' : ''}`}
                                onClick={() => setLayout('list')}
                                title="List View"
                            >
                                ☰
                            </button>
                        </div>

                        {/* Mobile filter toggle */}
                        <button className="btn btn-outline btn-sm mobile-filter-btn" onClick={() => setShowMobileFilter(true)}>
                            🎯 Filters
                        </button>
                    </div>
                </div>

                <div className="listing-layout">
                    {/* Filter Sidebar */}
                    <div className={`listing-sidebar ${showMobileFilter ? 'listing-sidebar--open' : ''}`}>
                        {showMobileFilter && (
                            <div className="overlay" onClick={() => setShowMobileFilter(false)}></div>
                        )}
                        <div className="listing-sidebar__inner">
                            <button className="listing-sidebar__close" onClick={() => setShowMobileFilter(false)}>✕ Close</button>
                            <FilterSidebar filters={filters} onChange={setFilters} onReset={resetFilters} />
                        </div>
                    </div>

                    {/* Results */}
                    <div className="listing-results">
                        {loading ? (
                            <div className={layout === 'grid' ? 'listing-grid' : 'listing-list'}>
                                {Array(6).fill(0).map((_, i) => (
                                    <div key={i} className="car-skeleton">
                                        <div className="skeleton" style={{ height: 200, borderRadius: '12px 12px 0 0' }}></div>
                                        <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                                            <div className="skeleton" style={{ height: 18, width: '75%', borderRadius: 6 }}></div>
                                            <div className="skeleton" style={{ height: 14, width: '50%', borderRadius: 6 }}></div>
                                            <div className="skeleton" style={{ height: 24, width: '40%', borderRadius: 6 }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : filteredCars.length === 0 ? (
                            <div className="no-results">
                                <div className="no-results__icon">🔍</div>
                                <h3>No cars found</h3>
                                <p>Try adjusting your filters or search terms</p>
                                <button className="btn btn-primary" onClick={resetFilters}>Reset Filters</button>
                            </div>
                        ) : (
                            <div className={layout === 'grid' ? 'listing-grid' : 'listing-list'}>
                                {filteredCars.map(car => (
                                    <CarCard key={car.id} car={car} layout={layout} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CarListing;
