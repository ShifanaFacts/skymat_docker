"use client";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import AddressCart from "@/components/kiosk/AddressCart";

const Shimmer = styled.div`
  width: 100vw;
  height: 100vh;
  background: #00000091;
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 99998;
`;

const DeliveryLocationPopup = ({ isOpen, onClose }) => {
    const [showPopup, setShowPopup] = useState(isOpen);
    // scroll lock
    // useEffect(() => {
    //     document.body.style.overflow = "hidden";
    //     return () => {
    //         document.body.style.overflow = "auto";
    //     };
    // }, []);

    const getCloseClick = ()=>{
        setShowPopup(false);
    }
    return (
        showPopup && (
            <Shimmer>
                <AddressCart showPickPoint={isOpen} getCloseClick={getCloseClick} showPopup={showPopup}/>
            </Shimmer>
        )
    );
};

export default DeliveryLocationPopup;
