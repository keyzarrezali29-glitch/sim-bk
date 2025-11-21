import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    const db = await connectDB();

    // Cek email
    const [users] = await db.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return NextResponse.json({ message: "Email tidak ditemukan" }, { status: 404 });
    }

    const user = users[0];

    // Cek password
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return NextResponse.json({ message: "Password salah" }, { status: 401 });
    }

    // Simpan localStorage via JS redirect
    return NextResponse.json({
      message: "Login berhasil",
      role: user.role,
      email: user.email,
    });

  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
