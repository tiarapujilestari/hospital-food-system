import React, { useState, useEffect } from "react";
import { useOrder } from "../context/OrderContext";
import toast from "react-hot-toast";

export default function MenuSelection() {
  // 1. PERUBAHAN UTAMA: Ambil availableMenus dan setCurrentPage dari Context
  const { currentOrder, saveMenus, setCurrentPage, availableMenus } =
    useOrder();

  // Inisialisasi state pendaftaran pasien dengan fallback array kosong yang aman
  const [patients, setPatients] = useState(() => {
    if (currentOrder && Array.isArray(currentOrder.patients)) {
      return currentOrder.patients;
    }
    return [];
  });

  // Sinkronisasi otomatis saat currentOrder dari Context terisi sempurna
  useEffect(() => {
    if (currentOrder && Array.isArray(currentOrder.patients)) {
      setPatients(currentOrder.patients);
    }
  }, [currentOrder]);

  const handleSelectMenu = (patientId, menuName) => {
    setPatients(
      patients.map((p) =>
        p.id === patientId ? { ...p, selectedMenu: menuName } : p,
      ),
    );
  };

  const handleSubmit = () => {
    if (patients.length === 0) {
      return toast.error(
        "Data pasien tidak ditemukan. Silakan isi form pasien kembali.",
      );
    }

    for (let p of patients) {
      if (!p.selectedMenu) {
        return toast.error(
          `Pasien ${p.name || "Tanpa Nama"} belum memilih menu makanan!`,
        );
      }
    }

    // 🌟 PENAMBAHAN REAL-TIME TIMESTAMP DI SINI
    const waktuSekarang = new Date();
    const opsiTanggal = { year: "numeric", month: "2-digit", day: "2-digit" };
    const opsiWaktu = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    };

    const formattedDate = waktuSekarang.toLocaleDateString(
      "id-ID",
      opsiTanggal,
    );
    const formattedTime = waktuSekarang.toLocaleTimeString("id-ID", opsiWaktu);

    // Satukan menjadi string teks yang rapi (Contoh: 21/05/2026 | 15:05:23)
    const waktuKirim = `${formattedDate} | ${formattedTime} WIB`;

    // Ambil data order lama, selipkan data pasien terbaru dan tanda waktu kirimnya
    if (currentOrder) {
      currentOrder.patients = patients;
      currentOrder.createdAt = waktuKirim; // <-- Disimpan ke database lokal
    }

    saveMenus(patients);
  };

  // Fungsi helper super aman penahan bocor data Objek
  const renderSafeText = (data) => {
    if (!data) return "";
    if (typeof data === "object") {
      return data.name || data.label || "";
    }
    return String(data);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            🍽️ Pilih Menu Makanan Pasien
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Cabang:{" "}
            <span className="font-semibold text-blue-600">
              {renderSafeText(currentOrder?.branch)}
            </span>{" "}
            | Sesi:{" "}
            <span className="font-semibold text-orange-600">
              {renderSafeText(currentOrder?.session)}
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCurrentPage("patient-form")}
          className="text-sm font-semibold text-gray-500 hover:text-gray-700"
        >
          ⬅️ Kembali ke Form
        </button>
      </div>

      <div className="space-y-6">
        {patients.length === 0 ? (
          <p className="text-center py-10 text-gray-400 text-sm bg-gray-50 rounded-xl border border-dashed">
            Memuat data pasien... Jika tidak muncul, silakan klik kembali ke
            form pasien.
          </p>
        ) : (
          patients.map((patient) => (
            <div
              key={patient.id}
              className="p-4 border rounded-xl bg-gray-50/50 space-y-3"
            >
              <div className="flex justify-between items-center border-b pb-2">
                <div>
                  <span className="font-bold text-gray-800 text-lg">
                    {patient.name || "Tanpa Nama"}
                  </span>
                  <span className="text-xs text-gray-500 ml-2">
                    (Kamar: {patient.room || "-"})
                  </span>
                </div>
                <span className="px-2.5 py-1 bg-orange-100 text-orange-800 rounded-md text-xs font-bold">
                  ⚠️ Diet: {renderSafeText(patient.restriction) || "Tidak Ada"}
                </span>
              </div>

              {/* 2. PERUBAHAN UTAMA: Melakukan perulangan menu berdasarkan input Admin di Context */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {availableMenus && availableMenus.length > 0 ? (
                  availableMenus.map((menuName, index) => {
                    // Karena data dari admin berupa string murni, perbandingan select menu diubah ke String
                    const isSelected = patient.selectedMenu === menuName;

                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleSelectMenu(patient.id, menuName)}
                        className={`p-4 border-2 rounded-xl text-left transition ${
                          isSelected
                            ? "border-blue-600 bg-blue-50/70 shadow-sm"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <div className="font-bold text-gray-800">
                          🍱 {menuName}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          Siklus Menu Aktif
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="col-span-1 md:col-span-3 text-sm text-red-500 font-bold bg-red-50 p-4 rounded-xl border border-red-100 text-center">
                    🛑 Belum ada siklus menu aktif yang diatur oleh Admin Dapur!
                    Staf tidak dapat mengirim pesanan.
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={!availableMenus || availableMenus.length === 0}
        className="w-full mt-6 bg-blue-600 disabled:bg-gray-300 text-white font-bold py-3 px-4 rounded-xl shadow hover:bg-blue-700 transition text-center text-sm uppercase tracking-wider"
      >
        Lanjut ke Ringkasan Pesanan ➡️
      </button>
    </div>
  );
}
