'use client'
import React, { useEffect, useState } from "react";
import {
    RangeSlider,
    RangeSliderTrack,
    RangeSliderFilledTrack,
    RangeSliderThumb,
} from "@chakra-ui/react";
import styles from "@/styles/styles";



const Filter = () => {
    const [priceRange, setPriceRange] = useState([0, 100]);

    useEffect(() => {
        console.log(priceRange, 'pricerange')
    }, [priceRange])
  return (
    <styles.styledElements.FlexContainer
    width="400px"
    shadow={styles.shadows.primary}
    p={styles.paddings.medium}
    fldir="column"
    br={styles.radius.medium}
    gap="20px"
>
    {/* price */}
    <styles.styledElements.FlexContainer fldir="column" gap="5px" >
        <h4 style={styles.textStyles.paragraphStyles}>PRICE</h4>
        <styles.styledElements.FlexContainer ai="center">
            <RangeSlider
                defaultValue={priceRange}
                min={0}
                max={100}
                step={1}
                onChange={(val) => setPriceRange(val)}
            >
                <RangeSliderTrack bg={styles.colors.blue[200]}>
                    <RangeSliderFilledTrack bg={styles.colors.blue[200]} />
                </RangeSliderTrack>
                <RangeSliderThumb boxSize={8} index={0}>
                    <span style={{ fontSize: "10px", fontWeight: "bold" }}>{priceRange?.[0]}</span>
                </RangeSliderThumb>
                <RangeSliderThumb boxSize={8} index={1} >
                    <span style={{ fontSize: "10px", fontWeight: "bold" }}>{priceRange?.[1]}</span>
                </RangeSliderThumb>
            </RangeSlider>
        </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
    <styles.styledElements.FlexContainer>
        <h4 style={styles.textStyles.paragraphStyles}>COLOR</h4>
        <styles.styledElements.FlexContainer>

        </styles.styledElements.FlexContainer>
    </styles.styledElements.FlexContainer>
    {/* color */}
    {/* packing */}
</styles.styledElements.FlexContainer>
  )
}

export default Filter