'use client'
import React from 'react';
import styled from 'styled-components';
import { useMediaQuery } from '@chakra-ui/react';

const BannerContainer = styled.div`
  position: relative;
  background: #5aa3d1;
  width: 100%;
  height: 630px;
  overflow: hidden;
  display: flex;
  justify-content: center;
  object-fit: center;
  align-items: center;

  @media (max-width: 576px) {
    background: none;
     height: 330px;
  }
`;
const Video = styled.video`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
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
