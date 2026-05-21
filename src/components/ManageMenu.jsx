import React, { useState } from "react";
import { useOrder } from "../context/OrderContext";
import toast from "react-hot-toast";

export default function ManageMenu() {
  const { availableMenus, addMenu, deleteMenu, setCurrentPage } = useOrder();
  const [inputMenu, setInputMenu] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!inputMenu.trim()) {
      return toast.error("Nama makanan tidak boleh kosong!");
    }

    addMenu(inputMenu);
    toast.success(`Menu "${inputMenu}" berhasil ditambahkan ke database!`);
    setInputMenu(""); // Bersihkan kotak input setelah sukses
  };

  return (
    <div className="max-w-6xl mx-auto my-6 p-6 bg-gray-50 rounded-2xl min-h-screen space-y-6">
      {/* ATAS: BAR NAVIGASI & PENJELASAN */}
      <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <button
            onClick={() => setCurrentPage("kitchen")}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 transition flex items-center gap-1 mb-1"
          >
            ⬅ Kembali ke Dashboard Dapur
          </button>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            📋 Ruang Kendali Menu Ahli Gizi
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Kelola variasi hidangan bulanan di sini. Perubahan akan langsung
            disinkronkan ke tablet akun Staf di ruangan.
          </p>
        </div>
      </div>

      {/* TENGAH: GRID LAYOUT FORM & LIST */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* KIRI: FORM ENTRI MAKANAN BARU */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs h-fit space-y-4">
          <div className="border-b pb-2">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <span>➕</span> Tambah Menu Baru
            </h3>
          </div>

          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="text-xs font-black text-slate-600 uppercase tracking-wider block mb-1">
                Nama Hidangan / Paket Makanan
              </label>
              <textarea
                rows="3"
                placeholder="Contoh: Nasi Tim Tuna + Sup Sayur Bening (Rendah Garam)"
                value={inputMenu}
                onChange={(e) => setInputMenu(e.target.value)}
                className="w-full border border-gray-300 p-3 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-hidden font-medium bg-gray-50/50"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs py-3 px-4 rounded-xl transition uppercase tracking-wider shadow-xs"
            >
              Simpan ke Database Pilihan Staf
            </button>
          </form>
        </div>

        {/* KANAN: DAFTAR SIKLUS MENU YANG SEDANG AKTIF */}
        <div className="md:col-span-2 bg-white p-5 rounded-2xl border border-gray-200 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b pb-3">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <span>🍱</span> Daftar Menu Siklus Aktif
            </h3>
            <span className="bg-blue-100 text-blue-700 font-black text-xs px-3 py-1 rounded-full border border-blue-200">
              {availableMenus ? availableMenus.length : 0} Menu Terdaftar
            </span>
          </div>

          {/* LIST CONTAINER DENGAN FOOTER SCROLL */}
          <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto pr-2 space-y-1">
            {availableMenus && availableMenus.length > 0 ? (
              availableMenus.map((menu, idx) => (
                <div
                  key={idx}
                  className="py-3.5 flex justify-between items-center group hover:bg-slate-50/70 px-3 rounded-xl transition border border-transparent hover:border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-slate-400 bg-slate-100 w-6 h-6 rounded-md flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="font-bold text-slate-800 text-sm tracking-tight">
                      🍱 {menu}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          `Hapus hidangan "${menu}" dari daftar menu aktif? Staf tidak akan bisa memilih menu ini lagi.`,
                        )
                      ) {
                        deleteMenu(menu);
                        toast.success("Menu berhasil dihapus!");
                      }
                    }}
                    className="text-xs text-red-500 font-black hover:bg-red-50 px-3 py-1.5 rounded-lg border border-transparent hover:border-red-200 transition shrink-0 uppercase tracking-wider"
                  >
                    Hapus
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-16 text-gray-400 text-sm border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
                <span className="text-4xl block mb-2">🍽️</span>
                Belum ada menu makanan terdaftar.
                <br />
                Silakan isi form di sebelah kiri untuk menentukan menu pertama
                dari Ahli Gizi.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
