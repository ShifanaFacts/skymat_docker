"use client";

import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import styled from "styled-components";
import Image from "next/image";
import { useParams } from "next/navigation";
import axios from "axios";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const StyledBlogImage = styled(Image)`
  width: 100%;
  height: 400px;
  border-radius: ${styles.radius.small};
  object-fit: cover;
`;

const BlogDetailContainer = styled.div`
  max-width: 80%;
  margin: 0 auto;
  padding: ${styles.paddings.large};
  margin-bottom:80px;

  @media (max-width: 576px) {
    max-width: 100%;
    padding: ${styles.paddings.medium};
    margin-bottom: 40px;
  }
`;

const BlogTitle = styled.h1`
  font-size: 32px;
  color: #000;
  margin: 20px 0px 40px 0px;
`;

const BlogMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const BlogContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const BlogTags = styled.div`
  margin-top: 20px;
  font-size: 16px;
  color: #0070f3;
`;

const BlogDetailPage = () => {
  const [blogdata, setBlog] = useState({});
  const blogId = useParams()?.id;

  useEffect(() => {
    blogId && getBlog();
  }, [blogId]);

  const getBlog = async () => {
    try {
      const response = await axios.post(feAPI_opensection, {
        containerId: ["GetBlogs"],
        blogId: blogId,
      });
      if (response?.data?.[0]?.data?.blogs) {
        const blog = response?.data?.[0]?.data?.blogs[0];
        setBlog(blog);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <BlogDetailContainer>
      <StyledBlogImage
        src={blogdata?.ImageURL}
        alt="Blog image"
        width={900}
        height={400}
      />
      <BlogTitle>{blogdata?.BlogTitle} </BlogTitle>
      <BlogMeta>
        <p>
          Date:{" "}
          {blogdata?.BlogDate && new Date(blogdata?.BlogDate).toDateString()}
        </p>
        <p>Author: {blogdata?.Author}</p>
      </BlogMeta>
      <BlogContent>
        {/* <p style={{ ...styles.textStyles.paragraphStyles, fontSize: "16px", textAlign: "justify" }}>
          Polyurethane waterproofing is widely regarded as one of the most effective waterproofing solutions available in the construction industry. Its application creates a seamless and durable membrane that provides exceptional resistance to water ingress.
        </p>
        <p style={{ ...styles.textStyles.paragraphStyles, fontSize: "16px", textAlign: "justify" }}>
          This type of waterproofing is commonly used for a variety of surfaces, including roofs, terraces, balconies, and even below-ground structures. Its versatility, combined with its ability to adhere to a wide range of surfaces, makes it a preferred choice for both new constructions and renovation projects.
        </p>
        <p style={{ ...styles.textStyles.paragraphStyles, fontSize: "16px", textAlign: "justify" }}>
          In addition to its waterproofing capabilities, polyurethane also offers excellent chemical resistance, making it ideal for environments exposed to harsh conditions. Its flexibility ensures that it can accommodate structural movements without compromising the integrity of the waterproofing layer.
        </p>
        <p style={{ ...styles.textStyles.paragraphStyles, fontSize: "16px", textAlign: "justify" }}>
          The application process typically involves the use of specialized equipment to spray or apply the polyurethane in liquid form, which then cures to form a tough, rubber-like membrane. This membrane can be further reinforced with additional layers or coatings to enhance its durability and lifespan.
        </p> */}
        <p
          style={{
            ...styles.textStyles.paragraphStyles,
            fontSize: "16px",
            textAlign: "justify",
          }}
        >
          {blogdata?.Content}
        </p>
      </BlogContent>
      {/* <BlogTags>Tags: #Waterproofing #Construction #Polyurethane</BlogTags> */}
    </BlogDetailContainer>
  );
};

export default BlogDetailPage;
