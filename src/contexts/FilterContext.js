'use client'
import { createContext, useContext, useState } from "react";

const FilterContext = createContext();


export const FilterProvider = ({ children }) => {
    const [productFilter, setProductFilter] = useState([]);
    const [filterloading, setFilterLoading] = useState(false);
    const [theInlineLoading, setTheInlineLoading] = useState(false);
    const [triggerFilter, setTriggerFilter] = useState(0);


    const updateFilter = (newState) => {
        setProductFilter(newState ?? []);
    };

    return (
        <FilterContext.Provider value={{
            productFilter,
            updateFilter,
            setFilterLoading,
            filterloading,
            setTheInlineLoading,
            theInlineLoading,
            triggerFilter,
            setTriggerFilter
        }}>
            {children}
        </FilterContext.Provider>
    );
};

export const useFilterContext = () => useContext(FilterContext);
