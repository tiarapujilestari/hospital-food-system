import React, { useState } from "react";
import { useOrder } from "../context/OrderContext";
import toast from "react-hot-toast";

export default function Login() {
  const { login } = useOrder();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      return toast.error("Username dan password wajib diisi!");
    }
    const result = login(username, password);
    if (result.success) {
      toast.success("Login Berhasil!");
    } else {
      toast.error(result.message || "Login Gagal!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-800">🏥 SiMaRS</h2>
          <p className="text-sm text-gray-500 mt-1">
            Sistem Manajemen Makan Rumah Sakit Jaringan
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan username (staf / admin)"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan password"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-md"
          >
            Masuk ke Sistem
          </button>
        </form>
        <div className="bg-blue-50 p-3 rounded-xl text-xs text-blue-700 space-y-1">
          <p>
            🔑 <b>Akun Staf Cabang:</b> staf / staf123
          </p>
          <p>
            👨‍🍳 <b>Akun Dapur Pusat:</b> admin / admin123
          </p>
        </div>
      </div>
    </div>
  );
}
