"use client";
import { useState } from "react";

export default function LoginPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/auth/login", {
  method: "POST",
  body: JSON.stringify(form),
});

const data = await res.json();

if (res.ok) {
  localStorage.setItem("email", data.email);
  localStorage.setItem("role", data.role);

  if (data.role === "admin") window.location.href = "/dashboard";
  else if (data.role === "counselor") window.location.href = "/dashboard-guru";
  else window.location.href = "/dashboard-siswa";
}

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-white w-[380px] shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-4 text-gray-700">Login</h1>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full rounded bg-gray-100"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 w-full rounded bg-gray-100"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 w-full rounded">
            Login
          </button>
        </form>

        {message && (
          <p className="text-center text-sm mt-3 text-red-500">{message}</p>
        )}

        <div className="text-center mt-4">
          <a href="/register" className="text-blue-600 hover:underline">
            Belum punya akun? Register
          </a>
        </div>
      </div>
    </div>
  );
}
