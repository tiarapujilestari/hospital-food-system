import React, { createContext, useContext, useState, useEffect } from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  // 1. Inisialisasi State Orders Utama (Admin)
  const [orders, setOrders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem("simars_orders");
      return savedOrders ? JSON.parse(savedOrders) : [];
    } catch (e) {
      console.error("Gagal membaca simars_orders:", e);
      return [];
    }
  });

  // 2. Inisialisasi State Antrean Sementara Staf Cabang (Draft)
  const [branchManifests, setBranchManifests] = useState(() => {
    try {
      const savedManifests = localStorage.getItem("simars_branch_manifests");
      return savedManifests ? JSON.parse(savedManifests) : [];
    } catch (e) {
      console.error("Gagal membaca simars_branch_manifests:", e);
      return [];
    }
  });

  // 3. Inisialisasi User Login
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("simars_user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.error("Gagal membaca simars_user:", e);
      return null;
    }
  });

  // 4. Inisialisasi Halaman Utama (Selalu paksa ke login saat dimuat ulang/lama away)
  const [currentPage, setCurrentPage] = useState("login");

  // Efek pendeteksi status 'away' / refresh berkala
  useEffect(() => {
    // 1. Saat pertama kali aplikasi dimuat di tab baru, bersihkan state halaman lama
    setCurrentPage("login");

    // 2. PENGAMAN AWAY: Jika aplikasi ditinggal/tab tidak aktif selama 15 menit,
    // otomatis tendang user kembali ke halaman login demi keamanan data medis.
    let awayTimeout;
    const resetAwayTimer = () => {
      clearTimeout(awayTimeout);
      awayTimeout = setTimeout(
        () => {
          setUser(null);
          setCurrentPage("login");
          localStorage.removeItem("simars_user");
          localStorage.setItem("simars_page", "login");
          console.log("Sesi berakhir karena pengguna tidak aktif (away).");
        },
        15 * 60 * 1000,
      ); // 15 Menit
    };

    // Rekam aktivitas pengguna
    window.addEventListener("mousemove", resetAwayTimer);
    window.addEventListener("keydown", resetAwayTimer);
    window.addEventListener("click", resetAwayTimer);

    resetAwayTimer();

    return () => {
      clearTimeout(awayTimeout);
      window.removeEventListener("mousemove", resetAwayTimer);
      window.removeEventListener("keydown", resetAwayTimer);
      window.removeEventListener("click", resetAwayTimer);
    };
  }, []);

  // 5. Inisialisasi Current Order Form Pasien
  const [currentOrder, setCurrentOrder] = useState(() => {
    try {
      const savedCurrentOrder = localStorage.getItem("simars_current_order");
      return savedCurrentOrder
        ? JSON.parse(savedCurrentOrder)
        : { branch: null, session: null, patients: [] };
    } catch (e) {
      return { branch: null, session: null, patients: [] };
    }
  });

  // 6. Inisialisasi Daftar Pilihan Menu Ahli Gizi
  const [availableMenus, setAvailableMenus] = useState(() => {
    try {
      const savedMenus = localStorage.getItem("simars_available_menus");
      if (savedMenus) return JSON.parse(savedMenus);
    } catch (e) {
      console.error("Gagal membaca simars_available_menus:", e);
    }
    return [
      "Pencok Ikan Salmon & Sayur Rebus",
      "Tim Tahu Tuna Kukus",
      "Nasi Sup Daging Sapi Bening",
      "Sup Seafood Komplit",
      "Nasi Tim Ikan Kakap",
      "Oatmeal Buah Segar (Rendah Gula)",
      "Omelet Putih Telur & Toast",
      "Ayam Bakar Fillet & Capcay",
    ];
  });

  const [activeKitchenOrder, setActiveKitchenOrder] = useState(null);

  // ======================================================================
  // SINKRONISASI KE LOCALSTORAGE
  // ======================================================================
  useEffect(() => {
    try {
      localStorage.setItem(
        "simars_available_menus",
        JSON.stringify(availableMenus),
      );
    } catch (e) {}
  }, [availableMenus]);

  useEffect(() => {
    try {
      localStorage.setItem("simars_orders", JSON.stringify(orders || []));
    } catch (e) {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "simars_branch_manifests",
        JSON.stringify(branchManifests || []),
      );
    } catch (e) {}
  }, [branchManifests]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem("simars_user", JSON.stringify(user));
      } else {
        localStorage.removeItem("simars_user");
      }
    } catch (e) {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem("simars_page", currentPage || "login");
    } catch (e) {}
  }, [currentPage]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "simars_current_order",
        JSON.stringify(
          currentOrder || { branch: null, session: null, patients: [] },
        ),
      );
    } catch (e) {}
  }, [currentOrder]);

  // ======================================================================
  // FUNGSI MANAJEMEN MENU (AHLI GIZI)
  // ======================================================================
  const addMenu = (newMenuName) => {
    if (!newMenuName || !newMenuName.trim()) return;
    const cleanName = newMenuName.trim();
    if (availableMenus.includes(cleanName)) {
      alert("Menu ini sudah ada dalam daftar!");
      return;
    }
    setAvailableMenus((prev) => [...prev, cleanName]);
  };

  const deleteMenu = (menuName) => {
    setAvailableMenus((prev) => prev.filter((m) => m !== menuName));
  };

  // ======================================================================
  // AUTH & ALUR NAVIGASI
  // ======================================================================
  const login = (username, password) => {
    if (username === "staf" && password === "staf123") {
      setUser({ role: "staf", username });
      setCurrentPage("branch-select");
      return { success: true };
    } else if (username === "admin" && password === "admin123") {
      setUser({ role: "admin", username });
      setCurrentPage("kitchen");
      return { success: true };
    }
    return { success: false, message: "Username atau Password salah!" };
  };

  const logout = () => {
    setUser(null);
    setCurrentOrder({ branch: null, session: null, patients: [] });
    setActiveKitchenOrder(null);
    setBranchManifests([]);
    setCurrentPage("login");
    try {
      localStorage.removeItem("simars_user");
      localStorage.removeItem("simars_current_order");
      localStorage.removeItem("simars_branch_manifests");
      localStorage.setItem("simars_page", "login");
    } catch (e) {}
  };

  const selectBranch = (branch) => {
    setCurrentOrder({ branch, session: null, patients: [] });
    setCurrentPage("session-select");
  };

  const selectSession = (session) => {
    setCurrentOrder((prev) => ({ ...(prev || { branch: null }), session }));
    setCurrentPage("dashboard");
  };

  const startNewOrder = () => {
    setCurrentPage("patient-form");
  };

  const savePatients = (patientsData) => {
    setCurrentOrder((prev) => ({
      ...(prev || { branch: null, session: null }),
      patients: patientsData || [],
    }));
    setCurrentPage("menu");
  };

  // PROSES SAVE MENU KE MANIFEST LOKAL (DRAFT) SECARA REAL-TIME
  const saveMenus = (finalPatientsWithMenu) => {
    const activeBranch = currentOrder?.branch || "Umum";
    const activeSession = currentOrder?.session || "Umum";

    const waktuSekarang = new Date();
    const formattedDate = waktuSekarang.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    const formattedTime = waktuSekarang.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const waktuKirim = `${formattedDate} | ${formattedTime} WIB`;

    const newBatch = {
      id: Date.now(),
      branch: activeBranch,
      session: activeSession,
      patients: Array.isArray(finalPatientsWithMenu)
        ? finalPatientsWithMenu
        : [],
      createdAt: waktuKirim,
    };

    setBranchManifests((prevManifests) => {
      const safeManifests = Array.isArray(prevManifests) ? prevManifests : [];
      return [newBatch, ...safeManifests];
    });

    setCurrentOrder({
      branch: activeBranch,
      session: activeSession,
      patients: [],
    });

    setCurrentPage("dashboard");
  };

  // TOMBOL DONE: MENDORONG MASSAL DRAFT MANIFEST KE DAPUR UTAMA
  const submitAllOrdersToKitchen = () => {
    if (!branchManifests || branchManifests.length === 0) return false;

    setOrders((prevOrders) => {
      const safeOrders = Array.isArray(prevOrders) ? prevOrders : [];
      return [...branchManifests, ...safeOrders];
    });

    setBranchManifests([]);
    try {
      localStorage.removeItem("simars_branch_manifests");
    } catch (e) {}
    return true;
  };

  const deleteOrder = (orderId) => {
    if (!orders || !Array.isArray(orders)) return;
    setOrders((prevOrders) =>
      prevOrders.filter((order) => order.id !== orderId),
    );
  };

  return (
    <OrderContext.Provider
      value={{
        user,
        orders: orders || [],
        currentPage,
        currentOrder,
        activeKitchenOrder,
        availableMenus,
        branchManifests: branchManifests || [],
        addMenu,
        deleteMenu,
        login,
        logout,
        selectBranch,
        selectSession,
        startNewOrder,
        savePatients,
        saveMenus,
        submitAllOrdersToKitchen,
        setCurrentPage,
        deleteOrder,
        setActiveKitchenOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  return useContext(OrderContext);
}
