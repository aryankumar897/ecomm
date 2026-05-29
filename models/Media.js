import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
    },

    public_id: {
      type: String,
    },

    type: {
      type: String,
      enum: ["image", "video"],
    },

    format: String,

    size: String,
  },
  { timestamps: true },
);

export default mongoose.models.Media || mongoose.model("Media", mediaSchema);
