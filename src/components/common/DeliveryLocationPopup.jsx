"use client";
import React, { useEffect, useState } from "react";
import styles from "@/styles/styles";
import styled from "styled-components";
import { Radio, RadioGroup } from "@chakra-ui/react";
import { Stack } from "@chakra-ui/react";

const Shimmer = styled.div`
  width: 100vw;
  height: 100vh;
  background: #00000091;
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 99998;
`;

const DeliveryLocationPopup = () => {
    const [locations, setLocations] = useState([
        "Sharjah",
        "Dubai",
        "Abu dhabi"
    ]);

    const [searchedLocation, setSearchedLocation] = useState(null);
    // scroll lock
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, []);

    // functions
    const handleSearchChange = (e) => {
        setSearchedLocation(e.target.value);
    };

    return (
        <Shimmer>
            <styles.styledElements.FlexContainer
                zIndex={10000}
                width="600px"
                p={styles.paddings.large}
                bgc="#fff"
                br={styles.radius.medium}
                jc="center"
                fldir="column"
            >
                <h3
                    style={{ ...styles.textStyles.subHeadingStyles, fontWeight: "500" }}
                >
                    Select your prefered delivery location
                </h3>

                <styles.styledElements.FlexContainer fldir="column" gap="20px">
                    <RadioGroup defaultValue="1">
                        <Stack gap="10px">
                            {/* <Radio value="1" isDisabled>
                                Checked
                            </Radio> */}

                            <styles.styledElements.FlexContainer
                                border="1px solid lightgray"
                                fldir="column"
                                br={styles.radius.small}
                                p={styles.paddings.small}
                                style={{ marginBottom: "10px" }}
                            >
                                <input
                                    type="text"
                                    style={{ outline: "none", border: "none" }}
                                    placeholder="Search locations"
                                    onChange={handleSearchChange}
                                />
                            </styles.styledElements.FlexContainer>
                            {locations?.map((location, index) => {
                                if (searchedLocation) {
                                    if (
                                        location
                                            .toLowerCase()
                                            .includes(searchedLocation.toLowerCase())
                                    ) {
                                        return (
                                            <Radio key={index} value={location}>
                                                {location}
                                            </Radio>
                                        );
                                    }
                                    return null;
                                } else {
                                    return (
                                        <Radio key={index} value={location}>
                                            {location}
                                        </Radio>
                                    );
                                }
                            })}
                        </Stack>
                    </RadioGroup>
                </styles.styledElements.FlexContainer>
            </styles.styledElements.FlexContainer>
        </Shimmer>
    );
};

export default DeliveryLocationPopup;
