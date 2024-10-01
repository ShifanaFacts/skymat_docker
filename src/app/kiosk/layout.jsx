"use client";

import { useState, useEffect } from "react";
import { Inter } from "next/font/google";
import "../globals.css";
import { Provider } from "../chakraProvider";
import { PrimeReactProvider } from "primereact/api";
import { FilterProvider } from "@/contexts/FilterContext";
import { CartProvider } from "@/contexts/CartContext";
import { UserProvider, useUserContext } from "@/contexts/UserContext";
import { SnackbarProvider } from "notistack";
import AuthPopup from "@/components/auth/AuthPopup";
import Appbar from "@/components/kiosk/AppBarKiosk";
import OrderIdPopup from "@/components/kiosk/OrderIdPopup";
import DeliveryLocationPopup from "@/components/common/DeliveryLocationPopup"
import "./style.css";
import { useCartContext } from '@/contexts/CartContext';

//  
const inter = Inter({ subsets: ["latin"] });
export default function KioskLayout({ children }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [orderIdOpen, setOrderIdOpen] = useState(false);
  const [deliveryLocationOpen, setDeliveryLocationOpen] = useState(false);


  const LocationConfigured = () => {
    const { locationConfigured } = useUserContext();
    useEffect(() => {
      if (!locationConfigured) {
        setDeliveryLocationOpen(true);
      } else {
        setDeliveryLocationOpen(false);
      }
    }, [locationConfigured]);

    return (
      <DeliveryLocationPopup
        isOpen={deliveryLocationOpen}
        onClose={() => setDeliveryLocationOpen(false)}
      />
    );

  };

  const AuthManager = () => {
    const { isLoggedIn,triedLogin } = useUserContext();
    
    useEffect(() => {
      if (!isLoggedIn && triedLogin) {
        setLoginOpen(true);
      } else {
        setLoginOpen(false);
      }
    }, [isLoggedIn,triedLogin]);

    return (
      <AuthPopup
        isLoginOpen={loginOpen}
        onCloseLogin={() => setLoginOpen(false)}
      />
    );
  };

  const OrderIdComponent = () => {
    const { isLoggedIn } = useUserContext();
    const closeModal = () => {
      setOrderIdOpen(false);
    };

    if (isLoggedIn && orderIdOpen) {
      return <OrderIdPopup closeModal={closeModal} />;
    }
  };

  return (
  <div className={inter.className}>
        <UserProvider>
          <Provider>
            <PrimeReactProvider>
              <FilterProvider>
                <CartProvider>
                  <LocationConfigured />
                  <AuthManager />
                  <SnackbarProvider>
                    <Appbar />
                    <div className="mainComponentBg flex flex-row md:flex-col">
                          <OrderIdComponent />
                          {children}
                    </div>
                  </SnackbarProvider>
                </CartProvider>
              </FilterProvider>
            </PrimeReactProvider>
          </Provider>
        </UserProvider>
        </div>
  );
}
