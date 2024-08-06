"use client";
import React from "react";
import styled from "styled-components";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";

const AboutSection = () => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    return (
        <styles.styledElements.FlexContainer ai="center" fldir={isLargerThan576 ? "row" : "column"}>
            <styles.styledElements.FlexContainer
                fldir="column"
                p={isLargerThan576 ? styles.paddings.medium : styles.paddings.medium}
                m="20px"
                overflow="hidden"
            >
                <img src="/assets/images/logo/seal1.png" width="400px" height="400px" />
            </styles.styledElements.FlexContainer>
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
                            ? { ...styles.textStyles.homeParagraphStyle, textAlign: "justify", lineHeight: "40px" }
                            : { ...styles.textStyles.paragraphStyles, textAlign: "justify",lineHeight: "30px" }
                    }

                >
                    <b>TRITOSIL W70 FR</b>  is a low modulus, one-component, neutral silicone
                    sealant that forms a Fire & Smoke spread resistant elastic sealing and
                    is specially designed for weather sealing of expansion joints where a
                    Fire & smoke spread rating is required. TRITOSIL W70 FR is fire rated
                    for up to 4 hours and has excellent adhesion to a wide range of porous
                    substrates. It is used for facades, and curtain walls, and it is also
                    suitable for use in penetration, like cable or piping passage, through
                    fire-rated structures. It has been tested to EN 1366-4 Standard.
                </p>
            </styles.styledElements.FlexContainer>




        </styles.styledElements.FlexContainer>
    );
};

export default AboutSection;
