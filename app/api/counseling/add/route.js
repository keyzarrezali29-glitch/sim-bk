import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

export async function POST(req) {
  try {
    const { student_id, counselor_id, tanggal, mode } = await req.json();

    if (!student_id || !counselor_id || !tanggal) {
      return NextResponse.json(
        { error: "Data tidak lengkap" },
        { status: 400 }
      );
    }

    const db = await connectDB();

    await db.execute(
      "INSERT INTO counseling (student_id, counselor_id, topik, deskripsi, status, tanggal) VALUES (?, ?, ?, ?, 'open', ?)",
      [student_id, counselor_id, mode, "Pengajuan Konseling", tanggal]
    );

    return NextResponse.json({ message: "Pengajuan konseling berhasil!" });
  } catch (error) {
    console.log("API Error:", error);
    return NextResponse.json(
      { error: "Gagal mengajukan konseling" },
      { status: 500 }
    );
  }
}
