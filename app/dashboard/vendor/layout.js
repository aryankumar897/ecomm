"use client";
import { Box } from "@mui/material";
import SidebarVendor from "@/components/dashboard/vendor/SidebarVendor";

import styles from "./vendorLayoutStyles";

export default function Layout({ children }) {
  return (
    <Box sx={styles.root}>
      <Box sx={styles.wrapper}>
        <Box sx={styles.layout}>
          <SidebarVendor />

          <Box sx={styles.content}>{children}</Box>
        </Box>
      </Box>
    </Box>
  );
}
