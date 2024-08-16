"use client";
import React,{useState,useEffect} from "react";
import styled from "styled-components";
import { IoIosArrowForward } from "react-icons/io";
import { useRouter } from "next/navigation";
import { useUserContext } from "@/contexts/UserContext";
import axios from "axios";


const GlassMorphConatiner = styled.div`
  ${"" /* background: #ffffff26; */}
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  border-radius: 30px;
  gap: 30px;
  ${'' /* top: 100px; */}
  left: 50px;
  width: 80%;
  height: 70%;
  ${"" /* padding:50px; */}
`;

const Tile = styled.div`
  width: 500px;
  cursor: pointer;
  height: 150px;
  background: #ffffff26;
  border-radius: 30px;
  display: flex;
  justify-content: start;
  align-items: center;
  ${"" /* box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px; */}
  box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;
`;

const StyledTitle = styled.h1`
  font-size: 26px;
  color: #fff;
`;

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Categories = () => {
    const [productCategories, setProductCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const router = useRouter();

    // context
    const { userId, isLoggedIn } = useUserContext();

    useEffect(() => {
        getProductCategories();
    }, [isLoggedIn, userId]);
    // functions

    // getting product categories from FEAPI
    const getProductCategories = async () => {
        setLoading(true);
        try {
            const { data } = await axios.post(
                feAPI_opensection,
                {
                    containerId: ["GetProductsCategory"],
                    loginId: userId || "",
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            if (data?.[0]?.data?.categories) {
                const categoryData = data[0].data.categories;
                setProductCategories(categoryData);
            } else {
                setProductCategories([]);
            }
        } catch (err) {
            setError("Error fetching product categories.");
            console.error("Error fetching product categories: ", err);
        } finally {
            setLoading(false);
        }
    };



    const handleCategoryClick = (categoryId) => {
        router.push(`/kiosk/categories/${categoryId}`);
    };

    return (
        <GlassMorphConatiner>
            {/* tiles */}
            {productCategories?.map((item, index) => {
                return (
                    <Tile key={index} onClick={() => handleCategoryClick(item?.STK_GRP2_DOCNO)}>
                        <IoIosArrowForward
                            style={{ color: "#fff", fontSize: "42px", marginLeft: "30px", marginRight: "0px" }}
                        />
                        <StyledTitle>{item?.STK_GRP2_DESC}</StyledTitle>
                    </Tile>
                )
            })}
            <Tile onClick={handleCategoryClick} style={{ visibility: "hidden" }}>
                <IoIosArrowForward
                    style={{ color: "#fff", fontSize: "42px", marginRight: "0px" }}
                />
                {/* <StyledTitle>TOOLS & EQUIPMENT</StyledTitle> */}
            </Tile>
            <Tile onClick={handleCategoryClick} style={{ visibility: "hidden" }}>
                <IoIosArrowForward
                    style={{ color: "#fff", fontSize: "42px", marginRight: "0px" }}
                />
                {/* <StyledTitle>TOOLS & EQUIPMENT</StyledTitle> */}
            </Tile>
        </GlassMorphConatiner>
    );
};

export default Categories;
