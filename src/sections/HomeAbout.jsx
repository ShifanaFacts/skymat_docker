"use client";
import React, { useEffect } from "react";
import styled from "styled-components";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";

const AboutSection = ({ AboutImage, AboutContent, MainText }) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  useEffect(() => {
    console.log(AboutImage, AboutContent, MainText, "sssssssssssssssss");
  }, [AboutContent, AboutImage]);

  return (
    <styles.styledElements.FlexContainer
      ai="center"
      fldir={isLargerThan576 ? "row" : "column"}
    >
      {AboutImage && (
        <styles.styledElements.FlexContainer
          fldir="column"
          p={styles.paddings.medium}
          m="20px"
          overflow="hidden"
          ai={isLargerThan576 ? "" : "center"}
        >
          <img
            alt="logo"
            src={AboutImage}
            width={isLargerThan576 ? "400px" : "200px"}
            height="400px"
          />
        </styles.styledElements.FlexContainer>
      )}

      <styles.styledElements.FlexContainer
        width="auto"
        overflow="hidden"
        fldir="column"
        p={isLargerThan576 ? styles.paddings.medium : styles.paddings.medium}
        jc="center"
      >
        <p
          style={
            isLargerThan576
              ? {
                  ...styles.textStyles.homeParagraphStyle,
                  textAlign: "justify",
                  lineHeight: "40px",
                }
              : {
                  ...styles.textStyles.paragraphStyles,
                  textAlign: "justify",
                  lineHeight: "30px",
                }
          }
        >
          <b>{MainText}</b>
          {AboutContent}
        </p>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default AboutSection;
