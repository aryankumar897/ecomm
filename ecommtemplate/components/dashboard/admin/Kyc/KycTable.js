"use client";

import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Chip,
  CircularProgress,
  IconButton,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { kycTableStyles as styles } from "./kycTableStyles";
import KycTableMobileCards from "./KycTableMobileCards";

/* ===============================
   Status Chip
================================ */
const StatusChip = ({ status }) => {
  const map = {
    pending: { bg: "#FEF9C3", color: "#854D0E" },
    approved: { bg: "#DCFCE7", color: "#166534" },
    rejected: { bg: "#FEE2E2", color: "#991B1B" },
  };

  const s = map[status] || map.pending;

  return (
    <Chip
      size="small"
      label={status}
      sx={{
        bgcolor: s.bg,
        color: s.color,
        fontWeight: 600,
      }}
    />
  );
};

export default function KycTable() {
 
  return (
    <Box sx={styles.wrapper}>
      {/* Header */}
      <Box sx={styles.headerRow}>
        <Typography sx={styles.headerTitle}>KYC Verification</Typography>
      </Box>

      {/* ===== Desktop Table ===== */}
     

      {/* ===== Mobile Cards ===== */}
      {/* <KycTableMobileCards
        data={list}
        styles={styles}
        onDelete={handleDelete}
        onEdit={handleEdit}
      /> */}
    </Box>
  );
}
