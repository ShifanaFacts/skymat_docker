"use client";

import React from "react";
import styled, { keyframes } from "styled-components";

// Define the spin animation
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

// Define the glow animation
const glow = keyframes`
  0%, 100% { box-shadow: 0 0 10px rgba(164, 73, 224, 0.8), 0 0 20px rgba(45, 129, 229, 0.8); }
  50% { box-shadow: 0 0 20px rgba(164, 73, 224, 1), 0 0 40px rgba(45, 129, 229, 1); }
`;

// Pulsating effect for the spinner layers
const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
`;

// Spinner container
const SpinnerContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  width: 100vw;
  position: fixed;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.9); /* Darker background for better contrast */
  z-index: 9999;
`;

// Spinner design
const Spinner = styled.div`
  position: relative;
  width: 50px;
  height: 50px;

  & div {
    position: absolute;
    border: 4px solid transparent;
    border-radius: 50%;
    animation: ${spin} 1.5s linear infinite, ${glow} 1.5s alternate infinite;
  }

  /* Outer layer */
  & div:nth-child(1) {
    width: 100%;
    height: 100%;
    border-top: 4px solid rgba(164, 73, 224, 1);
    border-right: 4px solid rgba(45, 129, 229, 1);
    animation-delay: -0.5s;
  }

 
`;

const LoadingSpinner = () => {
  return (
    <SpinnerContainer>
      <Spinner>
        <div></div>
      </Spinner>
    </SpinnerContainer>
  );
};

export default LoadingSpinner;
