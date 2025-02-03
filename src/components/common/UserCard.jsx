"use client";
import React, { useEffect, useState } from "react";
import { useMediaQuery } from "@chakra-ui/react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { MdOutlineMail } from "react-icons/md";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";
import { Button } from "@chakra-ui/react";
import { FaRegEdit } from "react-icons/fa";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";

const StyledImage = styled.img`
  width: 200px;
  height: 200px;
`;

const StyledButton = styled.button`
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 14px;
  border-radius: 5px;
  outline: none;
  border: none;
  padding: 10px 20px;
  transition: background-color 0.5s ease-in-out;
  background: rgb(8, 113, 184);
  background: linear-gradient(
    90deg,
    rgba(8, 113, 184, 0.9052871148459384) 40%,
    rgba(86, 61, 145, 0.9248949579831933) 61%
  );

  &:hover {
    background: rgb(86, 61, 145);
    background: linear-gradient(
      90deg,
      rgba(86, 61, 145, 1) 21%,
      rgba(8, 113, 184, 0.9052871148459384) 73%
    );
  }
`;

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const UserCard = () => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
    const [userDetails, setUserDetails] = useState([]);

    const { userId, setUserEmail } = useUserContext();

    useEffect(() => {
        if (userId) {
            getUserDetails();
        }
    }, [userId]);
    // functions

    const getUserDetails = async () => {
        try {
            const token = localStorage.getItem('token');

            const response = await axios.post(
                '/api/secure_gate',
                {
                    containerId: ["GetUserDetails"],
                    customerID: userId,
                },
                {
                    headers: {
                        Authorization: token ? `Bearer ${token}` : '',
                        "Content-Type": "application/json",
                    },
                }
            );

            if (response?.data?.[0]?.data?.userdetails) {
                const thedData = response?.data?.[0]?.data?.userdetails;
                if (thedData?.[0]?.PARTYMST_EMAIL_ID1) {
                    setUserEmail(thedData?.[0]?.PARTYMST_EMAIL_ID1)
                }
                setUserDetails(thedData);

            }
        } catch (error) {
            console.error(error);
            return null;
        }
    };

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
                    <p style={styles.textStyles.paragraphStyles}>
                        {userDetails?.[0]?.PARTYMST_DESC}
                    </p>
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
                    <p style={styles.textStyles.paragraphStyles}>
                        {userDetails?.[0]?.PARTYMST_EMAIL_ID1}
                    </p>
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
                    <p style={styles.textStyles.paragraphStyles}>
                        {userDetails?.[0]?.PARTYMST_TEL1}
                    </p>
                    <MdOutlinePhoneAndroid />
                </styles.styledElements.FlexContainer>
            </styles.styledElements.FlexContainer>

            {/* <StyledButton>
                EDIT PROFILE
                <FaRegEdit style={{ fontSize: "18px" }} />
            </StyledButton> */}
        </styles.styledElements.FlexContainer>
    );
};

export default UserCard;
