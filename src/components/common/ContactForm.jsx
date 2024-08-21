"use client";
import styled from "styled-components";
import SectionHeadings from "@/components/common/SectionHeadings";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";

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
  background-color: #0B60B0;
  color: #fff;
  box-shadow: rgba(0, 0, 0, 0.12) 0px 1px 3px, rgba(0, 0, 0, 0.24) 0px 1px 2px;  font-size: 18px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #009f85;
  }
`;

export default function ContactForm() {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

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
      
        width={isLargerThan576 ? "600px" : "100%"}
        shadow={styles.shadows.primary}
        p={isLargerThan576?styles.paddings.medium:styles.paddings.small}
        br={styles.radius.medium}
      >
        <Form>
          <Label htmlFor="name">Name</Label>
          <Input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            required
          />

          <Label htmlFor="email">Email</Label>
          <Input
            type="email"
            id="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <Label htmlFor="subject">Subject</Label>
          <Input
            type="text"
            id="subject"
            name="subject"
            placeholder="Subject"
            required
          />

          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Your Message"
            rows="5"
            required
          ></Textarea>

          <Button type="submit">Send Message</Button>
        </Form>
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
}
