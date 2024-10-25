'use client'

import React from 'react';
import BlogCard from "@/components/common/BlogCard";
import styles from "@/styles/styles";
import SectionHeadings from '@/components/common/SectionHeadings';


const BlogsPage = () => {

    
    return (
        <>
            <SectionHeadings title="BLOGS" showBBs={false} showBT={false} jc="center" />

            <styles.styledElements.FlexContainer p={styles.paddings.medium} jc="space-between" style={{ flexWrap: "wrap" }} gap="20px">
                <BlogCard page="main" />
                <BlogCard page="main" />
                <BlogCard page="main" />
                <BlogCard page="main" />
                <BlogCard page="main" />
                <BlogCard page="main" />
                <BlogCard page="main" />
                <BlogCard page="main" />
                <BlogCard page="main" />
            </styles.styledElements.FlexContainer>
        </>
    )
}

export default BlogsPage