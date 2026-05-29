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
      <Grid container spacing={3}>
        <Grid item sx={12} sm={6} md={6}>
          <StatsCard
            title="Total  sales"
            value="$450000"
            trend="+18%"
            icon={<CurrencyRupeeIcon />}
            color="linear-gradient(135deg, #ff7a18,#ffb347"
          />
        </Grid>

        <Grid item sx={12} sm={6} md={6}>
          <StatsCard
            title="Orders"
            value="120"
            trend="+1%"
            icon={<ShoppingCartIcon />}
            color="linear-gradient(135deg, #ff7a18,#ffb347"
          />
        </Grid>
        <Grid item sx={12} sm={6} md={6}>
          <StatsCard
            title="Products"
            value="45"
            trend="+8%"
            icon={<InventoryIcon />}
            color="linear-gradient(135deg, #ff7a18,#ffb347"
          />
        </Grid>

        <Grid item sx={12} sm={6} md={6}>
          <StatsCard
            title="Customes"
            value="80"
            trend="+108%"
            icon={<PeopleIcon />}
            color="linear-gradient(135deg, #ff7a18,#ffb347"
          />
        </Grid>
      </Grid>
    </Box>
  );
}
