"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import {
  FormInput,
  FormPassword,
  FormButton,
} from "@/components/form";

const LoginForm = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const validate = () => {
    let temp = {};

    if (!form.email) temp.email = "Email is required";
    if (!form.password) temp.password = "Password is required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    console.log("Login Data:", form);

    // 👉 API call here
  };

  return (
    <Box
      sx={{
        maxWidth: 400,
        mx: "auto",
        p: 3,
        boxShadow: 3,
        borderRadius: 2,
        mt: 5,
      }}
    >
      <Typography variant="h5" mb={2} textAlign="center">
        Login
      </Typography>

      <FormInput
        label="Email"
        value={form.email}
        onChange={handleChange("email")}
        error={errors.email}
        helperText={errors.email}
      />

      <Box mt={2} />

      <FormPassword
        label="Password"
        value={form.password}
        onChange={handleChange("password")}
        error={errors.password}
        helperText={errors.password}
      />

      <Box mt={3} />

      <FormButton onClick={handleSubmit}>
        Login
      </FormButton>
    </Box>
  );
};

export default LoginForm;