import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

/* 
GET Konseling berdasarkan email Guru BK
?counselor=email@gmail.com
*/
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("counselor");

    const db = await connectDB();

    const [rows] = await db.execute(
      `
      SELECT 
        counseling.id,
        counseling.tanggal,
        counseling.topik,
        counseling.status,
        students.nama AS student_name
      FROM counseling
      INNER JOIN students ON counseling.student_id = students.id
      INNER JOIN counselors ON counseling.counselor_id = counselors.id
      INNER JOIN users ON counselors.user_id = users.id
      WHERE users.email = ?
      ORDER BY counseling.tanggal DESC
      `,
      [email]
    );

    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ message: "Error" }, { status: 500 });
  }
}

/* POST - Tambah Konseling */
export async function POST(req) {
  try {
    const body = await req.json();
    const { student_id, counselor_id, topik, deskripsi, tanggal } = body;

    const db = await connectDB();

    await db.execute(
      `INSERT INTO counseling (student_id, counselor_id, topik, deskripsi, tanggal)
       VALUES (?, ?, ?, ?, ?)`,
      [student_id, counselor_id, topik, deskripsi, tanggal]
    );

    return NextResponse.json({ message: "Konseling ditambahkan" }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Error" }, { status: 500 });
  }
}
