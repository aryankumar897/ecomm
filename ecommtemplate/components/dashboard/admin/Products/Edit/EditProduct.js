"use client";

import { useEffect, useState } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useRouter, useSearchParams } from "next/navigation";

import { fetchProductById, updateProduct } from "@/slice/productSlice";

import ProductForm from "@/components/dashboard/admin/Products/Create/ProductForm";
import ProductSidebar from "@/components/dashboard/admin/Products/Create/ProductSidebar";

export default function EditProductPage() {
  
  return (
    <Box sx={{ p: 3 }}>
      {/* HEADER */}
      <Box display="flex" justifyContent="space-between" mb={2}>
        <Typography variant="h5">Edit Product</Typography>

        <Button variant="contained" onClick={() => router.back()}>
          ← Go Back
        </Button>
      </Box>
     
      {/* SAME UI AS CREATE */}
      <Grid container spacing={3}>
        {/* LEFT */}
        <Grid size={{ xs: 12, md: 8 }}>
          <ProductForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleUpdate}
            isEdit={true}
          />
        </Grid>

        {/* RIGHT */}
        <Grid size={{ xs: 12, md: 4 }}>
          <ProductSidebar formData={formData} setFormData={setFormData} />
        </Grid>
      </Grid>
    </Box>
  );
}
