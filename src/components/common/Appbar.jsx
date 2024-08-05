'use client'
import React from 'react';
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
// styles
import styles from '@/styles/styles';

import { useMediaQuery } from '@chakra-ui/react';

const Appbar = () => {
  const [isLargerThan576] = useMediaQuery('(min-width: 576px)');


  return (
    <styles.styledElements.FlexContainer bgc="#1A3636" color="#fff" fldir="row" jc="flex-end" p={isLargerThan576 ? "10px 40px" : "10px 10px"}>
      <styles.styledElements.FlexContainer gap="20px" jc="flex-end">
        <FaFacebookF style={styles.iconStyle.iconDefaultStyle} />
        <FaInstagram style={styles.iconStyle.iconDefaultStyle} />
        <FaWhatsapp style={styles.iconStyle.iconDefaultStyle} />
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  )
}

export default Appbar