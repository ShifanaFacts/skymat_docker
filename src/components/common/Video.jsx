"use client";
import React from "react";
import styled from "styled-components";
import { useMediaQuery } from "@chakra-ui/react";

const BannerContainer = styled.div`
  position: relative;
  background: #5aa3d1;
  width: 100%;
  height: 630px;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 576px) {
    background: none;
    height: 330px;
  }
`;

const Iframe = styled.iframe`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none; /* Remove the default iframe border */
`;

const BannerOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(
    0,
    0,
    0,
    0.3
  ); /* Optional overlay for better text readability */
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

const VideoBanner = ({ videoSource }) => {
  const getVideoEmbed = (videoSource) => {
    if (
      videoSource?.includes("youtube.com") ||
      videoSource?.includes("youtu.be")
    ) {
      const videoId =
        videoSource?.includes("youtu.be") &&
        videoSource?.split("/").pop().split("?")[0];

      return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}`;
    }

    return null;
  };

  const isMP4 = videoSource?.endsWith(".mp4");

  return (
    <BannerContainer>
      {isMP4 ? (
        <video
          src={videoSource}
          autoPlay
          muted
          loop
          controls
          style={{ width: "100%", height: "auto" }}
        />
      ) : (
        <iframe
          src={getVideoEmbed(videoSource)}
          allow="autoplay; encrypted-media"
          style={{ width: "100%", height: "100%" }}
          allowFullScreen
          title="skymat"
        />
      )}
      ;
      {/* <BannerOverlay>
        <Title>SKYMAT</Title>
      </BannerOverlay> */}
    </BannerContainer>
  );
};

export default VideoBanner;
