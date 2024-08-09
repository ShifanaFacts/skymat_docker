'use client'
import { createContext, useContext, useState } from "react";

const CartContext = createContext();


export const CartProvider = ({ children }) => {
    const [cartCount, setCartCount] = useState(0);
    const [cartSubTotal, setCartSubTotal] = useState(0);
    const [tax, setTax] = useState(0);
    const [grandTotal, setGrandTotal] = useState(0);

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
            setGrandTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => useContext(CartContext);
