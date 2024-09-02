"use client";

import { useState, useEffect } from "react";
import { Inter } from "next/font/google";
import "../globals.css";
import { Provider } from "../chakraProvider";
import { PrimeReactProvider } from "primereact/api";
import { UserProvider, useUserContext } from "@/contexts/UserContext";
import { SnackbarProvider } from "notistack";
import AdminPanelAuthPopup from "@/components/auth/AdminPanelAuthPopup";
import Sidebar from "./sidebar/SideBar";
import styled from "styled-components";

const inter = Inter({ subsets: ["latin"] });

const LayoutWrapper = styled.div`
  display: flex;
  height: 100vh;
  flex-direction: row;
`;

const SidebarWrapper = styled.div`
  background: rgb(56, 161, 219);
  background: linear-gradient(
    90deg,
    rgba(56, 161, 219, 1) 0%,
    rgba(91, 70, 150, 1) 100%
  );
  position: fixed;
  height: 100%;
  z-index: 1000;
`;

const ContentWrapper = styled.div`
  margin-left: 250px; 
  padding: 20px;
`;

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
          <Provider>
            <PrimeReactProvider>
              <AuthManager />
              <SnackbarProvider>
                <LayoutWrapper>
                  <SidebarWrapper>
                    <Sidebar />
                  </SidebarWrapper>
                  <ContentWrapper>
                    {children}
                  </ContentWrapper>
                </LayoutWrapper>
              </SnackbarProvider>
            </PrimeReactProvider>
          </Provider>
        </UserProvider>
      </body>
    </html>
  );
}
