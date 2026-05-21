import React from "react";
import { useOrder } from "../context/OrderContext";
import { SESI_MAKAN } from "../data/masterData"; // Menyelaraskan nama variabel eksport

export default function SessionSelect() {
  const { selectSession, currentOrder, setCurrentPage } = useOrder();

  const renderSafeText = (data) => {
    if (!data) return "";
    if (typeof data === "object") return data.name || data.label || "";
    return data;
  };

  return (
    <div className="max-w-2xl mx-auto my-10 p-6 bg-white rounded-xl shadow-md">
      <div className="mb-6 border-b pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            🌅 Pilih Sesi Jam Makan
          </h2>
          <p className="text-sm text-gray-500">
            Cabang Aktif:{" "}
            <span className="font-bold text-blue-600">
              {renderSafeText(currentOrder?.branch) || "Belum Pilih"}
            </span>
          </p>
        </div>
        <button
          onClick={() => setCurrentPage("branch-select")}
          className="text-xs text-gray-500 hover:underline"
        >
          ⬅️ Ganti Cabang
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {SESI_MAKAN &&
          SESI_MAKAN.map((session) => (
            <button
              key={session.id || session.label}
              onClick={() => selectSession(session)}
              className="p-5 border-2 border-gray-200 rounded-xl text-center hover:border-orange-500 hover:bg-orange-50 transition"
            >
              <span className="text-3xl block mb-2">
                {session.id === "sarapan"
                  ? "🌅"
                  : session.id === "siang"
                    ? "☀️"
                    : "🌙"}
              </span>
              <div className="font-bold text-gray-800">
                {renderSafeText(session)}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {session.time || ""}
              </div>
            </button>
          ))}
      </div>
    </div>
  );
}
