import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

// GET Pelanggaran Siswa (by email)
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    const db = await connectDB();

    const [rows] = await db.execute(
      `
      SELECT 
        student_violations.tanggal,
        violations.nama_pelanggaran,
        violations.tingkat,
        violations.poin
      FROM student_violations
      INNER JOIN students ON student_violations.student_id = students.id
      INNER JOIN violations ON student_violations.violation_id = violations.id
      WHERE students.nis = (
        SELECT nis FROM users WHERE email = ?
      )
      ORDER BY student_violations.tanggal DESC
      `,
      [email]
    );

    return NextResponse.json(rows, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Gagal mengambil data pelanggaran." },
      { status: 500 }
    );
  }
}
