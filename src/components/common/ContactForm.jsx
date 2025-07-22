"use client";
import styled from "styled-components";
import { useMediaQuery } from "@chakra-ui/react";
import { useState } from "react";
import { useSnackbar } from "notistack";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";
import { format } from "date-fns";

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

export default function cContactForm() {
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
    if (
      !contactData.email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactData.email)
    )
      newErrors.email = "Invalid email address";
    if (!contactData.message) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateFields()) return;
    const formattedDateTime = format(new Date(), "MMM d, yyyy, hh:mm a");

    try {
      const response = await axios.post("/api/open_gate", {
        containerId: ["SendCustomEmail"],
        customerEmail: "info@skymat.co;workflow@triton.me;",
        subject: `Contact form entry by ${contactData?.name}(${contactData?.email})`,
        body: `<!DOCTYPE html>
        <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Customer Enquiry</title>
          <style>
              body {
                  font-family: 'Arial', sans-serif;
                  background-color: #f4f4f4;
                  margin: 0;
                  padding: 0;
              }
              .container {
                  max-width: 600px;
                  margin: 30px auto;
                  background-color: #ffffff;
                  padding: 25px;
                  border-radius: 10px;
                  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                  border-left: 5px solid #007BFF;
              }
              .header {
                  text-align: center;
                  padding-bottom: 15px;
                  border-bottom: 2px solid #ddd;
              }
              .header h1 {
                  margin: 0;
                  font-size: 24px;
                  color: #007BFF;
              }
              .content {
                  padding: 20px 0;
                  text-align: left;
              }
              .content p {
                  font-size: 16px;
                  color: #333;
                  margin: 10px 0;
              }
              .info-box {
                  background-color: #f9f9f9;
                  padding: 15px;
                  border-radius: 5px;
                  font-size: 16px;
                  color: #555;
                  border: 1px solid #ddd;
                  margin-bottom: 15px;
              }
              .message-box {
                  background-color: #eef7ff;
                  padding: 15px;
                  border-radius: 5px;
                  font-size: 16px;
                  color: #333;
                  border: 1px solid #007BFF;
                  margin-top: 10px;
              }
              .footer {
                  text-align: center;
                  padding-top: 15px;
                  border-top: 2px solid #ddd;
                  font-size: 14px;
                  color: #777;
              }
              .footer a {
                  color: #007BFF;
                  text-decoration: none;
                  font-weight: bold;
              }
          </style>
      </head>
      <body>
          <div class="container">
              <!-- Header -->
              <div class="header">
                  <h1>New Customer Enquiry</h1>
              </div>

              <!-- Content -->
              <div class="content">
                  <p><strong>Customer Email:</strong></p>
                  <div class="info-box">
                      ${contactData?.email}
                  </div>

                  <p><strong>Message:</strong></p>
                  <div class="message-box">
                      ${contactData?.message}
                  </div>
                  <p><strong>Requested timestamp:</strong></p>
                  <div class="info-box">
                       ${formattedDateTime}
                  </div>
              </div>      
          </div>
      </body>
      </html>
      `,
      });
      if (response?.data?.[0]?.data) {
        alert("Message sent successfully!");
        setContactData({ name: "", email: "", message: "" });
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
      {errors.message && (
        <small style={{ color: "red" }}>{errors.message}</small>
      )}

      <Button type="submit">Send Message</Button>
    </Form>
  );
}
