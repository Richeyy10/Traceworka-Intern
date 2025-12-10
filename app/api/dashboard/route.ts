import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req: NextRequest) {
  try {
    const client = await clientPromise;
    const db = client.db("internsDB");
    const collection = db.collection("applications");

    // Read query params
    const { search, page, limit } = Object.fromEntries(req.nextUrl.searchParams.entries());

    const pageNumber = page ? parseInt(page as string) : 1;
    const pageSize = limit ? parseInt(limit as string) : 10;
    const skip = (pageNumber - 1) * pageSize;

    // Build filter
    const filter: any = {};
    if (search) {
      filter.$or = [
        { firstName: { $regex: search, $options: "i" } },
        { middleName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
        { department: { $regex: search, $options: "i" } },
        { faculty: { $regex: search, $options: "i" } },
        { interest: { $regex: search, $options: "i" } },
      ];
    }

    const total = await collection.countDocuments(filter);
    const interns = await collection.find(filter).skip(skip).limit(pageSize).toArray();

    return NextResponse.json({ interns, total }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch intern data" }, { status: 500 });
  }
}
