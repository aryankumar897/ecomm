
"use client";

import {
  Box,
  Typography,
} from "@mui/material";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import styles from "./exploreProductsStyles";

import ProductCard from "./ProductCard";

export default function ExploreProducts({
  searchParams,
}) {
  const category =
    searchParams.get("cat");


  const filters = useMemo(() => {
    const obj = {};

    if (!searchParams) return obj;

    for (const key of searchParams.keys()) {
      obj[key] =
        searchParams
          .get(key)
          ?.split(",") || [];
    }

    return obj;
  }, [searchParams]);


  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  useEffect(() => {
    if (!category) return;

    const fetchProducts = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `${process.env.API}/category-products?cat=${category}`,
        );

        const data = await res.json();

        if (data.success) {
          setProducts(data.products);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);


 const filteredProducts = useMemo(() => {

  return products.filter((product) => {

    return Object.entries(filters).every(
      ([key, values]) => {

      
        if (
          key === "cat" ||
          key === "sub"
        ) {
          return true;
        }

        const productValue =
          product.attributes?.[key];

       
        if (!productValue) {
          return false;
        }

     
        if (Array.isArray(productValue)) {

          return values.some((selected) =>
            productValue.includes(selected)
          );
        }

      
        return values.includes(
          productValue,
        );
      },
    );
  });

}, [products, filters]);

  if (loading) {
    return (
      <Box sx={{ p: 4 }}>
        Loading products...
      </Box>
    );
  }

  return (
    <Box sx={styles.wrapper}>
      <Box sx={styles.grid}>
        {filteredProducts.length ===
          0 && (
          <Typography sx={{ p: 3 }}>
            No products found 
          </Typography>
        )}

        {filteredProducts.map((p) => (
          <ProductCard
            key={p._id}
            p={p}
            styles={styles}
          />
        ))}
      </Box>
    </Box>
  );
}