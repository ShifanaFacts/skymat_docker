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
import { GrPowerReset } from "react-icons/gr";
import { FiPackage } from "react-icons/fi";
import { useFilterContext } from "@/contexts/FilterContext";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
//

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

const Filter = ({ priceDetails, fromHeader = false }) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;
  //
  const params = useParams();
  const router = useRouter();
  const theCategoryId = params?.slug?.[0] ?? params?.text?.[0];
  //

  // context
  const { productFilter, updateFilter, setFilterLoading } = useFilterContext();

  const [filterText, setFilterText] = useState("");
  const [filterColors, setFilterColors] = useState([]);
  const [triggerRefresh, setTriggerRefresh] = useState(0);
  const [price, setPrice] = useState({
    min: 12,
    max: 14,
  });
  const [selectedFilters, setSelectedFilters] = useState([
    {
      search: "",
    },
    {
      price: [],
    },
    {
      color: [],
    },
  ]);
  const [listFilterLoading, setListFilterLoading] = useState(false);

  useEffect(() => {
    if (priceDetails) {
      // Update price state
      setPrice({
        min: priceDetails?.min,
        max: priceDetails?.max,
      });
    }

    getFilterColors();
  }, [priceDetails, triggerRefresh]);

  useEffect(() => {
    handleResetClick();
  }, [params]);

  // function
  const handleCheckboxChange = (e) => {
    const filterTitle = e.target.getAttribute("name");
    const filterValue = e.target.getAttribute("id");
    let updatedFilters = [...selectedFilters];

    // Find the index of the filter
    const filterIndex = updatedFilters.findIndex(
      (filter) => Object.keys(filter)[0] === filterTitle
    );

    if (filterIndex === -1) {
      // If the filter doesn't exist, add it
      updatedFilters.push({ [filterTitle]: [filterValue] });
    } else {
      // If the filter exists, update its value array
      let valuesArray = updatedFilters[filterIndex][filterTitle];
      if (valuesArray.includes(filterValue)) {
        // If the value is already selected, remove it
        valuesArray = valuesArray.filter((value) => value !== filterValue);
        if (valuesArray.length === 0) {
          // If no values left, remove the entire filter
          updatedFilters.splice(filterIndex, 1);
        } else {
          // Otherwise, update the value array
          updatedFilters[filterIndex][filterTitle] = valuesArray;
        }
      } else {
        // If the value is not in the array, add it
        updatedFilters[filterIndex][filterTitle] = [
          ...valuesArray,
          filterValue,
        ];
      }
    }

    // Update the state with the modified filters
    setSelectedFilters(updatedFilters);
  };

  const handlePriceChange = (e) => {
    setSelectedFilters((prev) => {
      const updatedFilters = [...prev];
      updatedFilters[0]["price"] = e;
      return updatedFilters;
    });
  };

  // Getting products
  const getProducts = async (filterText) => {
    router.push(
      `/online/search/${theCategoryId}/${encodeURIComponent(filterText)}`
    );
  };
  //
  const handleApplyFilterClick = () => {
    updateFilter(selectedFilters);
    // appliedFilter();
  };

  // const handleResetClick = () => {
  //   updateFilter([{ search: "" }, { price: [] }, { color: [] }]);
  //   setSelectedFilters([{ search: "" }, { price: [] }, { color: [] }]);
  //   setFilterText("");
  //   setPrice({
  //     min: priceDetails?.min,
  //     max: priceDetails?.max,
  //   });
  //   appliedFilter();
  //   setTriggerRefresh((prev) => prev + 1);
  // };

  const handleResetClick = () => {
    updateFilter([{ search: "" }, { price: [] }, { color: [] }]); // Reset filters in context
    setSelectedFilters([{ search: "" }, { price: [] }, { color: [] }]); // Reset selectedFilters state
    setFilterText(""); // Clear the search input
    setPrice({
      min: priceDetails?.min,
      max: priceDetails?.max,
    }); // Reset price range
    // appliedFilter(); // Call the appliedFilter function
    setTriggerRefresh((prev) => prev + 1); // Trigger refresh if needed
  };

  const clickEnterButton = (e) => {
    if (e?.code === "Enter") {
      setFilterLoading(true);
      getProducts(filterText);
    }
  };

  const getFilterColors = async () => {
    try {
      const colors = await axios.post("/api/open_gate", {
        containerId: ["GetFilterColors"],
      });

      if (colors) {
        const productColors = colors?.data?.[0]?.data?.colors;
        setFilterColors(productColors);
      }
    } catch (err) {
      console.error("Error fetching filter colors", err);
    }
  };
  return (
    <styles.styledElements.FlexContainer
      width={fromHeader ? "100%" : "300px"}
      shadow={!fromHeader && styles.shadows.primary}
      p={styles.paddings.medium}
      fldir="column"
      br={styles.radius.medium}
      gap="20px"
      height={fromHeader ? "100%" : "fit-content"}
      position="sticky"
      top="100px"
    >
      {/* search */}
      <input
        type="text"
        placeholder="Search for a product"
        onKeyDown={(e) => clickEnterButton(e)}
        onChange={(e) => {
          setSelectedFilters((prev) => {
            const updatedFilters = [...prev];
            updatedFilters[0]["search"] = e?.target?.value;
            return updatedFilters;
          });
          setFilterText(e?.target?.value);
        }}
        style={{
          width: "100%",
          padding: "10px",
          border: `1px solid ${styles.colors.black[200]}`,
          borderRadius: `${styles.radius.small}`,
          fontSize: "13px",
        }}
      />
      {/* price */}
      {/* <styles.styledElements.FlexContainer fldir="column" gap="5px">
        <h4 style={styles.textStyles.paragraphStyles}>PRICE</h4>
        <styles.styledElements.FlexContainer ai="center">
          <RangeSlider
            defaultValue={selectedFilters?.[0]?.price}
            min={price.min}
            max={price.max}
            step={1}
            onChange={(val) => handlePriceChange(val)}
          >
            <RangeSliderTrack bg={styles.colors.blue[200]}>
              <RangeSliderFilledTrack bg={styles.colors.blue[200]} />
            </RangeSliderTrack>
            <RangeSliderThumb boxSize={8} index={0}>
              <span style={{ fontSize: "10px", fontWeight: "bold" }}>
                {selectedFilters?.[0]?.price?.[0]}
              </span>
            </RangeSliderThumb>
            <RangeSliderThumb boxSize={8} index={1}>
              <span style={{ fontSize: "10px", fontWeight: "bold" }}>
                {selectedFilters?.[0]?.price?.[1]}
              </span>
            </RangeSliderThumb>
          </RangeSlider>
        </styles.styledElements.FlexContainer>
      </styles.styledElements.FlexContainer> */}
      {/* color */}
      <styles.styledElements.FlexContainer
        fldir="column"
        style={{
          borderTop: "1px solid lightgrey",
          marginBottom: fromHeader && "auto",
        }}
        gap="5px"
      >
        <h4
          style={{
            ...styles.textStyles.paragraphStyles,
            marginTop: "5px",
            fontWeight: 500,
          }}
        >
          COLOR
        </h4>
        <styles.styledElements.FlexContainer
          fldir="column"
          style={{
            maxHeight: fromHeader ? "100%" : "150px",
            overflowY: "scroll",
          }}
        >
          {filterColors?.map((item, index) => {
            if (item?.STK_GRP8_UD_LABEL1) {
              return (
                <styles.styledElements.FlexContainer ai="center" key={index}>
                  <div
                    style={{
                      width: "15px",
                      height: "15px",
                      border: "1px solid lightgrey",
                      backgroundColor: item?.STK_GRP8_UD_LABEL1,
                      borderRadius: "0px",
                      margin: "8px",
                      cursor: "pointer",
                      //  boxShadow: "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px"
                      // boxShadow: "5px 5px 15px #d9d9d9, -5px -5px 15px #ffffff",
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <p style={{ fontSize: "12px" }}>{item?.STK_GRP8_DESC}</p>
                    {/* <Checkbox
                      style={{ marginRight: "10px" }}
                      name="color"
                      id={item?.STK_GRP8_DOCNO}
                      onChange={handleCheckboxChange}
                    ></Checkbox> */}

                    <Checkbox
                      style={{ marginRight: "10px" }}
                      name="color"
                      id={item?.STK_GRP8_DOCNO}
                      isChecked={selectedFilters[2]?.color.includes(
                        item?.STK_GRP8_DOCNO
                      )} // Check if this color is selected
                      onChange={handleCheckboxChange}
                    />
                  </div>
                </styles.styledElements.FlexContainer>
              );
            }
          })}
        </styles.styledElements.FlexContainer>
      </styles.styledElements.FlexContainer>
      {/* packing */}
      {/* <styles.styledElements.FlexContainer
        fldir="column"
        style={{ borderTop: "1px solid lightgrey" }}
        gap="5px"
      >
        <h4 style={{ ...styles.textStyles.paragraphStyles, marginTop: "5px" }}>
          PACKING
        </h4>
        <styles.styledElements.FlexContainer fldir="column" gap="10px" style={{ maxHeight: "150px", overflowY: "scroll" }}>
          {packing?.map((item, index) => {
            return (
              <styles.styledElements.FlexContainer ai="center" key={index}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <p style={{ fontSize: "12px", display: "flex", gap: "5px", alignItems: "center" }}><FiPackage />{item?.packing}</p>
                  <Checkbox style={{ marginRight: "10px" }} name="packing" id={item?.packing} onChange={handleCheckboxChange}></Checkbox>
                </div>
              </styles.styledElements.FlexContainer>
            )
          })}

        </styles.styledElements.FlexContainer>
      </styles.styledElements.FlexContainer> */}
      <StyledButton onClick={handleApplyFilterClick}>
        Apply Filters
        <CiFilter style={{ fontSize: "20px" }} />
      </StyledButton>
      <StyledButton onClick={handleResetClick}>
        Reset Filters
        <GrPowerReset style={{ fontSize: "20px" }} />
      </StyledButton>
    </styles.styledElements.FlexContainer>
  );
};

export default Filter;
