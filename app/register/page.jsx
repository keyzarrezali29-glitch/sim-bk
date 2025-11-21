"use client";
import { useState } from "react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setMessage(data.message);

    if (res.ok) {
      window.location.href = "/login";
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-white w-[380px] shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-4 text-gray-700">
          Register
        </h1>

        <form onSubmit={handleSubmit} className="space-y-3">

          <input
            type="text"
            placeholder="Nama Lengkap"
            className="border p-2 w-full rounded bg-gray-100 placeholder-gray-500 text-gray-800"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full rounded bg-gray-100 placeholder-gray-500 text-gray-800"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 w-full rounded bg-gray-100 placeholder-gray-500 text-gray-800"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <select
            className="border p-2 w-full rounded bg-gray-100 text-gray-800"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="student">Siswa</option>
            <option value="counselor">Guru BK</option>
            <option value="admin">Admin</option>
          </select>

          <button className="bg-green-600 hover:bg-green-700 text-white p-2 w-full rounded">
            Register
          </button>

        </form>

        {message && (
          <p className="text-center text-sm mt-3 text-red-500">{message}</p>
        )}

        <div className="text-center mt-4">
          <a href="/login" className="text-blue-600 hover:underline">
            Sudah punya akun? Login
          </a>
        </div>
      </div>
    </div>
  );
}
