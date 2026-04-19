// import { useState } from "react";
// import { login } from "../auth/Auth";
// import { useNavigate } from "react-router-dom";

// export default function LoginModal({ onClose }) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     console.log("📤 Tentative de connexion avec :", { email, password });

//     try {
//       const res = await fetch("http://192.168.1.113:8000/api/auth/login/", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       console.log("✅ Réponse de l'API :", data);

//       if (res.ok) {
//         console.log("🔐 Token Refresh :", data.refresh);
//         console.log("👤 Données utilisateur :", data.user);

//         // Sauvegarde du token dans localStorage
//         localStorage.setItem("token", data.refresh);
//         login(data.refresh); // Optionnel si tu utilises une fonction globale

//         onClose(); // Ferme la modale
//         navigate("/dashboard"); // Redirige vers le dashboard
//       } else {
//         console.warn("⚠ Erreur de connexion :", data.detail || data.message);
//         alert("Erreur de connexion : " + (data.detail || data.message));
//       }
//     } catch (error) {
//       console.error("❌ Erreur réseau :", error);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 bg-gradient-to-b from-[#0D0B28] to-[#2B2762]">
//       <div className="bg-white p-6 rounded-md w-full max-w-sm">
//         <h2 className="text-xl font-bold mb-4">Connexion</h2>
//         <form onSubmit={handleSubmit}>
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full border p-2 mb-3 rounded"
//           />
//           <input
//             type="password"
//             placeholder="Mot de passe"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full border p-2 mb-3 rounded"
//           />
//           <button
//             type="submit"
//             className="bg-blue-600 text-white w-full p-2 rounded"
//           >
//             Se connecter
//           </button>
//           <button
//             type="button"
//             onClick={onClose}
//             className="text-red-500 mt-2 w-full"
//           >
//             Annuler
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }
