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
  Textarea,
  Stack,
  Checkbox,
  Button,
  useToast,
  FormErrorMessage,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { BiHide, BiShow } from "react-icons/bi";
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";
import { useCartContext } from "@/contexts/CartContext";
import LoadingSpinner from "@/components/animated/Spinner";
import styled from "styled-components";
import { FiCheckCircle } from "react-icons/fi";
const logoStyle = {
  marginTop: "10px",
  width: "150px",
};
const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4);
  display: ${({ show }) => (show ? "flex" : "none")};
  justify-content: center;
  align-items: center;
  z-index: 1600;
`;

const PopUpBody = styled.div`
  position: relative;
  background: #fff; /* light green */
  padding: 2rem;
  border-radius: 12px;
  max-width: 400px;
  text-align: center;
  animation: fadeInUp 0.3s ease-out;

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const Title = styled.h3`
  font-size: 1.4rem;
  font-weight: bold;
  color: #000;
  margin: 0.5rem 0;
`;

const Message = styled.p`
  font-size: 1rem;
  color: #000;
  font-weight: 600;
`;

const SecondaryText = styled.p`
  font-size: 0.95rem;
  color: #000;
  margin-top: 0.5rem;
`;

const IconWrapper = styled.div`
  font-size: 3rem;
  color: #28a745; /* success green */
  margin-bottom: 0.5rem;
  display: flex;
  justify-content: space-between;
  flex-direction: row;
`;

const CloseButton = styled.button`
  font-size: 2rem;
  color: #000;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: #0f5132;
  }
`;

// constants
const LOGIN_URL = process.env.NEXT_PUBLIC_LOGIN_PATH;
const RESET_PASSWORD_URL = process.env.NEXT_PUBLIC_RESET_PASSWORD_PATH;

const AuthPopups = ({ isLoginOpen, onCloseLogin }) => {
  const toast = useToast();
  const [showSignup, setShowSignup] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [signupData, setSignpData] = useState({
    signupEmail: "",
    name: "",
    signupPassword: "",
    ConfirmPassword: "",
    Password: "",
  });
  const [resetEmail, setResetEmail] = useState("");
  const [resetUsername, setResetUsername] = useState("");
  const [PWDresetLink, setPWDresetLink] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [otpVerified, setOTPverified] = useState(false);
  const [otpSent, setOTPsent] = useState(false);
  const [otp, setOTP] = useState("");
  const [error, setError] = useState("");
  const [existingUser, setExistingUser] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [generatedOTP, setGeneratedOTP] = useState(null);
  const [showExtUserMsg, setShowNoExtUserMsg] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [guestCartPresent, setGuestCartPresent] = useState([]);
  const [guestCartItems, setGuestCartItems] = useState([]);
  const [signupErrors, setSignupErrors] = useState({});

  const [title, setTitle] = useState("");
  // context
  const { setUserId, setIsLoggedIn, setExpiry, setTriedLogin, userEmail } =
    useUserContext();
  // context
  const {
    products,
    requestedProducts,
    updateRequestCount,
    updateCartCount,
    setRequestedProducts,
    setProducts,
  } = useCartContext();
  useEffect(() => {
    const CartRequestPresent = JSON.parse(
      localStorage.getItem("guest_cart") || "[]"
    );
    setGuestCartPresent(CartRequestPresent);
    if (CartRequestPresent?.length > 0) {
      getGuestItemAddedDetails(CartRequestPresent);
    }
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

  const passwordMatched = () => {
    setError(
      signupData.signupPassword == signupData.ConfirmPassword
        ? ""
        : "Passwords do not match."
    );
    return signupData.signupPassword == signupData.ConfirmPassword;
  };

  const handleSignInChange = (e) => {
    setError("");
    const theField = e.target.getAttribute("id");
    setSignpData((prev) => ({ ...prev, [theField]: e.target.value }));
  };

  const handleSignupDetailsChange = (e) => {
    const { name, value } = e.target;

    if (name === "contact") {
      const uaePhoneRegex = /^((\+971)?5[0-9]{8}|05[0-9]{8})$/;

      if (value && !uaePhoneRegex.test(value)) {
        // Show error or disable submit if needed
        setSignupErrors((prev) => ({
          ...prev,
          contact: "Please enter a valid  mobile number ",
        }));
      } else {
        setSignupErrors((prev) => ({ ...prev, contact: "" }));
      }
    }

    setSignpData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getGuestItemAddedDetails = async (ProductArray) => {
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["getGuestCart"],
        productData: ProductArray,
      });

      if (response) {
        const theData = response?.data?.[0]?.data?.guestCart;
        if (theData) {
          setGuestCartItems(theData || []);
        }
      } else {
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleLoginClick = async () => {
    const cartAndRequestProduct = [...products, ...requestedProducts];

    try {
      setIsLoading(true);

      // Send login request
      const res = await axios.post(LOGIN_URL, {
        Username: signupData.UserName,
        Password: signupData.Password,
      });

      if (res?.data) {
        const { token: theToken, expiration: expiry, un: userId } = res.data;
        setIsLoggedIn(true);
        setExpiry(expiry);
        localStorage.setItem("token", theToken);
        if (userId) {
          try {
            // Fetch user ID details
            const response = await axios.post(
              "/api/open_gate",
              {
                containerId: ["getUserID"],
                useremail: userId,
              },
              {
                headers: {
                  "Content-Type": "application/json",
                },
              }
            );

            const user_id =
              response?.data?.[0]?.data?.userid?.[0]?.USER_LOGINID;
            if (user_id) {
              setUserId(user_id);
              localStorage.setItem("lgd_un", user_id);
              if (guestCartPresent) {
                if (guestCartItems) {
                  console.log(guestCartItems, "guestCartItems");
                  try {
                    setLoginLoading(true);
                    const response = await Promise.all(
                      guestCartItems?.map((item) =>
                        axios.post(
                          "/api/secure_gate",
                          {
                            containerId: ["handleOrders"],
                            orderQuantity: item.orderQuantity,
                            orderType: "PUT",
                            productRate: Number(item.STKPRICE_PRICE),
                            customerID: user_id,
                            productOnReq: item.productOnRequest,
                            productCode: item?.STKMST_DOCNO,
                            productUnit: item?.STKPRICE_UNIT,
                            // uniqueEntryId: item?.SCLS_NEW_ID,
                          },
                          {
                            headers: {
                              Authorization: theToken
                                ? `Bearer ${theToken}`
                                : "",
                              "Content-Type": "application/json",
                            },
                          }
                        )
                      )
                    );
                    if (response) {
                      if (response?.data?.[0]?.data?.orders) {
                        const theData = response?.data?.[0]?.data?.orders;
                        const cartData = theData?.Table;
                        const requestedData = theData?.Table1;
                        updateCartCount(cartData?.length);
                        updateRequestCount(requestedData?.length);
                        const itemCountErrorMessage =
                          response?.data?.[0]?.data?.orders?.Table3;
                        updateCartCount(cartData?.length);
                        updateRequestCount(requestedData?.length);
                        if (itemCountErrorMessage) {
                          toast({
                            title: "",
                            description:
                              itemCountErrorMessage?.[0]?.ErrorMessage,

                            status: itemCountErrorMessage ? "error" : "success",
                            duration: 4000,
                            isClosable: true,
                            position: "top-right",
                            containerStyle: {
                              marginTop: `${window.scrollY + 50}px`,
                            },
                          });
                        }
                      }
                      setIsLoading(true);
                      setLoginLoading(false);
                    }
                  } catch (error) {
                    console.error("Error submitting guest cart order:", error);
                    setLoginLoading(false);
                  }
                }
                localStorage.removeItem("guest_cart");
              }
            }
            // handle guestcart items
          } catch (fetchError) {
            console.error("Error fetching user ID:", fetchError);
            setError("Failed to fetch user details.");
          }
        }
      } else {
        setError(res?.data?.error || "An error occurred during login.");
      }
    } catch (err) {
      const errorHandle = err?.response?.data?.title;
      if (errorHandle === "Unauthorized") {
        setError("Invalid username or password.");
      } else {
        console.error("Unexpected error:", err);
        setError("An unexpected error occurred. Please try again later.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (existingUser = 0) => {
    const passwordIsMatched = passwordMatched();

    if (!passwordIsMatched) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setIsLoading(true);
      const response = await axios.post("/api/open_gate", {
        containerId: ["webUserSignup"],
        signupEmail: signupData.signupEmail ?? "",
        signupPassword: signupData.signupPassword ?? "",
        name: signupData.name ?? "",
        contact: signupData.contact ?? "",
        existingUser: existingUser,
      });
      if (response) {
        const message = response.data?.[0]?.data?.signup?.[0]?.Messages;
        const status = response.data?.[0]?.data?.signup?.[0]?.Status;
        if (message == "No Customer Found") {
          setShowNoExtUserMsg(true);
          generateOTP();
        } else if (message == "Loginid already in use!!") {
          setMessage("exists");
          setShowPopup(true);
          setShowSignup(false);
        } else if (message == "User Created Successfully" && status == "TRUE") {
          // alert(message);
          setShowPopup(true);
          setMessage("created");
          setShowSignup(false);
        } else if (
          message == "User Created with Activation Link" &&
          status == "TRUE"
        ) {
          // alert(message);
          setShowPopup(true);
          setMessage("activation");
          setShowSignup(false);
        } else if (message == "There is already same Email id in use!!") {
          setMessage("exists");
          setShowPopup(true);
          setShowSignup(false);
        } else {
          setMessage("User Created Successfully");
          setShowPopup(true);
        }
      }
    } catch (err) {
      console.error("Error occurred while signing up: ", err);
    }
    setIsLoading(false);
    // onCloseLogin();
  };

  const handleExtUserRemarkSubmission = async () => {
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["ExtUserRemark"],
        signupEmail: signupData.signupEmail,
        remarks: signupData.remarks,
      });
      if (response) {
        const message = response?.data?.[0]?.data?.remark?.[0]?.MSG;
        alert(message);
        setShowSignup(false);
        setShowNoExtUserMsg(false);
      }
    } catch (err) {
      console.error("Error occurred while submitting remark: ", err);
    }
  };

  const sendCustomEmail = async (customerEmail, subject, body) => {
    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["SendCustomEmail"],
        customerEmail: customerEmail,
        subject: subject,
        body: body,
      });
      if (response) {
        console.log(response);
      }
    } catch (err) {
      console.error("Error occurred while sending email: ", err);
    }
  };

  const generateOTP = async () => {
    const theRandomNum = Math.floor(100000 + Math.random() * 900000);
    setGeneratedOTP(theRandomNum);
    let OTPtemplate = `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>OTP Email</title>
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
            .otp {
                font-size: 32px;
                font-weight: bold;
                color: #007BFF;
                margin: 20px 0;
                padding: 10px;
                background-color: #f1f1f1;
                border-radius: 5px;
                display: inline-block;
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
                <h1>Your One-Time Password (OTP)</h1>
            </div>
    
            <!-- Content -->
            <div class="content">
              
                <p>Your One-Time Password (OTP) for verification is:</p>
                <div class="otp">${theRandomNum}</div>
                <p>This OTP is valid for the next <strong>10 minutes</strong>. Please do not share it with anyone.</p>
                <p>If you did not request this OTP, please ignore this email or contact support.</p>
            </div>
    
            <!-- Footer -->
            <div class="footer">
                <p>Thank you,<br>SKYMAT BUILDING MATERIALS LLC</p>
                <p>Need help? <a href="mailto:info@skymat.co">Contact Support</a></p>
            </div>
        </div>
    </body>
    </html>`;
    sendCustomEmail(signupData.signupEmail, "SKYMAT - OTP", OTPtemplate);
    setOTPsent(true);
  };

  const verifyOTP = async () => {
    if (otp == generatedOTP) {
      setGeneratedOTP("");
      setOTP("");
      setOTPverified(true);
    } else {
      alert("Error");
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
        const validationMessage =
          response?.data?.[0]?.data?.resetpassword?.[0]?.Message;
        setMessage(validationMessage);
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
          passwordResetTemplate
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

  const existingUserChbox = (e) => {
    setExistingUser(e.target.checked);
  };

  const emailValidation = (e) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const val = e.target.value;
    setResetEmail(val);

    if (!emailRegex.test(val)) {
      setEmailError("Invalid email format");
    } else {
      setEmailError("");
    }
  };

  return (
    <>
      {loginLoading && <LoadingSpinner />}
      <PopupModal
        show={showPopup}
        onClose={() => setShowPopup(false)}
        message={message}
      />
      <Modal isOpen={isLoginOpen} onClose={onCloseLogin}>
        <ModalOverlay
          bg="none"
          backdropFilter="auto"
          backdropInvert="20%"
          backdropBlur="2px"
        />
        <ModalContent>
          <img
            src="/assets/images/logo/logo.jpg"
            style={logoStyle}
            alt="logo"
          />
          <ModalCloseButton onClick={() => setTriedLogin(false)} />
          {showResetPassword ? (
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
                    onChange={(e) => emailValidation(e)}
                  />
                  {emailError && (
                    <span className="text-red-500 text-xs">{emailError}</span>
                  )}
                </FormControl>
                <Button
                  style={{
                    ...styles.textStyles.gradientButtonStyle,
                    fontWeight: 400,
                  }}
                  onClick={handleResetPassword}
                  marginTop={3}
                >
                  {PWDresetLink
                    ? "Check your email"
                    : "Get Password Reset Link"}
                </Button>
                <div className="items-center text-red-600 text-sm">
                  <span>{message}</span>
                </div>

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
                {/* <FormControl id="existing">
                  <Checkbox
                    onChange={existingUserChbox}
                    isChecked={existingUser}
                  >
                    Existing customer?{" "}
                  </Checkbox>
                </FormControl> */}

                {existingUser ? (
                  <>
                    <FormControl id="email">
                      <FormLabel style={styles.textStyles.paragraphStyles}>
                        Please enter your email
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
                          name="signupEmail"
                          onChange={handleSignupDetailsChange}
                        />
                      </styles.styledElements.FlexContainer>
                    </FormControl>
                    {showExtUserMsg && (
                      <>
                        <p style={{ color: "#D84040" }}>
                          Provided email id not found in our records, Please
                          make sure that you've entered the correct email id.
                        </p>
                        <p style={{ color: "#155E95" }}>
                          If you're unsure about the email id shared with us
                          please enter your company name or customed ID in the
                          below area and wait for the confirmation from our
                          side. Thankyou
                        </p>

                        <FormControl id="remarks">
                          <Textarea
                            placeholder="Add your remarks"
                            name="remarks"
                            onChange={handleSignupDetailsChange}
                          />
                        </FormControl>
                        <Button
                          style={{
                            background: styles.colors.green[700],
                            color: styles.colors.white[100],
                          }}
                          onClick={handleExtUserRemarkSubmission}
                          //   marginTop={5}
                          mb={5}
                        >
                          {isLoading ? "Loading..." : "Submit"}
                        </Button>
                      </>
                    )}

                    {!showExtUserMsg && (
                      <Button
                        style={{
                          background: styles.colors.green[700],
                          color: styles.colors.white[100],
                        }}
                        onClick={() => handleSignup(0)}
                        //   marginTop={5}
                        mb={5}
                      >
                        {isLoading ? "Loading..." : "Sign Up"}
                      </Button>
                    )}
                  </>
                ) : (
                  <>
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
                          name="signupEmail"
                          placeholder="username@gmail.com"
                          onChange={handleSignupDetailsChange}
                        />
                      </styles.styledElements.FlexContainer>
                    </FormControl>

                    {otpVerified ? (
                      <>
                        <FormControl id="name">
                          <FormLabel style={styles.textStyles.paragraphStyles}>
                            Name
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
                              type={"text"}
                              name="name"
                              value={signupData?.name}
                              onChange={handleSignupDetailsChange}
                            />
                          </styles.styledElements.FlexContainer>
                        </FormControl>
                        <FormControl
                          id="contact"
                          isInvalid={signupErrors.contact}
                        >
                          <FormLabel style={styles.textStyles.paragraphStyles}>
                            Contact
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
                              type="number"
                              name="contact"
                              value={signupData?.contact}
                              onChange={handleSignupDetailsChange}
                              variant="unstyled"
                              padding="0"
                              border="none"
                              outline="none"
                              _focus={{ boxShadow: "none" }}
                            />
                          </styles.styledElements.FlexContainer>
                          {signupErrors.contact && (
                            <FormErrorMessage>
                              {signupErrors.contact}
                            </FormErrorMessage>
                          )}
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
                              type={showPassword ? "text" : "password"}
                              placeholder="********"
                              name="signupPassword"
                              value={signupData?.signupPassword}
                              onChange={handleSignupDetailsChange}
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
                              type={showPassword ? "text" : "password"}
                              placeholder="********"
                              name="ConfirmPassword"
                              value={signupData?.ConfirmPassword}
                              onChange={handleSignupDetailsChange}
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

                        <p className="text-red-700">{error}</p>

                        <Button
                          style={{
                            background: styles.colors.green[700],
                            color: styles.colors.white[100],
                          }}
                          onClick={() => handleSignup(0)}
                          mb={5}
                        >
                          {isLoading ? "Loading..." : "Sign Up"}
                        </Button>
                      </>
                    ) : (
                      <>
                        {otpSent && !otpVerified ? (
                          <>
                            <FormControl id="otp">
                              <FormLabel
                                style={styles.textStyles.paragraphStyles}
                              >
                                OTP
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
                                  value={otp}
                                  name="signupOTP"
                                  onChange={(e) => setOTP(e.target.value)}
                                />
                              </styles.styledElements.FlexContainer>
                            </FormControl>
                            <Button
                              style={{
                                background: styles.colors.green[700],
                                color: styles.colors.white[100],
                              }}
                              onClick={verifyOTP}
                              mb={5}
                            >
                              {isLoading ? "Loading..." : "Verify OTP"}
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              style={{
                                background: styles.colors.green[700],
                                color: styles.colors.white[100],
                              }}
                              // onClick={generateOTP}
                              onClick={() => handleSignup(1)}
                              mb={5}
                            >
                              {isLoading ? "Loading..." : "Verify Email"}
                            </Button>
                          </>
                        )}
                      </>
                    )}
                  </>
                )}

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
                      value={signupData?.Password}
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
                  {isLoading ? "Loading..." : "Login"}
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

export const PopupModal = ({ show, onClose, message }) => {
  return (
    <Overlay show={show}>
      <PopUpBody>
        <IconWrapper>
          {(message == "created" || "activation") && <FiCheckCircle />}
          <CloseButton onClick={onClose}>×</CloseButton>
        </IconWrapper>

        {message == "activation" && (
          <>
            <Title>🎉 Welcome aboard!</Title>
            <SecondaryText>We've found you in our system.</SecondaryText>
            <Message>
              Account activation link has been sent to your registered email
              address.
            </Message>
          </>
        )}
        {message == "exists" && (
          <Message>The Email Id already Exists, Login to continue.</Message>
        )}
        {message == "created" && <Message>User Created Sucessfully</Message>}
      </PopUpBody>
    </Overlay>
  );
};
