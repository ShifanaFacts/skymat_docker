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
import { useRouter } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const router = useRouter();
  const AuthManager = () => {
    const { isLoggedIn } = useUserContext();
    useEffect(() => {
      if (localStorage.getItem('token') !== "Admin") {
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
                  <div style={{
                    position: "fixed",
                    top: 20,
                    right: 20,
                    display: "flex",
                    alignItems: "center"
                  }}>
                    {
                      !loginOpen && (
                        <>
                          <div
                            onClick={() => router.push('/adminpanel')}
                            style={{
                              padding: "10px 20px",
                              backgroundColor: "#55479c",
                              width: "fit-content",
                              borderRadius: "5px",
                              color: "#fff",
                              cursor: "pointer"
                            }}>
                            GO HOME
                          </div>

                          <div
                            onClick={() => {
                              localStorage.removeItem("token");
                              window.location.reload();
                            }}
                            style={{
                              padding: "10px 20px",
                              width: "fit-content",
                              margin: "20px",
                              backgroundColor: "#196eb0",
                              borderRadius: "5px",
                              color: "#fff",
                              cursor: "pointer"
                            }}>
                            LOGOUT
                          </div>
                        </>
                      )
                    }
                  </div>
                </SnackbarProvider>
              </PrimeReactProvider>
            </Provider>
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  );
}
