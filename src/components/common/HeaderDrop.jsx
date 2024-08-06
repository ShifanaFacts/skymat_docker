"use client";
import React from "react";
import styled from "styled-components";
import styles from "@/styles/styles";
import { IoIosArrowRoundForward } from "react-icons/io";

const dropStyle = {
    flexWrap: "wrap",
    padding: styles.paddings.medium,
    position: "fixed",
    top: "120px",

};

const StyledDropItem = styled.div`
  font-size: 14px;
  display: flex;
  cursor: pointer;
  align-items: center;
  margin: 10px;
  gap: 10px;
  color: ${styles.colors.gray[600]};
 
  &:hover {
    color: ${styles.colors.blue[800]};
    font-weight: ${styles.textStyles.fontweight.bold};
  }
`;

const HeaderDrop = () => {
    return (
        <div>
            <styles.styledElements.FlexContainer
                fldir="column"
                style={dropStyle}
                height="200px"
                bgc={styles.colors.white[100]}
                shadow="rgba(50, 50, 93, 0.25) 0px 30px 60px -12px, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px"
            >
                <DropItems name="Category A" />
                <DropItems name="Category A" />
                <DropItems name="Category A" />
                <DropItems name="Category A" />
                <DropItems name="Category A" />
            </styles.styledElements.FlexContainer>
        </div>
    );
};

export default HeaderDrop;

const DropItems = ({ name = "category A" }) => {
    return (
        <StyledDropItem>
            <IoIosArrowRoundForward />
            {name}
        </StyledDropItem>
    );
};
