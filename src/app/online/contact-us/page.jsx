"use client";
import React from "react";
import styled from "styled-components";
import styles from "@/styles/styles";
import ContactForm from "@/components/common/ContactForm";
import SectionHeadings from "@/components/common/SectionHeadings";
import { useMediaQuery } from "@chakra-ui/react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");

  // styles
  const MapIframe = styled(motion.iframe)`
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
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <ContactForm />
        </motion.div>
      </styles.styledElements.FlexContainer>

      <styles.styledElements.FlexContainer
        jc="center"
        fldir="column"
        ai="center"
        p={styles.paddings.medium}
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <SectionHeadings
            title="FIND US HERE"
            showBBs={false}
            showBT={false}
            jc="center"
          />
        </motion.div>

        <MapIframe
          src="https://www.google.com/maps/d/u/0/embed?mid=1TVu0rZtaTEt4QsaD9sjS0r-_1Coqpek&ehbc=2E312F&noprof=1"
          allowFullScreen={false}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        />
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
}
