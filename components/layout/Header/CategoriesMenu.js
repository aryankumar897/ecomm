

"use client";

import { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import styles from "./categoriesMenuStyles";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useRouter } from "next/navigation";

// slug
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

export default function CategoriesMenu() {
  const [categories, setCategories] = useState([]);
  const [categoryItems, setCategoryItems] = useState({});
  const [activeCategory, setActiveCategory] = useState("");

  const router = useRouter();


  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${process.env.API}/header/categories`);
        const result = await res.json();

        if (!result.success) return;

        const data = result.data;


        const catNames = data.map((cat) => cat.name);

      
        const itemsMap = {};

        data.forEach((cat) => {
          itemsMap[cat.name] =
            cat.children?.map((child) => ({
              name: child.name,
              slug: child.slug,
              image: child.image, 
            })) || [];
        });

        setCategories(catNames);
        setCategoryItems(itemsMap);

        if (catNames.length > 0) {
          setActiveCategory(catNames[0]);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchCategories();
  }, []);

  return (
    <Box sx={styles.menuWrapper}>
      <Box sx={styles.arrow} />

      <Box sx={styles.menu}>
        {/* LEFT SIDEBAR */}
        <Box sx={styles.sidebar}>
          {categories.map((cat, i) => (
            <Box
              key={i}
              sx={{
                ...styles.sidebarItem,
                background:
                  activeCategory === cat ? "#f5f5f5" : "transparent",
                fontWeight: activeCategory === cat ? 600 : 400,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onMouseEnter={() => setActiveCategory(cat)}
            >
              {cat}
              <KeyboardArrowRightIcon sx={{ fontSize: 18, color: "#888" }} />
            </Box>
          ))}
        </Box>

        {/* RIGHT SIDE */}
        <Box sx={{ flex: 1, padding: "24px" }}>
          {/* CATEGORY TITLE */}
          <Box
            onClick={() =>
              router.push(`/category/${slugify(activeCategory)}`)
            }
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontWeight: 200,
              fontSize: "16px",
              marginBottom: "3px",
              cursor: "pointer",
              color: "black",
              width: "fit-content",

              "&:hover .categoryText": {
                textDecoration: "underline",
              },
            }}
          >
            <Typography
              className="categoryText"
              sx={{
                fontWeight: 300,
                fontSize: "16px",
              }}
            >
              All {activeCategory}
            </Typography>

            <KeyboardArrowRightIcon />
          </Box>

          {/* GRID */}
          <Box sx={styles.gridSection}>
            {categoryItems[activeCategory]?.map((item, i) => (
              <Box
                key={i}
                sx={{ ...styles.card, cursor: "pointer" }}
                onClick={() =>
                  router.push(`/category?cat=${item.slug}`)
                }
              >
                {/* 🔥 IMAGE FROM CATEGORY */}
                <Box
                  component="img"
                  src={item.image || "/images/img1.avif"}
                  sx={styles.image}
                />

                <Typography sx={styles.text}>
                  {item.name}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}