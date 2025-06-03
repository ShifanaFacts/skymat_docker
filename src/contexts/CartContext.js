"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { useUserContext } from "@/contexts/UserContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);
  const [cartSubTotal, setCartSubTotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  const [delry_loc_type, setDelryLocType] = useState("");
  const [the_addr_UID, setTheAddressUID] = useState("");
  const [addressValid, setAddressValid] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);

  const { isLoggedIn } = useUserContext();
  const updateCartCount = (newState) => {
    setCartCount(newState);
  };
  useEffect(() => {
    if (!isLoggedIn) {
      const savedCart = localStorage.getItem("guest_cart");
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
        const guestCart = JSON.parse(savedCart || "[]");
        setCartCount(guestCart?.length);
      }
    }
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartCount,
        updateCartCount,
        cartSubTotal,
        setCartSubTotal,
        tax,
        setTax,
        grandTotal,
        setGrandTotal,
        setDelryLocType,
        setTheAddressUID,
        delry_loc_type,
        the_addr_UID,
        setAddressValid,
        addressValid,
        setProducts,
        products,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => useContext(CartContext);
