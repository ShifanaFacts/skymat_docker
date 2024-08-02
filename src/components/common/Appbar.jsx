'use client'
import React from 'react';
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
// styles
import styles from '@/styles/styles';


const Appbar = () => {


  return (
    <styles.styledElements.FlexContainer bgc="#1A3636" color="#fff" jc="space-between" p="10px 40px">
      <div>
        <h1>SKYMAT</h1>
      </div>
      <styles.styledElements.FlexContainer gap="20px">
        <FaFacebookF style={styles.iconStyle.iconDefaultStyle} />
        <FaInstagram style={styles.iconStyle.iconDefaultStyle} />
        <FaWhatsapp style={styles.iconStyle.iconDefaultStyle} />
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  )
}

export default Appbar