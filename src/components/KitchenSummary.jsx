import React from "react";
import { useOrder } from "../context/OrderContext";

export default function KitchenSummary() {
  const { orders, currentOrder, setCurrentPage } = useOrder();

  // Ambil nama cabang & sesi aktif saat ini dari currentOrder
  const activeBranch = currentOrder?.branch || "Semua Cabang";
  const activeSession = currentOrder?.session || "Semua Sesi";

  // Filter order khusus untuk cabang & sesi yang baru saja diselesaikan
  const safeOrders = Array.isArray(orders) ? orders : [];
  const currentBranchOrders = safeOrders.filter((order) => {
    const bName =
      typeof order.branch === "object" ? order.branch.name : order.branch;
    const sName =
      typeof order.session === "object" ? order.session.name : order.session;
    const targetBranch =
      typeof currentOrder?.branch === "object"
        ? currentOrder.branch.name
        : currentOrder?.branch;
    const targetSession =
      typeof currentOrder?.session === "object"
        ? currentOrder.session.name
        : currentOrder?.session;

    return bName === targetBranch && sName === targetSession;
  });

  // ======================================================================
  // LOGIKA 1: HITUNG TOTAL PER MENU MASAKAN (AGGREGATION)
  // ======================================================================
  const menuSummary = {};
  // LOGIKA 2: HITUNG TOTAL PER PANTANGAN / DIET GOLONGAN
  const dietSummary = {};
  let totalPorsiKeseluruhan = 0;

  currentBranchOrders.forEach((order) => {
    if (order.patients && Array.isArray(order.patients)) {
      order.patients.forEach((patient) => {
        totalPorsiKeseluruhan++;

        // Ekstrak nama menu
        let menuName = "Menu Tidak Diketahui";
        if (patient.selectedMenu) {
          menuName =
            typeof patient.selectedMenu === "object"
              ? patient.selectedMenu.name || patient.selectedMenu.label
              : patient.selectedMenu;
        }

        // Ekstrak pantangan diet
        let dietName = "Tidak Ada Pantangan";
        if (patient.diet && patient.diet.trim() !== "") {
          dietName = patient.diet;
        } else if (patient.pantangan && patient.pantangan.trim() !== "") {
          dietName = patient.pantangan;
        }

        // Tambah ke totalan menu
        menuSummary[menuName] = (menuSummary[menuName] || 0) + 1;

        // Tambah ke totalan diet
        dietSummary[dietName] = (dietSummary[dietName] || 0) + 1;
      });
    }
  });

  return (
    <div className="max-w-4xl mx-auto my-6 p-6 bg-white rounded-2xl shadow-xl space-y-6 border border-gray-100">
      {/* HEADER NOTA / INVOICE */}
      <div className="border-b-2 border-dashed border-gray-200 pb-6 text-center space-y-2">
        <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
          ✓ Produksi Selesai & Diverifikasi
        </span>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          Ringkasan Manufaktur Dapur Pusat
        </h2>
        <p className="text-sm text-gray-500 font-medium">
          Cabang:{" "}
          <span className="text-slate-800 font-bold">
            {typeof activeBranch === "object"
              ? activeBranch.name
              : activeBranch}
          </span>{" "}
          | Sesi:{" "}
          <span className="text-orange-600 font-bold">
            {" "}
            🌅{" "}
            {typeof activeSession === "object"
              ? activeSession.name
              : activeSession}
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* REKAP 1: TOTALAN PER MENU MASAKAN */}
        <div className="border border-gray-200 rounded-xl p-5 bg-slate-50/50 space-y-4">
          <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2 uppercase tracking-wider text-blue-700">
            🍳 Total Kebutuhan Menu Masakan
          </h3>

          <div className="divide-y divide-gray-200 bg-white rounded-xl border p-3 shadow-2xs">
            {Object.keys(menuSummary).length > 0 ? (
              Object.entries(menuSummary).map(([menu, total], idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-2.5 text-sm font-bold text-slate-700"
                >
                  <span className="text-slate-800 font-medium">🍱 {menu}</span>
                  <span className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-0.5 rounded-lg font-black text-xs">
                    {total} Porsi
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-xs text-gray-400">
                Tidak ada data menu masakan.
              </div>
            )}
          </div>
        </div>

        {/* REKAP 2: TOTALAN PER PANTANGAN / DIET GOLONGAN */}
        <div className="border border-gray-200 rounded-xl p-5 bg-slate-50/50 space-y-4">
          <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2 uppercase tracking-wider text-red-600">
            ⚠️ Total Porsi Berdasarkan Golongan Diet
          </h3>

          <div className="divide-y divide-gray-200 bg-white rounded-xl border p-3 shadow-2xs">
            {Object.keys(dietSummary).length > 0 ? (
              Object.entries(dietSummary).map(([diet, total], idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-2.5 text-sm font-bold text-slate-700"
                >
                  <span className="text-slate-800 font-medium flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    {diet}
                  </span>
                  <span className="bg-red-50 text-red-700 border border-red-200 px-3 py-0.5 rounded-lg font-black text-xs">
                    {total} Pasien
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-xs text-gray-400">
                Tidak ada data golongan diet.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* GRAND TOTAL */}
      <div className="bg-slate-900 text-white p-4 rounded-xl flex justify-between items-center shadow-md">
        <div>
          <h4 className="font-bold text-sm tracking-wide uppercase text-slate-400">
            Grand Total Produksi
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Akumulasi seluruh manifest porsi masal cabang
          </p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-black text-emerald-400 font-mono">
            {totalPorsiKeseluruhan}
          </span>
          <span className="text-xs font-bold text-slate-300 ml-1.5 uppercase">
            Porsi
          </span>
        </div>
      </div>

      {/* TOMBOL AKSI BAWAH */}
      <div className="flex justify-between pt-4 border-t border-gray-100">
        <button
          onClick={() => setCurrentPage("kitchen")}
          className="text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-5 py-3 rounded-xl transition"
        >
          ⬅ Kembali ke Dashboard Produksi
        </button>

        <button
          onClick={() => {
            alert("Sesi produksi resmi ditutup.");
            setCurrentPage("login");
          }}
          className="bg-red-600 hover:bg-red-700 text-white font-black text-xs py-3 px-6 rounded-xl shadow-md transition uppercase tracking-wider"
        >
          🚪 Selesai & Keluar Admin
        </button>
      </div>
    </div>
  );
}
