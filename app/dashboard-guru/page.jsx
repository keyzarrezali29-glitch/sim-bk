"use client";
import { useEffect, useState } from "react";

export default function DashboardGuru() {
  const [konseling, setKonseling] = useState([]);
  const [jadwal, setJadwal] = useState([]);
  const [siswa, setSiswa] = useState([]);

  // ambil email dari localStorage (hasil login)
  const counselorEmail =
    typeof window !== "undefined" ? localStorage.getItem("email") : null;

  // Fetch Riwayat Konseling
  const fetchKonseling = async () => {
    const res = await fetch(`/api/counseling?counselor=${counselorEmail}`);
    const data = await res.json();
    setKonseling(data);
  };

  // Fetch Jadwal BK
  const fetchJadwal = async () => {
    const res = await fetch(`/api/counselors/schedule?email=${counselorEmail}`);
    const data = await res.json();
    setJadwal(data);
  };

  // Fetch Data Siswa
  const fetchSiswa = async () => {
    const res = await fetch(`/api/students`);
    const data = await res.json();
    setSiswa(data);
  };

  useEffect(() => {
    if (counselorEmail) {
      fetchKonseling();
      fetchJadwal();
      fetchSiswa();
    }
  }, [counselorEmail]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-5">Dashboard Guru BK</h1>

      {/* Jadwal BK */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Jadwal BK Saya</h2>
        <div className="bg-white shadow rounded p-4">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Hari</th>
                <th className="border p-2">Jam Mulai</th>
                <th className="border p-2">Jam Selesai</th>
                <th className="border p-2">Ruangan</th>
              </tr>
            </thead>
            <tbody>
              {jadwal.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center p-3 italic">
                    Jadwal belum diatur
                  </td>
                </tr>
              ) : (
                jadwal.map((j, index) => (
                  <tr key={index}>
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
      </section>

      {/* Data Siswa */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Data Siswa</h2>
        <div className="bg-white shadow rounded p-4">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Nama</th>
                <th className="border p-2">NIS</th>
                <th className="border p-2">Kelas</th>
                <th className="border p-2">Jurusan</th>
              </tr>
            </thead>
            <tbody>
              {siswa.map((s, index) => (
                <tr key={index}>
                  <td className="border p-2">{s.nama}</td>
                  <td className="border p-2">{s.nis}</td>
                  <td className="border p-2">{s.kelas}</td>
                  <td className="border p-2">{s.jurusan}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Riwayat Konseling */}
      <section>
        <div className="flex justify-between mb-2">
          <h2 className="text-xl font-semibold">Riwayat Konseling</h2>

          <a
            href="/dashboard-guru/tambah-konseling"
            className="bg-blue-600 text-white px-4 py-2 rounded shadow"
          >
            + Tambah Konseling
          </a>
        </div>

        <div className="bg-white shadow rounded p-4">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Tanggal</th>
                <th className="border p-2">Siswa</th>
                <th className="border p-2">Topik</th>
                <th className="border p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {konseling.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center p-3 italic">
                    Belum ada konseling
                  </td>
                </tr>
              ) : (
                konseling.map((k, index) => (
                  <tr key={index}>
                    <td className="border p-2">{k.tanggal}</td>
                    <td className="border p-2">{k.student_name}</td>
                    <td className="border p-2">{k.topik}</td>
                    <td className="border p-2">{k.status}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
