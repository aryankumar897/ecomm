import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    store_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
    },

    brand_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
    },

    tag_id: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag",
      },
    ],

    product_type: {
      type: String,
      enum: ["physical", "virtual"],
      default: "physical",
    },
    name: String,
    slug: String,
    price: Number,
    special_price: Number,
    description: String,
    short_description: String,

    sku: String,

    manage_stock: Boolean,
    qty: Number,
    in_stock: Boolean,
    viewed: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["active", "inactive", "draft"],
      default: "draft",
    },

    category: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
      },
    ],

    customeAttributes: {
      type: Map,
      of: String,
    },

    attributes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Attribute",
      },
    ],

    attributeValues: {
      type: Map,
      of: [String],
    },

    media: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Media",
      },
    ],
  },
  { timestamps: true },
);

export default mongoose.models.Product ||
  mongoose.model("Product", productSchema);
