'use client'
import React from 'react';
import styled from 'styled-components';

const BannerContainer = styled.div`
  position: relative;
  width: 100%;
  height: 60vh; /* Adjust the height as needed */
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const IFrame = styled.iframe`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
  object-fit: cover; /* Ensure the video covers the banner area */
`;

const BannerOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3); /* Optional overlay for better text readability */
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  text-align: center;
  z-index: 1;
`;

const Title = styled.h1`
  font-size: 3rem; /* Adjust font size as needed */
  margin: 0;
`;

const VideoBanner = () => {
  return (
    <BannerContainer>
      <IFrame 
        src="https://www.youtube.com/embed/Hm0Vd4zyoW8" 
        allow="autoplay; fullscreen" 
        title="Video Banner"
      />
    </BannerContainer>
  );
};

export default VideoBanner;
