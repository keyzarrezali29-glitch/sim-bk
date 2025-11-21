import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

// GET Jadwal BK untuk Guru (berdasarkan email)
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    const db = await connectDB();

    const [rows] = await db.execute(
      `
      SELECT 
        counselor_schedule.*,
        users.name AS counselor_name
      FROM counselor_schedule
      INNER JOIN counselors ON counselor_schedule.counselor_id = counselors.id
      INNER JOIN users ON counselors.user_id = users.id
      WHERE users.email = ?
      ORDER BY FIELD(day, 'Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'), start_time
      `,
      [email]
    );

    return NextResponse.json(rows);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "Error mengambil jadwal" }, { status: 500 });
  }
}

// POST — Tambah Jadwal BK
export async function POST(req) {
  try {
    const body = await req.json();
    const { counselor_id, day, start_time, end_time, location } = body;

    const db = await connectDB();

    await db.execute(
      `INSERT INTO counselor_schedule (counselor_id, day, start_time, end_time, location)
       VALUES (?, ?, ?, ?, ?)`,
      [counselor_id, day, start_time, end_time, location]
    );

    return NextResponse.json({ message: "Jadwal BK berhasil ditambahkan" });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "Gagal menambah jadwal" }, { status: 500 });
  }
}
