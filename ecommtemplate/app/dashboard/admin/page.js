"use client";
import { Typography, Box } from "@mui/material";
import Grid from "@mui/material/Grid";

import StatsCardAdmin from "@/components/dashboard/admin/StatsCardAdmin";

import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import PeopleIcon from "@mui/icons-material/People";
import StoreIcon from "@mui/icons-material/Store";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function Page() {
  return (
    <Box>
      <Typography fontSize="24px" fontWeight={700} mb={2}>
        Admin Dashboard 🚀
      </Typography>

      {/* ✅ NEW GRID SYSTEM */}
      <Grid container spacing={3}>
        
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: "flex" }}>
          <StatsCardAdmin
            title="Revenue"
            value="₹12,45,000"
            trend="+22%"
            icon={<CurrencyRupeeIcon />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: "flex" }}>
          <StatsCardAdmin
            title="Users"
            value="8,240"
            trend="+12%"
            icon={<PeopleIcon />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: "flex" }}>
          <StatsCardAdmin
            title="Vendors"
            value="320"
            trend="+8%"
            icon={<StoreIcon />}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: "flex" }}>
          <StatsCardAdmin
            title="Orders"
            value="15,420"
            trend="+18%"
            icon={<ShoppingCartIcon />}
          />
        </Grid>

        {/* EXTRA CARD */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: "flex" }}>
          <StatsCardAdmin
            title="Orders"
            value="15,420"
            trend="+18%"
            icon={<ShoppingCartIcon />}
          />
        </Grid>

      </Grid>
    </Box>
  );
}