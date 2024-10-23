"use client";
import React, { useEffect, useMemo } from "react";
import styles from "@/styles/styles";
import Filter from "@/components/common/Filter";
import ProductCard from "@/components/common/CardNew";
import { useRouter } from "next/navigation";
import { useMediaQuery, Image, Box, Input } from "@chakra-ui/react";
//

const ProductsListView = ({ productsList, loading }) => {
  const [isLargerThan768] = useMediaQuery("(min-width: 768px)");
  const router = useRouter();

  // Memoize the product cards rendering
  const renderedProductCards = useMemo(() => {
    return productsList?.map((product, index) => (
      <ProductCard key={index} product={product} />
    ));
  }, [productsList]);


  // Memoize the no data state JSX
  const noDataContent = useMemo(() => {
    if (!loading && productsList?.length === 0) {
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
    return null; // Return null when data is available
  }, [loading, productsList, router]);

  // Render the main component
  return (
    <div>
      {/* No data state */}
      {noDataContent}

      {/* Product cards and filter */}
      {isLargerThan768 ? (
        <div className="flex 2xl:p-8 gap-4 p-2">
          <div>
            <Filter priceDetails={{min:12,max:22}} />
          </div>
          <div className="flex flex-wrap gap-3 px-2">
            {renderedProductCards}
          </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap p-4 gap-7 justify-center">
          {renderedProductCards}
        </div>
      )}
    </div>
  );
};

export default ProductsListView;
