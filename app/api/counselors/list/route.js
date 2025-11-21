import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

export async function GET() {
  const db = await connectDB();

  const [rows] = await db.query(`
    SELECT counselors.id, users.name, counselors.staff_id, counselors.phone
    FROM counselors
    JOIN users ON counselors.user_id = users.id
  `);

  return NextResponse.json(rows);
}
