"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Card, CardBody, Text, Box } from "@chakra-ui/react";
import Image from "next/image";


const cardStyle = {
  cursor: "pointer",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
};

const cardHoverStyle = {
  transform: "scale(1.05)",
  boxShadow: "0 6px 12px rgba(0, 0, 0, 0.15)",
};

const page = () => {
  const router = useRouter();

  const cardItems = [
    { text: "Customize UI", path: "/adminpanel/customize" },
    { text: "Blogs management", path: "/adminpanel/blogs" },
    { text: "Testimonials management", path: "/adminpanel/testimonials" },
  ];

  return (
    <>
      <Image src={"/assets/images/logo/logo.jpg"} height={200} width={400} style={{ marginTop: "5px" }} alt="logo" />

      <Box
        style={{
          display: "flex",
          height: "70vh",
          display: "flex",
          flexWrap: "wrap",
          maxWidth: "1200px",
          margin: "0 auto",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px"
        }}
      >
        {cardItems.map((item, index) => (
          <Card
            key={index}
            _hover={cardHoverStyle}
            style={{
              width: "300px",
              textAlign: "center",
              background: "linear-gradient(135deg, #f6f8fa, #ffffff)",
              border: "1px solid #e2e8f0",
              borderRadius: "10px",
              ...cardStyle,
            }}
            onClick={() => router.push(item.path)}
          >
            <CardBody>
              <Text fontSize="lg" fontWeight="bold" color="#333">
                {item.text}
              </Text>
            </CardBody>
          </Card>
        ))}
      </Box>
    </>

  );
};

export default page;
