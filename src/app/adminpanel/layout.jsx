"use client";

import { useState, useEffect } from "react";
import { Inter } from "next/font/google";
import "../globals.css";
import { Provider } from "../chakraProvider";
import { PrimeReactProvider } from "primereact/api";
import { UserProvider, useUserContext } from "@/contexts/UserContext";
import { SnackbarProvider } from "notistack";
import AdminPanelAuthPopup from "@/components/auth/AdminPanelAuthPopup";
import { CartProvider } from '@/contexts/CartContext';
 
const inter = Inter({ subsets: ["latin"] });



export default function RootLayout({ children }) {
  const [loginOpen, setLoginOpen] = useState(false);

  const AuthManager = () => {
    const { isLoggedIn } = useUserContext();
    useEffect(() => {
      if (!isLoggedIn) {
        setLoginOpen(true);
      } else {
        setLoginOpen(false);
      }
    }, [isLoggedIn]);

    return (
      <AdminPanelAuthPopup
        isLoginOpen={loginOpen}
        onCloseLogin={() => setLoginOpen(false)}
      />
    );
  };

  return (
    <html lang="en">
      <body className={inter.className}>
        <UserProvider>
          <CartProvider>
          <Provider>
            <PrimeReactProvider>
              <AuthManager />
              <SnackbarProvider>
                    {children}
              </SnackbarProvider>
            </PrimeReactProvider>
          </Provider>
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  );
}
