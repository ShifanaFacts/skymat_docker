'use client';

import { useState, useEffect } from "react";
import { Inter } from "next/font/google";
import "../globals.css";
import { Provider } from "../chakraProvider";
import { PrimeReactProvider } from 'primereact/api';
import { FilterProvider } from '@/contexts/FilterContext';
import { CartProvider } from '@/contexts/CartContext';
import { UserProvider, useUserContext } from '@/contexts/UserContext';
import { useCartContext } from '@/contexts/CartContext';
import { SnackbarProvider } from 'notistack';
import Appbar from "@/components/common/Appbar";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import AuthPopup from "@/components/auth/AuthPopup";
import "./style.css";
import PageTransition from "@/components/common/Transition"
import {initBarba} from "@/utils/barba"

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false); 

  useEffect(() => {
    initBarba();
  }, []);

  const AuthManager = () => {
    const { isLoggedIn,triedLogin } = useUserContext();
    
    useEffect(() => {
      if (!isLoggedIn && triedLogin) {
        setLoginOpen(true);
      } else {
        setLoginOpen(false);
      }
      setAuthChecked(true); 
    }, [isLoggedIn,triedLogin]);

  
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
                      <Appbar />
                      <Header />
                      <PageTransition>
                      {children}
                      </PageTransition>
                      <Footer/>
                </SnackbarProvider>
              </CartProvider>
            </FilterProvider>
          </PrimeReactProvider>
        </Provider>
      </UserProvider>
    </div>
  );
}
