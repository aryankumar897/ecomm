"use client";

import { Box } from "@mui/material";
import ProductGallery from "@/components/ProductDetails/ProductGallery";
import ProductInfo from "@/components/ProductDetails/ProductInfo";
import ExploreDeals from "@/components/layout/ExploreDeals/ExploreProducts";
import TopBar from "@/components/topbar/TopBar";

import Header from "@/components/layout/Header/Header";

export default function ProductPage() {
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
        <ProductGallery />

        <ProductInfo />
        <ExploreDeals />
      </Box>
    </>
  );
}
