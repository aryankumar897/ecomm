import mongoose from "mongoose";

const couponSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    discount_type: {
      type: String,
      enum: ["percentage", "fixed"],
      required: true,
    },

    discount_value: {
      type: Number,
      required: true,
    },
    max_discount: {
      type: Number,
      default: 0,
    },

    minimum_order_amount: {
      type: Number,
      default: 0,
    },
    expires_at: {
      type: Date,
      required: true,
    },

    usage_limit: {
      type: Number,
      default: 1,
    },

    used_count: {
      type: Number,
      default: 0,
    },

    per_user_limit: {
      type: Number,
      default: 1,
    },

    used_by: [
      {
        user_id: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        count: {
          type: Number,
          default: 1,
        },
      },
    ],

    is_active: {
      type: Boolean,
      default: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);
export default mongoose.models.Coupon || mongoose.model("Coupon", couponSchema);
