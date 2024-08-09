'use client'
import { createContext, useContext, useState } from "react";

const FilterContext = createContext();


export const FilterProvider = ({ children }) => {
    const [productFilter, setProductFilter] = useState([]);

    const updateFilter = (newState) => {
        setProductFilter(newState);
    };

    return (
        <FilterContext.Provider value={{ productFilter, updateFilter }}>
            {children}
        </FilterContext.Provider>
    );
};

export const useFilterContext = () => useContext(FilterContext);
