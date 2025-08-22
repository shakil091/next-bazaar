import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.DB_NAME);

    const totalProducts = await db.collection("products").countDocuments();
    const totalUsers = await db.collection("users").countDocuments();

    const monthlySales = [
      { month: "Jan", sales: 4000 },
      { month: "Feb", sales: 3000 },
      { month: "Mar", sales: 5000 },
      { month: "Apr", sales: 4500 },
      { month: "May", sales: 6000 },
      { month: "Jun", sales: 5500 },
      { month: "Jul", sales: 7000 },
    ];

    const totalSales = monthlySales.reduce((sum, item) => sum + item.sales, 0);

    return NextResponse.json({
      stats: {
        totalSales,
        totalProducts,
        totalUsers,
      },
      salesData: monthlySales,
    });
  } catch (error) {
    console.error("Analytics API Error:", error);
    return NextResponse.json(
      { message: "Failed to fetch analytics data." },
      { status: 500 }
    );
  }
}
