import mongoose from "mongoose";
import product from "./product";
import Coupon from "./Coupon";
const cartItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
    },

    variant: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "ProductVariant",
      required: true,
    },

    quantity: {
      type: Number,
      default: 1,
    },

    price: Number,
    special_price: Number,
  },
  { _id: false },
);

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "User",
    },

    items: [cartItemSchema],
    coupon: {
      code: {
        type: String,

        default: null,
      },

      discount_amount: {
        type: Number,
        default: 0,
      },
      final_total: {
        type: Number,
        default: 0,
      },
    },

    address: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "Address",
      default: null,
    },
  },
  { timestamps: true },
);

export default mongoose.models.Cart || mongoose.model("Cart", cartSchema);
