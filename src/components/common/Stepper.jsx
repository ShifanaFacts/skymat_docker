"use client";

import React from "react";
import styled from "styled-components";
import { TbShoppingCartCopy } from "react-icons/tb";
import { FcProcess } from "react-icons/fc";
import { CiDeliveryTruck } from "react-icons/ci";
import { TbTruckDelivery } from "react-icons/tb";
import { LuPackageCheck } from "react-icons/lu";
import { MdOutlineDone } from "react-icons/md";


const StepperContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 20px 0;
`;

const Step = styled.div`
  text-align: center;
  flex: 1;
  position: relative;

  &:before {
    content: "";
    position: absolute;
    top: 30%;
    left: -50%;
    width: 100%;
    height: 4px;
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
  margin: 0 auto;
  margin-bottom: 8px;
`;

const StepLabel = styled.div`
  font-size: 14px;
  color: ${(props) =>
        props.active || props.completed ? "#5655a2" : "#9e9e9e"};
`;

const OrderStepper = ({ activeStep }) => {
    console.log(activeStep, "activestep");
    const steps = [
        "Order Placed",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered",
    ];

    return (
        <StepperContainer>
            {steps.map((label, index) => (
                <Step
                    key={label}
                    active={index === activeStep}
                    completed={index < activeStep}
                >
                    <StepCircle
                        active={index === activeStep}
                        completed={index < activeStep}
                    >
                        {index < activeStep ? <MdOutlineDone /> : (
                            index + 1
                        )}{" "}
                    </StepCircle>
                    <StepLabel
                        active={index === activeStep}
                        completed={index < activeStep}
                    >
                        {label}
                    </StepLabel>
                </Step>
            ))}
        </StepperContainer>
    );
};

export default OrderStepper;
