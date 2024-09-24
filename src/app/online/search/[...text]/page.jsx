"use client";
import React, { useEffect, useState } from "react";
import ProductsListView from "@/sections/ProductsListView";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { useFilterContext } from "@/contexts/FilterContext";
import styles from "@/styles/styles";
import LoadingProductCards from "@/components/common/LoadingProductCards";
import { SimpleGrid, useMediaQuery } from "@chakra-ui/react";
import Filter from "@/components/common/Filter";
import ProductCard from "@/components/common/CardNew";
// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const Searched = () => {
  const params = useParams();
  const router = useRouter();
  const [productsList, setProductsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParamsText, setSearchParamsText] = useState(
    params?.text[1] ?? params?.text[0]
  );
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  // context
  const { setFilterLoading, filterloading } = useFilterContext();
const  theCategoryId = params?.text[1] ? params?.text[0] : null
  // search

  useEffect(() => {
    getProducts();
  }, []);
  // getting products from selected category from FEAPI
  const getProducts = async () => {
    try {
      const productsList = await axios.post(
        feAPI_opensection,
        {
          containerId: ["GetProductsFromCategory"],
          loginId: "",
          categoryId: theCategoryId,
          strSearchText: decodeURIComponent(searchParamsText),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (productsList?.data?.[0]?.data?.products) {
        const productsData = productsList?.data?.[0]?.data?.products;
        // STKMST_DESC
        //STKMST_MAXQTY
        // STKMST_MINQTY
        // STKPRICE_PRICE
        // STK_GRP2_DESC
        // STK_GRP2_DOCNO
        setProductsList(productsData);
        setFilterLoading(false);
      } else {
        setFilterLoading(false);
      }
    } catch (err) {
      setFilterLoading(false);
      setError("Error fetching products list.");
      console.error("Error fetching products list: ", err);
    }
  };
  //
  if (!filterloading && productsList?.length === 0) {
    return (
      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px",
          flexDirection: "column",
        }}
      >
        <img src="/assets/icons/empty.svg" style={{ width: "300px" }} alt="" />
        <p style={styles.textStyles.paragraphStyles}>
          Nothing found!{" "}
          <span
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => router.back()}
          >
            GO BACK
          </span>
        </p>
      </div>
    );
  }
  //
  return (
    <div>
      {/* {filterloading && <LoadingSpinner />} */}
      {error && <p>error</p>}
      {isLargerThan576 && (
        <div className="px-8 py-3 justify-center ">
          <p className="text-2xl font-semibold tracking-wider uppercase">
            Search : {decodeURIComponent(searchParamsText)} (
            {productsList?.length})
          </p>
        </div>
      )}
         <div className="flex flex-row px-1   ">
              {/* filter */}
              {theCategoryId && <div className="flex w-3/12">
                { isLargerThan576 && <Filter />}
              </div>}
              <div className={`flex ${theCategoryId?"w-8/12":"w-100%"} `}>
        {/* productslist */}
        {filterloading ? (
          <div className="FlexContainer">
            <SimpleGrid columns={3} spacing={6}>
              <LoadingProductCards gridcolumn={theCategoryId?"repeat(3, 1fr)":"repeat(4, 1fr)"} />
            </SimpleGrid>
          </div>
        ) : (
          <div className="FlexContainer p-8 items-center ">
            {/* <SimpleGrid columns={[1, 2, 3]} spacing="40px">
                      <ProductCard />
                      {categories.map((category) => (
                          <ItemCard key={category.name} category={category} />
                      ))}
                  </SimpleGrid> */}
            {isLargerThan576 ? (
              <SimpleGrid columns={theCategoryId?[1, 2, 3]:[1, 2, 3, 4]} spacing="50px">
                {productsList?.map((product, index) => (
                  <ProductCard key={index} product={product} />
                ))}
              </SimpleGrid>
            ) : (
              <div className="FlexContainer justify-center gap-2 flex-wrap">
                {productsList?.map((product, index) => (
                  <ProductCard key={index} product={product} />
                ))}
              </div>
            )}
          </div>
        )}
        </div>
      </div>
    </div>
  );
};

export default Searched;
