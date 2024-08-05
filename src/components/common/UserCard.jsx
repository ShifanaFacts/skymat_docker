"use client";
import React from "react";
import { useMediaQuery } from "@chakra-ui/react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { MdOutlineMail } from "react-icons/md";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";
import { Button } from "@chakra-ui/react";
import { FaRegEdit } from "react-icons/fa";

const StyledImage = styled.img`
  width: 200px;
  height: 200px;
`;

const UserCard = () => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    return (
        <styles.styledElements.FlexContainer
            br={styles.radius.medium}
            bgc={styles.colors.white[300]}
            shadow={styles.shadows.primary}
            width={isLargerThan576 ? "350px" : "100%"}
            height="fit-content"
            fldir="column"
            gap="20px"
            p={styles.paddings.large}
        >
            <styles.styledElements.FlexContainer jc="center">
                <StyledImage src="/assets/icons/man.png" />
            </styles.styledElements.FlexContainer>
            <styles.styledElements.FlexContainer fldir="column" gap="20px">
                <styles.styledElements.FlexContainer
                    shadow={styles.shadows.tertiary}
                    p={styles.paddings.small}
                    br={styles.radius.small}
                    ai="center"
                    jc="space-between"
                    gap="5px"
                >
                    <p style={styles.textStyles.paragraphStyles}>Abhijith K Rajendran</p>
                    <FaRegUser />
                </styles.styledElements.FlexContainer>
                <styles.styledElements.FlexContainer
                    shadow={styles.shadows.tertiary}
                    p={styles.paddings.small}
                    br={styles.radius.small}
                    ai="center"
                    jc="space-between"
                    gap="5px"
                >
                    <p style={styles.textStyles.paragraphStyles}>abhijith@facts.ae</p>
                    <MdOutlineMail />
                </styles.styledElements.FlexContainer>
                <styles.styledElements.FlexContainer
                    shadow={styles.shadows.tertiary}
                    p={styles.paddings.small}
                    br={styles.radius.small}
                    ai="center"
                    jc="space-between"
                    gap="5px"
                >
                    <p style={styles.textStyles.paragraphStyles}>055 899 3906</p>
                    <MdOutlinePhoneAndroid />
                </styles.styledElements.FlexContainer>
            </styles.styledElements.FlexContainer>
            <Button
                style={{
                    background: styles.colors.yellow[700],
                    color: styles.colors.white[100],
                    display: "flex",
                    gap: "10px",
                }}
            >
                EDIT PROFILE
                <FaRegEdit />
            </Button>
        </styles.styledElements.FlexContainer>
    );
};

export default UserCard;
