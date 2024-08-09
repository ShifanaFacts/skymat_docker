'use client'
import React from 'react';
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
// styles
import styles from '@/styles/styles';
import { useMediaQuery } from '@chakra-ui/react';

const AppBarStyle = {
  background: "rgb(56,161,219)",
  background:
    "linear-gradient(90deg, rgba(56,161,219,1) 27%, rgba(86,61,145,0.9641106442577031) 100%)",
};

const Appbar = () => {
  const [isLargerThan576] = useMediaQuery('(min-width: 576px)');


  return (
    <styles.styledElements.FlexContainer style={AppBarStyle} color="#fff" fldir="row" jc="flex-end" p={isLargerThan576 ? "10px 40px" : "10px 10px"}>
      <styles.styledElements.FlexContainer gap="20px" jc="flex-end">
        <FaFacebookF style={styles.iconStyle.iconDefaultStyle} onClick={() => window.open('https://www.facebook.com', '_blank')}/>
        <FaInstagram style={styles.iconStyle.iconDefaultStyle} onClick={() => window.open('https://www.instagram.com', '_blank')}/>
        <FaWhatsapp style={styles.iconStyle.iconDefaultStyle} onClick={() => window.open('whatsapp://', '_blank')}/>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  )
}

export default Appbar