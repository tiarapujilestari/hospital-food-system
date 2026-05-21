// src/context/OrderContext.js
import React, { createContext, useState, useContext } from "react";

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState("dashboard"); // dashboard, branch, session, patient, menu, summary, kitchen
  const [allOrders, setAllOrders] = useState([]); // Menyimpan semua order yang sukses dikirim

  // State untuk form order yang sedang aktif dibuat
  const [currentOrder, setCurrentOrder] = useState({
    branch: null,
    session: null,
    patients: [],
  });

  const startNewOrder = () => {
    setCurrentOrder({ branch: null, session: null, patients: [] });
    setCurrentPage("branch");
  };

  const selectBranch = (branch) => {
    setCurrentOrder((prev) => ({ ...prev, branch }));
    setCurrentPage("session");
  };

  const selectSession = (session) => {
    setCurrentOrder((prev) => ({ ...prev, session }));
    setCurrentPage("patient");
  };

  const savePatients = (patientsData) => {
    setCurrentOrder((prev) => ({ ...prev, patients: patientsData }));
    setCurrentPage("menu");
  };

  const saveMenus = (updatedPatients) => {
    setCurrentOrder((prev) => ({ ...prev, patients: updatedPatients }));
    setCurrentPage("summary");
  };

  const submitOrderToKitchen = () => {
    const newOrder = {
      id: `ORD-${Date.now()}`,
      branch: currentOrder.branch,
      session: currentOrder.session,
      patients: currentOrder.patients,
      status: "Draft",
      createdAt: new Date().toLocaleTimeString(),
    };
    setAllOrders((prev) => [newOrder, ...prev]);
    setCurrentPage("dashboard");
  };

  const updateOrderStatus = (orderId, nextStatus) => {
    setAllOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order,
      ),
    );
  };

  return (
    <OrderContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        currentOrder,
        allOrders,
        startNewOrder,
        selectBranch,
        selectSession,
        savePatients,
        saveMenus,
        submitOrderToKitchen,
        updateOrderStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => useContext(OrderContext);
