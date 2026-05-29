"use client";

import { useState } from "react";
import { Box, Typography, Grid } from "@mui/material";
import toast from "react-hot-toast";
import FormInput from "@/components/form/FormInput";
import FormSelect from "@/components/form/FormSelect";
import FormTextarea from "@/components/form/FormTextarea";
import FormDatePicker from "@/components/form/FormDatePicker";
import FormFileUpload from "@/components/form/FormFileUpload";
import FormButton from "@/components/form/FormButton";

import { kycStyles } from "./kycStyles";
const KycForm = () => {
 
  return (
    <Box sx={kycStyles.formContainer}>
      <Box sx={kycStyles.formWrapper} component="form" onSubmit={handleSubmit}>
        <Typography variant="h5" sx={kycStyles.titleStyle}>
          KYC Verification
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <FormInput
              label="Full Name"
              name="full_name"
              // value={formData.full_name}
              // onChange={handleChange}
              // error={errors.full_name}
              // helperText={errors.full_name}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <FormDatePicker
              label="Date of Birth"
              // value={formData.date_of_birth}
              // onChange={handleDateChange}
              // error={errors.date_of_birth}
              // helperText={errors.date_of_birth}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <FormSelect
              label="Gender"
              name="gender"
              // value={formData.gender}
              // onChange={handleChange}
              // options={[
              //   { label: "Male", value: "male" },
              //   { label: "Female", value: "female" },
              //   { label: "Other", value: "other" },
              // ]}
              // error={errors.gender}
              // helperText={errors.gender}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <FormSelect
              label="Document Type"
              name="document_type"
              // value={formData.document_type}
              // onChange={handleChange}
              // options={[
              //   { label: "Aadhar Card", value: "aadhar" },
              //   { label: "PAN Card", value: "pan" },
              //   { label: "Passport", value: "passport" },
              // ]}
              // error={errors.document_type}
              // helperText={errors.document_type}
            />
          </Grid>

          <Grid size={12}>
            <FormInput
              label="Document Number"
              name="document_number"
              // value={formData.document_number}
              // onChange={handleChange}
              // error={errors.document_number}
              // helperText={errors.document_number}
            />
          </Grid>

          <Grid size={12}>
            <FormTextarea
              label="Full Address"
              name="full_address"
              // value={formData.full_address}
              // onChange={handleChange}
              // error={errors.full_address}
              // helperText={errors.full_address}
            />
          </Grid>

          <Grid size={12}>
            <FormFileUpload
              label="Upload Document"
              // onChange={handleFileChange}
              // error={errors.document_scan_copy}
              // helperText={errors.document_scan_copy}
            />
          </Grid>

          <Grid size={12}>
            <FormButton type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit KYC"}
            </FormButton>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default KycForm;
