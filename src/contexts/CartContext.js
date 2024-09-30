'use client'
import { createContext, useContext, useState } from "react";

const CartContext = createContext();


export const CartProvider = ({ children }) => {
    const [cartCount, setCartCount] = useState(0);
    const [useLogin, setUserLogin] = useState(false);
    const [cartSubTotal, setCartSubTotal] = useState(0);
    const [tax, setTax] = useState(0);
    const [grandTotal, setGrandTotal] = useState(0);
    const [delry_loc_type, setDelryLocType] = useState("");
    const [the_addr_UID, setTheAddressUID] = useState("");

    const updateCartCount = (newState) => {
        setCartCount(newState);
    };
console.log(useLogin,"useLogin")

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
            setUserLogin,
            useLogin

        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => useContext(CartContext);
