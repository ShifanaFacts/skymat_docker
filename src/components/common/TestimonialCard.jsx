"use client";

import React from "react";
import styled from "styled-components";
import { MdNavigateNext } from "react-icons/md";
import { MdNavigateBefore } from "react-icons/md";
import { useMediaQuery } from "@chakra-ui/react";

const FlexContainer = styled.div`
  display: flex;
  flex-direction: ${(props) => props.fldir ?? "row"};
  justify-content: ${(props) => props.jc ?? "flex-start"};
  align-items: ${(props) => props.ai ?? "stretch"};
  border: ${(props) => props.border};
  border-radius: ${(props) => props.br};
  gap: ${(props) => props.gap};
  padding: ${(props) => props.p};
  margin: ${(props) => props.m};
  width: ${(props) => props.width ?? "100%"};
  height: ${(props) => props.height ?? "auto"};
  background-color: ${(props) => props.bgc};
  box-shadow: ${(props) => props.shadow};
  transition: ${(props) => props.transition};
`;

const StyledImage = styled.img`
  width: ${(props) => props.w};
  height: ${(props) => props.h};
`;

const StyledText = styled.h3`
  font-size: ${(props) => props.fs};
  font-weight: ${(props) => props.fw};
  color: ${(props) => props.color};
  margin-bottom: ${(props) => props.mb};
  margin-top: ${(props) => props.mt};
  margin-left: ${(props) => props.ml};
  margin-right: ${(props) => props.mr};
  text-align: ${(props) => props.ta};
  line-height: ${(props) => props.lh};
  text-decoration: ${(props) => props.td};
  text-transform: ${(props) => props.tt};
  letter-spacing: ${(props) => props.ls};
  text-shadow: ${(props) => props.ts};
  word-wrap: ${(props) => props.ww};
  white-space: ${(props) => props.ws};
  hyphens: ${(props) => props.hyphens};
  overflow-wrap: ${(props) => props.ow};
  word-break: ${(props) => props.wb};
  text-overflow: ${(props) => props.to};
  word-spacing: ${(props) => props.ws};
`;

const StyledButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${(props) => props.w ?? "fit-content"};
  height: ${(props) => props.h ?? "auto"};
  background-color: ${(props) => props.bgc ?? "#000"};
  color: ${(props) => props.color ?? "#fff"};
  border: none;
  border-radius: ${(props) => props.br ?? "5px"};
  transition: background-color 0.5s ease-in-out;
  &:hover {
    cursor: pointer;
    background-color: ${(props) => props.hvc ?? "#fff"};
  }
`;

const TestimonialCard = ({ nextOrPrevClick, name, }) => {
    const [isLargerThan576] = useMediaQuery("(min-width: 576px)");

    const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
    ${"" /* margin: 40px; */}
    min-width: ${isLargerThan576 ? "380px" : "100%"};
    padding: 30px;
    box-shadow: rgba(0, 0, 0, 0.09) 0px 3px 12px;
    ${"" /* border-radius: 30px; */}
    border-radius: 10px;
  `;

    const handleButtonClick = (type) => {
        if (type == "next") {
            nextOrPrevClick(type);
        }
        if (type == "prev") {
            nextOrPrevClick(type);
        }
    };
    return (
        <Wrapper>
            <StyledText fs="14px" fw="500">
                TESTIMONIAL{name}
            </StyledText>

            <StyledText fs="28px" fw="600" style={{ textTransform: "uppercase" }}>
                Home Improvement Enthusias
            </StyledText>

            <StyledText fs="14px" fw="400" lh="26px" ta="justify">
                "I was looking for a reliable sealant for my basement project, and I’m
                so glad I chose this one. The online purchasing process was incredibly
                smooth, with detailed product descriptions and helpful customer reviews
                guiding my choice. The sealant arrived quickly and was easy to apply,
                providing a flawless finish. I highly recommend it for any DIY project!"
            </StyledText>

            <FlexContainer jc="space-between" ai="center">
                <FlexContainer ai="center" gap="10px">
                    <StyledImage src="/assets/icons/man.png" w="50px" h="50px" />
                    <FlexContainer fldir="column">
                        <StyledText fs="14px" fw="400">
                            John Doe
                        </StyledText>
                        <StyledText fs="14px" fw="400">
                            CEO, Company
                        </StyledText>
                    </FlexContainer>
                </FlexContainer>
                <FlexContainer width="fit-content" gap="10px">
                    <StyledButton
                        bgc="#86AB89"
                        hvc="#708871"
                        br="50%"
                        w="30px"
                        h="30px"
                        onClick={() => handleButtonClick("prev")}
                    >
                        <MdNavigateBefore />
                    </StyledButton>
                    <StyledButton
                        bgc="#86AB89"
                        hvc="#708871"
                        br="50%"
                        w="30px"
                        h="30px"
                        onClick={() => handleButtonClick("next")}
                    >
                        <MdNavigateNext />
                    </StyledButton>
                </FlexContainer>
            </FlexContainer>
        </Wrapper>
    );
};

export default TestimonialCard;
