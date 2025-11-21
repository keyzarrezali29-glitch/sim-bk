"use client";
import { useEffect, useState } from "react";

export default function DashboardSiswa() {
  const [gurubk, setGuruBk] = useState([]);

  // Mapping foto berdasarkan nama guru
  const fotoGuru = {
    "Bu Caca": "/foto-guru/bu-caca.jpeg",
    "Bu Heni": "/foto-guru/bu-heni.jpeg",
    "Bu Ika": "/foto-guru/bu-ika.jpeg",
  };

  // Ambil data guru BK
  const fetchGuruBK = async () => {
    try {
      const res = await fetch("/api/counselors/list");
      const data = await res.json();
      setGuruBk(data);
    } catch (err) {
      console.log("Error fetching guru BK:", err);
    }
  };

  useEffect(() => {
    fetchGuruBK();
  }, []);

  // === FUNGSI AJUKAN KONSELING ===
  const handleAjukanKonseling = async (counselor_id) => {
    const tanggal = document.getElementById(`tgl-${counselor_id}`).value;
    const mode = document.getElementById(`mode-${counselor_id}`).value;

    const student_id = 1; // nanti diganti dari session login

    if (!tanggal) {
      alert("Pilih tanggal dulu!");
      return;
    }

    try {
      const res = await fetch("/api/counseling/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id,
          counselor_id,
          tanggal,
          mode,
        }),
      });

      const result = await res.json();

      if (res.ok) {
        alert("Pengajuan Konseling Berhasil!");
      } else {
        alert(result.error || "Terjadi kesalahan");
      }
    } catch (err) {
      console.log(err);
      alert("Gagal mengajukan konseling.");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      <h1 className="text-center text-3xl font-bold mb-10 text-purple-700">
        Halo, Siswa!
      </h1>

      {/* CARD GURU BK */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        {gurubk.map((guru) => {
          const foto = fotoGuru[guru.name] || "/guru_default.png";

          return (
            <div 
              key={guru.id}
              className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200 text-center"
            >
              {/* Foto Lingkaran */}
              <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-purple-300 shadow">
                <img
                  src={foto}
                  alt={guru.name}
                  className="object-cover w-full h-full"
                />
              </div>

              <h2 className="text-xl font-bold mt-4 mb-3">{guru.name}</h2>

              <input
                type="date"
                id={`tgl-${guru.id}`}
                className="border p-2 rounded w-full mb-3"
              />

              <select
                id={`mode-${guru.id}`}
                className="border p-2 rounded w-full mb-3"
              >
                <option value="Offline">Offline</option>
                <option value="Online">Online</option>
              </select>

              <button
                onClick={() => handleAjukanKonseling(guru.id)}
                className="bg-purple-600 text-white p-2 rounded w-full hover:bg-purple-700"
              >
                Ajukan Konseling
              </button>
            </div>
          );
        })}
      </div>

      {/* === TOMBOL RIWAYAT KONSELING === */}
      <a
        href="/riwayat-konseling"
        className="block text-center mb-16 text-purple-700 underline font-semibold text-lg"
      >
        Lihat Riwayat Konseling
      </a>

      {/* BAGIAN BAWAH */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* FORM PENGADUAN */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-bold text-red-600 mb-4">Pengaduan</h2>

          <input
            type="text"
            placeholder="Judul"
            className="border p-2 w-full rounded mb-3"
          />

          <textarea
            placeholder="Isi Pengaduan"
            className="border p-2 w-full rounded mb-3 h-32"
          />

          <button className="bg-red-600 text-white p-2 rounded w-full">
            Kirim
          </button>
        </div>

        {/* FORM TELAT MASUK */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-bold text-yellow-700 mb-4">
            Telat Masuk Sekolah
          </h2>

          <input
            type="text"
            placeholder="Alasan"
            className="border p-2 w-full rounded mb-3"
          />

          <input
            type="date"
            className="border p-2 w-full rounded mb-3"
          />

          <input
            type="time"
            className="border p-2 w-full rounded mb-3"
          />

          <button className="bg-yellow-600 text-white p-2 rounded w-full">
            Kirim
          </button>
        </div>

      </div>
    </div>
  );
}
