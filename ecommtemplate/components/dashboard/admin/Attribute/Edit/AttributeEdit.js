"use client";

import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Divider,
  Button,
  IconButton,
} from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { useRouter, useSearchParams } from "next/navigation";

import {
  fetchAttributeById,
  updateAttribute,
} from "@/slice/attributeSlice";

import FormInput from "@/components/form/FormInput";
import FormSelect from "@/components/form/FormSelect";
import FormButton from "@/components/form/FormButton";

import DeleteIcon from "@mui/icons-material/Delete";
import styles from "./attributestyles";

// 🔥 slug generator
const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");

export default function AttributeEdit() {
 
  return (
    <Box sx={styles.page}>
      {/* HEADER */}
      <Box sx={styles.header}>
        <Typography sx={styles.title}>
          Edit Attribute
        </Typography>

        <Button variant="contained" onClick={() => router.back()}>
          ← Go Back
        </Button>
      </Box>

      {/* CARD */}
      <Paper sx={styles.card}>
        <form onSubmit={handleSubmit}>
          {/* NAME */}
          <FormInput
            label="Attribute Name"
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

          {/* TYPE */}
          <FormSelect
            label="Type"
            name="type"
            value={form.type}
            onChange={handleChange}
            options={[
              { label: "Select", value: "select" },
              { label: "Text", value: "text" },
              { label: "Number", value: "number" },
              { label: "Color", value: "color" },
            ]}
            sx={{ mt: 2 }}
          />

          {/* VARIANT */}
          <FormSelect
            label="Used for Variants"
            name="isVariant"
            value={form.isVariant.toString()}
            onChange={handleChange}
            options={[
              { label: "Yes", value: "true" },
              { label: "No", value: "false" },
            ]}
            sx={{ mt: 2 }}
          />

          {/* 🔥 VALUES */}
          {form.type === "select" && (
            <>
              <Typography mt={2}>Values</Typography>

              {form.values.map((v, index) => (
                <Box
                  key={index}
                  sx={{ display: "flex", gap: 1, mt: 1 }}
                >
                  <FormInput
                    label="Value"
                    value={v.value}
                    onChange={(e) =>
                      handleValueChange(
                        index,
                        "value",
                        e.target.value
                      )
                    }
                  />

                  <FormInput
                    label="Label"
                    value={v.label}
                    onChange={(e) =>
                      handleValueChange(
                        index,
                        "label",
                        e.target.value
                      )
                    }
                  />

                  <IconButton
                    onClick={() => removeValue(index)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              ))}

              <Button sx={{ mt: 1 }} onClick={addValue}>
                + Add Value
              </Button>
            </>
          )}

          <Divider sx={styles.divider} />

          <Box sx={styles.actions}>
            <FormButton type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Attribute"}
            </FormButton>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}