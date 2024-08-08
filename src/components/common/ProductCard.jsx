"use client";
import React from "react";
import { Image } from "@chakra-ui/react";
import styled from "styled-components";
import styles from "@/styles/styles";
import { MdAddShoppingCart } from "react-icons/md";
import { IoDocumentTextOutline } from "react-icons/io5";
import { useRouter } from "next/navigation";

const CardWrapper = styled.div`
  display: flex;
  flex-direction: row;
  box-shadow: ${styles.shadows.primary};
  padding: 10px;
  min-width:600px;
  gap: 40px;
  border-radius: 10px;
  cursor: pointer;

  /* Small devices (phones) */
  @media (max-width: 576px) {
    flex-direction: column;
    align-items: start;
    border-radius: 10px;
    min-width: 100%;
  }
  /* Medium devices (tablets) */
  @media (min-width: 768px) {
  }
  /* Large devices (desktops) */
  @media (min-width: 992px) {
  }
  /* Extra large devices (large desktops) */
  @media (min-width: 1200px) {
  }
  /* XXL devices (extra large desktops) */
  @media (min-width: 1400px) {
  }
`;

const StyledImage = styled.img`
  width: 200px;
  object-fit: cover;
  height: auto;
  border-radius: 10px;

  @media (max-width: 576px) {
    flex-direction: column;
    align-items: start;
    border-radius: 10px;
  }
`;

const DescriptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  /* Small devices (phones) */
  @media (max-width: 576px) {
    min-width: 100%;
  }
`;
const ProductCard = ({ imageUrl, title, description, price }) => {
  const router = useRouter();
  const handleClick = () => {
    router.push(`/product-details`);
  };
  return (
    <CardWrapper onClick={handleClick}>
      <styles.styledElements.FlexContainer jc="center">
        <StyledImage src={imageUrl} alt={title} />
      </styles.styledElements.FlexContainer>

      <DescriptionContainer>
        <styles.styledElements.FlexContainer fldir="column" gap="15px">
          <h2
            style={{
              fontWeight: "500",
              fontSize: "22px",
            }}
          >
            {title}
          </h2>
          <h4 mb={4} style={{ ...styles.textStyles.paragraphStyles }}>
            {description}
          </h4>
          <styles.styledElements.FlexContainer gap="20px">
            <styles.styledElements.FlexContainer
              shadow={styles.shadows.primary}
              width="fit-content"
              p={styles.paddings.small}
              br={styles.radius.small}
            >
              {" "}
              <h6 style={styles.textStyles.paragraphStyles}>
                Price - ${price}
              </h6>
            </styles.styledElements.FlexContainer>
            <styles.styledElements.FlexContainer
              shadow={styles.shadows.primary}
              width="fit-content"
              p={styles.paddings.small}
              br={styles.radius.small}
            >
              <h6 style={styles.textStyles.paragraphStyles}>
                Stock - 899
              </h6>
            </styles.styledElements.FlexContainer>
          </styles.styledElements.FlexContainer>
        </styles.styledElements.FlexContainer>

        <styles.styledElements.FlexContainer jc="flex-start" gap="20px">
          <styles.styledElements.StyledButton
            bg={styles.colors.pastelColors.info3}
            color={styles.colors.white[100]}
            fontSize={styles.textStyles.font.small}
            borderRadius="6px"
            padding={styles.paddings.small}
            hoverbg={styles.colors.special.info}
            width="120px"
          >
            Add to cart
            <MdAddShoppingCart style={styles.iconStyle.iconDefaultStyle} />
          </styles.styledElements.StyledButton>
          <styles.styledElements.StyledButton
            bg={styles.colors.pastelColors.primary3}
            color={styles.colors.white[100]}
            fontSize={styles.textStyles.font.small}
            borderRadius="6px"
            padding={styles.paddings.small}
            hoverbg={styles.colors.special.info}
            width="150px"
          >
            Specifications
            <IoDocumentTextOutline style={styles.iconStyle.iconDefaultStyle} />
          </styles.styledElements.StyledButton>
        </styles.styledElements.FlexContainer>
      </DescriptionContainer>
    </CardWrapper>
  );
};

export default ProductCard;
