import React, { useState } from "react";
import {
  FaUser,
  FaHistory,
  FaEnvelope,
  FaUserTie,
  FaRobot,
  FaCog,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const DashboardPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profil");

  // Données utilisateur simulées depuis le localStorage
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const userName = user.name || "Utilisateur";
  const userEmail = user.email || "aucun email";
  const profession = user.profession || "inconnu";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const renderContent = () => {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.4 }}
        >
          {activeTab === "profil" && (
            <div className="bg-gray-50 p-6">
              <h1 className="text-3xl mb-6 font-bold">Bienvenue sur votre dashboard</h1>
              👋 Bienvenue {userName} !
              <p className="text-gray-600 mb-4">Voici vos informations :</p>
              <ul className="list-disc ml-5 mb-4">
                <li><strong>Nom :</strong> {userName}</li>
                <li><strong>Email :</strong> {userEmail}</li>
                <li><strong>Profession :</strong> {profession}</li>
              </ul>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Déconnexion
              </button>
            </div>
          )}

          {activeTab === "historique" && (
            <div>
              <h2 className="text-xl font-bold mb-2">📜 Historique</h2>
              <ul className="list-disc ml-5">
                <li>Question sur le droit foncier</li>
                <li>Consultation de la Loi sur le travail</li>
              </ul>
            </div>
          )}

          {activeTab === "demandes" && (
            <div>
              <h2 className="text-xl font-bold mb-2">📩 Vos demandes</h2>
              <p>Aucune demande en cours.</p>
            </div>
          )}

          {activeTab === "avocats" && (
            <div>
              <h2 className="text-xl font-bold mb-2">👨‍⚖️ Avocats disponibles</h2>
              <ul className="list-disc ml-5">
                <li>Me Koffi - Droit du travail</li>
                <li>Me Yao - Droit de la famille</li>
              </ul>
            </div>
          )}

          {activeTab === "ia" && (
            <div>
              <h2 className="text-xl font-bold mb-2">🤖 Agent IA</h2>
              <p>Posez vos questions juridiques à l’agent IA.</p>
            </div>
          )}

          {activeTab === "parametres" && (
            <div>
              <h2 className="text-xl font-bold mb-2">⚙️ Paramètres</h2>
              <p>Modifier le mot de passe, préférences, etc.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="  mt-5 min-h-screen  flex bg-gray-100 text-gray-800">
      {/* SIDEBAR */}
      <nav className="w-64 bg-white shadow-md flex flex-col space-y-4 py-6 px-4 font-medium text-gray-700">
        <h2 className="text-xl font-bold  ">AloDroit</h2>
        <SidebarButton label="Profil" icon={<FaUser />} activeTab={activeTab} setActiveTab={setActiveTab} id="profil" />
        <SidebarButton label="Historique" icon={<FaHistory />} activeTab={activeTab} setActiveTab={setActiveTab} id="historique" />
        <SidebarButton label="Demandes" icon={<FaEnvelope />} activeTab={activeTab} setActiveTab={setActiveTab} id="demandes" />
        <SidebarButton label="Avocats" icon={<FaUserTie />} activeTab={activeTab} setActiveTab={setActiveTab} id="avocats" />
        <SidebarButton label="IA" icon={<FaRobot />} activeTab={activeTab} setActiveTab={setActiveTab} id="ia" />
        <SidebarButton label="Paramètres" icon={<FaCog />} activeTab={activeTab} setActiveTab={setActiveTab} id="parametres" />
      </nav>

      {/* CONTENU PRINCIPAL */}
      <div className="flex-1 flex flex-col">
        <header className=" text-white p-6">
          <h1 className="text-2xl font-bold">Bienvenue, {userName} !</h1>
        </header>

        <main className="p-6">
          <div className="bg-white p-6 rounded-lg shadow">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

// ✅ Composant réutilisable pour les boutons du menu
const SidebarButton = ({ id, label, icon, activeTab, setActiveTab }) => (
  <button
    className={`flex items-center gap-2 px-2 py-2 rounded hover:bg-gray-100 ${
      activeTab === id ? "text-blue-600 font-bold bg-gray-100" : ""
    }`}
    onClick={() => setActiveTab(id)}
  >
    {icon} {label}
  </button>
);

export default DashboardPage;
