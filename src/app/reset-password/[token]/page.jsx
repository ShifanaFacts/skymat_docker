"use client";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Input,
    Stack,
    Text,
    Center,
} from "@chakra-ui/react";
import styles from "@/styles/styles";
import axios from "axios";
import crypto from "crypto";
import sha256 from "js-sha256";


const inputStyle = {
    width: "300px",
    padding: "10px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    marginBottom: "10px",
};

// hashed password
const hashPassword = (password) => {
    return crypto.createHash("sha256").update(password).digest("hex");
};
const PasswordResetPage = () => {
    const router = useRouter();
    const params = useParams();
    const { token } = params; // Get the token from the URL

    const [resetPassword, setResetPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isPasswordMatch, setIsPasswordMatch] = useState(true);
    const [passwordResetSuccess, setPasswordResetSuccess] = useState(false);

    useEffect(() => {
        if (!token) {
            console.error("No token found in the URL");
        }
    }, [token]);

    const handlePasswordReset = async () => {
        console.log(sha256(confirmPassword),'confirmPassword')
        if (resetPassword === confirmPassword) {
            const response = await axios.post("/api/open_gate", {
                containerId: ["updateUserPassword"],
                token: token,
                // password: hashPassword(confirmPassword),
                password: confirmPassword,
            });

            if (response?.data?.[0]?.data?.updatepassword?.[0]?.SUCCESS) {
                alert("Password reset successfully with token: ");
                setPasswordResetSuccess(true);
                router.push("/online");
            } else {
                alert("Failed to reset password with token: ");
                setPasswordResetSuccess(false);
                router.push("/online");
            }
            // Open the modal to show success message
        } else {
            setIsPasswordMatch(false);
        }
    };

    return (
        <Center h="100vh">
            <Box
                maxW="md"
                mx="auto"
                mt="8"
                p="12px"
                borderWidth="1px"
                borderRadius="5px"
                boxShadow="lg"
                bg="white"
                borderColor="gray.200"
            >
                {/* <Heading as="h2" size="lg" textAlign="center" mb="6" style={styles.textStyles.paragraphStyles}>
                    Reset Your Password
                </Heading> */}

                <Stack spacing={4} style={{ width: "100%", padding: "20px" }}>
                    <FormControl id="new-password" isRequired>
                        <FormLabel style={styles.textStyles.paragraphStyles}>
                            New Password
                        </FormLabel>
                        <Input
                            style={inputStyle}
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your new password"
                            value={resetPassword}
                            onChange={(e) => setResetPassword(e.target.value)}
                            size="lg"
                            borderRadius="md"
                        />
                    </FormControl>

                    <FormControl id="confirm-password" isRequired>
                        <FormLabel style={styles.textStyles.paragraphStyles}>
                            Confirm Password
                        </FormLabel>
                        <Input
                            style={inputStyle}
                            type={showPassword ? "text" : "password"}
                            placeholder="Confirm your new password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            size="lg"
                            borderRadius="md"
                        />
                        <Text

                            onClick={() => {
                                setShowPassword(!showPassword);
                            }}

                            style={{
                                fontSize: "12px",
                                textDecoration: "underline",
                                textUnderlineOffset: "1px",
                                color: "green",
                                cursor: "pointer"

                            }}>{showPassword ? "Hide password" : "Show Password"}</Text>
                        {!isPasswordMatch && (
                            <Text color="red" fontSize="sm" mt={2}>
                                Passwords do not match.
                            </Text>
                        )}
                    </FormControl>


                    <Button
                        style={{
                            ...styles.textStyles.gradientButtonStyle,
                            fontWeight: 400,
                            padding: "10px",
                            borderRadius: "5px",
                        }}
                        onClick={handlePasswordReset}
                        marginTop={5}
                        width="full"
                        size="lg"
                        borderRadius="md"
                    >
                        {passwordResetSuccess ? "Password Updated" : "Reset Password"}
                    </Button>
                </Stack>
            </Box>
        </Center>
    );
};

export default PasswordResetPage;
