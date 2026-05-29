"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Avatar } from "@mui/material";
import toast from "react-hot-toast";

import FormInput from "@/components/form/FormInput";
import FormButton from "@/components/form/FormButton";

import { profileUpdateStyles as sx } from "./profileUpdateStyles";

const ProfileUpdate = () => {
  

  return (
    <Box sx={sx.wrapper}>
      <Typography sx={sx.headerTitle}>Update Profile</Typography>

      {/* ✅ Avatar */}
      <Box sx={sx.avatarWrapper}>
        <Avatar src={preview} sx={sx.avatar} />

        {/* hidden input */}
        <input
          id="upload-image"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          style={sx.hiddenInput}
        />

        {/* styled button */}
        <label htmlFor="upload-image">
          <Box sx={sx.uploadBtn}>Upload Photo</Box>
        </label>
      </Box>

      {/* ✅ Form */}
      <Box sx={sx.formGrid}>
        <FormInput
          label="Full Name"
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
      </Box>

      {/* ✅ Submit */}
      <Box sx={sx.buttonWrap}>
        <FormButton onClick={handleSubmit} disabled={loading}>
          {loading ? "Updating..." : "Update Profile"}
        </FormButton>
      </Box>
    </Box>
  );
};

export default ProfileUpdate;
