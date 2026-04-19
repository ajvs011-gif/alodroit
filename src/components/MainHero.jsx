// src/components/MainHero.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaCheckCircle, FaGavel, FaUserTie } from "react-icons/fa";
// import alodroitImage from "../assets/alodroitImage.png"; // ✅ import correct

export default function MainHero() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      {/* === GRID PRINCIPALE === */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* --- Colonne gauche : texte --- */}
        <div>
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight"
          >
            Votre avocat{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-orange-500">
              à portée de clic
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-6 text-gray-600 max-w-[420px] text-lg"
          >
            Obtenez des réponses juridiques claires, trouvez un avocat disponible
            et générez des documents officiels en quelques minutes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              to="/avocats"
              className="inline-block bg-orange-600 text-white px-6 py-3 rounded-lg shadow hover:scale-105 transition-transform duration-300"
            >
              Trouver un avocat
            </Link>

            <Link
              to="/demandes"
              className="inline-block text-lg font-semibold px-6 py-3 rounded-lg 
                         bg-gradient-to-r from-blue-500 via-purple-500 to-orange-400 
                         text-white shadow-md hover:shadow-lg hover:scale-105 
                         transition-all duration-300"
            >
              Déposer une demande
            </Link>
          </motion.div>

          {/* --- Statistiques --- */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex gap-8 text-lg text-gray-700"
          >
            <div>
              <strong className="text-black">+500</strong> utilisateurs
            </div>
            <div>
              <strong className="text-black">+120</strong> avocats
            </div>
            <div>
              <strong className="text-black">100%</strong> sécurisé
            </div>
          </motion.div>
        </div>

        {/* --- Colonne droite : image ou 3D --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src='alodroitImage.jpeg'
            alt="Illustration juridique"
            className="w-72 md:w-96 "
          />
        </motion.div>
      </div>

      {/* === SECTION SERVICES === */}
      <section className="mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[
          {
            title: " Juriste Virtuel",
            desc: "Votre conseiller juridique, disponible à tout moment Posez vos questions, explorez vos droits et recevez des réponses claires et fiables grâce à notre juriste virtuel, conçu pour vous accompagner avec rigueur et simplicité.",
            icon: <FaCheckCircle className="text-orange-400 text-4xl mb-4" />,
          },
          {
            title: " Bibliothèque et Jurisprudence",
            desc: "Accédez à une collection structurée d’ouvrages, de fiches pratiques et de ressources pédagogiques pour approfondir vos connaissances juridiques à votre rythme.) Texte pour la jurisprudence (L’intelligence du droit en action Consultez les décisions de justice les plus marquantes, analysez les tendances jurisprudentielles et renforcez vos argumentaires avec des cas concrets et actualisés.)",
            icon: <FaGavel className="text-orange-400 text-4xl mb-4" />,
          },
          {
            title: "Actes Juridiques ",
            desc: "Les actes juridiques sont constitués principalement des contrats. Exemples d'autres actes juridiques : conventions, délégations de pouvoir, testament....",
            icon: <FaUserTie className="text-orange-400 text-4xl mb-4" />,
          },
        ].map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="bg-white rounded-xl p-10 border-2 border-amber-200 shadow hover:shadow-lg transition-all duration-300"
          >
            {s.icon}
            <h3 className="font-semibold text-xl text-black">{s.title}</h3>
            <p className="text-gray-600 mt-2">{s.desc}</p>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
