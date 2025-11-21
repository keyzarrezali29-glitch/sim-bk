import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password, role } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Semua field harus diisi!" },
        { status: 400 }
      );
    }

    const db = await connectDB();

    // cek jika email sudah terdaftar
    const [check] = await db.execute(`SELECT * FROM users WHERE email = ?`, [
      email,
    ]);
    if (check.length > 0) {
      return NextResponse.json(
        { message: "Email sudah terdaftar!" },
        { status: 400 }
      );
    }

    // hash password
    const hashed = await bcrypt.hash(password, 10);

    // insert user baru
    await db.execute(
      `INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
      [name, email, hashed, role || "student"]
    );

    return NextResponse.json(
      { message: "Register berhasil!" },
      { status: 201 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server!" },
      { status: 500 }
    );
  }
}
