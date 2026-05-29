"use client";

import { Box, Typography, IconButton, CircularProgress } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";

const MAX_IMAGE_SIZE = 2 * 1024 * 1024;
const MAX_VIDEO_SIZE = 20 * 1024 * 1024;

const FormFileUpload = ({ label = "Upload Media", onChange }) => {
 
  return (
    <Box>
      {/* ✅ TOASTER */}

      {/* DROP ZONE */}
      <Box
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        sx={{
          border: "2px dashed #f06b18",
          p: 4,
          textAlign: "center",
          cursor: "pointer",
          mt: 3,
          borderRadius: 2,
        }}
      >
        <CloudUploadIcon sx={{ fontSize: 40, color: "#f06b18" }} />
        <Typography>{label}</Typography>

        <input
          type="file"
          multiple
          hidden
          id="fileInput"
          accept="image/*,video/*"
          onChange={handleChange}
        />

        <label htmlFor="fileInput">
          <Typography variant="caption">Click or Drag & Drop</Typography>
        </label>
      </Box>

      {/* GRID */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))",
          gap: 2,
          mt: 2,
        }}
      >
        {items.map((item, i) => (
          <Box
            key={i}
            sx={{
              position: "relative",
              borderRadius: 2,
              overflow: "hidden",
              border: "1px solid #ddd",
            }}
          >
            {/* IMAGE */}
            {item.type === "image" && (
              <img
                src={item.url}
                style={{
                  width: "100%",
                  height: 100,
                  objectFit: "cover",
                }}
              />
            )}

            {/* VIDEO */}
            {item.type === "video" && (
              <video
                src={item.url}
                style={{
                  width: "100%",
                  height: 100,
                  objectFit: "cover",
                }}
                controls
              />
            )}

            {/* LOADER */}
            {item.loading && (
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(0,0,0,0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CircularProgress size={24} />
              </Box>
            )}

            {/* DELETE */}
            {!item.loading && (
              <IconButton
                size="small"
                onClick={() => handleDelete(i)}
                sx={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  background: "#fff",
                }}
              >
                <DeleteIcon color="error" fontSize="small" />
              </IconButton>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default FormFileUpload;
