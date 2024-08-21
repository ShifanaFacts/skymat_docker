// BrandCard.js
import React from "react";
import styled from "styled-components";

const CardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
`;

const Card = styled.div`
  width: 300px;
  height: 300px;
  border-radius: 15px;
  position: relative;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
  }

  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
`;

const BrandLogo = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 300px;
  height: 300px;
  object-fit: contain;
  z-index: 1;
  filter: blur(.9px) brightness(0.9);
  transition: filter 0.3s ease;

  &:hover {
    filter: blur(0) brightness(1);
  }
`;

const BrandName = styled.div`
  position: relative;
  z-index: 3;
  font-size: 16px;
  color: white;
  text-align: center;
  font-weight: bold;
  text-transform: uppercase;
  margin-top: 10px;
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
`;

const BrandCard = ({ logos }) => {
  return (
    <CardContainer>
      {logos.map((logo, index) => (
        <Card key={index}>
          <BrandLogo src={logo.src} alt={logo.alt} />
          {/* <BrandName>{logo.alt}</BrandName> */}
        </Card>
      ))}
    </CardContainer>
  );
};

export default BrandCard;
