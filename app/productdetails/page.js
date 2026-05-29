"use client";

import { Box, CircularProgress, Typography } from "@mui/material";
import ProductGallery from "@/components/ProductDetails/ProductGallery";
import ProductInfo from "@/components/ProductDetails/ProductInfo";
import ExploreDeals from "@/components/layout/ExploreDeals/ExploreProducts";
import TopBar from "@/components/topbar/TopBar";
import { useSearchParams } from "next/navigation";
import Header from "@/components/layout/Header/Header";
import { useEffect, useState } from "react";
export default function ProductPage() {
  const searchParams = useSearchParams("slug");
  const slug = searchParams.get("slug");
  const [product, setProduct] = useState(null);

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);

        const res = await fetch(`${process.env.API}/products/${slug}`);

        const data = await res.json();

        if (data.success) {
          setProduct(data.product);
          setVariants(data.variants || []);

          if (data.variants?.length > 0) {
            setSelectedVariant(data.variants[0]);
          }
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return (
      <Typography
        sx={{
          textAlign: "center",
          mt: 10,
          fontSize: "24px",
          fontWeight: 600,
        }}
      >
        Product not found
      </Typography>
    );
  }

  return (
    <>
      <TopBar />
      <Header />
      <Box
        sx={{
          maxWidth: "1400px",
          margin: "40px auto",
          display: "flex",
          gap: "40px",
          padding: "20px",
          flexWrap: "wrap",
        }}
      >
        {JSON.stringify({ product }, null, 4)}
        <ProductGallery product={product}
        
        selectedVariant={selectedVariant}
        
        />

        <ProductInfo product={product}
        
          variants={variants}
          selectedVariant={selectedVariant}
          setSelectedVariant={setSelectedVariant}
        
        />
        <ExploreDeals />
      </Box>
    </>
  );
}
