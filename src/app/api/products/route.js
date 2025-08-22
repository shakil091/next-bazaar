import clientPromise from "@/lib/connect";
import { NextResponse } from "next/server";

// product get api
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const productsCollection = db.collection("products");

    const products = await productsCollection.find({}).toArray();

    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return NextResponse.json(
      { message: "Failed to fetch products." },
      { status: 500 }
    );
  }
}


//  product post api 
export async function POST(req) {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);
    const productsCollection = db.collection("products");

    const productData = await req.json();

    const requiredFields = [
      "name",
      "brand",
      "sku",
      "category",
      "price",
      "stock",
      "description",
      "details",
      "imageUrl",
      "warranty",
    ];
    for (const field of requiredFields) {
      if (!productData[field]) {
        return NextResponse.json(
          { message: `Field '${field}' is required.` },
          { status: 400 }
        );
      }
    }

    const newProductDocument = {
      ...productData,
      price: Number(productData.price),
      stock: Number(productData.stock),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await productsCollection.insertOne(newProductDocument);

    return NextResponse.json(
      {
        message: "Product created successfully!",
        insertedId: result.insertedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create product:", error);
    return NextResponse.json(
      { message: "An internal server error occurred." },
      { status: 500 }
    );
  }
}
