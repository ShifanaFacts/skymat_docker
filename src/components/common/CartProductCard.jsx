"use client";
import React, { useState } from "react";
import { Flex, Image } from "@chakra-ui/react";
import styled from "styled-components";
import styles from "@/styles/styles";
import { MdDelete } from "react-icons/md";
// input chakra
import {
    NumberInput,
    NumberInputField,
    NumberInputStepper,
    NumberIncrementStepper,
    NumberDecrementStepper,
} from '@chakra-ui/react'
// slider chakra
import {
    Slider,
    SliderTrack,
    SliderFilledTrack,
    SliderThumb,
} from '@chakra-ui/react'
import { useMediaQuery } from "@chakra-ui/react";

const CardWrapper = styled.div`
  display: flex;
  flex-direction: row;
  box-shadow: rgba(149, 157, 165, 0.2) 0px 8px 24px;
  padding: 10px;
  
  /* Small devices (phones) */
@media (max-width: 576px) {
  flex-direction: column;
  align-items: start;
  border-radius: 10px;
  min-width:100%;
  gap:20px
}
`;
const DescriptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 500px;
`;
const CartProductCard = ({ imageUrl, title, price }) => {
    const [isLargerThan576] = useMediaQuery('(min-width: 576px)')
    const [value, setValue] = useState(0)
    // functions
    const handleChange = (value) => setValue(value)
    
    return (
        <CardWrapper>
            <Image
                src="/assets/images/product/product3.jpg"
                alt={title}
                boxSize={{ base: "100%", md: "200px" }}
                objectFit="cover"
                borderRadius="md"
                mr={{ base: 0, md: 4 }}
                mb={{ base: 4, md: 0 }}
            />
            <DescriptionContainer>
                <styles.styledElements.FlexContainer fldir="column" gap="10px">
                    <h2
                        style={{
                            ...styles.textStyles.productDetailsTitle,
                            margin: 0,
                            fontSize: isLargerThan576 ? "22px" : "20px",
                        }}
                    >
                        Sika AG Sealant
                    </h2>
                    <styles.styledElements.FlexContainer fldir="column" gap="10px">
                        <p style={{ ...styles.textStyles.paragraphStyles, textAlign: "justify" }}>
                            "At vero eos et accusamus et iusto odio dignissimos ducimus qui
                            blanditiis praesentium voluptatum deleniti atque corrupti quos
                            dolores et quas molestias excepturi sint occaecati cupiditate non
                            provident, similique sunt.
                        </p>
                    </styles.styledElements.FlexContainer>
                </styles.styledElements.FlexContainer>
                <styles.styledElements.FlexContainer
                    // width="300px"
                    gap="20px"
                    ai="center"
                    jc="space-between"
                    bgc={styles.colors.white[900]}
                    p={styles.paddings.small}
                    br={styles.radius.small}
                    shadow={styles.shadows.primary}
                >
                    <Flex>
                        <NumberInput maxW='100%' mr='2rem' value={value} onChange={handleChange}>
                            <NumberInputField />
                            <NumberInputStepper>
                                <NumberIncrementStepper />
                                <NumberDecrementStepper />
                            </NumberInputStepper>
                        </NumberInput>
                        <Slider
                            width="100%"
                            colorScheme='pink'
                            focusThumbOnChange={true}
                            value={value}
                            defaultValue={30}
                            onChange={handleChange}
                            min={0}
                            max={100}
                        >
                            <SliderTrack>
                                <SliderFilledTrack />
                            </SliderTrack>
                            <SliderThumb fontSize='sm' boxSize='32px' children={value} />
                        </Slider>

                    </Flex>
                    <h6 style={styles.textStyles.paragraphStyles}>Subtotal: AED {price}</h6>
                    <styles.styledElements.StyledButton
                        bg={styles.colors.red[600]}
                        color={styles.colors.white[100]}
                        fontSize={styles.textStyles.font.small}
                        borderRadius="6px"
                        padding={styles.paddings.small}
                        hoverbg={styles.colors.red[800]}
                        width="150px"
                    >
                        <MdDelete style={styles.iconStyle.iconDefaultStyle} />
                        Remove item

                    </styles.styledElements.StyledButton>
                </styles.styledElements.FlexContainer>
            </DescriptionContainer>
        </CardWrapper>
    );
};

export default CartProductCard;
