'use client'
import { createContext, useContext, useState } from "react";

const FilterContext = createContext();


export const FilterProvider = ({ children }) => {
    const [productFilter, setProductFilter] = useState([]);
    const [filterloading, setFilterLoading] = useState(false);
    const [theInlineLoading, setTheInlineLoading] = useState(false);


    const updateFilter = (newState) => {
        setProductFilter(newState??[]);
    };

    return (
        <FilterContext.Provider value={{
             productFilter,
              updateFilter,
              setFilterLoading,
              filterloading,
              setTheInlineLoading,
              theInlineLoading
           
              }}>
            {children}
        </FilterContext.Provider>
    );
};

export const useFilterContext = () => useContext(FilterContext);
