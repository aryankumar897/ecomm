"use client";

import { TextField, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useState } from "react";

const FormPassword = ({ label, name, value, onChange, ...props }) => {
  const [show, setShow] = useState(false);

  return (
    <TextField
      fullWidth
      label={label}
      name={name}            // ✅ VERY IMPORTANT
      value={value}          // ✅ VERY IMPORTANT
      onChange={onChange}    // ✅ VERY IMPORTANT
      type={show ? "text" : "password"}
      variant="outlined"
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={() => setShow(!show)}>
              {show ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ),
      }}
      {...props}
    />
  );
};

export default FormPassword;