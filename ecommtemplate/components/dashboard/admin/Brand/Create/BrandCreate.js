"use client";

import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Divider,
  Button,
  Avatar,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { createBrand } from "@/slice/brandSlice";

import FormInput from "@/components/form/FormInput";
import FormSelect from "@/components/form/FormSelect";
import FormButton from "@/components/form/FormButton";

import styles from "./brandstyles";

// 🔥 slug generator
const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");

export default function CreateBrandPage() {
 

  return (
    <Box sx={styles.page}>
      {/* HEADER */}
      <Box sx={styles.header}>
        <Typography sx={styles.title}>Create Brand</Typography>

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
            label="Brand Name"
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
         
            options={[
              { label: "Active", value: "active" },
              { label: "Inactive", value: "inactive" },
            ]}
            sx={{ mt: 2 }}
          />

          {/* ✅ AVATAR LOGO UPLOAD */}
          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Brand Logo
            </Typography>

            <Box sx={styles.avatarWrapper}>
              <Avatar
                src={preview || form.logo}
                sx={styles.avatar}
              >
                {!preview && !form.logo && "B"}
              </Avatar>

              {/* hidden input */}
              <input
                id="upload-image"
                type="file"
                accept="image/*"
          
                style={styles.hiddenInput}
              />

              {/* upload button */}
              <label htmlFor="upload-image">
                <Box sx={styles.uploadBtn}>
                  {uploading ? "Uploading..." : "Upload Logo"}
                </Box>
              </label>
            </Box>
          </Box>

          <Divider sx={styles.divider} />

          {/* ACTION */}
          <Box sx={styles.actions}>
            <FormButton
              type="submit"
              disabled={loading || uploading}
            >
              {uploading
                ? "Uploading..."
                : loading
                ? "Creating..."
                : "Create Brand"}
            </FormButton>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}