"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Avatar } from "@mui/material";
import toast from "react-hot-toast";

import FormInput from "@/components/form/FormInput";
import FormButton from "@/components/form/FormButton";
import FormTextarea from "@/components/form/FormTextarea";
import { profileUpdateStyles as sx } from "./profileUpdateStyles";

const VendorProfile = () => {
 
  return (
    <Box sx={sx.wrapper}>
      <Typography sx={sx.headerTitle}>Update Store Profile</Typography>

      {/* ✅ LOGO */}
      <Box sx={sx.avatarWrapper}>
        <Avatar src={logoPreview} sx={sx.avatar} />

        <input
          id="upload-logo"
          type="file"
          accept="image/*"
          onChange={handleLogoChange}
          style={sx.hiddenInput}
        />

        <label htmlFor="upload-logo">
          <Box sx={sx.uploadBtn}>Upload Logo</Box>
        </label>
      </Box>

      {/* ✅ BANNER */}
      <Box sx={{ textAlign: "center", mb: 3 }}>
        {bannerPreview && (
          <img
            src={bannerPreview}
            alt="banner"
            style={{ width: "100%", borderRadius: 10 }}
          />
        )}

        <input
          id="upload-banner"
          type="file"
          accept="image/*"
          onChange={handleBannerChange}
          style={sx.hiddenInput}
        />

        <label htmlFor="upload-banner">
          <Box sx={sx.uploadBtn}>Upload Banner</Box>
        </label>
      </Box>

      {/* ✅ FORM */}
      <Box sx={sx.formGrid}>
        <FormInput
          label="Store Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          helperText={errors.name}
        />

        <FormInput
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          helperText={errors.email}
        />

        <FormInput
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
          helperText={errors.phone}
        />

        <FormTextarea
          label="Short Description"
          name="short_description"
          value={formData.short_description}
          onChange={handleChange}
          rows={3}
        />

        <FormTextarea
          label="Long Description"
          name="long_description"
          value={formData.long_description}
          onChange={handleChange}
          rows={5}
        />
      </Box>

      {/* ✅ SUBMIT */}
      <Box sx={sx.buttonWrap}>
        <FormButton onClick={handleSubmit} disabled={loading}>
          {loading ? "Updating..." : "Update Store"}
        </FormButton>
      </Box>
    </Box>
  );
};

export default VendorProfile;
