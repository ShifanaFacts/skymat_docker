"use client";
import { React, useState, useEffect } from "react";
// import { FaFacebookF } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
// import { FaLinkedinIn } from "react-icons/fa";

// styles
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";

const AppBarStyle = {
  background: "rgb(56,161,219)",
  background:
    "linear-gradient(90deg, rgba(56,161,219,1) 27%, rgba(86,61,145,0.9641106442577031) 100%)",
};

const Appbar = () => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [referrer, setReferrer] = useState("");

  useEffect(() => {
    const referrerUrl = document.referrer;
    setReferrer(referrerUrl);
  }, []);

  return (
    <div
      className={`FlexContainer text-white flex flex-row items-center px-4 py-2 justify-end`}
      style={AppBarStyle}
    >
      {/* Referrer Section */}
      {referrer && referrer == "https://brittaglobal.com/" && (
        <div className="text-xs flex items-center">
          <span className="mr-1">Redirected from:</span>
          <a
            href={referrer}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline"
          >
            {referrer}
          </a>
        </div>
      )}

      {/* Social Media Icons Section */}
      <div className="flex flex-row gap-3">
        <FaLinkedin
          style={styles.iconStyle.iconDefaultStyle}
          onClick={() =>
            window?.open(
              "https://www.linkedin.com/company/skymat-building-materials-trading-l-l-c/"
            )
          }
        />
        <FaFacebookSquare
          style={styles.iconStyle.iconDefaultStyle}
          onClick={() =>
            window?.open("https://www.facebook.com/skymatbmtllc/", "_blank")
          }
        />
        <FaInstagram
          style={styles.iconStyle.iconDefaultStyle}
          onClick={() =>
            window?.open("https://www.instagram.com/skymat_bmtllc/", "_blank")
          }
        />
        <FaWhatsapp
          style={styles.iconStyle.iconDefaultStyle}
          onClick={() => window?.open("whatsapp://", "_blank")}
        />
      </div>
    </div>
  );
};

export default Appbar;
