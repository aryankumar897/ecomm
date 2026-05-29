import mongoose from "mongoose";

const attributeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    type: {
      type: String,
      enum: ["text", "number", "color", "select"],

      default: "text",
    },

    values: [
      {
        value: { type: String },
        label: { type: String },
      },
    ],

    isVariant: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Attribute ||
  mongoose.model("Attribute", attributeSchema);
