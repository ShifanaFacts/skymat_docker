"use client";
import styled from "styled-components";
import SectionHeadings from "@/components/common/SectionHeadings";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useSnackbar } from "notistack";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";
//
const Form = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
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
  border: 2px solid #f1f1f1;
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
  border: 2px solid #f1f1f1;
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
  // constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;
// 
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { userId } = useUserContext();


  const { enqueueSnackbar } = useSnackbar();

  // functions

  const handleInputChange = (e) => {
    setContactData((prevData) => ({
      ...prevData,
      [e.target.getAttribute("id")]: e.target.value,
    }));
  };

  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  const submitForm = () => {
    const { name, email, subject, message } = contactData;
    if (!name || !email || !subject || !message) {
      enqueueSnackbar("Please fill all the fields! ", {
        autoHideDuration: 3000,
        variant: "error",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      });
      return;
    }
    if (!validateEmail(email)) {
      enqueueSnackbar("Invalid email address! ", {
        autoHideDuration: 3000,
        variant: "error",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
      });
      return;
    }
  };
  //
  const sentEnquiry = async (e) => {
    submitForm(e);
      try {
        const response = await axios.post(
          feAPI_opensection,
          {
            containerId: ["EnquirySave"],
            data: contactData,
            strUserId:userId
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (response?.data[0]?.data?.enquiry) {
          enqueueSnackbar(`Message Sent Successfully`, {
            autoHideDuration: 3000,
            variant: "success",
            anchorOrigin: { vertical: "bottom", horizontal: "right" },
          });
        }else{
          enqueueSnackbar(`Try again, Something went wrong`, {
            autoHideDuration: 3000,
            variant: "success",
            anchorOrigin: { vertical: "bottom", horizontal: "right" },
          });
        }
      } catch (err) {
        console.error("Error fetching products list: ", err);
        enqueueSnackbar(`${err}`, {
          autoHideDuration: 3000,
          variant: "success",
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
        });
      }
    
  };

  return (
    <styles.styledElements.FlexContainer
      fldir="column"
      gap="20px"
      p={styles.paddings.medium}
    >
      <SectionHeadings
        title="GET IN TOUCH"
        showBBs={false}
        showBT={false}
        jc="center"
      />
      <styles.styledElements.FlexContainer
        width={isLargerThan1024 ? "600px" : "100%"}
        shadow={styles.shadows.primary}
        p={isLargerThan1024 ? styles.paddings.medium : styles.paddings.small}
        br={styles.radius.medium}
      >
        <Form>
          <Label htmlFor="name">Name</Label>
          <Input
            onChange={handleInputChange}
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            value={contactData?.name}
            maxLength={200}
            required
          />

          <Label htmlFor="email">Email</Label>
          <Input
            onChange={handleInputChange}
            type="email"
            id="email"
            name="email"
            value={contactData?.email}
            placeholder="Your Email"
            maxLength={200}
            required
          />

          <Label htmlFor="subject">Subject</Label>
          <Input
            onChange={handleInputChange}
            type="text"
            id="subject"
            name="subject"
            placeholder="Subject"
            value={contactData?.subject}
            maxLength={200}
            required
          />

          <Label htmlFor="message">Message</Label>
          <Textarea
            onChange={handleInputChange}
            id="message"
            value={contactData?.message}
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          ></Textarea>

          <Button onClick={(e)=>sentEnquiry(e)}>Send Message</Button>
        </Form>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
}
