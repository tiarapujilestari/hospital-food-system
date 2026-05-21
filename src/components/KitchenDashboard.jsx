import React from "react";
import { useOrder } from "../context/OrderContext";

export default function KitchenDashboard() {
  const { orders, logout, setCurrentPage, setActiveKitchenOrder } = useOrder();

  const renderSafeText = (data) => {
    if (!data) return "";
    if (typeof data === "object") return data.name || data.label || "";
    return String(data);
  };

  return (
    <div className="max-w-7xl mx-auto my-6 p-6 bg-gray-50 rounded-2xl min-h-screen space-y-6">
      {/* HEADER DASHBOARD */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-3xl font-black text-gray-950 tracking-tight flex items-center gap-2">
            👨‍🍳 Central Kitchen Production Dashboard
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Silakan **klik nama RS Cabang** untuk masuk ke halaman pengelompokan
            diet khusus produksi dapur.
          </p>
        </div>

        {/* GRUP ACCESSIBLE BUTTONS UTK ADMIN */}
        <div className="flex items-center gap-3">
          {/* TOMBOL FITUR BARU: MANAJEMEN SIKLUS MENU */}
          <button
            onClick={() => setCurrentPage("manage-menu")}
            className="bg-slate-800 text-white font-bold text-sm py-2.5 px-5 rounded-xl shadow-md hover:bg-slate-700 transition duration-200 flex items-center gap-2"
          >
            ⚙️ Kelola Siklus Menu
          </button>

          <button
            onClick={logout}
            className="bg-red-600 text-white font-bold text-sm py-2.5 px-5 rounded-xl shadow-md hover:bg-red-700 transition duration-200"
          >
            🚪 Logout Admin
          </button>
        </div>
      </div>

      {/* LIST ORDER CABANG */}
      {!orders || orders.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 bg-white shadow-sm">
          <span className="text-5xl block mb-3">📦</span>
          <p className="text-base font-medium">
            Belum ada pesanan makanan yang masuk dari cabang mana pun.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.map((order, idx) => {
            const totalPorsi = order.patients?.length || 0;

            return (
              <div
                key={order.id || idx}
                className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row hover:border-blue-400 transition-all"
              >
                {/* PANEL RS CABANG (BISA DI-KLIK UNTUK MASUK HALAMAN BARU) */}
                <div
                  onClick={() => {
                    setActiveKitchenOrder(order);
                    setCurrentPage("kitchen-detail");
                  }}
                  className="bg-slate-900 text-white p-6 md:w-80 flex flex-col justify-between border-r border-gray-200 shrink-0 space-y-6 cursor-pointer hover:bg-slate-800 transition group select-none"
                >
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs uppercase tracking-widest font-bold text-slate-400 block">
                        KOLOM RS CABANG (Klik Detail ➔)
                      </span>
                      <span className="text-xl font-black text-blue-400 group-hover:text-blue-300 underline mt-1 block">
                        🏥 {renderSafeText(order.branch)}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs uppercase tracking-widest font-bold text-slate-400 block">
                        SESI OPERASIONAL
                      </span>
                      <span className="inline-block text-xs font-bold bg-orange-600/90 text-white px-3 py-1 rounded-full mt-1.5 shadow-sm">
                        🌅 {renderSafeText(order.session)}
                      </span>
                    </div>

                    {/* 🌟 FITUR BARU: INDIKATOR JAM MASUK REAL-TIME PESANAN */}
                    <div>
                      <span className="text-xs uppercase tracking-widest font-bold text-slate-400 block">
                        WAKTU MASUK ORDER
                      </span>
                      <span className="inline-block text-[11px] font-mono font-bold bg-slate-800 text-emerald-400 border border-slate-700 px-2.5 py-1 rounded-md mt-1.5 shadow-xs">
                        ⏱️ {order.createdAt || "Tanpa Catatan Waktu"}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800">
                    <span className="text-xs uppercase tracking-widest font-bold text-slate-400 block">
                      TOTAL PERMINTAAN
                    </span>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-6xl font-black text-emerald-400 tracking-tight leading-none">
                        {totalPorsi}
                      </span>
                      <span className="text-sm font-bold text-slate-400 uppercase">
                        Porsi
                      </span>
                    </div>
                  </div>
                </div>

                {/* AREA PREVIEW SINGKAT DAFTAR PASIEN */}
                <div className="flex-1 p-6 flex flex-col justify-between bg-white">
                  {/* ... Sisa komponen preview daftar pasien ke bawah biarkan tetap sama seperti kode aslimu ... */}
                  <div className="text-sm text-gray-500 font-medium mb-2">
                    📋 Manifest Sementara ({totalPorsi} Pasien Terdaftar)
                  </div>
                  <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto p-1 bg-gray-50 rounded-xl border border-gray-100">
                    {order.patients &&
                      order.patients.map((p, pIdx) => (
                        <span
                          key={pIdx}
                          className="bg-white border text-xs px-3 py-1.5 rounded-lg shadow-2xs text-gray-700 font-medium"
                        >
                          🧑‍🦽 {p.name}{" "}
                          <span className="text-blue-600 font-bold">
                            ({renderSafeText(p.selectedMenu)})
                          </span>
                        </span>
                      ))}
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={() => {
                        setActiveKitchenOrder(order);
                        setCurrentPage("kitchen-detail");
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 px-4 rounded-xl shadow-sm"
                    >
                      Lihat Kelompok Golongan Diet Medis ➔
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
