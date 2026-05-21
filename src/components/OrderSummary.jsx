import React from "react";
import { useOrder } from "../context/OrderContext";

export default function OrderSummary() {
  const { currentOrder, submitOrderToKitchen, setCurrentPage } = useOrder();

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-2 text-center text-green-700">
        🏁 Ringkasan & Konfirmasi Pesanan
      </h2>
      <p className="text-center text-gray-400 mb-6">
        Harap verifikasi semua data porsi sebelum diteruskan ke dapur utama.
      </p>

      <div className="border rounded-xl p-4 bg-gray-50 space-y-2 mb-6">
        <p className="text-sm text-gray-700">
          🏢 <strong>Cabang Rumah Sakit:</strong> {currentOrder.branch?.name}
        </p>
        <p className="text-sm text-gray-700">
          🍽️ <strong>Sesi Makan Malam / Pagi:</strong>{" "}
          {currentOrder.session?.name}
        </p>
        <p className="text-sm text-gray-700">
          📦 <strong>Total Distribusi:</strong> {currentOrder.patients?.length}{" "}
          Pax/Porsi
        </p>
      </div>

      <div className="space-y-3 mb-6">
        <h3 className="font-bold text-gray-800">
          Detail Menu Per Kamar Pasien:
        </h3>
        {currentOrder.patients?.map((p, index) => (
          <div
            key={index}
            className="p-3 border rounded-lg bg-white shadow-2xs flex justify-between items-center"
          >
            <div>
              <p className="font-bold text-sm text-gray-800">
                {p.name}{" "}
                <span className="font-medium text-gray-500">({p.room})</span>
              </p>
              <p className="text-xs text-gray-500">Kategori: {p.type}</p>
            </div>
            <div className="text-right">
              <span className="px-2.5 py-1 bg-green-50 border border-green-200 text-green-700 text-xs font-bold rounded-md block">
                🍱 {p.selectedMenu?.name}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setCurrentPage("menu")}
          className="w-1/3 border py-2.5 rounded-lg text-gray-600 font-medium hover:bg-gray-100"
        >
          ⬅️ Edit Menu
        </button>
        <button
          onClick={submitOrderToKitchen}
          className="w-2/3 bg-green-600 text-white font-bold py-2.5 rounded-lg hover:bg-green-700 shadow transition text-center"
        >
          🚀 Kirim ke Central Kitchen
        </button>
      </div>
    </div>
  );
}
