"use client";

import { useState, useEffect } from "react";
import { Inter, Open_Sans } from "next/font/google";
import "../globals.css";
import { Provider } from "../chakraProvider";
import { PrimeReactProvider } from "primereact/api";
import { FilterProvider } from "@/contexts/FilterContext";
import { CartProvider } from "@/contexts/CartContext";
import { UserProvider, useUserContext } from "@/contexts/UserContext";
import { SnackbarProvider } from "notistack";
import AuthPopup from "@/components/auth/AuthPopup";
import styled from "styled-components";
import Search from "@/components/kiosk/Search";
import Appbar from "@/components/kiosk/AppBarKiosk";
import OrderIdPopup from "@/components/kiosk/OrderIdPopup";
import DeliveryLocationPopup from "@/components/common/DeliveryLocationPopup";
import "./style.css"

const inter = Inter({ subsets: ["latin"] });
// const OpenSans = Open_Sans({ subsets: ["latin"] });



export default function KioskLayout({ children }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [orderIdOpen, setOrderIdOpen] = useState(false);
  const [deliveryLocationOpen, setDeliveryLocationOpen] = useState(true);



  const LocationConfigured = () => {
    const { locationConfigured, kioskLocation } = useUserContext();
    if (!locationConfigured) {
      setDeliveryLocationOpen(true);
    }else{
      setDeliveryLocationOpen(false);
    }

    return (
      <DeliveryLocationPopup
      isOpen={deliveryLocationOpen}
      onClose={() => setDeliveryLocationOpen(false)}
    />
    );

  }



  // Component to manage the authentication popup
  const AuthManager = () => {
    const { isLoggedIn } = useUserContext();
    useEffect(() => {
      // Open the login popup if the user is not logged in
      if (!isLoggedIn) {
        setLoginOpen(true);
      } else {
        setLoginOpen(false);
      }
    }, [isLoggedIn]);

    return (
      <AuthPopup
        isLoginOpen={loginOpen}
        onCloseLogin={() => setLoginOpen(false)}
      />
    );
  };

  const OrderIdComponent = () => {
    const { isLoggedIn } = useUserContext();
    // close order id popup
    const closeModal = () => {
      setOrderIdOpen(false);
    };

    if (isLoggedIn && orderIdOpen) {
      return <OrderIdPopup closeModal={closeModal} />;
    }
  };

  return (
    <html lang="en">
      <body className={inter.className}>
        <UserProvider>
          <Provider>
            <PrimeReactProvider>
              <FilterProvider>
                <CartProvider>
               
                  <LocationConfigured />
                  {/* <AuthManager /> */}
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
      </body>
    </html>
  );
}
