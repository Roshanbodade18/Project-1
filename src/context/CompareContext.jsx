import React, { createContext, useContext, useState } from 'react';

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
    const [compareList, setCompareList] = useState([]);

    const addToCompare = (car) => {
        if (compareList.length >= 3) return false;
        if (compareList.find(c => c.id === car.id)) return false;
        setCompareList(prev => [...prev, car]);
        return true;
    };

    const removeFromCompare = (carId) => {
        setCompareList(prev => prev.filter(c => c.id !== carId));
    };

    const isInCompare = (carId) => compareList.some(c => c.id === carId);

    const clearCompare = () => setCompareList([]);

    return (
        <CompareContext.Provider value={{ compareList, addToCompare, removeFromCompare, isInCompare, clearCompare }}>
            {children}
        </CompareContext.Provider>
    );
};

export const useCompare = () => useContext(CompareContext);
export default CompareContext;
