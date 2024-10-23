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
import { FiPackage } from "react-icons/fi";
import { useFilterContext } from '@/contexts/FilterContext';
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


const Filter = ({priceDetails}) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
  const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;
  //
  const params = useParams()
  const router = useRouter()
  const theCategoryId = params?.slug?.[0] ?? params?.text?.[0]
  // 




  // context
  const { productFilter, updateFilter, setFilterLoading } = useFilterContext();

  const [filterText, setFilterText] = useState("");
  const [price, setPrice] = useState({
    min: 12,
    max: 14
  })
  const [selectedFilters, setSelectedFilters] = useState([
    {
      'search': ""
    },
    {
      "price": [0, 100]
    },
    {
      "color": [
      ]
    },
    // {
    //   "packing": [
    //   ]
    // }
  ])
  const [listFilterLoading, setListFilterLoading] = useState(false);

  useEffect(()=>{
    setPrice({
      min: priceDetails?.min,
      max: priceDetails?.max
    })
  },[priceDetails])

  // function
  const handleCheckboxChange = (e) => {
    const filterTitle = e.target.getAttribute("name");
    const filterValue = e.target.getAttribute("id");
    let updatedFilters = [...selectedFilters];

   

    // Find the index of the filter
    const filterIndex = updatedFilters.findIndex(filter => Object.keys(filter)[0] === filterTitle);

    if (filterIndex === -1) {
      // If the filter doesn't exist, add it
      updatedFilters.push({ [filterTitle]: [filterValue] });
    } else {
      // If the filter exists, update its value array
      let valuesArray = updatedFilters[filterIndex][filterTitle];
      if (valuesArray.includes(filterValue)) {
        // If the value is already selected, remove it
        valuesArray = valuesArray.filter(value => value !== filterValue);
        if (valuesArray.length === 0) {
          // If no values left, remove the entire filter
          updatedFilters.splice(filterIndex, 1);
        } else {
          // Otherwise, update the value array
          updatedFilters[filterIndex][filterTitle] = valuesArray;
        }
      } else {
        // If the value is not in the array, add it
        updatedFilters[filterIndex][filterTitle] = [...valuesArray, filterValue];
      }
    }

    // Update the state with the modified filters
    setSelectedFilters(updatedFilters);
  };

  const handlePriceChange = (e) => {
    setSelectedFilters((prev) => {
      const updatedFilters = [...prev];
      updatedFilters[0]['price'] = e;
      return updatedFilters;
    })
  }
  // 


  // Getting products
  const getProducts = async (filterText) => {

    router.push(`/online/search/${theCategoryId}/${encodeURIComponent(filterText)}`);
  };
  // 
  const handleApplyFilterClick = () => {
    updateFilter(selectedFilters)
  }
  // dummy jSON
  const colors = [
    {
      color: "Red",
      hexcode: "#FF0000"
    },
    {
      color: "Green",
      hexcode: "#00FF00"
    },
    {
      color: "Blue",
      hexcode: "#0000FF"
    },
    {
      color: "Yellow",
      hexcode: "#FFFF00"
    },
    {
      color: "Purple",
      hexcode: "#800080"
    },
    {
      color: "Orange",
      hexcode: "#FFA500"
    },
    {
      color: "Pink",
      hexcode: "#FFC0CB"
    },
    {
      color: "Brown",
      hexcode: "#A52A2A"
    },
    {
      color: "Black",
      hexcode: "#000000"
    },
    {
      color: "White",
      hexcode: "#FFFFFF"
    }
  ];

  // const packing = [
  //   {
  //     id: 1,
  //     packing: "Box"
  //   },
  //   {
  //     id: 2,
  //     packing: "Bag"
  //   },
  //   {
  //     id: 3,
  //     packing: "Crate"
  //   },
  //   {
  //     id: 4,
  //     packing: "Pallet"
  //   },
  //   {
  //     id: 5,
  //     packing: "Carton"
  //   },
  //   {
  //     id: 6,
  //     packing: "Envelope"
  //   },
  //   {
  //     id: 7,
  //     packing: "Wrapper"
  //   },
  //   {
  //     id: 8,
  //     packing: "Bottle"
  //   },
  //   {
  //     id: 9,
  //     packing: "Tin"
  //   },
  //   {
  //     id: 10,
  //     packing: "Canister"
  //   }
  // ];
  // 
  const clickEnterButton = (e) => {
    if (e?.code === "Enter") {
      setFilterLoading(true);
      getProducts(filterText)
    }
  }
  // 
  return (
    <styles.styledElements.FlexContainer
      width="300px"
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
        onKeyDown={(e) => clickEnterButton(e)}
        onChange={(e) => {
          setSelectedFilters((prev) => {
            const updatedFilters = [...prev];
            updatedFilters[0]['search'] = e?.target?.value;
            return updatedFilters;
          })
          setFilterText(e?.target?.value)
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
      <styles.styledElements.FlexContainer fldir="column" gap="5px">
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
        <styles.styledElements.FlexContainer fldir="column" style={{ maxHeight: "150px", overflowY: "scroll" }}>
          {colors?.map((item, index) => {
            return (
              <styles.styledElements.FlexContainer ai="center" key={index}>
                <div
                  style={{
                    width: "20px",
                    height: "20px",
                    backgroundColor: item?.hexcode,
                    borderRadius: "30%",
                    margin: "5px",
                    cursor: "pointer",
                    boxShadow: "5px 5px 15px #d9d9d9, -5px -5px 15px #ffffff"
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <p style={{ fontSize: "12px" }}>{item?.color}</p>
                  <Checkbox style={{ marginRight: "10px" }} name="color" id={item?.color} onChange={handleCheckboxChange}></Checkbox>
                </div>
              </styles.styledElements.FlexContainer>
            )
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
    </styles.styledElements.FlexContainer>
  );
};

export default Filter;
