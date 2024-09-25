'use client';

import { useState, useEffect } from "react";
import { Inter } from "next/font/google";
import "../globals.css";
import { Provider } from "../chakraProvider";
import { PrimeReactProvider } from 'primereact/api';
import { FilterProvider } from '@/contexts/FilterContext';
import { CartProvider } from '@/contexts/CartContext';
import { UserProvider, useUserContext } from '@/contexts/UserContext';
import { SnackbarProvider } from 'notistack';
import Appbar from "@/components/common/Appbar";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import AuthPopup from "@/components/auth/AuthPopup";
import "./style.css";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false); 

  const AuthManager = () => {
    const { isLoggedIn } = useUserContext();
    useEffect(() => {
      if (!isLoggedIn) {
        setLoginOpen(true);
      } else {
        setLoginOpen(false);
      }
      setAuthChecked(true); 
    }, [isLoggedIn]);

  
    if (!authChecked) return null;

    return (
      <AuthPopup
        isLoginOpen={loginOpen}
        onCloseLogin={() => setLoginOpen(false)}
      />
    );
  };

  return (
    <div className={inter.className}>
      <UserProvider>
        <Provider>
          <PrimeReactProvider>
            <FilterProvider>
              <CartProvider>
                <SnackbarProvider>
                  <AuthManager />
                  {/* to make sure not show application in page refresh without login  */}
                  {authChecked  && (
                    <>
                      <Appbar />
                      <Header />
                      {children}
                      <Footer />
                    </>
                  )}
                </SnackbarProvider>
              </CartProvider>
            </FilterProvider>
          </PrimeReactProvider>
        </Provider>
      </UserProvider>
    </div>
  );
}
