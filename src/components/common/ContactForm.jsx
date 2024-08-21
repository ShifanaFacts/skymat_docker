"use client";
import styled from "styled-components";
import SectionHeadings from "@/components/common/SectionHeadings";
import styles from '@/styles/styles'

const FormContainer = styled.div`
  width: 800px;
  margin: 0 auto;
  padding: 30px;
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 10px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  margin: 10px 0 5px;
  font-size: 18px;
  color: #fff;
`;

const Input = styled.input`
  padding: 10px;
  background-color: rgba(255, 255, 255, 0.2);
  border: 2px solid #f1f1f1;
  color: #fff;
  border-radius: 5px;
  font-size: 16px;

  &::placeholder {
    color: #ccc;
  }
`;

const Textarea = styled.textarea`
  padding: 10px;
  margin-bottom: 15px;
  background-color: rgba(255, 255, 255, 0.2);
  border: 2px solid #f1f1f1;
  color: #fff;
  border-radius: 5px;
  font-size: 16px;

  &::placeholder {
    color: #ccc;
  }
`;

const Button = styled.button`
  padding: 15px;
  background-color: #00bfa5;
  color: #fff;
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
  return (
    <styles.styledElements.FlexContainer fldir="column" gap="20px">
      <SectionHeadings
        title="GET IN TOUCH"
        showBBs={false}
        showBT={false}
        jc="center"
      />
      <FormContainer>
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
      </FormContainer>
    </styles.styledElements.FlexContainer>
  );
}
