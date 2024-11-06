"use client";
import styles from "@/styles/styles";
import React, { useState } from "react";
import styled from "styled-components";
import "react-multi-carousel/lib/styles.css";
// import ProductCard from "@/components/common/ProductCard";
import ProductCard from "@/components/common/CardNew";
import { useEffect, useRef } from "react";
import { useMediaQuery } from "@chakra-ui/react";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Gradient = styled.div`
  gap: 20px;
  border-radius: ${styles.radius.small};
  background: #fff;
  padding: ${styles.paddings.medium};
  display: flex;
  overflow-x: scroll;

  /* Small devices (phones) */
  @media (max-width: 576px) {
    margin: 10px;
    border-radius: 10px;
  }
`;
const GradientCard = ({ listFor = "Newly launched" }) => {
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const [isLargerThan480] = useMediaQuery("(min-width: 480px)");
  const [productsData, setProductsData] = useState([]);
  const containerRef = useRef(null);

  const getProducts = async () => {
    try {
      const productsList = await axios.post(
        feAPI_opensection,
        {
          containerId: ["GetProducts"],
          listFor: listFor,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (productsList) {
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    let scrollAmount = 0;
    const scrollSpeed = 0.4; // Speed of scrolling
    const delay = 10; // Delay between scroll steps
    let scrollInterval;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (isLargerThan576) {
      const scrollStep = () => {
        scrollAmount += scrollSpeed;
        if (scrollAmount >= maxScroll) {
          scrollAmount = maxScroll;
          clearInterval(scrollInterval);
          // Change direction after reaching end
          setTimeout(() => {
            scrollInterval = setInterval(scrollBackStep, delay);
          }, 1000); // Pause at end before scrolling back
        } else {
          container.scrollLeft = scrollAmount;
        }
      };

      const scrollBackStep = () => {
        scrollAmount -= scrollSpeed;
        if (scrollAmount <= 0) {
          scrollAmount = 0;
          clearInterval(scrollInterval);
          // Change direction after reaching start
          setTimeout(() => {
            scrollInterval = setInterval(scrollStep, delay);
          }, 1000); // Pause at start before scrolling forward
        } else {
          container.scrollLeft = scrollAmount;
        }
      };

      let scrollInterval = setInterval(scrollStep, delay);

      return () => clearInterval(scrollInterval); // Cleanup on component unmount
    }
  }, [isLargerThan576]);

  const products = [
    {
      STKMST_DOCTYPE: "STK",
      STKMST_DOCNO: "SM1004",
      STK_GRP1_DOCNO: "112",
      STK_GRP1_DESC: "SEALANTS",
      STKMST_DESC: "ACRYLIC SEALANT EASYSEAL 100 GREY (24 NOS/BOX)",
      STKMST_MINQTY: 0.0,
      STKMST_MAXQTY: 0.0,
      STKPRICE_PRICE: 56.0,
      DED_FILE_NAME:
        "https://skymat.cloud/FactsERP_ProductImages/Easyseal-EZ100STKSM1004.jpg",
      prc:
        '[{"STKPRICE_PRICE":56.000,"STKPRICE_UNIT_DOCNO":"BOX","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"},{"STKPRICE_PRICE":2.330,"STKPRICE_UNIT_DOCNO":"NOS","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"}]',
    },
    {
      STKMST_DOCTYPE: "STK",
      STKMST_DOCNO: "SM1004",
      STK_GRP1_DOCNO: "112",
      STK_GRP1_DESC: "SEALANTS",
      STKMST_DESC: "ACRYLIC SEALANT EASYSEAL 100 GREY (24 NOS/BOX)",
      STKMST_MINQTY: 0.0,
      STKMST_MAXQTY: 0.0,
      STKPRICE_PRICE: 56.0,
      DED_FILE_NAME:
        "https://skymat.cloud/FactsERP_ProductImages/Easyseal-EZ100STKSM1004.jpg",
      prc:
        '[{"STKPRICE_PRICE":56.000,"STKPRICE_UNIT_DOCNO":"BOX","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"},{"STKPRICE_PRICE":2.330,"STKPRICE_UNIT_DOCNO":"NOS","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"}]',
    },
    {
      STKMST_DOCTYPE: "STK",
      STKMST_DOCNO: "SM1004",
      STK_GRP1_DOCNO: "112",
      STK_GRP1_DESC: "SEALANTS",
      STKMST_DESC: "ACRYLIC SEALANT EASYSEAL 100 GREY (24 NOS/BOX)",
      STKMST_MINQTY: 0.0,
      STKMST_MAXQTY: 0.0,
      STKPRICE_PRICE: 56.0,
      DED_FILE_NAME:
        "https://skymat.cloud/FactsERP_ProductImages/Easyseal-EZ100STKSM1004.jpg",
      prc:
        '[{"STKPRICE_PRICE":56.000,"STKPRICE_UNIT_DOCNO":"BOX","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"},{"STKPRICE_PRICE":2.330,"STKPRICE_UNIT_DOCNO":"NOS","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"}]',
    },
    {
      STKMST_DOCTYPE: "STK",
      STKMST_DOCNO: "SM1004",
      STK_GRP1_DOCNO: "112",
      STK_GRP1_DESC: "SEALANTS",
      STKMST_DESC: "ACRYLIC SEALANT EASYSEAL 100 GREY (24 NOS/BOX)",
      STKMST_MINQTY: 0.0,
      STKMST_MAXQTY: 0.0,
      STKPRICE_PRICE: 56.0,
      DED_FILE_NAME:
        "https://skymat.cloud/FactsERP_ProductImages/Easyseal-EZ100STKSM1004.jpg",
      prc:
        '[{"STKPRICE_PRICE":56.000,"STKPRICE_UNIT_DOCNO":"BOX","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"},{"STKPRICE_PRICE":2.330,"STKPRICE_UNIT_DOCNO":"NOS","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"}]',
    },
    {
      STKMST_DOCTYPE: "STK",
      STKMST_DOCNO: "SM1004",
      STK_GRP1_DOCNO: "112",
      STK_GRP1_DESC: "SEALANTS",
      STKMST_DESC: "ACRYLIC SEALANT EASYSEAL 100 GREY (24 NOS/BOX)",
      STKMST_MINQTY: 0.0,
      STKMST_MAXQTY: 0.0,
      STKPRICE_PRICE: 56.0,
      DED_FILE_NAME:
        "https://skymat.cloud/FactsERP_ProductImages/Easyseal-EZ100STKSM1004.jpg",
      prc:
        '[{"STKPRICE_PRICE":56.000,"STKPRICE_UNIT_DOCNO":"BOX","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"},{"STKPRICE_PRICE":2.330,"STKPRICE_UNIT_DOCNO":"NOS","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"}]',
    },
    {
      STKMST_DOCTYPE: "STK",
      STKMST_DOCNO: "SM1004",
      STK_GRP1_DOCNO: "112",
      STK_GRP1_DESC: "SEALANTS",
      STKMST_DESC: "ACRYLIC SEALANT EASYSEAL 100 GREY (24 NOS/BOX)",
      STKMST_MINQTY: 0.0,
      STKMST_MAXQTY: 0.0,
      STKPRICE_PRICE: 56.0,
      DED_FILE_NAME:
        "https://skymat.cloud/FactsERP_ProductImages/Easyseal-EZ100STKSM1004.jpg",
      prc:
        '[{"STKPRICE_PRICE":56.000,"STKPRICE_UNIT_DOCNO":"BOX","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"},{"STKPRICE_PRICE":2.330,"STKPRICE_UNIT_DOCNO":"NOS","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"}]',
    },
    {
      STKMST_DOCTYPE: "STK",
      STKMST_DOCNO: "SM1004",
      STK_GRP1_DOCNO: "112",
      STK_GRP1_DESC: "SEALANTS",
      STKMST_DESC: "ACRYLIC SEALANT EASYSEAL 100 GREY (24 NOS/BOX)",
      STKMST_MINQTY: 0.0,
      STKMST_MAXQTY: 0.0,
      STKPRICE_PRICE: 56.0,
      DED_FILE_NAME:
        "https://skymat.cloud/FactsERP_ProductImages/Easyseal-EZ100STKSM1004.jpg",
      prc:
        '[{"STKPRICE_PRICE":56.000,"STKPRICE_UNIT_DOCNO":"BOX","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"},{"STKPRICE_PRICE":2.330,"STKPRICE_UNIT_DOCNO":"NOS","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"}]',
    },
    {
      STKMST_DOCTYPE: "STK",
      STKMST_DOCNO: "SM1004",
      STK_GRP1_DOCNO: "112",
      STK_GRP1_DESC: "SEALANTS",
      STKMST_DESC: "ACRYLIC SEALANT EASYSEAL 100 GREY (24 NOS/BOX)",
      STKMST_MINQTY: 0.0,
      STKMST_MAXQTY: 0.0,
      STKPRICE_PRICE: 2.33,
      DED_FILE_NAME:
        "https://skymat.cloud/FactsERP_ProductImages/Easyseal-EZ100STKSM1004.jpg",
      prc:
        '[{"STKPRICE_PRICE":56.000,"STKPRICE_UNIT_DOCNO":"BOX","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"},{"STKPRICE_PRICE":2.330,"STKPRICE_UNIT_DOCNO":"NOS","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"}]',
    },
    {
      STKMST_DOCTYPE: "STK",
      STKMST_DOCNO: "SM1005",
      STK_GRP1_DOCNO: "112",
      STK_GRP1_DESC: "SEALANTS",
      STKMST_DESC: "ACRYLIC SEALANT EASYSEAL 100 WHITE (24 NOS/BOX)",
      STKMST_MINQTY: 0.0,
      STKMST_MAXQTY: 0.0,
      STKPRICE_PRICE: 56.0,
      DED_FILE_NAME:
        "https://skymat.cloud/FactsERP_ProductImages/Easyseal-EZ100STKSM1005.jpg",
      prc:
        '[{"STKPRICE_PRICE":56.000,"STKPRICE_UNIT_DOCNO":"BOX","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"},{"STKPRICE_PRICE":2.330,"STKPRICE_UNIT_DOCNO":"NOS","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"}]',
    },
    {
      STKMST_DOCTYPE: "STK",
      STKMST_DOCNO: "SM1005",
      STK_GRP1_DOCNO: "112",
      STK_GRP1_DESC: "SEALANTS",
      STKMST_DESC: "ACRYLIC SEALANT EASYSEAL 100 WHITE (24 NOS/BOX)",
      STKMST_MINQTY: 0.0,
      STKMST_MAXQTY: 0.0,
      STKPRICE_PRICE: 2.33,
      DED_FILE_NAME:
        "https://skymat.cloud/FactsERP_ProductImages/Easyseal-EZ100STKSM1005.jpg",
      prc:
        '[{"STKPRICE_PRICE":56.000,"STKPRICE_UNIT_DOCNO":"BOX","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"},{"STKPRICE_PRICE":2.330,"STKPRICE_UNIT_DOCNO":"NOS","STKPRICE_CURR_DOCNO":"AED","STKPRICE_PRICE_DOCNO":"WEB_PRICE"}]',
    },
  ];

  return (
    <styles.styledElements.FlexContainer
      fldir="column"
      gap="20px"
      p={isLargerThan480?styles.paddings.medium:"0px"}
    >
      <Gradient ref={containerRef}>
        {products?.map((item, index) => {
          return (
            <ProductCard key={index} product={item} cardminWidth={isLargerThan480?"250px":"200px"} />
            // <ProductCard
            //   key={index}
            //   imageUrl="https://skymat.cloud/FactsERP_ProductImages/TRITOSIL_GP.png"
            //   title={item.title}
            //   description={item.description}
            //   price={item.price}
            // />
          );
        })}
      </Gradient>
    </styles.styledElements.FlexContainer>
  );
}

export default GradientCard;
