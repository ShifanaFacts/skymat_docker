"use client";
import styled from "styled-components";
import { useRouter } from "next/navigation";
import { PiSmileySadThin } from "react-icons/pi";


const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: rgb(255, 255, 255);
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 1) 0%,
    rgba(179, 217, 255, 1) 100%
  );
  color: #e0e0e0;
  font-family: "Roboto", sans-serif;
  color: #000;
`;

const Content = styled.div`
  text-align: center;
  max-width: 600px;
  border: 2px solid #b3d9ff;
  padding: 40px;
  border-radius: 12px;
  ${"" /* background: rgba(0, 0, 0, 0.7); */}
  background: #fff;
  color: #000;
`;

const Subtitle = styled.p`
  font-size: 24px;
  font-weight: 500;
  color: #000;
`;

const Description = styled.p`
  font-size: 16px;
  font-weight: 300;
  margin: 20px 0;
`;

const BackLink = styled.a`
  display: inline-block;
  margin-top: 20px;
  padding: 10px 20px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  color: #000;
  background: #b3d9ff;
  border-radius: 8px;
  text-decoration: none;
  transition: background 0.3s ease, color 0.3s ease;

  &:hover {
    background: #00b36a;
    color: #fff;
  }
`;

const NoData = () => {
    const router = useRouter();
    return (
        <Container>
            <Content>
                <Subtitle>No Data Available</Subtitle>
                <Description>
                    It seems we don't have any data to display at the moment. Please check
                    back later.
                </Description>
                <BackLink
                    onClick={() => {
                        router.back();
                    }}
                >
                    Go Back
                </BackLink>
            </Content>
        </Container>
    );
};

export default NoData;
