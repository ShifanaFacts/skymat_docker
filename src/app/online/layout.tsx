'use client';

import { useState, useEffect } from "react";
import { Inter, Open_Sans } from "next/font/google";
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
import NextTopLoader from "nextjs-toploader";

// import ProgressBar from '@/components/common/ProgressBar';
import DeliveryLocationPopup from '@/components/common/DeliveryLocationPopup';

// import 'nprogress/nprogress.css';

const inter = Inter({ subsets: ["latin"] });
// const OpenSans = Open_Sans({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [loginOpen, setLoginOpen] = useState(false);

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


  return (
    <html lang="en">
      <body className={inter.className}>
        <UserProvider>
          <Provider>
            <PrimeReactProvider>
              <FilterProvider>
                <CartProvider>
                  <AuthManager />
                  {/* <DeliveryLocationPopup/> */}
                  <SnackbarProvider>
                    {/* <ProgressBar /> */}
                    <NextTopLoader  height={30}   color="red"
                    />
                    <Appbar />
                    <Header />
                    {children}
                    <Footer />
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
