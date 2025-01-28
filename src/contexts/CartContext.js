'use client'
import { createContext, useContext, useState } from "react";

const CartContext = createContext();


export const CartProvider = ({ children }) => {
    const [cartCount, setCartCount] = useState(0);
   
    const [cartSubTotal, setCartSubTotal] = useState(0);
    const [tax, setTax] = useState(0);
    const [grandTotal, setGrandTotal] = useState(0);
    const [delry_loc_type, setDelryLocType] = useState("");
    const [the_addr_UID, setTheAddressUID] = useState("");
    const [addressValid, setAddressValid] = useState(true);

    const updateCartCount = (newState) => {
        setCartCount(newState);
    };

    return (
        <CartContext.Provider value={{
            cartCount,
            updateCartCount,
            cartSubTotal,
            setCartSubTotal,
            tax,
            setTax,
            grandTotal,
            setGrandTotal,
            setDelryLocType,
            setTheAddressUID ,
            delry_loc_type,
            the_addr_UID,
            setAddressValid,
            addressValid

        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => useContext(CartContext);
