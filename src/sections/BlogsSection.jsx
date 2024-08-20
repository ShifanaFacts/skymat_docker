"use client";

import React from "react";
import BlogCard from "@/components/common/BlogCard";
import styles from "@/styles/styles";

const BlogsSection = () => {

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
        style={{ overflowY: "scroll", height: "500px", padding: "10px 0px",}}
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
