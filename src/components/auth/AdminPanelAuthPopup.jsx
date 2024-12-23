"use client";
import styles from "@/styles/styles";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalCloseButton,
  ModalBody,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Button,
  useToast,
} from "@chakra-ui/react";
import { BiHide } from "react-icons/bi";
import { useState } from "react";
import { useUserContext } from "@/contexts/UserContext";
import { FieldAlreadyExistsError } from "pdf-lib";

import axios from "axios";

const logoStyle = {
  marginTop:"10px",
  width: "150px",
};


const AdminPanelAuthPopup = ({ isLoginOpen, onCloseLogin }) => {
  const toast = useToast();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  // context
  const { setUserId, setIsLoggedIn, setExpiry } = useUserContext();

  const handleLoginClick = async (e) => {
    try {
      const response = await axios.post(
        '/api/open_gate',
        {
          containerId: ["admin"],
          username: username,
          password: password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response?.data?.[0]?.data?.admin) {
        const data = response?.data?.[0]?.data?.admin?.[0]
        const adminId = data.admin_id
        if(data?.role !== "Admin"){
          setError("You are not authorized to access this page.");
          toast({
            title: "Access Denied.",
            description: "You are not authorized to access this page.",
            status: "error",
            duration: 5000,
            isClosable: true,
          });
          return;
        }
        setUserId(adminId);
        setIsLoggedIn(true);
        localStorage.setItem("token", data?.role);
        localStorage.setItem("lgd_ad", adminId);
        toast({
          title: "Login Successful.",
          description: "You've successfully logged in.",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        onCloseLogin();
      } else {
        setError("Invalid username or password.");
        toast({
          title: "Login Failed.",
          description: "Invalid username or password.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }
    } catch (err) {
      console.log(err)
    }
  };

  return (
    <>
      {/* Login Modal */}
      <Modal
        isOpen={isLoginOpen}
        onClose={onCloseLogin}
      >
        <ModalOverlay
          bg="none"
          backdropFilter="auto"
          backdropInvert="80%"
          backdropBlur="2px"
        />
        <ModalContent>
          <ModalCloseButton />
          <img src="/assets/images/logo/logo.jpg" style={logoStyle} alt="logo" />
          <ModalBody spacing={4}>
            <Stack spacing={4} marginTop={5}>
              <FormControl id="email">
                <FormLabel style={styles.textStyles.paragraphStyles}>
                  Username
                </FormLabel>
                <styles.styledElements.FlexContainer
                  ai="center"
                  p={styles.paddings.small}
                  br={styles.radius.small}
                  style={{
                    border: `1px solid ${styles.colors.black[200]}`,
                  }}
                >
                  <Input
                    variant="Input"
                    border="none"
                    outline="none"
                    p={0}
                    type="email"
                    placeholder="username"
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </styles.styledElements.FlexContainer>
              </FormControl>
              <FormControl id="password">
                <FormLabel style={styles.textStyles.paragraphStyles}>
                  Password
                </FormLabel>
                <styles.styledElements.FlexContainer
                  ai="center"
                  p={styles.paddings.small}
                  br={styles.radius.small}
                  style={{
                    border: `1px solid ${styles.colors.black[200]}`,
                  }}
                >
                  <Input
                    variant="Input"
                    border="none"
                    outline="none"
                    p={0}
                    type="password"
                    placeholder="**********"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <BiHide />
                </styles.styledElements.FlexContainer>
              </FormControl>
              {error && (
                <p
                  style={{
                    ...styles.textStyles.paragraphStyles,
                    color: styles.colors.red[600],
                  }}
                >
                  {error}
                </p>
              )}
              <Button
                style={styles.textStyles.gradientButtonStyle}
                onClick={handleLoginClick}
                marginTop={5}
                mb={5}
              >
                Login
              </Button>
            </Stack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default AdminPanelAuthPopup;
