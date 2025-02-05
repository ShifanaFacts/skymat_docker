"use client";

import React, { useEffect, useState } from "react";
import BlogCard from "@/components/common/BlogCard";
import styles from "@/styles/styles";
import { useMediaQuery, Spinner, Text } from "@chakra-ui/react";
import axios from "axios";
import SectionHeadings from "@/components/common/SectionHeadings";
// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const BlogsSection = () => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  useEffect(() => {
    getBlogs();
  }, []);

  const getBlogs = async () => {
    setLoading(true);
    try {
      const response = await axios.post('/api/open_gate', {
        containerId: ["GetBlogs"],
      });
      if (response?.data?.[0]?.data?.blogs) {
        const data = response?.data?.[0]?.data?.blogs;
        const activeBlogs = data?.filter((item)=>item.IsActive == 1);
        setBlogs(activeBlogs);
      } else {
        setError("No blogs found.");
      }
    } catch (err) {
      setError("Failed to fetch blogs.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <styles.styledElements.FlexContainer
      fldir="column"
      gap="20px"
      p={styles.paddings.medium}
      style={{ minWidth: "70%" }}
    >
      {!isLargerThan576 && ( <SectionHeadings
          title="Blogs"
          showBottomBorder={true}
          showTopBorder={true}
        />)}
     
      <styles.styledElements.FlexContainer
        fldir="column"
        gap="20px"
        style={{
          overflowY: "scroll",
          height: isLargerThan576 ? "500px" : "700px",
          padding: isLargerThan576 ? "10px 0px" : "0px",
        }}
      >
        {loading ? (
          <Spinner size="xl" />
        ) : error ? (
          <Text color="red.500">{error}</Text>
        ) : blogs.length > 0 ? (
          blogs.map((blog, i) => (
            <BlogCard key={i} blog={blog} /> 
          ))
        ) : (
          <Text>No blogs available at the moment.</Text>
        )}
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default BlogsSection;
