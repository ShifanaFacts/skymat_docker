'use client'

import React, { useState,useRef,useEffect } from "react";
import {
  Input,
  InputGroup,
  InputLeftElement,
  Box,
  List,
  ListItem,
  Spinner,
  Grid,
  Image,
  Text,
  Center,
} from "@chakra-ui/react";
import { IoSearchSharp } from "react-icons/io5";
import { FaSpinner } from "react-icons/fa";
import axios from "axios";
import { useFilterContext } from "@/contexts/FilterContext";
import { IoIosArrowDropright } from "react-icons/io";
import Link from "next/link";

const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const OnlineSearchBar = ({ setSearchText, enterClicked, searchText }) => {
  const [productsList, setProductsList] = useState([]);
  const [listFilterLoading, setListFilterLoading] = useState(false);
  const [isListVisible, setIsListVisible] = useState(true);
  const { updateFilter, setFilterLoading, filterloading,setTheInlineLoading,
    theInlineLoading } = useFilterContext();
  const searchBarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target)) {
        setIsListVisible(false);  
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  // Getting products
  const getProducts = async (theTextToSearch) => {
    setListFilterLoading(true);
    if(theTextToSearch){
      try {
        const productsListResponse = await axios.post(
          feAPI_opensection,
          {
            containerId: ["GetProductsFromCategory"],
            loginId: "",
            categoryId: null,
            strSearchText: theTextToSearch,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );
  
        if (productsListResponse?.data?.[0]?.data?.products) {
          setProductsList(productsListResponse.data[0].data.products);
          setListFilterLoading(false);
        } else {
          setProductsList([]);
          setListFilterLoading(false);
        }
      } catch (err) {
        setListFilterLoading(false);
        console.error("Error fetching products list: ", err);
      }
    }
   
  };

  const handleClickEnter = (e) => {
    if (e.key === "Enter") {
      setTheInlineLoading(true);
      setFilterLoading(true);
      setIsListVisible(false);
      enterClicked(e);
    }
  };

  const handleOnChange = (e) => {
    setSearchText(e.target.value);
    if(e.target.value===""){
      setListFilterLoading(false);
    }else{
      getProducts(e.target.value);
      setIsListVisible(true);
    }
  };

  return (
    <Box width="14rem"  ref={searchBarRef}>
      <InputGroup>
        <InputLeftElement pointerEvents="none">
          {theInlineLoading ? (
            <FaSpinner className="animate-spin size-7" />
          ) : listFilterLoading ? (
            <FaSpinner className="animate-spin size-7" />
          ) : (
            <IoSearchSharp color="gray.200" />
          )}
        </InputLeftElement>
        <Input
          placeholder="I am Looking for...."
          _hover={{ borderColor: "black" }}
          _focus={{ borderColor: "black" ,outline:"none",boxShadow:"none"}}
          onChange={(e) => {
            handleOnChange(e);
          }}
          outline="none"
          border="none"
          onKeyDown={(e) => {
            handleClickEnter(e);
          }}
          value={searchText}
        />
      </InputGroup>
      
      {isListVisible && searchText && (
        <Box
          position="absolute"
          zIndex="999"
          background="#ffffff"
          top="4rem"
          boxShadow="md"
          width="25%"
          border="1px"
          borderColor="gray.200"
          borderRadius="md"
          maxHeight="22rem"
          overflow="auto"
         
        >
          {productsList?.length > 0 ? (
            <List spacing={3} p={2}>
              {productsList.map((product, index) => (
                <ListItem
                  key={index}
                  p={1}
                  borderBottom="1px"
                  borderColor="gray.100"
                >
                  <Link
                    href={`/online/product-details/${product.STKMST_DOCNO}/${product.STKMST_DESC}`}
                    onClick={() => setSearchText("")}
                  >
                    <Grid
                      templateColumns="repeat(12, 1fr)"
                      gap={2}
                     
                    >
                      <Box gridColumn="span 3">
                        <Image
                          src={`https://skymat.cloudtb.online/FactsERP_Thumbnail/tritorod.png`}
                          alt={product?.STKMST_DESC}
                          objectFit="fill"
                          w="100%"
                          h="300px"
                          filter="brightness(0.7) contrast(1.2)"
                          fontSize="6px"
                        />
                      </Box>
                      <Box gridColumn="span 8" fontSize="0.8em" textAlign="left">
                        {product?.STKMST_DESC}
                      </Box>
                      <Box
                        gridColumn="span 1"
                        cursor="pointer"
                        fontSize="1.5em"
                        color="gray.400"
                      >
                        <IoIosArrowDropright />
                      </Box>
                    </Grid>
                  </Link>
                </ListItem>
              ))}
            </List>
          ) : (
            <Center p={4}>
              <Box textAlign="center">
                <Image
                  src="/assets/images/notfound.avif"
                  alt="No items found"
                  boxSize="100px"
                  mb={2}
                />
                <Text>No items found</Text>
              </Box>
            </Center>
          )}
        </Box>
      )}
    </Box>
  );
};

export default OnlineSearchBar;
