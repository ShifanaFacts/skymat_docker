"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { useUserContext } from "@/contexts/UserContext";
import { set } from "date-fns";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);
  const [requestCount, updateRequestCount] = useState(0);
  const [cartSubTotal, setCartSubTotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [delry_loc_type, setDelryLocType] = useState("");
  const [the_addr_UID, setTheAddressUID] = useState("");
  const [addressValid, setAddressValid] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [requestedProducts, setRequestedProducts] = useState([]);
  const [refreshPage, setRefreshPages] = useState(false);

  const { isLoggedIn } = useUserContext();
  const updateCartCount = (newState) => {
    setCartCount(newState);
  };

  const setRefreshPage = () => {
    setRefreshPages((prev) => !prev);
  };
  useEffect(() => {
    if (!isLoggedIn) {
      const savedCart = localStorage.getItem("guest_cart");
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
        const guestCart = JSON.parse(savedCart || "[]");
        const cartItems = guestCart?.filter(
          (item) => item.productOnRequest === false
        );
        const requestItems = guestCart?.filter(
          (item) => item.productOnRequest === true
        );

        setCartCount(cartItems?.length);
        updateRequestCount(requestItems?.length);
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
        deliveryCharge,
        setDeliveryCharge,
        setDelryLocType,
        setTheAddressUID,
        delry_loc_type,
        the_addr_UID,
        setAddressValid,
        addressValid,
        setProducts,
        products,
        updateRequestCount,
        requestCount,
        setRequestedProducts,
        requestedProducts,
        setRefreshPage,
        refreshPage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => useContext(CartContext);
