"use client";

import React from "react";
import BlogCard from "@/components/common/BlogCard";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";

const BlogsSection = () => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

  return (
    <styles.styledElements.FlexContainer
      fldir="column"
      gap="20px"
      p={styles.paddings.medium}
      style={{ minWidth: "70%" }}
    >
      {/* <h3 style={styles.textStyles.headingStyles}>BLOGS</h3> */}
      <styles.styledElements.FlexContainer
        fldir="column"
        gap="20px"
        style={{
          overflowY: "scroll",
          height: isLargerThan576?"500px":"700px",
          padding: isLargerThan576 ? "10px 0px" : "10px",
        }}
      >
        <BlogCard />
        <BlogCard />
        <BlogCard />
        <BlogCard />
        <BlogCard />
      </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
  );
};

export default BlogsSection;
