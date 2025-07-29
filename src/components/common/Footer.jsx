"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaLinkedin,
} from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";
import { IoLocationOutline } from "react-icons/io5";
import { MdLocalPhone } from "react-icons/md";

import {
  Box,
  Image,
  Text,
  Input,
  Flex,
  Tooltip,
  Button,
  IconButton,
  useMediaQuery,
  Select,
  Skeleton,
  background,
  useToast,
} from "@chakra-ui/react";
const footerContainerStyle =
  "border-t border-gray-200 py-12 bg-gradient-to-r from-gray-50 to-blue-50";
const footerLogoStyle = "w-48 rounded-md";
const footerParaStyles = "text-gray-600 font-medium flex flex-col gap-3";
const footerHeadingStyle =
  "text-gray-800 font-semibold mb-3 text-lg tracking-wide";

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  return (
    <div
      className={footerContainerStyle}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className=" container flex flex-col md:flex-row gap-4 md:gap-8 justify-between px-4 md:px-10">
        {isLargerThan480 && <FooterColumns />}
        <motion.div variants={itemVariants} className="w-full md:w-1/2 ">
          <h3 className={footerHeadingStyle}>CONTACT INFO</h3>
          <ul className={`${footerParaStyles} text-sm`}>
            <motion.li variants={itemVariants}>
              <a
                href="https://maps.app.goo.gl/nvphCSwccnJZfH6i9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors"
              >
                <IoLocationOutline className="text-green-600" />
                Head office: P.O Box 3350, New Industrial Area, Umm Al Thoub,
                Umm Al Quwain, UAE
              </a>
            </motion.li>
            <motion.li variants={itemVariants}>
              <a
                href="https://maps.app.goo.gl/3dB6uLz6beUHakjz7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors"
              >
                <IoLocationOutline className="text-green-600" />
                Sharjah Branch: P.O Box 3350, B14 WH1/2, MAG Logistics Park,
                Industrial Area 18, Maleha Road, Sharjah, UAE
              </a>
            </motion.li>
            <motion.li variants={itemVariants}>
              <a
                href="tel:+971067672327"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <MdLocalPhone className="text-gray-600" />
                06 76 72327
              </a>
            </motion.li>
            <motion.li variants={itemVariants}>
              <a
                href="mailto:info@skymat.co"
                className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors"
              >
                <TfiEmail className="text-purple-600" />
                info@skymat.co
              </a>
            </motion.li>
          </ul>
        </motion.div>
        <motion.div variants={itemVariants} className="w-full md:w-1/5">
          <h3 className={footerHeadingStyle}>CONNECT WITH US</h3>
          <ul className={`${footerParaStyles} text-sm`}>
            <motion.li variants={itemVariants}>
              <a
                href="https://www.facebook.com/skymatbmtllc/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <FaFacebookF className="text-blue-600" />
                Facebook
              </a>
            </motion.li>
            <motion.li variants={itemVariants}>
              <a
                href="https://wa.me/97165245067"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-green-500 transition-colors"
              >
                <FaWhatsapp className="text-green-500" />
                WhatsApp
              </a>
            </motion.li>
            <motion.li variants={itemVariants}>
              <a
                href="https://www.instagram.com/skymat_bmtllc/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-pink-500 transition-colors"
              >
                <FaInstagram className="text-pink-500 p-0.5 rounded-sm bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600" />
                Instagram
              </a>
            </motion.li>
            <motion.li variants={itemVariants}>
              <a
                href="https://www.linkedin.com/company/skymat-building-materials-trading-l-l-c/"
                target="_blank"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-700 transition-colors"
              >
                <FaLinkedin className="text-blue-700" />
                LinkedIn
              </a>
            </motion.li>
          </ul>
        </motion.div>
        {!isLargerThan480 && <FooterColumns />}
      </div>
    </div>
  );
};

const FooterColumns = () => {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");

  return (
    <motion.div className="flex flex-col gap-3  md:gap-8">
      <motion.div variants={itemVariants}>
        {isLargerThan480 && (
          <img
            src="/assets/images/logo/logo.jpg"
            alt="Logo"
            className={footerLogoStyle}
          />
        )}
        <ul className={`${footerParaStyles} mt-6 text-sm`}>
          <motion.li variants={itemVariants}>
            <a
              href="/online/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-500 hover:text-blue-700 transition-colors"
            >
              Terms and Conditions
            </a>
          </motion.li>
          <motion.li variants={itemVariants}>
            <a
              href="/online/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-500 hover:text-blue-700 transition-colors"
            >
              Privacy Policy
            </a>
          </motion.li>
        </ul>
        <motion.p
          variants={itemVariants}
          className="text-gray-500 text-[10px] mt-6 md:text-sm"
        >
          © 2025 Skymat Building Materials Trading LLC. All rights reserved.
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

export default Footer;
