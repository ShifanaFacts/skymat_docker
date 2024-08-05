"use client";
import styles from "@/styles/styles";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  FormControl,
  FormLabel,
  Input,
  Stack,
  Button,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { color } from "framer-motion";
import { useEffect, useState } from "react";
import { BiHide } from "react-icons/bi";
import { BiShowAlt } from "react-icons/bi";
import { PiSmileySadBold } from "react-icons/pi";

const logoStyle = {
  width: "150px",
};

const AuthPopups = ({ isLoginOpen, onCloseLogin }) => {
  const toast = useToast();
  const [showSignup, setShowSignup] = useState(false);
  const [passwordIsStrong, setPasswordStrong] = useState(false);
  const [signupData, setSignpData] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    passwordMatched();
  }, [signupData]);

  const handleLogin = () => {
    toast({
      title: "Logged in.",
      description: "You've successfully logged in.",
      status: "success",
      duration: 5000,
      isClosable: true,
    });
    onCloseLogin();
  };

  const handleSignup = () => {
    toast({
      title: "Signed up.",
      description: "You've successfully signed up.",
      status: "success",
      duration: 5000,
      isClosable: true,
    });
    onCloseSignup();
  };

  const handleSignupDetailsChange = (e) => {
    setSignpData({ ...signupData, [e.target.name]: e.target.value });
  };

  const passwordMatched = () => {
    const { password, confirmPassword } = signupData;
    // Function to validate password strength
    const isPasswordStrong = (password) => {
      // At least one uppercase letter
      const hasUppercase = /[A-Z]/.test(password);
      // At least one lowercase letter
      const hasLowercase = /[a-z]/.test(password);
      // At least one number
      const hasNumber = /[0-9]/.test(password);
      // At least one special character
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
      // Minimum length of 8 characters
      const isValidLength = password.length >= 8;

      return (
        hasUppercase &&
        hasLowercase &&
        hasNumber &&
        hasSpecialChar &&
        isValidLength
      );
    };

    if (password && isPasswordStrong(password)) {
      setPasswordStrong(true);
    } else {
      setPasswordStrong(false);
    }
  };

  return (
    <>
      {/* Login Modal */}
      <Modal
        isOpen={isLoginOpen}
        onClose={() => {
          onCloseLogin();
        }}
      >
        <ModalOverlay
          bg="none"
          backdropFilter="auto"
          backdropInvert="80%"
          backdropBlur="2px"
        />
        <ModalContent>
          <img src="/assets/images/logo/logo.png" style={logoStyle} />
          {/* <ModalHeader>Login</ModalHeader> */}
          <ModalCloseButton />
          {showSignup ? (
            <ModalBody>
              <Stack spacing={4} marginTop={5}>
                <FormControl id="email">
                  <FormLabel style={styles.textStyles.paragraphStyles}>
                    Email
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
                      name="email"
                      placeholder="username@gmail.com"
                      onChange={handleSignupDetailsChange}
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
                      type="text"
                      placeholder="********"
                      name="password"
                      onChange={handleSignupDetailsChange}
                    />
                  </styles.styledElements.FlexContainer>
                </FormControl>
                <FormControl id="confirm-password">
                  <FormLabel style={styles.textStyles.paragraphStyles}>
                    Confirm password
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
                      type="text"
                      placeholder="********"
                      name="confirmPassword"
                      onChange={handleSignupDetailsChange}
                    />
                  </styles.styledElements.FlexContainer>
                </FormControl>
                <p
                  style={{
                    ...styles.textStyles.paragraphStyles,
                    color: passwordIsStrong
                      ? styles.colors.green[600]
                      : styles.colors.red[600],
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  {signupData?.password &&
                    passwordIsStrong &&
                    "Strong password"}
                  {signupData?.password && !passwordIsStrong && "Weak password"}
                </p>

                <p
                  style={{
                    ...styles.textStyles.paragraphStyles,
                    color: passwordIsStrong
                      ? styles.colors.green[600]
                      : styles.colors.red[600],
                  }}
                >
                  {signupData?.password &&
                    signupData?.confirmPassword &&
                    signupData?.password !== signupData?.confirmPassword &&
                    "Password mismatch"}
                </p>
                <Button
                  style={{
                    background: styles.colors.green[700],
                    color: styles.colors.white[100],
                  }}
                  onClick={handleSignup}
                  //   marginTop={5}
                  mb={5}
                  disabled={passwordIsStrong ? false : true}
                >
                  Sign Up
                </Button>
                <p style={{ ...styles.textStyles.paragraphStyles }}>
                  Already have an account?{" "}
                  <span
                    style={{
                      ...styles.textStyles.paragraphStyles,
                      cursor: "pointer",
                      color: styles.colors.green[600],
                    }}
                    onClick={() => {
                      setShowSignup(false);
                    }}
                  >
                    Sign in
                  </span>
                </p>
              </Stack>
            </ModalBody>
          ) : (
            <ModalBody spacing={4}>
              <Stack spacing={4} marginTop={5}>
                <FormControl id="email">
                  <FormLabel style={styles.textStyles.paragraphStyles}>
                    Email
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
                      placeholder="username@gmail.com"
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
                    />
                    <BiHide />
                  </styles.styledElements.FlexContainer>
                </FormControl>
                <Button
                  style={styles.textStyles.gradientButtonStyle}
                  onClick={handleLogin}
                  marginTop={5}
                  mb={5}
                >
                  Login
                </Button>
                <p style={{ ...styles.textStyles.paragraphStyles }}>
                  Don't have an account?{" "}
                  <span
                    style={{
                      ...styles.textStyles.paragraphStyles,
                      cursor: "pointer",
                      color: styles.colors.green[600],
                    }}
                    onClick={() => {
                      setShowSignup(true);
                    }}
                  >
                    Signup
                  </span>
                </p>
              </Stack>
            </ModalBody>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};

export default AuthPopups;
