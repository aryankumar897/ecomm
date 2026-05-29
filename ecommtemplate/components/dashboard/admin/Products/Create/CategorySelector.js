"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Checkbox } from "@mui/material";

import { buildTree } from "@/components/dashboard/admin/Categories/Create/treeUtils";

const CategorySelector = ({ value = [], onChange }) => {
 
  return (
    <Box mt={2}>
      <Typography variant="subtitle1">Categories</Typography>
      {renderTree(tree)}
    </Box>
  );
};

export default CategorySelector;