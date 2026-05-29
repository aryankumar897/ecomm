"use client";

import { useEffect, useState } from "react";
import { Box, Paper, Typography, Divider, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useRouter, useSearchParams  } from "next/navigation";

import { fetchTagById, updateTag } from "@/slice/tagSlice";

import FormInput from "@/components/form/FormInput";
import FormSelect from "@/components/form/FormSelect";
import FormButton from "@/components/form/FormButton";

import styles from "./tagstyles"; // adjust path if needed

// 🔥 slug generator
const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");

export default function EditTagPage() {
 
  return (
    <Box sx={styles.page}>
      {/* HEADER */}
      <Box sx={styles.header}>
        <Typography sx={styles.title}>Edit Tag</Typography>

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
            value={form.name}
            onChange={handleChange}
            error={errors.name}
            helperText={errors.name}
          />

          {/* SLUG */}
          <FormInput
            label="Slug"
            name="slug"
            value={form.slug}
            onChange={handleChange}
            error={errors.slug}
            helperText={errors.slug}
            sx={{ mt: 2 }}
          />

          {/* STATUS */}
          <FormSelect
            label="Status"
            name="status"
            value={form.status}
            onChange={handleChange}
            options={[
              { label: "Active", value: "active" },
              { label: "Inactive", value: "inactive" },
            ]}
            sx={{ mt: 2 }}
          />

          <Divider sx={styles.divider} />

          {/* ACTION */}
          <Box sx={styles.actions}>
            <FormButton type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Tag"}
            </FormButton>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}