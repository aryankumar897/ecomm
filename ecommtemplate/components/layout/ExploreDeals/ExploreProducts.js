"use client";

import { Box } from "@mui/material";
import ProductCard from "./ProductCard";
import styles from "./exploreProductsStyles";

const products = [
  {
    img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
    overlay: "4PCS",
    badge1: "Easter Deal",
    title: "[Portable Storage Boxes] 4pcs Toothpick Box",
    description:
      "Durable portable storage box set. Perfect for keeping toothpicks clean and organized.",
    price: "$1.02",
    old: "$3.29",
    saved: "$0.11",
    timer: "01:41:13",
    sold: "34K+ sold",
  },
  {
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371",
    video: "https://cdn.pixabay.com/video/2026/01/28/330898_large.mp4",
    badge1: "Easter Deal",
    badge2: "Local",
    title: "2025 Fall Winter Women's Hoodie",
    description:
      "Comfortable fleece hoodie designed for warmth and style.",
    price: "$9.99",
    sold: "377 sold",
    brand: "FME",
    delivery: true,
  },
  {
    img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
    badge1: "Group Buy",
    badge2: "Local",
    title: "Matured Chinese Tea Cake",
    description:
      "Traditional fermented Chinese tea cake with rich aroma.",
    price: "$27.00",
    old: "$100.00",
    sold: "57 sold",
  },

    {
    img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
    overlay: "4PCS",
    badge1: "Easter Deal",
    title: "[Portable Storage Boxes] 4pcs Toothpick Box",
    description:
      "Durable portable storage box set. Perfect for keeping toothpicks clean and organized.",
    price: "$1.02",
    old: "$3.29",
    saved: "$0.11",
    timer: "01:41:13",
    sold: "34K+ sold",
  },
  {
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371",
    video: "https://cdn.pixabay.com/video/2026/01/28/330898_large.mp4",
    badge1: "Easter Deal",
    badge2: "Local",
    title: "2025 Fall Winter Women's Hoodie",
    description:
      "Comfortable fleece hoodie designed for warmth and style.",
    price: "$9.99",
    sold: "377 sold",
    brand: "FME",
    delivery: true,
  },
  {
    img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
    badge1: "Group Buy",
    badge2: "Local",
    title: "Matured Chinese Tea Cake",
    description:
      "Traditional fermented Chinese tea cake with rich aroma.",
    price: "$27.00",
    old: "$100.00",
    sold: "57 sold",
  },
  {
    img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
    overlay: "4PCS",
    badge1: "Easter Deal",
    title: "[Portable Storage Boxes] 4pcs Toothpick Box",
    description:
      "Durable portable storage box set. Perfect for keeping toothpicks clean and organized.",
    price: "$1.02",
    old: "$3.29",
    saved: "$0.11",
    timer: "01:41:13",
    sold: "34K+ sold",
  },
  {
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371",
    video: "https://cdn.pixabay.com/video/2026/01/28/330898_large.mp4",
    badge1: "Easter Deal",
    badge2: "Local",
    title: "2025 Fall Winter Women's Hoodie",
    description:
      "Comfortable fleece hoodie designed for warmth and style.",
    price: "$9.99",
    sold: "377 sold",
    brand: "FME",
    delivery: true,
  },
  {
    img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
    badge1: "Group Buy",
    badge2: "Local",
    title: "Matured Chinese Tea Cake",
    description:
      "Traditional fermented Chinese tea cake with rich aroma.",
    price: "$27.00",
    old: "$100.00",
    sold: "57 sold",
  },

];

export default function ExploreProducts( { itemsPerRow = 5 }   ) {
  return (
    <Box sx={styles.wrapper}>
      <Box
        
      //  sx={styles.grid}
      
       sx={{
          ...styles.grid, // keep your existing styles
          gridTemplateColumns: `repeat(${itemsPerRow}, 1fr)`, // 👈 dynamic columns
        }}
      
      >
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </Box>
    </Box>
  );
}