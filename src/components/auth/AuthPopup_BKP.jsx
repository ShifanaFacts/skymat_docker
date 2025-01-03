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
import { useCartContext } from "@/contexts/CartContext";
// 
const logoStyle = {
  marginTop:"10px",
  width: "150px",
};

// constants
const LOGIN_URL = process.env.NEXT_PUBLIC_LOGIN_PATH;

const AuthPopups = ({ isLoginOpen, onCloseLogin }) => {
  const toast = useToast();
  const [showSignup, setShowSignup] = useState(false);
  const [passwordIsStrong, setPasswordStrong] = useState(false);
  const [signupData, setSignpData] = useState({
    UserName: "",
    Password: "",
  });
  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");


  // context
  const { isLoggededIn, setUserId, setIsLoggedIn, setExpiry, setTriedLogin } = useUserContext();

  useEffect(() => {
    passwordMatched();
  }, [signupData]);

  useEffect(()=>{
    window.addEventListener("keypress",handleKeyPress);

    return () => {
      window.removeEventListener("keypress", handleKeyPress);
    }
  },[])


  const handleKeyPress = (e) => {
    if(e.key === "Enter"){
      // handleLoginClick();
    }
  }
  // functions

  const handleSignInChange = (e) => {
    setError("");
    const theField = e.target.getAttribute("id");
    setSignpData((prev) => {
      return { ...prev, [theField]: e.target.value };
    });
  };
  // hashed password
  const hashPassword = (password) => {
    return crypto.createHash("sha256").update(password).digest("hex");
  };

  // login
  const handleLoginClick = async (e) => {
    const hashedPassword = hashPassword(signupData.Password);
    console.log(hashedPassword,'hashedPassword')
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
          backdropInvert="20%"
          backdropBlur="2px"
        />
        <ModalContent>
          <img src="/assets/images/logo/logo.jpg" style={logoStyle} alt="logo" />
          {/* <ModalHeader>Login</ModalHeader> */}
          <ModalCloseButton onClick={() => setTriedLogin(false)} />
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
                  {signupData?.Password &&
                    passwordIsStrong &&
                    "Strong password"}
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
                      <BiHide onClick={() => setShowPassword(false)} cursor="pointer" />
                    ) : (<BiShow onClick={() => setShowPassword(true)} cursor="pointer" />
                    )}
                  </styles.styledElements.FlexContainer>
                </FormControl>
                <p style={{ ...styles.textStyles.paragraphStyles }}>
                  Forgot password?{" "}<span style={{
                    ...styles.textStyles.paragraphStyles,
                    cursor: "pointer",
                    color: styles.colors.green[600],
                  }}>Click here to reset</span>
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
    </>
  );
};

export default AuthPopups;
