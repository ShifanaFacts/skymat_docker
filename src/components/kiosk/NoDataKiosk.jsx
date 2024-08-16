'use client'

import React from "react";
import styled from "styled-components";

const GlassmorphismContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4); // Background to enhance the glass effect

  // Glassmorphism effect
  .glass {
    background: rgba(255, 255, 255, 0.1); // Semi-transparent white
    border-radius: 15px;
    padding: 20px;
    width: 80%;
    max-width: 500px;
    text-align: center;
    backdrop-filter: blur(10px); // Blur effect
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
    color: #fff;
  }
`;

const NoData = () => {
  return (
    <GlassmorphismContainer>
      <div className="glass">
        <h1>No Data Available</h1>
        <p>Please try again later.</p>
      </div>
    </GlassmorphismContainer>
  );
};

export default NoData;
