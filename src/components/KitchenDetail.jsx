import React from "react";
import { useOrder } from "../context/OrderContext";

export default function KitchenDetail() {
  const {
    activeKitchenOrder,
    setCurrentPage,
    orders,
    setOrders, // Ambil jika ada di context, jika tidak kita amankan di bawah
    deleteOrder,
    currentOrder,
    setActiveKitchenOrder,
  } = useOrder();

  // Pengaman Utama: Jika tidak ada data order dapur yang aktif, segera kembalikan ke dashboard kitchen
  if (!activeKitchenOrder) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md text-center py-12">
        <p className="text-gray-500 text-sm font-bold">
          ⚠️ Tidak ada detail produksi cabang yang aktif.
        </p>
        <button
          onClick={() => setCurrentPage("kitchen")}
          className="mt-4 bg-blue-600 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider shadow-sm"
        >
          Kembali ke Dashboard Produksi
        </button>
      </div>
    );
  }

  // Helper aman untuk menampilkan teks string
  const renderSafeText = (data) => {
    if (!data) return "-";
    if (typeof data === "object") return data.name || data.label || "";
    return String(data);
  };

  const branchName = renderSafeText(activeKitchenOrder?.branch);
  const sessionName = renderSafeText(activeKitchenOrder?.session);

  // 🌟 UTAMA: Fungsi tombol Selesaikan Seluruh Produksi
  const handleCompleteProduction = () => {
    const konfirmasi = window.confirm(
      `Apakah Anda yakin ingin menyelesaikan seluruh produksi untuk cabang ini?\nSistem akan mengkalkulasi rekapitulasi menu & diet.`,
    );

    if (konfirmasi) {
      try {
        // 1. Amankan data branch dan session aktif saat ini ke currentOrder di Context
        // agar KitchenSummary tahu data cabang mana yang harus dihitung totalannya
        if (currentOrder) {
          currentOrder.branch = activeKitchenOrder.branch;
          currentOrder.session = activeKitchenOrder.session;
        }

        // 2. Hapus order ini dari daftar antrean utama dapur pusat (jika fungsi deleteOrder tersedia)
        if (typeof deleteOrder === "function" && activeKitchenOrder?.id) {
          deleteOrder(activeKitchenOrder.id);
        }

        // 3. Alihkan halaman ke Kitchen Summary
        setCurrentPage("kitchen-summary");
      } catch (err) {
        console.error("Gagal memproses penyelesaian produksi:", err);
        // Fallback jika ada yang crash, paksa tetap pindah halaman
        setCurrentPage("kitchen-summary");
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md space-y-6">
      {/* HEADER DETAIL */}
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <span className="px-2.5 py-1 bg-amber-600 text-white rounded-md text-[10px] font-black uppercase tracking-wider">
            Manufaktur Produksi Dapur
          </span>
          <h2 className="text-2xl font-extrabold text-gray-800 mt-2">
            🏥 Detail Produksi:{" "}
            <span className="text-blue-600">{branchName}</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Sesi Operasional:{" "}
            <span className="font-bold text-orange-600">🌅 {sessionName}</span>
          </p>
        </div>
        <button
          onClick={() => {
            if (typeof setActiveKitchenOrder === "function")
              setActiveKitchenOrder(null);
            setCurrentPage("kitchen");
          }}
          className="text-xs font-bold text-gray-500 bg-gray-100 hover:bg-gray-200 px-4 py-2.5 rounded-xl transition"
        >
          ⬅ Kembali ke List
        </button>
      </div>

      {/* RENDER DAFTAR PASIEN & PILIHAN MENU */}
      <div className="border rounded-2xl p-4 bg-slate-50/50 space-y-3">
        <h3 className="font-bold text-gray-700 text-sm">
          🧑‍ Daftar Pasien & Diet Medis
        </h3>

        <div className="bg-white rounded-xl border divide-y divide-gray-100 overflow-hidden shadow-2xs">
          {activeKitchenOrder?.patients &&
          activeKitchenOrder.patients.length > 0 ? (
            activeKitchenOrder.patients.map((p, idx) => {
              const menuPasien =
                p.selectedMenu?.name || p.selectedMenu?.label || p.selectedMenu;
              const dietPasien = p.diet || p.pantangan || "Normal (Tidak Ada)";

              return (
                <div
                  key={idx}
                  className="p-3 flex justify-between items-center text-xs font-bold text-gray-700 hover:bg-slate-50/50 transition"
                >
                  <div className="space-y-0.5">
                    <p className="text-slate-800 font-extrabold text-sm">
                      🧑‍🦽 {p.name || "Tanpa Nama"}
                    </p>
                    <p className="text-gray-400 font-medium">
                      Kamar:{" "}
                      <span className="text-slate-700 font-bold">
                        {p.room || "-"}
                      </span>{" "}
                      | Diet:{" "}
                      <span className="text-red-600 font-extrabold">
                        ⚠️ {renderSafeText(dietPasien)}
                      </span>
                    </p>
                  </div>
                  <span className="text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg font-black text-xs shadow-2xs">
                    🍱 {renderSafeText(menuPasien)}
                  </span>
                </div>
              );
            })
          ) : (
            <div className="text-center py-6 text-xs text-gray-400">
              Tidak ada data pasien di batch ini.
            </div>
          )}
        </div>
      </div>

      {/* TOMBOL SAKRAL PINDAH KE SUMMARY */}
      <div className="flex justify-end pt-4 border-t border-gray-100">
        <button
          type="button"
          onClick={handleCompleteProduction}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm py-3.5 px-8 rounded-xl shadow-md transition-all uppercase tracking-wider flex items-center gap-2"
        >
          ✓ Selesaikan Seluruh Produksi Cabang Ini
        </button>
      </div>
    </div>
  );
}
