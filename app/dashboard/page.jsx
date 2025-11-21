"use client";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [counselors, setCounselors] = useState([]);

  // ambil data guru BK dari API
  const fetchData = async () => {
    const res = await fetch("/api/counselors");
    const data = await res.json();
    setCounselors(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-5">Daftar Guru BK</h1>

      {/* Tombol Tambah Guru BK */}
      <div className="mb-4">
        <a
          href="/dashboard/guru/add"
          className="bg-green-600 text-white px-4 py-2 rounded shadow"
        >
          + Tambah Guru BK
        </a>
      </div>

      {/* Tabel Guru BK */}
      <div className="overflow-x-auto bg-white shadow rounded p-4">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="border p-2">Nama</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Staff ID</th>
              <th className="border p-2">Telepon</th>
              <th className="border p-2">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {counselors.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center p-4 text-gray-500 italic"
                >
                  Tidak ada data guru BK
                </td>
              </tr>
            ) : (
              counselors.map((c, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="border p-2">{c.name}</td>
                  <td className="border p-2">{c.email}</td>
                  <td className="border p-2">{c.staff_id || "-"}</td>
                  <td className="border p-2">{c.phone || "-"}</td>
                  <td className="border p-2">
                    <a
                      href={`/dashboard/guru/${c.counselor_id}`}
                      className="bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Detail
                    </a>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
