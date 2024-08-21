"use client";

import React from "react";
import styles from "@/styles/styles";
import styled from "styled-components";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMediaQuery } from "@chakra-ui/react";

const BlogCard = ({ page = "home" }) => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    const router = useRouter();

    const StyledBlogTileImage = styled(Image)`
    width: ${isLargerThan576 ? "220px" : "100%"};
    height: 220px;
    border-radius: ${styles.radius.small};
    object-fit: cover;
    cursor: pointer;
  `;
    return (
        <styles.styledElements.FlexContainer
            fldir={isLargerThan576 ? "row" : "column"}
            gap="20px"
            width={(page = "home" ? "100%" : "49%")}
            shadow="rgba(0, 0, 0, 0.16) 0px 1px 4px"
            p={styles.paddings.small}
            br={styles.radius.medium}
            ai="center"
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/online/blogs/01")}
        >
            <StyledBlogTileImage
                src="/assets/images/blogs/image1.webp"
                alt="Blog image"
                width={220}
                height={220}
                loading="lazy"
            />
            <styles.styledElements.FlexContainer
                fldir="column"
                jc="space-evenly"
                height="100%"
                gap={isLargerThan576 ? "0" : "10px"}
            >
                <p style={{ ...styles.textStyles.paragraphStyles }}>
                    Date : 08 November, 2022
                </p>
                {!isLargerThan576 && (
                    <p style={{ ...styles.textStyles.paragraphStyles }}>
                        Author : Abhijith K Rajendran
                    </p>
                )}
                <h2
                    style={{
                        ...styles.textStyles.headingStyles,
                        fontSize: "24px",
                        color: "#000",
                    }}
                >
                    Polyurethane is considered one of the best waterproofing materials.
                </h2>
                {isLargerThan576 && (
                    <p style={{ ...styles.textStyles.paragraphStyles }}>
                        Author : Abhijith K Rajendran
                    </p>
                )}
            </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
    );
};

export default BlogCard;
