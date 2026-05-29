"use client";

import { useState, useEffect } from "react";
import { Typography, Paper, Button } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";

import { createProduct } from "@/slice/productSlice";

import RichTextEditor from "@/components/form/RichTextEditor";
import FormInput from "@/components/form/FormInput";
import FormFileUpload from "@/components/form/FormFileUpload";
import AttributeSelector from "./AttributeSelector";
import FormSelect from "@/components/form/FormSelect";
import { editorStyles } from "./productFormStyles";
import { runAi } from "@/ai/Ai";
import { marked } from "marked";
import { useRouter } from "next/navigation";
// ================= HELPERS =================
const slugify = (text = "") =>
  text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

const generateSKU = (name = "") =>
  name
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6);

// ================= COMPONENT =================
const ProductForm = ({
  formData,
  setFormData,

}) => {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" mb={2}>
        Product Information
      </Typography>

      {/* NAME */}
      <FormInput label="Product Name" name="name" />

      {/* PRICE */}
      <FormInput label="Price" name="price" sx={{ mt: 2 }} />

      <FormInput label="Special Price" name="special_price" sx={{ mt: 2 }} />

      {/* SKU */}
      <FormInput label="SKU" name="sku" sx={{ mt: 2 }} />

      {/* QTY */}
      <FormInput label="Quantity" name="qty" sx={{ mt: 2 }} />

      {/* SLUG */}
      <FormInput label="Slug" name="slug" sx={{ mt: 2 }} />

      {/* SHORT DESCRIPTION */}
      <Typography mt={2}>Short Description</Typography>
      <RichTextEditor
        // value={shortDesc}
        // onChange={setShortDesc}
        showAI
        //  onGenerateAI={() => generateAI("short")}
        borderColor="#ec7a4d"
        minHeight={200}
        styles={editorStyles}
      />

      {/* FULL DESCRIPTION */}
      <Typography mt={2}>Description</Typography>
      <RichTextEditor
        //  value={description}
        //  onChange={setDescription}
        showAI
        //  onGenerateAI={() => generateAI("full")}
        borderColor="#ec7a4d"
        minHeight={200}
        styles={editorStyles}
      />

      {/* IMAGES */}

      {/* <FormFileUpload onChange={handleFileChange} value={formData.images} /> */}

      {/* ATTRIBUTES */}

      {/* <AttributeSelector onChange={setAttributeData} value={attributeData} /> */}

      {/* STATUS */}
      <FormSelect
        label="Status"
        name="status"
        options={[
          { label: "Draft", value: "draft" },
          { label: "Active", value: "active" },
          { label: "Inactive", value: "inactive" },
        ]}
        sx={{ mt: 2 }}
      />

      {/* SUBMIT */}
      <Button
        variant="contained"
        sx={{ mt: 2 }}
        // onClick={handleSubmit}
        //disabled={loading}
      >
        {loading ? "Creating..." : "Create Product"}
      </Button>
    </Paper>
  );
};

export default ProductForm;
