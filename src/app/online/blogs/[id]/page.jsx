"use client";

import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { useParams } from "next/navigation";
import axios from "axios";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const StyledBlogImage = styled.img`
  width: 100%;
  height: 400px;
  border-radius: ${styles.radius.small};
  object-fit: cover;
`;

const BlogDetailContainer = styled.div`
  max-width: 80%;
  position: static;
  margin: 0 auto;
  padding: ${styles.paddings.large};
  margin-bottom: 80px;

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
  const [loading, setLoading] = useState(false);
  const blogId = useParams()?.id;

  useEffect(() => {
    blogId && getBlog();
  }, [blogId]);

  const getBlog = async () => {
    try {
      const token = localStorage.getItem("token");
      setLoading(true);
      const response = await axios.post(
        "/api/open_gate",
        {
          containerId: ["GetBlogs"],
          blogId: blogId,
        },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "application/json",
          },
        }
      );
      if (response?.data?.[0]?.data?.blogs) {
        const blog = response?.data?.[0]?.data?.blogs[0];
        setLoading(false);
        setBlog(blog);
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching blog:", error);
    }
  };

  return (
    <BlogDetailContainer>
      {loading ? (
        <StyledBlogImage
          src={
            "https://skymat-ecom.s3.me-central-1.amazonaws.com/placeholders/bannerplaceholder.png"
          }
          alt="Blog image"
          width={900}
          height={400}
        />
      ) : (
        <StyledBlogImage
          src={blogdata?.ImageURL}
          alt="Blog image"
          width={900}
          height={400}
        />
      )}

      <BlogTitle>{blogdata?.BlogTitle}</BlogTitle>
      <BlogMeta>
        <p>
          Date:{" "}
          {blogdata?.BlogDate && new Date(blogdata?.BlogDate).toDateString()}
        </p>
        <p>Author: {blogdata?.Author}</p>
      </BlogMeta>
      <BlogContent>
        <div
          style={{
            ...styles.textStyles.paragraphStyles,
            fontSize: "16px",
            textAlign: "justify",
          }}
          dangerouslySetInnerHTML={{ __html: blogdata?.Content }}
        ></div>
      </BlogContent>
      {/* <BlogTags>Tags: #Waterproofing #Construction #Polyurethane</BlogTags> */}
    </BlogDetailContainer>
  );
};

export default BlogDetailPage;
