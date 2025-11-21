"use client";
import { useEffect, useState } from "react";

export default function RiwayatKonseling() {
  const [riwayat, setRiwayat] = useState([]);

  // Format tanggal → 07 November 2025
  const formatTanggal = (tanggal) => {
    const date = new Date(tanggal);
    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // Ambil data riwayat konseling
  const fetchRiwayat = async () => {
    try {
      const res = await fetch("/api/counseling/history");
      const data = await res.json();
      setRiwayat(data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    fetchRiwayat();
  }, []);

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-center text-3xl font-bold mb-10 text-purple-700">
        Riwayat Konseling
      </h1>

      {/* Kalau kosong */}
      {riwayat.length === 0 && (
        <p className="text-center text-gray-600">
          Belum ada riwayat konseling.
        </p>
      )}

      {/* Grid 2 kolom */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {riwayat.map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl shadow border flex flex-col gap-2"
          >
            <p>
              <b>Guru BK:</b> {item.guru}
            </p>

            <p>
              <b>Tanggal:</b> {formatTanggal(item.tanggal)}
            </p>

            <p>
              <b>Mode:</b>{" "}
              <span
                className={
                  item.mode === "Online"
                    ? "px-2 py-1 text-sm rounded bg-blue-100 text-blue-700"
                    : item.mode === "Offline"
                    ? "px-2 py-1 text-sm rounded bg-green-100 text-green-700"
                    : "px-2 py-1 text-sm rounded bg-gray-100 text-gray-600"
                }
              >
                {item.mode || "-"}
              </span>
            </p>

            <p>
              <b>Status:</b>{" "}
              <span
                className={
                  item.status === "open"
                    ? "px-2 py-1 text-sm rounded bg-blue-100 text-blue-700"
                    : item.status === "proses"
                    ? "px-2 py-1 text-sm rounded bg-yellow-100 text-yellow-700"
                    : "px-2 py-1 text-sm rounded bg-green-100 text-green-700"
                }
              >
                {item.status}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
