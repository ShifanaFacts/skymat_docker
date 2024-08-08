"use client";
import React, { useEffect, useState } from "react";
import {
  RangeSlider,
  RangeSliderTrack,
  RangeSliderFilledTrack,
  RangeSliderThumb,
} from "@chakra-ui/react";
import { Checkbox, CheckboxGroup } from "@chakra-ui/react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { CiFilter } from "react-icons/ci";

const StyledButton = styled.button`
  display: flex;
  gap: 10px;
  justify-content: center;
  align-items: center;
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

const Filter = () => {
  const [priceRange, setPriceRange] = useState([0, 100]);

  useEffect(() => {
    console.log(priceRange, "pricerange");
  }, [priceRange]);
  return (
    <styles.styledElements.FlexContainer
      width="450px"
      shadow={styles.shadows.primary}
      p={styles.paddings.medium}
      fldir="column"
      br={styles.radius.medium}
      gap="20px"
      height="fit-content"
      position="sticky"
      top="100px"
    >
      {/* search */}
      <input
        type="text"
        placeholder="Search for a product"
        style={{
          width: "100%",
          padding: "10px",
          border: `1px solid ${styles.colors.black[200]}`,
          borderRadius: `${styles.radius.small}`,
          fontSize: "13px",
        }}
      />
      {/* price */}
      <styles.styledElements.FlexContainer fldir="column" gap="5px">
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
              <span style={{ fontSize: "10px", fontWeight: "bold" }}>
                {priceRange?.[0]}
              </span>
            </RangeSliderThumb>
            <RangeSliderThumb boxSize={8} index={1}>
              <span style={{ fontSize: "10px", fontWeight: "bold" }}>
                {priceRange?.[1]}
              </span>
            </RangeSliderThumb>
          </RangeSlider>
        </styles.styledElements.FlexContainer>
      </styles.styledElements.FlexContainer>
      {/* color */}
      <styles.styledElements.FlexContainer
        fldir="column"
        style={{ borderTop: "1px solid lightgrey" }}
        gap="5px"
      >
        <h4 style={{ ...styles.textStyles.paragraphStyles, marginTop: "5px" }}>
          COLOR
        </h4>
        <styles.styledElements.FlexContainer fldir="column">
          <styles.styledElements.FlexContainer ai="center">
            <div
              style={{
                width: "20px",
                height: "20px",
                backgroundColor: styles.colors.green[500],
                borderRadius: "50%",
                margin: "5px",
                border: "1px solid white",
                cursor: "pointer",
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "12px" }}>Green</p>
              <Checkbox defaultChecked></Checkbox>
            </div>
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer ai="center">
            <div
              style={{
                width: "20px",
                height: "20px",
                backgroundColor: styles.colors.green[500],
                borderRadius: "50%",
                margin: "5px",
                border: "1px solid white",
                cursor: "pointer",
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "12px" }}>Green</p>
              <Checkbox defaultChecked></Checkbox>
            </div>
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer ai="center">
            <div
              style={{
                width: "20px",
                height: "20px",
                backgroundColor: styles.colors.green[500],
                borderRadius: "50%",
                margin: "5px",
                border: "1px solid white",
                cursor: "pointer",
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "12px" }}>Green</p>
              <Checkbox defaultChecked></Checkbox>
            </div>
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer ai="center">
            <div
              style={{
                width: "20px",
                height: "20px",
                backgroundColor: styles.colors.green[500],
                borderRadius: "50%",
                margin: "5px",
                border: "1px solid white",
                cursor: "pointer",
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "12px" }}>Green</p>
              <Checkbox defaultChecked></Checkbox>
            </div>
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer ai="center">
            <div
              style={{
                width: "20px",
                height: "20px",
                backgroundColor: styles.colors.green[500],
                borderRadius: "50%",
                margin: "5px",
                border: "1px solid white",
                cursor: "pointer",
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "12px" }}>Green</p>
              <Checkbox defaultChecked></Checkbox>
            </div>
          </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
      </styles.styledElements.FlexContainer>
      {/* packing */}
      <styles.styledElements.FlexContainer
        fldir="column"
        style={{ borderTop: "1px solid lightgrey" }}
        gap="5px"
      >
        <h4 style={{ ...styles.textStyles.paragraphStyles, marginTop: "5px" }}>
          PACKING
        </h4>
        <styles.styledElements.FlexContainer fldir="column" gap="10px">
          <styles.styledElements.FlexContainer ai="center">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "12px" }}>Green</p>
              <Checkbox defaultChecked></Checkbox>
            </div>
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer ai="center">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "12px" }}>Green</p>
              <Checkbox defaultChecked></Checkbox>
            </div>
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer ai="center">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "12px" }}>Green</p>
              <Checkbox defaultChecked></Checkbox>
            </div>
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer ai="center">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "12px" }}>Green</p>
              <Checkbox defaultChecked></Checkbox>
            </div>
          </styles.styledElements.FlexContainer>
          <styles.styledElements.FlexContainer ai="center">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "12px" }}>Green</p>
              <Checkbox defaultChecked></Checkbox>
            </div>
          </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>
      </styles.styledElements.FlexContainer>
      <StyledButton>
        Apply Filters
        <CiFilter style={{fontSize:"20px"}}/>
      </StyledButton>
    </styles.styledElements.FlexContainer>
  );
};

export default Filter;
