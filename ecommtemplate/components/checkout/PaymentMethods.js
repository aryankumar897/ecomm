"use client";

import { useState, useEffect } from "react";

import { useRouter } from "next/navigation";

import { useSession } from "next-auth/react";

import { Box, Typography, Stack, Radio, Divider, Button } from "@mui/material";

import { useSelector } from "react-redux";

import toast from "react-hot-toast";

import { sectionBox, paymentRow, orangeButton } from "./checkoutStyles";

export default function PaymentMethods({
  paymentMethods,

  selectedPayment,

  setSelectedPayment,
}) {
 
  return (
    <Box sx={sectionBox}>
      {/* TITLE */}

      <Typography
        sx={{
          fontWeight: 700,
          mb: 2,
        }}
      >
        3 Payment methods
      </Typography>

      {/* PAYMENT LIST */}

      <Box
        sx={{
          border: "1px solid #e8e8e8",

          borderRadius: "12px",

          overflow: "hidden",

          background: "#fff",
        }}
      >
        {paymentMethods.map((item, index) => (
          <Box key={index}>
            <Box
              sx={{
                ...paymentRow,

                cursor: "pointer",
              }}
              onClick={() => setSelectedPayment(item.name)}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Radio size="small" checked={selectedPayment === item.name} />

                {/* ICON */}

                <Box
                  component="img"
                  src={item.icon}
                  alt={item.name}
                  sx={{
                    width: 32,
                    height: 22,
                    objectFit: "contain",
                  }}
                />

                <Typography
                  sx={{
                    fontSize: "15px",

                    fontWeight: 500,
                  }}
                >
                  {item.name}
                </Typography>
              </Stack>

              {(item.name === "Afterpay" || item.name === "Klarna") && (
                <Typography
                  sx={{
                    fontSize: "13px",

                    color: "#777",
                  }}
                >
                  4 interest-free payments
                </Typography>
              )}
            </Box>

            {index !== paymentMethods.length - 1 && <Divider />}
          </Box>
        ))}
      </Box>

      {/* BUTTON */}

      <Button
        fullWidth
        sx={orangeButton}
        onClick={handlePlaceOrder}
        disabled={loading}
      >
        {loading ? "Processing..." : "Place your order"}
      </Button>

      {/* TEXT */}

      <Typography
        sx={{
          mt: 2,

          textAlign: "center",

          fontSize: "12px",

          color: "#757575",
        }}
      >
        By clicking "Place your order", you agree to our Terms of Use and
        Privacy Policy.
      </Typography>
    </Box>
  );
}
