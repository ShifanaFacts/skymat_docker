"use client";
import React from "react";
import styles from "@/styles/styles";
import { useMediaQuery } from "@chakra-ui/react";

const borderStyle = {
    background: "rgb(29,215,245)",
    background:
        "linear-gradient(142deg, rgba(29,215,245,0.8324579831932774) 0%, rgba(151,59,235,0.5131302521008403) 61%, rgba(83,81,255,0.4459033613445378) 100%)",
};

const SectionHeadings = ({
    title,
    showBottomBorder = false,
    showTopBorder = false,
    secondTitle = null,
    placeTitle = "center",
}) => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    return (
        <>
            {showTopBorder && (
                <styles.styledElements.FlexContainer
                    height="1px"
                    style={borderStyle}
                ></styles.styledElements.FlexContainer>
            )}

            <styles.styledElements.FlexContainer p={isLargerThan576 ? "10px 40px" : "10px 20px"} jc={isLargerThan576?placeTitle:"center"}>
                <h3
                    style={{
                        color: "#000",
                        margin: 0,
                        fontSize: isLargerThan576 ? "22px" : "18px",
                        fontWeight: "600",
                    }}
                >
                    {title}
                </h3>
                {secondTitle && (<h3
                    style={{
                        color: "#000",
                        margin: 0,
                        fontSize: "22px",
                        fontWeight: "600",
                    }}
                >
                    {secondTitle}
                </h3>)}

            </styles.styledElements.FlexContainer>
            {showBottomBorder && (
                <styles.styledElements.FlexContainer
                    height="1px"
                    style={borderStyle}
                ></styles.styledElements.FlexContainer>
            )}
            {/* {!isLargerThan576 && (
                <styles.styledElements.FlexContainer
                    height="1px"
                    style={borderStyle}
                ></styles.styledElements.FlexContainer>
            )} */}
        </>
    );
};

export default SectionHeadings;
