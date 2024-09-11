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
const Video = styled.video`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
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
  font-size: 3rem;
  margin: 0;
`;

const VideoBanner = ({videoSource="/assets/videos/video.mp4"}) => {
  return (
    <BannerContainer>
      <Video 
        src={videoSource}
        autoPlay 
        loop 
        muted 
        playsInline 
        title="skymat"
      />
      {/* <BannerOverlay>
        <Title>SKYMAT</Title>
      </BannerOverlay> */}
    </BannerContainer>
  );
};

export default VideoBanner;
