'use client'
import { createContext, useContext, useState } from "react";

const FilterContext = createContext();


export const FilterProvider = ({ children }) => {
    const [productFilter, setProductFilter] = useState([]);
    const [searchFunctionTrigger, setSearchFunctionTrigger] = useState(false);
    const [filterloading, setFilterLoading] = useState(false);


    const updateFilter = (newState) => {
        setProductFilter(newState??[]);
    };

    return (
        <FilterContext.Provider value={{
             productFilter,
              updateFilter,
              setFilterLoading,
              filterloading,
              setSearchFunctionTrigger,
              searchFunctionTrigger
              }}>
            {children}
        </FilterContext.Provider>
    );
};

export const useFilterContext = () => useContext(FilterContext);
