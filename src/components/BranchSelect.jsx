import React from "react";
import { useOrder } from "../context/OrderContext";
import { CABANG_RS } from "../data/masterData"; // Menyelaraskan nama variabel eksport

export default function BranchSelect() {
  const { selectBranch, logout } = useOrder();

  const renderName = (b) => {
    if (!b) return "";
    return typeof b === "object" ? b.name || b.label || "" : b;
  };

  return (
    <div className="max-w-2xl mx-auto my-10 p-6 bg-white rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            🏢 Pilih Cabang Rumah Sakit
          </h2>
          <p className="text-sm text-gray-500">
            Tentukan lokasi cabang tempat Anda bertugas saat ini
          </p>
        </div>
        <button
          onClick={logout}
          className="text-sm font-semibold text-red-500 hover:text-red-700"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CABANG_RS &&
          CABANG_RS.map((branch) => (
            <button
              key={branch.id || branch.label}
              onClick={() => selectBranch(branch)}
              className="p-6 border-2 border-gray-200 rounded-xl text-center hover:border-blue-500 hover:bg-blue-50 transition font-bold text-gray-700"
            >
              <span className="text-3xl block mb-2">🏥</span>
              {renderName(branch)}
            </button>
          ))}
      </div>
    </div>
  );
}
