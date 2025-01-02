"use client";

import { useState, useEffect } from "react";
import { Inter } from "next/font/google";
import { Montserrat } from "next/font/google";
import { Poppins } from "next/font/google";

import "../globals.css";
import { Provider } from "../chakraProvider";
import { PrimeReactProvider } from "primereact/api";
import { FilterProvider } from "@/contexts/FilterContext";
import { CartProvider } from "@/contexts/CartContext";
import { UserProvider, useUserContext } from "@/contexts/UserContext";
import { useCartContext } from "@/contexts/CartContext";
import { SnackbarProvider } from "notistack";
import Appbar from "@/components/common/Appbar";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import AuthPopup from "@/components/auth/AuthPopup";
import "./style.css";
const inter = Inter({ subsets: ["latin"] });
const montserrat = Montserrat({
  subsets: ["latin"], // Adjust subsets as needed
  weight: ["400", "700"], // Specify the weights you need
});
const poppins = Poppins({
  subsets: ["latin"], // Add subsets as required (e.g., latin, latin-ext)
  weight: ["400", "500", "700"], // Specify font weights you need
  display: "swap", // Ensures text is visible while font loads
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const AuthManager = () => {
    const { isLoggedIn, triedLogin } = useUserContext();

    useEffect(() => {
      if (!isLoggedIn && triedLogin) {
        setLoginOpen(true);
      } else {
        setLoginOpen(false);
      }
      setAuthChecked(true);
    }, [isLoggedIn, triedLogin]);

    if (!authChecked) return null;

    return (
      <AuthPopup
        isLoginOpen={loginOpen}
        onCloseLogin={() => setLoginOpen(false)}
      />
    );
  };

  return (
    <div className={poppins.className}>
      <UserProvider>
        <Provider>
          <SnackbarProvider
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          style={{
            position: "fixed",  
            bottom: 0,          
            right: 0,           
            zIndex: 100000,     
            width: "auto",      
          }}
          >
            <PrimeReactProvider>
              <FilterProvider>
                <CartProvider>
                  <AuthManager />
                  <Appbar />
                  <Header />
                  {children}
                  <Footer />
                </CartProvider>
              </FilterProvider>
            </PrimeReactProvider>
          </SnackbarProvider>
        </Provider>
      </UserProvider>
    </div>
  );
}
