"use client";
import React from "react";
import styles from "@/styles/styles";
import Filter from "@/components/common/Filter";
import ProductCard from "@/components/common/CardNew";
import { useRouter } from "next/navigation";
import { useMediaQuery, Box, Grid } from "@chakra-ui/react";

const ProductsListView = ({ productsList, loading, appliedFilter }) => {
  const [isLargerThan1024] = useMediaQuery("(min-width: 1024px)");
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const [isLargerThan576] = useMediaQuery("(min-width: 576px)");
  const router = useRouter();

  // Handle the no data content
  const noDataContent = () => {
    if (!loading && productsList?.length === 0) {
      return (
        <div style={{
          width: '100%',
          display: "flex",
          justifyContent: "center",
        }}>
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
            <img
              src="/assets/icons/empty.svg"
              style={{ width: "300px" }}
              alt="No products found"
            />
            <p style={styles.textStyles.paragraphStyles}>
              Nothing found!{" "}
            </p>
          </div>
        </div>
      );
    }
    return null; // Return null when data is available
  };

  // Render the main component
  return (
    <div>
      {/* No data state */}


      {/* Product cards and filter */}
      <div className="flex 2xl:p-8 gap-4 p-2">

        {isLargerThan768 && (
          <Box>
            <Filter priceDetails={{ min: 12, max: 22 }} appliedFilter={appliedFilter} />
          </Box>
        )}
        {noDataContent()}
        <Grid
          templateColumns={
            isLargerThan1024
              ? "repeat(auto-fill, minmax(280px, 1fr))"
                : isLargerThan576
                  ? "repeat(3, 1fr)"
                  : "repeat(2, 1fr)"
          }
          gap={isLargerThan576 ? 4 : 2} // Adjust the gap between grid items
          w="100%"
        >
          {productsList?.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </Grid>
      </div>
    </div>
  );
};

export default ProductsListView;
