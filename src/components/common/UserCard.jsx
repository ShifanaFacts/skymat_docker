"use client";
import React, { useEffect, useState } from "react";
import { useMediaQuery } from "@chakra-ui/react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { MdOutlineMail } from "react-icons/md";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { FaRegUser } from "react-icons/fa";
import crypto from "crypto";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalCloseButton,
  ModalBody,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Stack,
  Checkbox,
  Button,
  useToast,
} from "@chakra-ui/react";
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
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const { userId, setUserEmail } = useUserContext();
  const [PWDresetLink, setPWDresetLink] = useState(null);

  useEffect(() => {
    if (userId) {
      getUserDetails();
    }
  }, [userId]);
  // functions
  const toast = useToast();

  const getUserDetails = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "/api/secure_gate",
        {
          containerId: ["GetUserDetails"],
          customerID: userId,
        },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "application/json",
          },
        }
      );

      if (response?.data?.[0]?.data?.userdetails) {
        const thedData = response?.data?.[0]?.data?.userdetails;
        if (thedData?.[0]?.PARTYMST_EMAIL_ID1) {
          setUserEmail(thedData?.[0]?.PARTYMST_EMAIL_ID1);
        }
        setUserDetails(thedData);
      }
    } catch (error) {
      console.error(error);
      return null;
    }
  };
  const handleResetPassword = async () => {
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["passwordResetLink"],
        email: resetEmail,
      });

      if (response?.data?.[0]?.data?.resetpassword) {
        const data = response?.data?.[0]?.data?.resetpassword?.[0]?.resetlink;
        setPWDresetLink(data);
        let passwordResetTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Password Reset</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        .header {
            text-align: center;
            padding-bottom: 20px;
            border-bottom: 1px solid #ddd;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            color: #333;
        }
        .content {
            padding: 20px 0;
            text-align: center;
        }
        .content h2 {
            font-size: 20px;
            color: #333;
            margin-bottom: 10px;
        }
        .button {
            display: inline-block;
            padding: 12px 20px;
            font-size: 18px;
            font-weight: bold;
      margin-bottom:30px;
            color: #ffffff;
            background-color: #007BFF;
            text-decoration: none;
            border-radius: 5px;
            margin-top: 20px;
        }
        .button:hover {
            background-color: #0056b3;
        }
        .footer {
            text-align: center;
            padding-top: 20px;
            border-top: 1px solid #ddd;
            font-size: 14px;
            color: #777;
        }
        .footer a {
            color: #007BFF;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <h1>Password Reset Request</h1>
        </div>

        <!-- Content -->
        <div class="content">
    
            <p>You recently requested to reset your password. Click the button below to proceed:</p>
            <a href=${data} class="button">Reset Password</a>
            <p>If you did not request a password reset, please ignore this email or contact support.</p>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p>Thank you,<br>SKYMAT BUILDING MATERIALS LLC</p>
            <p>Need help? <a href="mailto:info@skymat.co">Contact Support</a></p>
        </div>
    </div>
</body>
</html>
`;
        sendCustomEmail(
          resetEmail,
          "SKYMAT - Password Reset Link",
          passwordResetTemplate,
          ""
        );
        // await sendEmail(
        //   resetEmail,
        //   "SKYMAT - Password Reset Link",
        //   data,
        //   "Click the link to reset your password: "
        // );
        setTimeout(() => {
          setShowResetPassword(false);
          setPWDresetLink(null);
          setResetUsername("");
          setResetEmail("");
        }, 4000);
      } else {
        toast({
          title: "Error",
          description: "No user found with this username or email.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "An error occurred while sending the reset email.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };
  console.log(userDetails, "userDetails");
  return (
    <>
      <Modal
        isOpen={showResetPassword}
        onClose={() => setShowResetPassword(false)}
      >
        <ModalOverlay
          bg="none"
          backdropFilter="auto"
          backdropInvert="20%"
          backdropBlur="2px"
        />
        <ModalContent>
          <ModalBody>
            <Stack spacing={4} marginTop={5}>
              <FormControl id="email">
                <FormLabel style={styles.textStyles.paragraphStyles}>
                  Enter your email
                </FormLabel>
                <Input
                  type="email"
                  placeholder="username@gmail.com"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                />
              </FormControl>
              <Button
                style={{
                  ...styles.textStyles.gradientButtonStyle,
                  fontWeight: 400,
                }}
                onClick={handleResetPassword}
                marginTop={3}
              >
                {PWDresetLink ? "Check your email" : "Get Password Reset Link"}
              </Button>
              <Button
                variant="link"
                onClick={() => setShowResetPassword(false)}
                style={{
                  marginTop: "10px",
                  color: styles.colors.green[600],
                  fontWeight: 400,
                }}
              >
                Back to Login
              </Button>
            </Stack>
          </ModalBody>
        </ModalContent>
      </Modal>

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
              {userDetails?.[0]?.USER_NAME}||{userDetails?.[0]?.PARTYMST_DESC}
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
              {/* {userDetails?.[0]?.PARTYMST_DESC} */}
            </p>
          </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>

        <StyledButton onClick={() => setShowResetPassword(true)}>
          Reset Password
        </StyledButton>
        {/* <StyledButton>
                EDIT PROFILE
                <FaRegEdit style={{ fontSize: "18px" }} />
            </StyledButton> */}
      </styles.styledElements.FlexContainer>
    </>
  );
};

export default UserCard;
