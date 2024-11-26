"use client";

import React from "react";
import styled, { keyframes } from "styled-components";

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const SpinnerContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  width: 100vw;
  position: fixed;
  top: 0;
  left: 0;
  background-color: rgba(255, 255, 255, 0.8);
  z-index: 9999;
`;

const Spinner = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  position: relative;

  &:before {
    content: '';
    box-sizing: border-box;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 6px solid transparent; 
    border-top: 6px solid; 
    border-top-color: transparent; 
    background: linear-gradient(
      90deg,
      rgba(164, 73, 224, 1) 0%,
      rgba(45, 129, 229, 1) 100%
    ); /* Gradient background */
    background-clip: border-box; 
    animation: ${spin} 1s linear infinite;
  }
`;


const LoadingSpinner = () => {
  return (
  
    <SpinnerContainer>
      <Spinner />
    </SpinnerContainer>
  );
};

export default LoadingSpinner;
