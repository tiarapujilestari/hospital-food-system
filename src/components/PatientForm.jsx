import React, { useState } from "react";
import { useOrder } from "../context/OrderContext";

export default function PatientForm() {
  const { currentOrder, savePatients, setCurrentPage } = useOrder();

  // 1. DAFTAR PILIHAN PANTANGAN DIET MEDIS MASAL
  const restrictionOptions = [
    { id: "no-beef", name: "Tanpa Daging Sapi" },
    { id: "no-chicken", name: "Tanpa Daging Ayam" },
    { id: "no-seafood", name: "Tanpa Seafood" },
    { id: "low-salt", name: "Rendah Garam (Diet Jantung)" },
    { id: "low-sugar", name: "Rendah Gula (Diabetes)" },
    { id: "blended", name: "Makanan Lunak / Bubur" },
  ];

  const insuranceOptions = ["BPJS", "Asuransi Swasta", "Umum / Mandiri"];

  // Inisialisasi data pasien awal dengan array restriction kosong []
  const [patients, setPatients] = useState(() => {
    if (currentOrder?.patients && currentOrder.patients.length > 0) {
      return currentOrder.patients.map((p) => ({
        ...p,
        restriction: Array.isArray(p.restriction)
          ? p.restriction
          : p.restriction
            ? [p.restriction]
            : [],
      }));
    }
    return [
      {
        id: Date.now(),
        name: "",
        room: "",
        restriction: [],
        insurance: "BPJS",
      },
    ];
  });

  // State bantuan untuk membuka/menutup panel dropdown checkbox per baris pasien
  const [openDropdownId, setOpenDropdownId] = useState(null);

  const handleInputChange = (index, field, value) => {
    const updated = [...patients];
    updated[index][field] = value;
    setPatients(updated);
  };

  // 2. LOGIKA MULTI-SELECT: Menambah atau menghapus pantangan saat dicentang
  const handleCheckboxChange = (patientIndex, restrictionName) => {
    const updated = [...patients];
    const currentRestrictions = updated[patientIndex].restriction || [];

    if (currentRestrictions.includes(restrictionName)) {
      // Jika sudah ada, hapus dari list
      updated[patientIndex].restriction = currentRestrictions.filter(
        (item) => item !== restrictionName,
      );
    } else {
      // Jika belum ada, masukkan ke dalam list array
      updated[patientIndex].restriction = [
        ...currentRestrictions,
        restrictionName,
      ];
    }
    setPatients(updated);
  };

  const addPatientRow = () => {
    setPatients([
      ...patients,
      {
        id: Date.now(),
        name: "",
        room: "",
        restriction: [],
        insurance: "BPJS",
      },
    ]);
  };

  const removePatientRow = (index) => {
    if (patients.length === 1) return;
    setPatients(patients.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validasi dasar nama wajib diisi
    if (patients.some((p) => !p.name.trim())) {
      alert("Harap isi nama lengkap seluruh pasien terlebih dahulu!");
      return;
    }
    savePatients(patients);
  };

  const renderSafeText = (data) => {
    if (!data) return "";
    if (typeof data === "object") return data.name || data.label || "";
    return String(data);
  };

  return (
    <div className="max-w-4xl mx-auto my-6 p-6 bg-white rounded-2xl shadow-md border border-gray-100">
      {/* HEADER FORM */}
      <div className="flex justify-between items-center border-b pb-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            📝 Registrasi Pasien & Diet Medis
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Cabang:{" "}
            <span className="text-blue-600 font-bold">
              {renderSafeText(currentOrder?.branch)}
            </span>{" "}
            | Sesi:{" "}
            <span className="text-orange-600 font-bold">
              {renderSafeText(currentOrder?.session)}
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCurrentPage("branch-select")}
          className="text-xs font-bold text-gray-400 hover:text-gray-600 flex items-center gap-1 border px-3 py-1.5 rounded-xl bg-gray-50"
        >
          ⬅ Batal
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {patients.map((patient, index) => (
          <div
            key={patient.id || index}
            className="p-5 border border-slate-200 rounded-2xl bg-slate-50/50 space-y-4 relative group"
          >
            {/* BADGE PASIEN */}
            <div className="flex justify-between items-center">
              <span className="bg-blue-600 text-white text-xs font-black px-3 py-1 rounded-md">
                Pasien #{index + 1}
              </span>
              {patients.length > 1 && (
                <button
                  type="button"
                  onClick={() => removePatientRow(index)}
                  className="text-xs text-red-500 font-bold hover:underline opacity-0 group-hover:opacity-100 transition"
                >
                  ✕ Hapus Baris Pasien
                </button>
              )}
            </div>

            {/* INPUT GRID BOX */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black text-slate-700 uppercase tracking-wider block mb-1">
                  Nama Lengkap Pasien
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={patient.name || ""}
                  onChange={(e) =>
                    handleInputChange(index, "name", e.target.value)
                  }
                  className="w-full border border-gray-300 p-2.5 rounded-xl text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-black text-slate-700 uppercase tracking-wider block mb-1">
                  Nomor Kamar/Bangsal
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Melati 402"
                  value={patient.room || ""}
                  onChange={(e) =>
                    handleInputChange(index, "room", e.target.value)
                  }
                  className="w-full border border-gray-300 p-2.5 rounded-xl text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium"
                />
              </div>

              {/* 3. FITUR KUNCI: DROPDOWN CHECKBOX MULTI-PILIH */}
              <div className="relative">
                <label className="text-xs font-black text-slate-700 uppercase tracking-wider block mb-1">
                  Pantangan Diet Medis (Bisa Multi-Pilih)
                </label>

                {/* Tombol pemicu dropdown */}
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdownId(
                      openDropdownId === patient.id ? null : patient.id,
                    )
                  }
                  className="w-full border border-gray-300 p-2.5 rounded-xl text-sm bg-white text-left focus:ring-2 focus:ring-blue-500 flex justify-between items-center font-semibold text-slate-800 shadow-2xs"
                >
                  <span className="truncate">
                    {patient.restriction && patient.restriction.length > 0
                      ? patient.restriction.join(", ")
                      : "✅ Tidak Ada Pantangan Medis (Normal)"}
                  </span>
                  <span className="text-gray-400 text-xs">
                    {openDropdownId === patient.id ? "▲" : "▼"}
                  </span>
                </button>

                {/* Box list checkbox mengambang */}
                {openDropdownId === patient.id && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setOpenDropdownId(null)}
                    />
                    <div className="absolute left-0 right-0 mt-1.5 bg-white border border-gray-200 rounded-xl shadow-lg max-h-56 overflow-y-auto p-2 z-20 space-y-1 animate-fadeIn">
                      <div className="p-1.5 text-[10px] uppercase tracking-wider font-bold text-gray-400 bg-gray-50 rounded-md">
                        Pilih satu atau beberapa pantangan diet:
                      </div>
                      {restrictionOptions.map((option) => {
                        const isChecked =
                          patient.restriction?.includes(option.name) || false;
                        return (
                          <label
                            key={option.id}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold cursor-pointer select-none transition ${
                              isChecked
                                ? "bg-blue-50 text-blue-700"
                                : "hover:bg-slate-50 text-slate-700"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() =>
                                handleCheckboxChange(index, option.name)
                              }
                              className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                            />
                            <span>{option.name}</span>
                          </label>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              <div>
                <label className="text-xs font-black text-slate-700 uppercase tracking-wider block mb-1">
                  Jenis Penjamin / Asuransi
                </label>
                <select
                  value={patient.insurance || "BPJS"}
                  onChange={(e) =>
                    handleInputChange(index, "insurance", e.target.value)
                  }
                  className="w-full border border-gray-300 p-2.5 rounded-xl text-sm bg-white font-semibold text-slate-800"
                >
                  {insuranceOptions.map((opt, oIdx) => (
                    <option key={oIdx} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}

        {/* TOMBOL AKSI BAWAH */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={addPatientRow}
            className="flex-1 border-2 border-dashed border-blue-400 hover:border-blue-600 text-blue-600 font-bold py-3 px-4 rounded-xl text-sm transition bg-white"
          >
            ➕ Tambah Baris Pasien
          </button>

          <button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-black py-3 px-4 rounded-xl text-sm shadow-md transition flex items-center justify-center gap-2"
          >
            Lanjut Pilih Menu Makan ➔
          </button>
        </div>
      </form>
    </div>
  );
}
