'use client';
import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [userId, setUserId] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(true);
    const [expiry, setExpiry] = useState(null);




    // useEffect(() => {
    //     const token = localStorage.getItem("token");
    //     if (token) {
    //         const base64Url = token.split('.')[1];
    //         const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    //         const payload = JSON.parse(atob(base64));

    //         // Extract the expiration time
    //         const exp = payload.exp;

    //         // Convert the expiration time to a Date object
    //         const expirationDate = new Date(exp * 1000);

    //         // Get the current time in seconds
    //         const currentTime = Math.floor(Date.now() / 1000);

    //         // Compare the expiration time with the current time
    //         if (expirationDate > currentTime) {
    //             const loggedUser = localStorage.getItem('lgd_un');
    //             setUserId(loggedUser);
    //             setIsLoggedIn(true);
    //             setExpiry(expirationDate);
    //         } else {
    //             setIsLoggedIn(false);
    //             setUserId(null);
    //             setExpiry(null);
    //             // Optionally clear the token if expired
    //             localStorage.removeItem('token');
    //         }
    //     } else {
    //         setIsLoggedIn(false);
    //         setUserId(null);
    //         setExpiry(null);
    //     }
    // }, []);

    return (
        <UserContext.Provider value={{
            userId, setUserId, isLoggedIn, setIsLoggedIn, expiry, setExpiry
        }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUserContext = () => useContext(UserContext);
