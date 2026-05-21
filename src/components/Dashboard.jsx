import React from "react";
import { useOrder } from "../context/OrderContext";

export default function Dashboard() {
  // Ambil state dan fungsi baru dari context
  const {
    currentOrder,
    orders,
    branchManifests,
    startNewOrder,
    setCurrentPage,
    submitAllOrdersToKitchen,
  } = useOrder();

  const renderSafeText = (data) => {
    if (!data) return "";
    if (typeof data === "object") return data.name || data.label || "";
    return String(data);
  };

  // 1. FILTER UNTUK MANIFEST YANG SUDAH TERKIRIM KE DAPUR (DARI ADMIN ORDERS)
  const safeOrders = Array.isArray(orders) ? orders : [];
  const currentBranchName = renderSafeText(currentOrder?.branch);
  const currentSessionName = renderSafeText(currentOrder?.session);

  const sentBranchOrders = safeOrders.filter((order) => {
    return (
      renderSafeText(order?.branch) === currentBranchName &&
      renderSafeText(order?.session) === currentSessionName
    );
  });

  // 2. FILTER UNTUK ANTREAN MANIFEST SEMENTARA (DRAFT LOKAL SEBELUM DONE)
  const safeManifests = Array.isArray(branchManifests) ? branchManifests : [];
  const localDraftOrders = safeManifests.filter((manifest) => {
    return (
      renderSafeText(manifest?.branch) === currentBranchName &&
      renderSafeText(manifest?.session) === currentSessionName
    );
  });

  // Hitung total porsi yang sudah resmi terkirim ke dapur pusat
  const totalPorsiTerkirim = sentBranchOrders.reduce(
    (sum, order) => sum + (order.patients?.length || 0),
    0,
  );

  // 🌟 LOGIKA TOMBOL DONE: Mengirimkan semua draft lokal ke dapur utama
  const handleDoneClick = () => {
    if (localDraftOrders.length === 0) {
      alert("Belum ada data manifest sementara yang dibuat untuk dikirim!");
      return;
    }

    const konfirmasi = window.confirm(
      `Apakah Anda yakin ingin menyelesaikan sesi ini?\nTotal ${localDraftOrders.length} Kloter/Batch akan dikirim serentak ke Dapur Pusat.`,
    );

    if (konfirmasi) {
      submitAllOrdersToKitchen();
      alert("🚀 Selesai! Seluruh pesanan telah diteruskan ke Dapur Pusat.");
      setCurrentPage("login"); // Kembali ke halaman login setelah submit selesai
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md space-y-6">
      {/* Top Banner Info */}
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <span className="px-2.5 py-1 bg-blue-600 text-white rounded-md text-xs font-bold uppercase tracking-wider">
            Sistem Terintegrasi Cabang
          </span>
          <h2 className="text-2xl font-extrabold text-gray-800 mt-2">
            🏥 RS Cabang: {currentBranchName || "Belum Pilih"}
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Sesi Operasional:{" "}
            <span className="font-bold text-orange-600">
              {currentSessionName || "Belum Pilih"}
            </span>
          </p>
        </div>
        <button
          onClick={() => setCurrentPage("branch-select")}
          className="text-xs font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-lg transition"
        >
          🔄 Ganti Cabang/Sesi
        </button>
      </div>

      {/* Main Actions Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 p-6 border-2 border-blue-600 bg-gradient-to-br from-blue-50/50 to-white rounded-2xl flex flex-col justify-between space-y-4 shadow-sm">
          <div>
            <h3 className="text-lg font-bold text-blue-900">
              Penerimaan & Input Pasien
            </h3>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              Mulai pendaftaran data nama pasien, nomor kamar, diet pantangan
              medis, dan penentuan menu makanan masal.
            </p>
          </div>
          <button
            onClick={startNewOrder}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition text-sm text-center"
          >
            📝 Mulai Input Pasien & Menu Makan
          </button>
        </div>

        <div className="p-6 border rounded-2xl bg-gray-50/50 flex flex-col justify-center items-center text-center">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
            Porsi Terkirim Sesi Ini
          </span>
          <span className="text-5xl font-black text-emerald-600 my-2">
            {totalPorsiTerkirim}
          </span>
          <span className="text-xs text-gray-400">Porsi Resmi di Dapur</span>
        </div>
      </div>

      {/* ==================== LIST 1: MANIFEST SEMENTARA (DRAFT LOKAL) ==================== */}
      <div className="border border-amber-200 rounded-2xl p-4 bg-amber-50/30 space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-amber-800 text-sm flex items-center gap-1.5">
            ⏳ Manifest Sementara ({localDraftOrders.length} Batch Terdaftar)
          </h3>
          <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded font-bold uppercase">
            Belum Masuk Dapur
          </span>
        </div>

        {localDraftOrders.length === 0 ? (
          <div className="text-center py-6 text-xs text-gray-400 border border-dashed border-amber-200 rounded-xl bg-white">
            Belum ada antrean sementara. Silakan input pasien di atas.
          </div>
        ) : (
          <div className="space-y-3">
            {localDraftOrders.map((manifest, mIdx) => (
              <div
                key={manifest.id || mIdx}
                className="border border-amber-200 bg-white rounded-xl overflow-hidden text-xs"
              >
                <div className="bg-amber-100/60 p-2 font-bold text-amber-800 flex justify-between">
                  <span>Kloter ID: #{manifest.id}</span>
                  <span className="font-mono">
                    ⏱️ {manifest.createdAt || "Draft"}
                  </span>
                </div>
                <div className="p-2 space-y-1 bg-white">
                  {manifest.patients?.map((p, pIdx) => (
                    <div
                      key={p.id || pIdx}
                      className="flex justify-between border-b border-gray-100 py-1 last:border-0"
                    >
                      <span>
                        {p.name} (Kamar: {p.room || "-"})
                      </span>
                      <span className="font-bold text-amber-700">
                        🍱{" "}
                        {p.selectedMenu?.name ||
                          p.selectedMenu?.label ||
                          p.selectedMenu}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 🌟 TOMBOL DONE DI BAWAH KANAN MANIFEST SEMENTARA */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleDoneClick}
            disabled={localDraftOrders.length === 0}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-black text-xs py-3 px-6 rounded-xl shadow-md transition-all uppercase tracking-wider flex items-center gap-2"
          >
            <span>✅</span> Selesai & Kirim Ke Dapur (DONE)
          </button>
        </div>
      </div>

      {/* ==================== LIST 2: MANIFEST RESMI (YANG SUDAH DI-DONE / MASUK ADMIN) ==================== */}
      <div className="border rounded-2xl p-4 bg-white space-y-3">
        <h3 className="font-bold text-gray-700 text-sm flex items-center gap-1.5">
          📋 Riwayat Manifest Terkirim ke Dapur Pusat
        </h3>

        {sentBranchOrders.length === 0 ? (
          <div className="text-center py-8 text-xs text-gray-400 border border-dashed rounded-xl bg-gray-50/50">
            Belum ada manifest pengiriman makanan resmi yang dikirim ke dapur
            utama.
          </div>
        ) : (
          <div className="space-y-4 max-h-[300px] overflow-y-auto">
            {sentBranchOrders.map((order, oIdx) => (
              <div
                key={order.id || oIdx}
                className="border rounded-xl overflow-hidden text-xs shadow-2xs"
              >
                <div className="bg-gray-100 p-2 font-bold text-gray-600 flex justify-between items-center">
                  <span>Batch ID: #{order.id}</span>
                  <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                    ✓ Dikirim ke Dapur Pusat
                  </span>
                </div>
                <div className="p-2 space-y-1">
                  {order.patients &&
                    order.patients.map((p, pIdx) => (
                      <div
                        key={p.id || pIdx}
                        className="flex justify-between border-b py-1 last:border-0 text-gray-700"
                      >
                        <span>
                          {p.name} (Kamar: {p.room || "-"})
                        </span>
                        <span className="font-bold text-blue-600">
                          🍱{" "}
                          {p.selectedMenu?.name ||
                            p.selectedMenu?.label ||
                            p.selectedMenu}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
