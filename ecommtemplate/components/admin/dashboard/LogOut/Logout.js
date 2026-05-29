"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";

import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

import FormButton from "@/components/form/FormButton";
import { logoutStyles as sx } from "./logoutStyles";
import toast from "react-hot-toast";

const Logout = () => {
  
  return (
    <Box sx={sx.wrapper}>
      <Box sx={sx.card}>
        {/* Icon */}
        <LogoutIcon sx={sx.icon} />

        {/* Title */}
        <Typography sx={sx.title}>Logout</Typography>

        {/* Subtitle */}
        <Typography sx={sx.subtitle}>
          Are you sure you want to log out of your account?
        </Typography>

        {/* Button */}
        <FormButton onClick={handleLogout} disabled={loading} sx={sx.button}>
          {loading ? "Logging out..." : "Logout"}
        </FormButton>
      </Box>
    </Box>
  );
};

export default Logout;
