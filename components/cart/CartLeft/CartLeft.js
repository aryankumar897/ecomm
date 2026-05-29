"use client";

import { Box, Typography } from "@mui/material";

import { useSelector } from "react-redux";

import CartBanner from "./CartBanner";

import CartSelectRow from "./CartSelectRow";

import WarehouseRow from "./WarehouseRow";

import CartItem from "./CartItem";

import styles from "./cartLeftStyles";
import { useSession } from "next-auth/react";
export default function CartLeft() {
  const { data: session } = useSession();

  const { cart } = useSelector((state) => state.cart);

  return (
    <Box sx={styles.wrapper}>
      <Box sx={styles.breadcrumb}>Home › Cart</Box>

      <CartBanner icon="✓" text="Free shipping from some sellers" />

      <CartBanner
        icon="FREE"
        text="No import charges for all local warehouse items and no extra charges upon delivery"
      />

      <CartSelectRow />

      {/* 🔥 EMPTY */}

      {!cart?.items?.length && (
        <Typography
          sx={{
            mt: 5,
            textAlign: "center",
            fontSize: "18px",
            fontWeight: 600,
          }}
        >
          Your cart is empty
        </Typography>
      )}

      {/* 🔥 ITEMS */}

      {cart?.items?.map((item, index) => (
        <Box key={index}>
          <WarehouseRow />

          <CartItem
            item={item}
            userId={session?.user?._id}
            image={item.variant?.media?.[0]?.url}
            title={item.product?.name}
            price={item.special_price || item.price}
            oldPrice={item.price}
            discount="SALE"
            qty={item.quantity}
          />
        </Box>
      ))}
    </Box>
  );
}
