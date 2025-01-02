"use client";
import styled from "styled-components";
import { useMediaQuery } from "@chakra-ui/react";
import { useState } from "react";
import { useSnackbar } from "notistack";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";

const Form = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const Label = styled.label`
  margin: 10px 0 5px;
  font-size: 14px;
  color: grey;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  background-color: rgba(255, 255, 255, 0.2);
  border: 2px solid ${({ error }) => (error ? "red" : "lightgrey")};
  color: grey;
  border-radius: 5px;
  font-size: 16px;
  outline: none;

  &::placeholder {
    color: #ccc;
  }
`;

const Textarea = styled.textarea`
  padding: 10px;
  margin-bottom: 15px;
  background-color: rgba(255, 255, 255, 0.2);
  border: 2px solid ${({ error }) => (error ? "red" : "lightgrey")};
  color: grey;
  border-radius: 5px;
  font-size: 16px;

  &::placeholder {
    color: #ccc;
  }
`;

const Button = styled.button`
  padding: 15px;
  background-color: #0b60b0;
  color: #fff;
  box-shadow: rgba(0, 0, 0, 0.12) 0px 1px 3px, rgba(0, 0, 0, 0.24) 0px 1px 2px;
  font-size: 18px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #009f85;
  }
`;

export default function ContactForm() {
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const [errors, setErrors] = useState({});
  const { enqueueSnackbar } = useSnackbar();
  const { userId } = useUserContext();

  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setContactData((prevData) => ({ ...prevData, [id]: value }));
  };

  const validateFields = () => {
    const newErrors = {};
    if (!contactData.name) newErrors.name = "Name is required";
    if (!contactData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactData.email))
      newErrors.email = "Invalid email address";
    if (!contactData.message) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateFields()) return;

    try {
      const response = await axios.post(
        "/api/open_gate",
        {
          containerId: ["EnquirySave"],
          data: contactData,
          strUserId: userId ?? "",
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response?.data[0]?.data?.enquiry) {
        enqueueSnackbar("Message sent successfully!", { variant: "success" });
        setContactData({ name: "", email: "", message: "" });
      } else {
        enqueueSnackbar("Something went wrong. Please try again.", { variant: "error" });
      }
    } catch (err) {
      enqueueSnackbar("Failed to send message. Please check your connection.", {
        variant: "error",
      });
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Label htmlFor="name">Name</Label>
      <Input
        type="text"
        id="name"
        value={contactData.name}
        onChange={handleInputChange}
        error={errors.name}
        placeholder="Enter your name"
      />
      {errors.name && <small style={{ color: "red" }}>{errors.name}</small>}

      <Label htmlFor="email">Email</Label>
      <Input
        type="email"
        id="email"
        value={contactData.email}
        onChange={handleInputChange}
        error={errors.email}
        placeholder="Enter your email"
      />
      {errors.email && <small style={{ color: "red" }}>{errors.email}</small>}

      <Label htmlFor="message">Message</Label>
      <Textarea
        id="message"
        value={contactData.message}
        onChange={handleInputChange}
        error={errors.message}
        placeholder="Enter your message"
      />
      {errors.message && <small style={{ color: "red" }}>{errors.message}</small>}

      <Button type="submit">Send Message</Button>
    </Form>
  );
}
