"use client";

import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { TbShoppingCartCopy } from "react-icons/tb";
import { FcProcess } from "react-icons/fc";
import { CiDeliveryTruck } from "react-icons/ci";
import { TbTruckDelivery } from "react-icons/tb";
import { LuPackageCheck } from "react-icons/lu";
import { MdOutlineDone } from "react-icons/md";
import { useMediaQuery } from "@chakra-ui/react";

const OrderStepper = ({ activeStep }) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [stepperon,setStepperOn] = useState(0);

  const steps = [
    "order received",
    "processing",
    "out for delivery",
    "delivered",
  ];

  useEffect(()=>{
    setStepperOn(()=>{
       return steps.indexOf(activeStep?.toLowerCase());
    })

  },[activeStep])

  // styles
  const StepperContainer = styled.div`
    display: flex;
    gap: ${!isLargerThan576 && "30px"};
    flex-direction: ${(props) => props.flexDirection};
    justify-content: space-between;
    ${"" /* align-items: center; */}
    margin: 20px 0;
  `;

  const StepCircle = styled.div`
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background-color: ${(props) =>
      props.active || props.completed ? "#5655a2" : "#e0e0e0"};
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: ${isLargerThan576 && " 0 auto"};
    margin-bottom: 8px;
    position: relative;
  `;

  const Step = styled.div`
    text-align: center;
    flex: 1;
    position: relative;

    &:before {
      content: "";
      position: absolute;
      top: ${isLargerThan576 ? "30%" : "-48%"};
      left: ${isLargerThan576 ? "-50%" : "4%"};
      width: ${isLargerThan576 ? "100%" : "4px"};
      height: ${isLargerThan576 ? "4px" : "100%"};
      background: ${(props) =>
        props.active || props.completed
          ? "linear-gradient(90deg,rgba(56, 161, 219, 1) 27%,rgba(86, 61, 145, 0.9641106442577031) 100%)"
          : "#e0e0e0"};
      ${"" /* background:  ${props => (props.active || props.completed ? 'linear-gradient(90deg,rgba(56, 161, 219, 1) 27%,rgba(86, 61, 145, 0.9641106442577031) 100%)' : '#e0e0e0')} */}
      z-index: -1;
      transform: translateY(-50%);
    }

    &:first-child:before {
      content: none;
    }
  `;
  const StepLabel = styled.div`
    ${"" /* margin-left: ${!isLargerThan576 && "120px"}; */}
   width: ${!isLargerThan576 && "max-content"};
    position: ${!isLargerThan576 && "absolute"};
    top:${!isLargerThan576 && "0"};
    left: ${!isLargerThan576 && "40px"};
    font-size: 14px;
    color: ${(props) =>
      props.active || props.completed ? "#5655a2" : "#9e9e9e"};
  `;

  return (
    <StepperContainer flexDirection={isLargerThan576 ? "row" : "column"}>
      {steps?.map((label, index) => (
        <Step
          key={label}
          active={index === stepperon}
          completed={index < stepperon}
        >
          <StepCircle
            active={index === stepperon}
            completed={index < stepperon}
          >
            {index < stepperon ? <MdOutlineDone /> : index + 1}{" "}
          </StepCircle>

          <StepLabel
            active={index === stepperon}
            completed={index < stepperon}
          >
            {label}
          </StepLabel>
        </Step>
      ))}
    </StepperContainer>
  );
};

export default OrderStepper;
