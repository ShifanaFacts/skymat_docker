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
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { BiHide, BiShow } from "react-icons/bi";
import axios from "axios";
import { useUserContext } from "@/contexts/UserContext";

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
  const [signupData, setSignpData] = useState({
    signupEmail: "",
    name: "",
    signupPassword: "",
    ConfirmPassword: "",
    Password: ""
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
  const [generatedOTP, setGeneratedOTP] = useState(null);
  const [showExtUserMsg, setShowNoExtUserMsg] = useState(false);

  // context
  const {
    setUserId,
    setIsLoggedIn,
    setExpiry,
    setTriedLogin,
  } = useUserContext();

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
    const dataFor = e.target.name;
    const value = e.target.value;
    setSignpData((prev) => ({
      ...prev,
      [dataFor]: value,
    }));

    console.log(e.target.value, e.target.name, "signupchange");
  };


  // login
  // const handleLoginClick = async () => {
  //   try {
  //     setIsLoading(true);
  //     const res = await axios.post(LOGIN_URL, {
  //       Username: signupData.UserName,
  //       Password: signupData.Password,
  //     });
  //     if (res?.data) {
  //       const theToken = res?.data?.token;
  //       const expiry = res?.data?.expiration;
  //       const userId = res?.data?.un;


  //       if(userId){
  //         const response = await axios.post(
  //           '/api/open_gate',
  //           {
  //             containerId: ["getUserID"],
  //             useremail: userId,
  //           },
  //           {
  //             headers: {
  //               "Content-Type": "application/json",
  //             },
  //           }
  //         );

  //         if(response?.data?.[0]?.data?.userid?.[0]?.USER_LOGINID){
  //           const user_id = response?.data?.[0]?.data?.userid?.[0]?.USER_LOGINID;
  //           setUserId(user_id);
  //           localStorage.setItem("lgd_un", user_id);
  //         }
  //       }
  //       setIsLoggedIn(true);
  //       setExpiry(expiry);
  //       localStorage.setItem("token", theToken);
  //     } else {
  //       setError(res?.data?.error || "An error occurred during login.");
  //     }
  //   } catch (err) {
  //     const errorHandle = err?.response?.data?.title;
  //     if (errorHandle === "Unauthorized") {
  //       setError("Invalid username or password.");
  //     } else {
  //       setError("An unexpected error occurred. Please try again later.");
  //     }
  //   }
  //   setIsLoading(false);
  // };

  const handleLoginClick = async () => {
    try {
      setIsLoading(true);

      // Send login request
      const res = await axios.post(LOGIN_URL, {
        Username: signupData.UserName,
        Password: signupData.Password,
      });

      if (res?.data) {
        const { token: theToken, expiration: expiry, un: userId } = res.data;

        if (userId) {
          try {
            // Fetch user ID details
            const response = await axios.post(
              '/api/open_gate',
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

            const user_id = response?.data?.[0]?.data?.userid?.[0]?.USER_LOGINID;

            if (user_id) {
              setUserId(user_id);
              localStorage.setItem("lgd_un", user_id);
            }
          } catch (fetchError) {
            console.error("Error fetching user ID:", fetchError);
            setError("Failed to fetch user details.");
          }
        }

        // Update application state
        setIsLoggedIn(true);
        setExpiry(expiry);
        localStorage.setItem("token", theToken);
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


  const handleSignup = async () => {
    const passwordIsMatched = passwordMatched();

    if (!passwordIsMatched) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setIsLoading(true);
      const response = await axios.post("/api/open_gate", {
        containerId: ["webUserSignup"],
        signupEmail: signupData.signupEmail,
        signupPassword: signupData.signupPassword,
        name: signupData.name,
        existingUser: existingUser ? 1 : 0,
      });
      if (response) {
        const message = response.data?.[0]?.data?.signup?.[0]?.Messages;
        if (message == "No Customer Found") {
          setShowNoExtUserMsg(true);
        }
        if (message == "User Created Successfully") {
          setShowSignup(false);

        }
        if (message == "Loginid already in use!!") {
          setError(message);
        }
        if (message == "User Created Successfully") {
          alert(message);
        }
        // console.log(response, "normal signup");
      }
    } catch (err) {
      console.error("Error occurred while signing up: ", err);
    }
    setIsLoading(false);
    // onCloseLogin();
  };

  // const handleExistingUserSignup = async () => {
  //   try {
  //     // setIsLoading(true);
  //     const response = await axios.post("/api/open_gate", {
  //       containerId: ["webUserSignup"],
  //       signupEmail: signupData.signupEmail,
  //       remarks: signupData.remarks,
  //       existingUser: existingUser ? 1 : 0,
  //     });
  //     if (response?.data) {
  //       // const message = response.data?.[0]?.data?.signup?.[0]?.Messages
  //       const message = response?.data;
  //       console.log(message, "existing signup");
  //       // if (message == 'No Customer Found') {
  //       //   setShowNoExtUserMsg(true)
  //       // }
  //       // if(message == 'User Created Successfully'){
  //       //   setShowSignup(false)
  //       // }
  //       // if(message == 'Loginid already in use!!'){
  //       // alert(message)
  //       // }
  //     }
  //   } catch (err) {
  //     console.error("Error occurred while signing up: ", err);
  //   }
  //   setIsLoading(false);
  // };
  // procedure not com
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
        // console.log(response, "response");
      }
    } catch (err) {
      console.error("Error occurred while submitting remark: ", err);
    }
  };

  const sendEmail = async (email, subject, text, sentence) => {
    let template = ` 
       <html>
        <head>
            <meta charset="UTF-8">
            <title>Password Reset</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 0;
                    padding: 0;
                    background-color: #f4f4f9;
                }
                .email-container {
                    max-width: 600px;
                    margin: 50px auto;
                    background-color: #ffffff;
                    border-radius: 10px;
                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
                    overflow: hidden;
                    padding: 20px;
                }
                .header {
                    background-color: #007bff;
                    color: #ffffff;
                    text-align: center;
                    padding: 20px 0;
                    font-size: 24px;
                }
                .content {
                    text-align: center;
                    padding: 20px;
                    color: #333333;
                }
                .cta-button {
                    display: inline-block;
                    background-color: #007bff;
                    color: #ffffff;
                    text-decoration: none;
                    padding: 15px 30px;
                    font-size: 16px;
                    border-radius: 5px;
                    margin-top: 20px;
                }
                .cta-button:hover {
                    background-color: #0056b3;
                }
                .footer {
                    text-align: center;
                    font-size: 14px;
                    color: #aaaaaa;
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <div class="email-container">
                <div class="header">
                    Password Reset Request
                </div>
                <div class="content">
                    <p>We received a request to reset your password. Click the button below to reset your password:</p>
                    <a href="${text}" class="cta-button">Reset Password</a>
                    <p>If you did not request this, please ignore this email or contact support.</p>
                </div>
                <div class="footer">
                    &copy; 2025 Your Company. All rights reserved.
                </div>
            </div>
        </body>
        </html>

        `;
    try {
      const response = await axios.post("/api/email", {
        to: email,
        subject: subject,
        text: sentence + " " + text,
        html: template,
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

  const generateOTP = async () => {
    const theRandomNum = Math.floor(100000 + Math.random() * 900000);
    setGeneratedOTP(theRandomNum);
    sendEmail(
      signupData.signupEmail,
      "OTP verification",
      theRandomNum,
      "Your OTP is: "
    );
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
        setPWDresetLink(data);
        await sendEmail(
          resetEmail,
          "SKYMAT - Password Reset Link",
          data,
          "Click the link to reset your password: "
        );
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
              <FormControl id="existing">
                <Checkbox onChange={existingUserChbox} isChecked={existingUser}>
                  Existing customer?{" "}
                </Checkbox>
              </FormControl>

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
                        Provided email id not found in our records, Please make
                        sure that you've entered the correct email id.
                      </p>
                      <p style={{ color: "#155E95" }}>
                        If you're unsure about the email id shared with us
                        please enter your company name or customed ID in the
                        below area and wait for the confirmation from our side.
                        Thankyou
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
                      onClick={handleSignup}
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
                        onClick={handleSignup}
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
                            onClick={generateOTP}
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
  );
};

export default AuthPopups;
