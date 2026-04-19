import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaHistory,
  FaCog,
} from "react-icons/fa";

const AvocatDashboard = () => {
  const [activeTab, setActiveTab] = useState("profil");

  const renderTab = () => {
    switch (activeTab) {
      case "profil":
        return <div>📋 Informations de l'avocat</div>;
      case "demandes":
        return <div>📩 Liste des demandes à traiter</div>;
      case "rendezvous":
        return <div>📅 Rendez-vous planifiés</div>;
      case "historique":
        return <div>🕒 Historique des consultations</div>;
      case "parametres":
        return <div>⚙️ Paramètres du compte</div>;
      default:
        return null;
    }
  };

  const menuItems = [
    { key: "profil", label: "Profil", icon: <FaUser /> },
    { key: "demandes", label: "Demandes", icon: <FaEnvelope /> },
    { key: "rendezvous", label: "Rendez-vous", icon: <FaCalendarAlt /> },
    { key: "historique", label: "Historique", icon: <FaHistory /> },
    { key: "parametres", label: "Paramètres", icon: <FaCog /> },
  ];

  return (
    <div className="mt-17 flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow p-4">
        <h2 className="text-blue-600 font-bold text-lg mb-6">AloDroit – Avocat</h2>
        {menuItems.map((item) => (
          <button
            key={item.key}
            className={`flex items-center gap-2 px-3 py-2 rounded mb-2 w-full text-left hover:bg-blue-50 ${
              activeTab === item.key ? "bg-blue-100 text-blue-600 font-bold" : ""
            }`}
            onClick={() => setActiveTab(item.key)}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-semibold mb-4">Tableau de bord avocat</h1>
        <div className="bg-white p-6 rounded shadow">{renderTab()}</div>
      </main>
    </div>
  );
};

export default AvocatDashboard;
