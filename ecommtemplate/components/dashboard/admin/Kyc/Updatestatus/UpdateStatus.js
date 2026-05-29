"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";

import { Box, Typography } from "@mui/material";
import FormTextarea from "@/components/form/FormTextarea";
import FormSelect from "@/components/form/FormSelect";
import FormButton from "@/components/form/FormButton";
import FormInput from "@/components/form/FormInput";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { kycUpdateStyles as sx } from "./kycUpdateStyles";

const KycStatusUpdate = () => {
 
  return (
    <Box sx={sx.wrapper}>

   <Box sx={{ mb: 2 }}>
      <FormButton
        onClick={() => router.back()}
        sx={{
          maxWidth: 150,
          bgcolor: "#e5e7eb",
          color: "#111",
          "&:hover": { bgcolor: "#d1d5db" },
        }}
      >
        ← Go Back
      </FormButton>
    </Box>

      <Typography sx={sx.sectionTitle}>KYC Details & Verification</Typography>

     
    </Box>
  );
};

export default KycStatusUpdate;
