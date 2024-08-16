"use client";
import React, { useEffect } from "react";
import styled from "styled-components";
import { useRouter } from "next/navigation";

const OuterWrap = styled.div`
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  background: rgba(8, 8, 8, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 99;
`;

const StyledWrapper = styled.div`
  z-index: 100;
  display: flex;
  flex-direction: column;
  justify-content: center
  align-items: center;
  width: 500px;
  height: auto;
  background-color: #fff;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
`;

const StyledText = styled.p`
  font-size: ${(props) => props.fs};
  font-weight: bold;
  ${'' /* margin-bottom: 10px; */}
  text-align: center;
  color: #333;
`;

const StyledButton = styled.button`
  margin-top: 20px;
  padding: 10px 20px;
  font-size: 16px;
  background-color: green;
  border-radius: 3px;
  color: #fff;
`;

const OrderIdPopup = ({ closeModal }) => {
    const router = useRouter();
    // Lock scroll when the modal is open
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    // Handle click outside of the modal to close it
    const handleOuterClick = (e) => {
        if (e.target === e.currentTarget) {
            localStorage.removeItem("token");
            closeModal();
            router.refresh();
        }
    };

    return (
        <OuterWrap
        // onClick={handleOuterClick}
        >
            <StyledWrapper>
                <StyledText fs="22px">Order ID: #123456</StyledText>
                <StyledButton onClick={handleOuterClick}>CLOSE</StyledButton>
            </StyledWrapper>
        </OuterWrap>
    );
};

export default OrderIdPopup;
