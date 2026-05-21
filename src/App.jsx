import React from "react";
import { OrderProvider, useOrder } from "./context/OrderContext";
import { Toaster } from "react-hot-toast";

import Login from "./components/Login";
import BranchSelect from "./components/BranchSelect";
import SessionSelect from "./components/SessionSelect";
import Dashboard from "./components/Dashboard";
import PatientForm from "./components/PatientForm";
import MenuSelection from "./components/MenuSelection";
import OrderSummary from "./components/OrderSummary";
import KitchenDashboard from "./components/KitchenDashboard";
import KitchenDetail from "./components/KitchenDetail";
import ManageMenu from "./components/ManageMenu";
import KitchenSummary from "./components/KitchenSummary";

function MainAppContent() {
  const { currentPage } = useOrder();

  // Pengendali Alur/Rute Aplikasi Secara Dinamis (Back-to-Back Flow)
  switch (currentPage) {
    case "login":
      return <Login />;
    case "branch-select":
      return <BranchSelect />;
    case "session-select":
      return <SessionSelect />;
    case "dashboard":
      return <Dashboard />;
    case "patient-form":
      return <PatientForm />;
    case "menu":
      return <MenuSelection />;
    case "summary":
      return <OrderSummary />;
    case "kitchen":
      return <KitchenDashboard />;
    case "kitchen-detail":
      return <KitchenDetail />;
    case "manage-menu":
      return <ManageMenu />;
    case "kitchen-summary":
      return <KitchenSummary />;
    default:
      return <Login />;
  }
}

export default function App() {
  return (
    <OrderProvider>
      <div className="min-h-screen bg-gray-50 py-10 px-4 font-sans">
        <Toaster position="top-right" />
        <MainAppContent />
      </div>
    </OrderProvider>
  );
}
