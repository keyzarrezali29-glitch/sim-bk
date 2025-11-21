"use client";
import { useEffect, useState } from "react";

export default function JadwalBK() {
  const [jadwal, setJadwal] = useState([]);
  const [counselor, setCounselor] = useState({});
  const [form, setForm] = useState({
    day: "Senin",
    start_time: "",
    end_time: "",
    location: "Ruang BK",
  });

  // email guru dari localStorage
  const email =
    typeof window !== "undefined" ? localStorage.getItem("email") : null;

  // Ambil data counselor
  const fetchCounselor = async () => {
    const res = await fetch("/api/counselors");
    const data = await res.json();

    const me = data.find((c) => c.email === email);
    setCounselor(me);
  };

  // Ambil jadwal
  const fetchJadwal = async () => {
    const res = await fetch(`/api/counselors/schedule?email=${email}`);
    const data = await res.json();
    setJadwal(data);
  };

  useEffect(() => {
    fetchCounselor();
    fetchJadwal();
  }, []);

  // Submit tambah jadwal BK
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      counselor_id: counselor.counselor_id,
      day: form.day,
      start_time: form.start_time,
      end_time: form.end_time,
      location: form.location,
    };

    const res = await fetch("/api/counselors/schedule", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      fetchJadwal();
      alert("Jadwal BK berhasil ditambahkan");
    }
  };

  return (
    <div className="p-6 max-w-3xl">
      <h1 className="text-2xl font-bold mb-4">Atur Jadwal BK</h1>

      {/* Form Tambah Jadwal */}
      <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded mb-6 space-y-3">

        <select
          className="border p-2 rounded w-full"
          value={form.day}
          onChange={(e) => setForm({ ...form, day: e.target.value })}
        >
          {["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"].map((h,i) => (
            <option key={i} value={h}>{h}</option>
          ))}
        </select>

        <input
          type="time"
          className="border p-2 w-full rounded"
          value={form.start_time}
          onChange={(e) => setForm({ ...form, start_time: e.target.value })}
        />

        <input
          type="time"
          className="border p-2 w-full rounded"
          value={form.end_time}
          onChange={(e) => setForm({ ...form, end_time: e.target.value })}
        />

        <input
          type="text"
          className="border p-2 w-full rounded"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          placeholder="Ruangan"
        />

        <button className="bg-blue-600 text-white p-2 rounded w-full">
          Tambah Jadwal
        </button>
      </form>

      {/* Tabel Jadwal */}
      <h2 className="text-lg font-semibold mb-2">Jadwal Saya</h2>

      <div className="bg-white shadow rounded p-4">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Hari</th>
              <th className="border p-2">Jam Mulai</th>
              <th className="border p-2">Jam Selesai</th>
              <th className="border p-2">Lokasi</th>
            </tr>
          </thead>
          <tbody>
            {jadwal.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-3 italic">Belum ada jadwal</td>
              </tr>
            ) : (
              jadwal.map((j, i) => (
                <tr key={i}>
                  <td className="border p-2">{j.day}</td>
                  <td className="border p-2">{j.start_time}</td>
                  <td className="border p-2">{j.end_time}</td>
                  <td className="border p-2">{j.location}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
