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
import { useEffect, useState } from "react";
import { BiHide, BiShow } from "react-icons/bi";
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";
import crypto from "crypto";

const logoStyle = {
  marginTop: "10px",
  width: "150px",
};

// constants
const LOGIN_URL = process.env.NEXT_PUBLIC_LOGIN_PATH;
const RESET_PASSWORD_URL = process.env.NEXT_PUBLIC_RESET_PASSWORD_PATH;

const AuthPopups = ({ isLoginOpen, onCloseLogin }) => {
  const toast = useToast();
  const [showSignup, setShowSignup] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [passwordIsStrong, setPasswordStrong] = useState(false);
  const [signupData, setSignpData] = useState({
    UserName: "",
    Password: "",
  });
  const [resetEmail, setResetEmail] = useState("");
  const [resetUsername, setResetUsername] = useState("");
  const [PWDresetLink, setPWDresetLink] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // context
  const {
    setUserId,
    setIsLoggedIn,
    setExpiry,
    setTriedLogin,
  } = useUserContext();

  useEffect(() => {
    passwordMatched();
  }, [signupData]);

  useEffect(() => {
    window.addEventListener("keypress", handleKeyPress);
    return () => {
      window.removeEventListener("keypress", handleKeyPress);
    };
  }, []);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      // handleLoginClick();
    }
  };

  const handleSignInChange = (e) => {
    setError("");
    const theField = e.target.getAttribute("id");
    setSignpData((prev) => ({ ...prev, [theField]: e.target.value }));
  };

  // hashed password
  const hashPassword = (password) => {
    return crypto.createHash("sha256").update(password).digest("hex");
  };

  // login
  const handleLoginClick = async () => {
    const hashedPassword = hashPassword(signupData.Password);
    try {
      const res = await axios.post(LOGIN_URL, {
        Username: signupData.UserName,
        Password: signupData.Password,
      });
      if (res?.data) {
        const theToken = res?.data?.token;
        const expiry = res?.data?.expiration;
        const userId = res?.data?.un;
        setUserId(userId);
        setIsLoggedIn(true);
        setExpiry(expiry);
        localStorage.setItem("token", theToken);
        localStorage.setItem("lgd_un", userId);
      } else {
        setError(res?.data?.error || "An error occurred during login.");
      }
    } catch (err) {
      const errorHandle = err?.response?.data?.title;
      if (errorHandle === "Unauthorized") {
        setError("Invalid username or password.");
      } else {
        setError("An unexpected error occurred. Please try again later.");
      }
    }
  };

  const handleSignup = () => {
    toast({
      title: "Signed up.",
      description: "You've successfully signed up.",
      status: "success",
      duration: 5000,
      isClosable: true,
    });
    onCloseLogin();
  };

  const sendEmail = async (email, subject, text) => {
    let template = ` 
        <html>
        <head>
            <meta charset="UTF-8">
            <title>Email Subject</title>
        </head>
        <body>
            <a href="${text}" style="color: blue; text-decoration: none;">Click to reset the password</a>
        </body>
        </html>  
        `;
    try {
      const response = await axios.post("/api/email", {
        to: email,
        subject: subject,
        text: text,
        amp: template,
      });

      if (response) {
        console.log(response, "email response");
      }
    } catch (err) {
      toast({
        title: "Error",
        description: "An error occurred while sending the email.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  const handleResetPassword = async () => {
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["passwordResetLink"],
        userId: resetUsername,
        email: resetEmail,
      });

      if (response?.data?.[0]?.data?.resetpassword) {
        const data = response?.data?.[0]?.data?.resetpassword?.[0]?.resetlink;
        setPWDresetLink(data);
        await sendEmail(resetEmail, "Password Reset Link", data);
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

  const passwordMatched = () => {
    const { password, confirmPassword } = signupData;
    const isPasswordStrong = (password) => {
      const hasUppercase = /[A-Z]/.test(password);
      const hasLowercase = /[a-z]/.test(password);
      const hasNumber = /[0-9]/.test(password);
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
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
    <Modal isOpen={isLoginOpen} onClose={() => onCloseLogin()}>
      <ModalOverlay
        bg="none"
        backdropFilter="auto"
        backdropInvert="20%"
        backdropBlur="2px"
      />
      <ModalContent>
        <img src="/assets/images/logo/logo.jpg" style={logoStyle} alt="logo" />
        <ModalCloseButton onClick={() => setTriedLogin(false)} />
        {showResetPassword ? (
          <ModalBody>
            <Stack spacing={4} marginTop={5}>
              <FormControl id="username">
                <FormLabel style={styles.textStyles.paragraphStyles}>
                  Enter your username
                </FormLabel>
                <Input
                  type="text"
                  placeholder="username"
                  value={resetUsername}
                  onChange={(e) => setResetUsername(e.target.value)}
                />
              </FormControl>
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
        ) : showSignup ? (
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
                {signupData?.Password && passwordIsStrong && "Strong password"}
                {signupData?.Password && !passwordIsStrong && "Weak password"}
              </p>

              <p
                style={{
                  ...styles.textStyles.paragraphStyles,
                  color: passwordIsStrong
                    ? styles.colors.green[600]
                    : styles.colors.red[600],
                }}
              >
                {signupData?.Password &&
                  signupData?.confirmPassword &&
                  signupData?.Password !== signupData?.confirmPassword &&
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
                Already have an account?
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
              <p className="text-red-700">{error}</p>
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
                    id="UserName"
                    placeholder="username"
                    onChange={handleSignInChange}
                  />
                </styles.styledElements.FlexContainer>
              </FormControl>
              <FormControl id="Password">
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
                    id="Password"
                    p={0}
                    type={showPassword ? "text" : "password"}
                    placeholder="**********"
                    onChange={handleSignInChange}
                  />
                  {showPassword ? (
                    <BiHide
                      onClick={() => setShowPassword(false)}
                      cursor="pointer"
                    />
                  ) : (
                    <BiShow
                      onClick={() => setShowPassword(true)}
                      cursor="pointer"
                    />
                  )}
                </styles.styledElements.FlexContainer>
              </FormControl>
              <p style={{ ...styles.textStyles.paragraphStyles }}>
                Forgot password?{" "}
                <span
                  style={{
                    ...styles.textStyles.paragraphStyles,
                    cursor: "pointer",
                    color: styles.colors.green[600],
                  }}
                  onClick={() => setShowResetPassword(true)}
                >
                  Click here to reset
                </span>
              </p>

              <Button
                style={styles.textStyles.gradientButtonStyle}
                onClick={handleLoginClick}
                marginTop={3}
                mb={3}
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
  );
};

export default AuthPopups;
