"use client";
import { useState } from "react";
import { useMediaQuery } from "@chakra-ui/react";
import { useSnackbar } from "notistack";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function ContactForm() {
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const { enqueueSnackbar } = useSnackbar();
  const { userId } = useUserContext();

  const [errors, setErrors] = useState({});
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
    mobile: "",
  });

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setContactData((prev) => ({ ...prev, [id]: value }));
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
    if (!contactData.mobile || !/^\+?\d{7,15}$/.test(contactData.mobile))
      newErrors.mobile = "Invalid mobile number";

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
        subject: `Contact form entry by ${contactData?.name} (${contactData?.email})`,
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
                  <p><strong>Mobile:</strong></p>
                  <div class="message-box">
                      ${contactData?.mobile}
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
        setContactData({ name: "", email: "", message: "", mobile: "" });
      }
    } catch (err) {
      enqueueSnackbar("Failed to send message. Please check your connection.", {
        variant: "error",
      });
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-xl mx-auto flex flex-col gap-4 p-4 bg-white/70 rounded-lg shadow-md"
    >
      <div>
        <label htmlFor="name" className="text-sm text-gray-600 mb-1 block">
          Name
        </label>
        <input
          type="text"
          id="name"
          value={contactData.name}
          onChange={handleInputChange}
          placeholder="Enter your name"
          className={`w-full p-3 border rounded-md focus:outline-none ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="mobile" className="text-sm text-gray-600 mb-1 block">
          Contact Number
        </label>
        <input
          type="tel"
          id="mobile"
          value={contactData.mobile}
          onChange={handleInputChange}
          placeholder="+971 XXX XXX XXXX"
          className={`w-full p-3 border rounded-md focus:outline-none ${
            errors.mobile ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.mobile && (
          <p className="text-sm text-red-500">{errors.mobile}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="text-sm text-gray-600 mb-1 block">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={contactData.email}
          onChange={handleInputChange}
          placeholder="Enter your email"
          className={`w-full p-3 border rounded-md focus:outline-none ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="message" className="text-sm text-gray-600 mb-1 block">
          Message
        </label>
        <textarea
          id="message"
          value={contactData.message}
          onChange={handleInputChange}
          placeholder="Enter your message"
          rows={4}
          className={`w-full p-3 border rounded-md focus:outline-none ${
            errors.message ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.message && (
          <p className="text-sm text-red-500">{errors.message}</p>
        )}
      </div>

      <motion.button
        whileTap={{ scale: 0.97 }}
        whileHover={{ scale: 1.02 }}
        type="submit"
        className="bg-blue-700 hover:bg-teal-600 text-white py-3 px-6 rounded-md transition-all text-lg font-medium shadow-sm"
      >
        Send Message
      </motion.button>
    </motion.form>
  );
}
