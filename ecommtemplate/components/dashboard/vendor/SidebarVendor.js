"use client";
import {
  Box,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Tooltip,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import RateReviewIcon from "@mui/icons-material/RateReview";
import SettingsIcon from "@mui/icons-material/Settings";
import VerifiedIcon from "@mui/icons-material/Verified";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { sidebarStyles } from "./vendorSidebarStyles";

const BASE = "/dashboard/vendor";

const counts = {
  products: 12,
  orders: 8,
  pending: 3,
  reviews: 5,
};

export default function SidebarVendor() {
 

  return (
    <Box sx={sidebarStyles.container(collapsed)}>
      {/* 🔥 TOGGLE (ANIMATED + STICKY) */}
      <Box sx={sidebarStyles.toggleWrapper(collapsed)}>
        <IconButton
          onClick={() => setCollapsed(!collapsed)}
          sx={sidebarStyles.toggleBtn(collapsed)}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      {/* Dashboard */}
      {renderItem(<DashboardIcon />, "Dashboard", BASE)}

      {/* PRODUCTS */}
      {!collapsed && (
        <Accordion defaultExpanded sx={sidebarStyles.accordionRoot}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={sidebarStyles.sectionTitle}>
              <InventoryIcon fontSize="small" /> Products
            </Typography>
          </AccordionSummary>

          <AccordionDetails sx={{ p: 0 }}>
            {renderItem(
              <InventoryIcon />,
              "All Products",
              `${BASE}/products`,
              counts.products,
            )}

            {renderItem(
              <InventoryIcon />,
              "Add Product",
              `${BASE}/products/create`,
            )}
          </AccordionDetails>
        </Accordion>
      )}

      {/* ORDERS */}
      {!collapsed && (
        <Accordion defaultExpanded sx={sidebarStyles.accordionRoot}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={sidebarStyles.sectionTitle}>
              <ShoppingCartIcon fontSize="small" /> Orders
            </Typography>
          </AccordionSummary>

          <AccordionDetails sx={{ p: 0 }}>
            {renderItem(
              <ShoppingCartIcon />,
              "All Orders",
              `${BASE}/orders`,
              counts.orders,
            )}

            {renderItem(
              <ShoppingCartIcon />,
              "Pending",
              `${BASE}/orders?status=pending`,
              counts.pending,
            )}
          </AccordionDetails>
        </Accordion>
      )}

     
    </Box>
  );
}
