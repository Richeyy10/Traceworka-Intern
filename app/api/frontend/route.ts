import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import clientPromise from "@/lib/mongodb";

const internSchema = z.object({
  firstName: z.string().min(2),
  middleName: z.string().optional(),
  lastName: z.string().min(2),
  contactNumber: z.string().min(3),
  matricNumber: z.string().min(3),
  email: z.string().email(),
  schoolName: z.string().min(2),
  faculty: z.string().min(2),
  department: z.string().min(2),
  interest: z.string().min(1),
});

export type InternFormData = z.infer<typeof internSchema>;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = internSchema.parse(body);

    // Connect to MongoDB
    const client = await clientPromise;
    const db = client.db("internsDB");

    // Insert into collection
    await db.collection("applications").insertOne(data);

    return NextResponse.json({ message: "Application submitted successfully" }, { status: 200 });
  } catch (err: any) {
    console.error(err);

    if (err?.issues) {
      return NextResponse.json({ error: err.issues }, { status: 400 });
    }

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
