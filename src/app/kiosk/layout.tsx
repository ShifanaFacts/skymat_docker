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
import Search from '@/components/kiosk/Search';
import Appbar from '@/components/kiosk/AppBarKiosk'
import OrderIdPopup from '@/components/kiosk/OrderIdPopup';
import DeliveryLocationPopup from '@/components/common/DeliveryLocationPopup';


const inter = Inter({ subsets: ["latin"] });
// const OpenSans = Open_Sans({ subsets: ["latin"] });

const StyledWrapper = styled.div`
  ${"" /* background-image: url("/assets/images/background/gradient1.jpg"); */}
  background: rgb(245,29,208);
  background: linear-gradient(
    142deg,
    rgba(245, 29, 208, 1) 0%,
    rgba(151, 59, 235, 1) 48%,
    rgba(83, 81, 255, 1) 80%
  );
  display: flex;
  flex-direction: column;
  height: auto;
  min-height:100vh;
  padding: 40px 0px;
  width: 100%;
  // justify-content: center;
  align-items: center;
`;



export default function KioskLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [orderIdOpen, setOrderIdOpen] = useState(false);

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
      return (
        <OrderIdPopup closeModal={closeModal} />
      )
    }
  }

  return (
    <html lang="en">
      <body className={inter.className}>
        <UserProvider>
          <Provider>
            <PrimeReactProvider>
              <FilterProvider>
                <CartProvider>
                  <AuthManager />
                  <SnackbarProvider>
                    {/* <DeliveryLocationPopup /> */}
                    <Appbar />
                    <StyledWrapper>
                      <OrderIdComponent />
                      {children}
                    </StyledWrapper>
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
