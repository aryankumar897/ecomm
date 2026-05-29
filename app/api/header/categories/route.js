import Category from "@/models/Category";
import dbConnect from "@/utils/dbConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await dbConnect();

    const allCategories = await Category.find({
      is_active: true,
    })

      .sort({ position: 1 })
      .lean();

    const parents = allCategories.filter((cat) => !cat.parent_id);

    const categories = parents.map((parent) => {
      const children = allCategories.filter(
        (cat) => String(cat.parent_id) === String(parent._id),
      );

      return {
        ...parent,
        children: children.map((child) => ({
          _id: child._id,
          name: child.name,
          slug: child.slug,
          image: child.image || "",
        })),
      };
    });

    return NextResponse.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 },
    );
  }
}
