"use client";
import { Button } from "@mui/material"; // ✅ add this import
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

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";

import { TagTableStyles as styles } from "./TagTableStyles";
import TagTableMobileCards from "./TagTableMobileCards";

import { fetchTags, deleteTag } from "@/slice/tagSlice";

/* ===============================
   Status Chip
================================ */
const StatusChip = ({ status }) => {
  return (
    <Chip
      size="small"
      label={status}
      sx={{
        bgcolor: status === "active" ? "#DCFCE7" : "#FEE2E2",
        color: status === "active" ? "#166534" : "#991B1B",
        fontWeight: 600,
      }}
    />
  );
};

export default function TagTable() {
 
  return (
    <Box sx={styles.wrapper}>
      {/* Header */}

      <Box sx={styles.headerRow}>
        <Typography sx={styles.headerTitle}>Tag Management</Typography>

        {/* ✅ CREATE TAG BUTTON */}
        <Button
          variant="contained"
          size="small"
          onClick={() => router.push("/dashboard/admin/tags/create")}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            bgcolor: "#f36823",
            "&:hover": {
              bgcolor: "#d3541c",
            },
          }}
        >
          + Create Tag
        </Button>
      </Box>

      {/* ===== Desktop Table ===== */}
     

      {/* ===== Mobile Cards ===== */}
    
    </Box>
  );
}
