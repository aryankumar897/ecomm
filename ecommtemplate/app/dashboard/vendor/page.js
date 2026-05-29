"use client";
import { Box, Grid, Typography } from "@mui/material";

import StatsCard from "@/components/dashboard/vendor/StatsCard";

// Icons
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import InventoryIcon from "@mui/icons-material/Inventory";
import PeopleIcon from "@mui/icons-material/People";

export default function Page() {
  return (
    <Box>
      {/* HEADER */}
      <Box mb={3}>
        <Typography fontSize="24px" fontWeight={700}>
          Dashboard
        </Typography>

        <Typography color="#777" fontSize="14px">
          Welcome back 👋 Here's what's happening today.
        </Typography>
      </Box>

      {/* STATS CARDS */}
  
    </Box>
  );
}