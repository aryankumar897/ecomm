"use client";

import { useState } from "react";
import { Box, Paper, Typography, Divider, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation"; // ✅ import router
import { createTag } from "@/slice/tagSlice";

import FormInput from "@/components/form/FormInput";
import FormSelect from "@/components/form/FormSelect";
import FormButton from "@/components/form/FormButton";

import styles from "./tagstyles";



export default function CreateTagPage() {
 
  return (
    <Box sx={styles.page}>
      {/* HEADER */}
      <Box sx={styles.header}>
        <Typography sx={styles.title}>Create Tag</Typography>

        {/* ✅ GO BACK BUTTON */}
        <Button
          variant="contained"
          size="large"
          onClick={() => router.back()}
        >
          ← Go Back
        </Button>
      </Box>

      {/* CARD */}
      <Paper sx={styles.card}>
        <form onSubmit={handleSubmit}>
          {/* NAME */}
          <FormInput
            label="Tag Name"
            name="name"
         
          />

          {/* SLUG */}
          <FormInput
            label="Slug"
            name="slug"
            
            sx={{ mt: 2 }}
          />

          {/* STATUS */}
          <FormSelect
            label="Status"
            name="status"
         
            sx={{ mt: 2 }}
          />

          <Divider sx={styles.divider} />

          {/* ACTION */}
          <Box sx={styles.actions}>
            <FormButton type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Tag"}
            </FormButton>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}