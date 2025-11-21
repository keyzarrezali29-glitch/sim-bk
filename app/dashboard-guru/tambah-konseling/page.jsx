"use client";
import { useEffect, useState } from "react";

export default function TambahKonseling() {
  const [students, setStudents] = useState([]);
  const [counselor, setCounselor] = useState({});
  const [form, setForm] = useState({
    student_id: "",
    topik: "",
    deskripsi: "",
    tanggal: "",
  });

  const email =
    typeof window !== "undefined" ? localStorage.getItem("email") : null;

  const getCounselor = async () => {
    const res = await fetch("/api/counselors");
    const data = await res.json();
    const me = data.find((x) => x.email === email);
    setCounselor(me);
  };

  const getStudents = async () => {
    const res = await fetch("/api/students");
    setStudents(await res.json());
  };

  useEffect(() => {
    getCounselor();
    getStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      student_id: form.student_id,
      counselor_id: counselor.counselor_id,
      topik: form.topik,
      deskripsi: form.deskripsi,
      tanggal: form.tanggal,
    };

    const res = await fetch("/api/counseling", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      window.location.href = "/dashboard-guru";
    }
  };

  return (
    <div className="p-6 max-w-lg">
      <h1 className="text-2xl font-bold mb-4">Tambah Konseling</h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        
        <select
          className="border p-2 rounded w-full"
          value={form.student_id}
          onChange={(e) => setForm({ ...form, student_id: e.target.value })}
        >
          <option value="">Pilih Siswa</option>
          {students.map((s, i) => (
            <option key={i} value={s.id}>
              {s.nama} - {s.nis}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Topik Konseling"
          className="border p-2 w-full rounded"
          value={form.topik}
          onChange={(e) => setForm({ ...form, topik: e.target.value })}
        />

        <textarea
          placeholder="Deskripsi"
          className="border p-2 w-full rounded"
          value={form.deskripsi}
          onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
        />

        <input
          type="date"
          className="border p-2 w-full rounded"
          value={form.tanggal}
          onChange={(e) => setForm({ ...form, tanggal: e.target.value })}
        />

        <button className="bg-blue-600 text-white p-2 w-full rounded">
          Tambah Konseling
        </button>

      </form>
    </div>
  );
}
