import { configureStore } from "@reduxjs/toolkit";

import tagReducer from "@/slice/tagSlice";

import brandReducer from "@/slice/brandSlice";
import productReducer from "@/slice/productSlice";
import attributeReducer from "@/slice/attributeSlice";
import variantReducer from "@/slice/variantSlice";
import cartReducer from "@/slice/cartSlice";
import couponReducer from "@/slice/couponSlice";

import addressReducer from "@/slice/addressSlice";
import checkoutAddressReducer from "@/slice/checkoutAddressSlice";
import orderReducer from "@/slice/orderSlice";
import adminOrderReducer from "@/slice/adminOrderSlice";

export const store = configureStore({
  reducer: {
    tags: tagReducer,

    brands: brandReducer,

    attributes: attributeReducer,
    variants: variantReducer,
    products: productReducer,
    coupons: couponReducer,
    cart: cartReducer,
    addresses: addressReducer,

    checkoutAddress: checkoutAddressReducer,

    orders: orderReducer,
    adminOrders: adminOrderReducer,
  },
});
