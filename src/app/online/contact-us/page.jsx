"use client";
import React from "react";
import styled from "styled-components";
import styles from "@/styles/styles";
import ContactForm from "@/components/common/ContactForm";
import SectionHeadings from "@/components/common/SectionHeadings";
import { useMediaQuery } from "@chakra-ui/react";

export default function ContactPage() {
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");

  // styles
  const MapIframe = styled.iframe`
    width: 100%;
    height: 400px;
    border: none;
    border-radius: 5px;
    padding: ${isLargerThan1024&&"20px"};
    @media (max-width: 768px) {
      width: 100%;
    }
  `;

  return (
    <styles.styledElements.FlexContainer
      fldir={isLargerThan1024 ? "row" : "column"}
      ai={isLargerThan1024? "start":"center"}
      gap="20px"
    >
      <styles.styledElements.FlexContainer jc="center" ai="center" width="100%">
        <ContactForm />
      </styles.styledElements.FlexContainer>
      <styles.styledElements.FlexContainer
        jc="center"
        fldir="column"
        ai="center"
        p={styles.paddings.medium}
      >
        <SectionHeadings
          title="FIND US HERE"
          showBBs={false}
          showBT={false}
          jc="center"
        />
        <MapIframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d425894.35179636255!2d55.30286891097841!3d25.425475630786146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5f812e4df861%3A0xdf74490688361b0f!2sSKYMAT%20BUILDING%20MAT.%20TRDG.!5e0!3m2!1sen!2sae!4v1724226789115!5m2!1sen!2sae"
          allowFullScreen
        ></MapIframe>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
}
