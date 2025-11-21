import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

export async function GET() {
  try {
    const db = await connectDB();

    // sementara student_id = 1
    const student_id = 1;

    const [rows] = await db.execute(`
      SELECT counseling.*, users.name AS counselor_name 
      FROM counseling
      JOIN counselors ON counseling.counselor_id = counselors.id
      JOIN users ON counselors.user_id = users.id
      WHERE counseling.student_id = ?
      ORDER BY counseling.id DESC
    `, [student_id]);

    return NextResponse.json(rows);
  } catch (err) {
    console.error("API Error:", err);
    return NextResponse.json({ error: "Failed fetching history" }, { status: 500 });
  }
}
