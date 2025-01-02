"use client";
import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import ContactForm from "@/components/common/ContactForm";
import { useMediaQuery } from "@chakra-ui/react";

const PageContainer = styled.div`
  min-height: 100vh;
  padding:30px;
  background: #f9f9f9;
  display: flex;
  flex-direction: column;
  align-items: center;
  background:#fff;
  gap: 40px;
    
  @media (max-width: 576px) {
    flex-direction: column;
    padding: 10px;
    align-items: center;
    gap: 20px;
  }
`;

const HeaderSection = styled.div`
  text-align: center;
  width: 100%;
  max-width: 1200px;
  margin-bottom: 40px;
`;

const Header = styled.h1`
  font-size: ${(props) => (props.isSmallScreen ? "24px" : "36px")};
  font-weight: 700;
  color: #0b60b0;
  margin-bottom: 20px;
`;

const Description = styled.p`
  font-size: ${(props) => (props.isSmallScreen ? "14px" : "18px")};
  line-height: 1.8;
  color: #555;
`;

const Layout = styled.div`
  display: flex;
  flex-direction: row;
  gap: 40px;
  width: 100%;
  max-width: 1200px;
  align-items: stretch;

  @media (max-width: 576px) {
    flex-direction: column;
    align-items: stretch;
    gap: 20px;
  }
`;

const FormContainer = styled.div`
  flex: 1;
  background: #fff;
  padding: ${(props) => (props.isSmallScreen ? "20px" : "30px")};
  border-radius: 5px;
  border:2px solid lightgrey;
  // box-shadow: rgba(0, 0, 0, 0.05) 0px 6px 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const MapContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-height: 100%; 
`;

const MapIframe = styled(motion.iframe)`
  width: 100%;
  height: 50%; /* Divide evenly for stacked maps */
  border: none;
  border-radius: 8px;
  transition: transform 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: scale(1.02);
  }
`;

const Page = () => {
  const isSmallScreen = useMediaQuery("(max-width: 468px)");

  return (
    <PageContainer isSmallScreen={isSmallScreen}>
      <HeaderSection>
        <Header isSmallScreen={isSmallScreen}>Get in Touch</Header>
        <Description isSmallScreen={isSmallScreen}>
          Have questions or need assistance? Reach out to us using the contact form or find us at our office locations below.
        </Description>
      </HeaderSection>

      <Layout isSmallScreen={isSmallScreen}>
        <FormContainer>
          <ContactForm />
        </FormContainer>
        <MapContainer>
          <MapIframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3637.3486345836486!2d55.693392075436236!3d25.543366477489652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5f812e4df861%3A0xdf74490688361b0f!2sSkymat%20Building%20Materials%20Trading%20LLC%2C%20Umm%20Al%20Quwain!5e1!3m2!1sen!2sae!4v1734959351472!5m2!1sen!2sae"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
          <MapIframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3646.4881397516842!2d55.55495987542628!3d25.240445177683213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ef58b9846cdaaeb%3A0x5705953bce0df947!2sSkymat%20Building%20Materials%20Trading%20LLC%2C%20Sharjah%20Branch!5e1!3m2!1sen!2sae!4v1734959391581!5m2!1sen!2sae"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          />
        </MapContainer>
      </Layout>
    </PageContainer>
  );
};

export default Page;
