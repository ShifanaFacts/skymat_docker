'use client'
import React from 'react';
// import { FaFacebookF } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
// import { FaLinkedinIn } from "react-icons/fa";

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
    <div className='FlexContainer text-white flex flex-row justify-end px-2 py-2' style={AppBarStyle} p={isLargerThan576 ? "10px 40px" : "10px 10px"}>
      <div className='  flex flex-row  justify-end px-2 py-1 gap-2' gap="25px" jc="flex-end">
        <FaLinkedin style={styles.iconStyle.iconDefaultStyle} onClick={() => window?.open('https://www.linkedin.com/company/skymat-building-materials-trading-l-l-c/')} />
        <FaFacebookSquare style={styles.iconStyle.iconDefaultStyle} onClick={() => window?.open('https://www.facebook.com/skymatbmtllc/', '_blank')} />
        <FaInstagram style={styles.iconStyle.iconDefaultStyle} onClick={() => window?.open('https://www.instagram.com/skymat_bmtllc/', '_blank')} />
        <FaWhatsapp style={styles.iconStyle.iconDefaultStyle} onClick={() => window?.open('whatsapp://', '_blank')} />
      </div>
    </div>
  )
}

export default Appbar