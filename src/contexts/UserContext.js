"use client";
import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userId, setUserId] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [expiry, setExpiry] = useState("");
  const [locationConfigured, setLocationConfigured] = useState(false);
  const [kioskLocation, setKioskLocation] = useState(false);
  const [triedLogin, setTriedLogin] = useState(false);
  const [hasValidAddress, setHasValidAddress] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  const [hasToken, setHasToken] = useState(false);
  useEffect(() => {
    const token = localStorage?.getItem("token");
    setHasToken(token);
    const kioskLocation = localStorage?.getItem("kiosk_loc");

    if (token && token !== "Admin") {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const payload = JSON.parse(atob(base64));

      // Extract the expiration time
      const exp = payload?.exp;
      // Convert the expiration time to a Date object
      const expirationDate = new Date(exp * 1000);
      // Get the current time in seconds
      const currentTime = Math.floor(Date.now() / 1000);
      // Compare the expiration time with the current time
      if (exp > currentTime) {
        const loggedUser = localStorage?.getItem("lgd_un");
        setUserId(loggedUser);
        setIsLoggedIn(true);
        setExpiry(expirationDate);
      } else {
        setIsLoggedIn(false);
        setUserId(null);
        setExpiry(null);
        // Optionally clear the token if expired
        localStorage.removeItem("token");
        localStorage?.removeItem("lgd_un");
      }
    } else if (token == "Admin") {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
      setUserId(null);
      setExpiry(null);
    }

    if (kioskLocation) {
      setKioskLocation(kioskLocation);
      setLocationConfigured(true);
    }
  }, [isLoggedIn]);

  return (
    <UserContext.Provider
      value={{
        userId,
        setUserId,
        isLoggedIn,
        setIsLoggedIn,
        expiry,
        setExpiry,
        locationConfigured,
        kioskLocation,
        setTriedLogin,
        triedLogin,
        hasToken,
        hasValidAddress,
        setHasValidAddress,
        userEmail,
        setUserEmail,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => useContext(UserContext);
