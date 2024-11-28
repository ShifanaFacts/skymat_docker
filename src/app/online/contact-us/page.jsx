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
    padding: ${isLargerThan1024 && "20px"};
    @media (max-width: 768px) {
      width: 100%;
    }
  `;

  return (
    <styles.styledElements.FlexContainer
      fldir={isLargerThan1024 ? "row" : "column"}
      ai={isLargerThan1024 ? "start" : "center"}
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
          src="https://www.google.com/maps/d/u/0/embed?mid=1TVu0rZtaTEt4QsaD9sjS0r-_1Coqpek&ehbc=2E312F&noprof=1"
          allowFullScreen = {false}
        ></MapIframe>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
}
