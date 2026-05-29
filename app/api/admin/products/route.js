import { NextResponse } from "next/server";

import dbConnect from "@/utils/dbConnect";

import Product from "@/models/product";
// ✅ IMPORTANT: Register all referenced models
import "@/models/Brand";
import "@/models/Category";
import "@/models/Tag";
import "@/models/Attribute";
import "@/models/Media";

import ProductVariant from "@/models/ProductVariant";

export async function GET() {
  try {
    await dbConnect();

    const products = await Product.find({})
      .sort({ createdAt: -1 })
      .select("-description -short_description") // ❌ exclude these fields
      .populate("brand_id", "name logo")
      .populate("category", "name")
      .populate("tag_id", "name")
      .populate("attributes", "name values")
      .populate("media")
      .lean();

    const productsIds = products.map((p) => p._id);

    const variants = await ProductVariant.find({
      product: { $in: productsIds },
    })

      .populate("attributes.attribute", "name")

      .populate("media")
      .lean();

    const variantMap = {};

    variants.forEach((v) => {
      const key = v.product.toString();

      if (!variantMap[key]) {
        variantMap[key] = [];
      }
      variantMap[key].push(v);
    });

    const finalProducts = products.map((p) => ({
      ...p,
      variants: variantMap[p._id.toString()] || [],
    }));

    console.log("finalProducts  ===>", finalProducts);
    return NextResponse.json(finalProducts);
  } catch (error) {
    console.log("GET PRODUCT ERROR:", error);

    return NextResponse.json(
      {
        message: "Error fetching products",
        error: error.message,
      },
      { status: 500 },
    );
  }
}

// ================= CREATE PRODUCT =================
export async function POST(req) {
  try {
    await dbConnect();

    const body = await req.json();

    // ================= VALIDATION =================
    if (!body.name) {
      return NextResponse.json(
        { message: "Product name is required" },
        { status: 400 },
      );
    }

    // ================= SLUG CLEAN =================
    const slugify = (text = "") =>
      text
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]+/g, "")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");

    const baseSlug = body.slug || slugify(body.name);

    let finalSlug = baseSlug;
    let count = 1;

    while (await Product.findOne({ slug: finalSlug })) {
      finalSlug = `${baseSlug}-${count++}`;
    }

    // ================= SANITIZE DATA =================
    const price = Number(body.price) || 0;
    const specialPrice = Number(body.special_price) || 0;
    const qty = Number(body.qty) || 0;

    // ================= CREATE PRODUCT =================
    const product = await Product.create({
      name: body.name,
      slug: finalSlug,

      price,
      special_price: specialPrice,

      sku: body.sku || "",

      description: body.description || "",
      short_description: body.short_description || "",

      qty,
      manage_stock: body.manage_stock ?? true,
      in_stock: qty > 0,

      status: body.status || "draft", // 🔥 added

      store_id: body.store_id || null,
      brand_id: body.brand_id || null,

      tag_id: Array.isArray(body.tag_id) ? body.tag_id : [],
      category: Array.isArray(body.category) ? body.category : [],

      attributes: Array.isArray(body.attributes) ? body.attributes : [],
      customAttributes: body.customAttributes || {},
      // 🔥 SELECT / COLOR (NEW FIX)
      attributeValues: body.attributeValues || {},
      media: Array.isArray(body.media) ? body.media : [],
    });

    console.log("product==>--------------", product);
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.log("CREATE PRODUCT ERROR:", error);

    return NextResponse.json(
      {
        message: "Error creating product",
        error: error.message,
      },
      { status: 500 },
    );
  }
}
