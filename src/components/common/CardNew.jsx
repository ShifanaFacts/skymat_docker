"use client";
import { Box, Image, Text, Button, Input, Flex } from "@chakra-ui/react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { IoAddSharp } from "react-icons/io5";
import { IoIosRemove } from "react-icons/io";


const StyledButton = styled.button`
  color: #fff;
  font-size: 14px;
  border-radius: 5px;
  outline: none;
  border: none;
  padding: 10px 20px;
  transition: background-color 0.5s ease-in-out;
  background: rgb(8, 113, 184);
  background: linear-gradient(
    90deg,
    rgba(8, 113, 184, 0.9052871148459384) 40%,
    rgba(86, 61, 145, 0.9248949579831933) 61%
  );

  &:hover {
    background: rgb(86, 61, 145);
    background: linear-gradient(
      90deg,
      rgba(86, 61, 145, 1) 21%,
      rgba(8, 113, 184, 0.9052871148459384) 73%
    );
  }
`;

const ProductCard = ({ product }) => {
    return (
        <styles.styledElements.FlexContainer
            fldir="column"
            // p={styles.paddings.small}
            p="10px 20px"
            br={styles.radius.medium}
            borderRadius="md"
            overflow="hidden"
            shadow={styles.shadows.primary}
            transition="transform 0.2s ease-in-out"
            bgc="#fff"
            width="300px"
        >
            <Image
                src={product.image}
                alt={product.name}
                borderRadius="md"
                objectFit="cover"
                w="full"
                h="230px"
            />
            <styles.styledElements.FlexContainer fldir="column" gap="15px">
                <h2
                    style={{ ...styles.textStyles.subheadingStyles, fontWeight: "500" }}
                >
                    {product.name}
                </h2>
                <p style={{ ...styles.textStyles.paragraphStyles, textAlign: "start" }}>
                    {product.description}
                </p>
                <styles.styledElements.FlexContainer
                    bgc="#D1E9F6"
                    jc="center"
                    p={styles.paddings.small}
                    br={styles.radius.small}
                    style={{ fontSize: "14px", fontWeight: "bold", color: styles.colors.black[600] }}
                >
                    AED {product.price.toFixed(2)} - AED {product.price.toFixed(2)}
                </styles.styledElements.FlexContainer>
                <Flex align="center" justify="space-between">
                    {/* <IoIosRemove style={{ color: "#000",cursor:"pointer" }} /> */}
                    <Input
                        type="number"
                        size="sm"
                        placeholder="Qty"
                        min="1"
                        defaultValue="1"
                        w="70px"
                        textAlign="center"
                    />
                   {/* <IoAddSharp style={{ color: "#000",cursor:"pointer" }} /> */}
                    <StyledButton>Add to Cart</StyledButton>
                </Flex>
            </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
    );
};

export default ProductCard;
