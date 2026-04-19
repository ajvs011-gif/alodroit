// src/components/Header.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 🔥 Détection du scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 🔗 Liens du menu
  const links = [
      { name: "Accueil", path: "/" },
    { name: "Avocats", path: "/avocats" },
    { name: "ServicesJuridique", path: "/ServicesJuridique" },
    { name: "Demandes", path: "/demandes" },
    { name: "IA Juridique", path: "/ia" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className={`fixed top-0 w-full z-50 border-b transition-all duration-500 ${
        scrolled
          ? "bg-gradient-to-r from-blue-600/60 via-blue-500/60 to-orange-400/60 backdrop-blur-lg shadow-md border-transparent"
          : "bg-orange-100/80 backdrop-blur-none border-blue-100 pb-5"
      }`}
    >
      <nav className="max-w-[1300px] mx-auto px-6 py-3 flex justify-between items-center">
        
        {/* ⚖️ Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-3 cursor-pointer"
        >
          <div className="text-3xl">⚖️</div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-orange-400">
            
           <Link
            to="/"
          >
           AlloDroit
          </Link>
          </h1>
        </motion.div>

        {/* 🧭 Liens Desktop */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map(({ name, path }) => (
            <motion.div
              key={name}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Link
                to={path}
                className={`font-medium transition-colors ${
                  scrolled
                    ? "text-white hover:text-orange-200"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                {name}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* 🔐 Bouton Connexion */}

        <motion.button
     
          className={`px-6 py-2 rounded-full font-semibold shadow-lg transition-all ${
            scrolled
              ? "bg-white/80 backdrop-blur-md text-blue-600 hover:bg-white/90"
              : "bg-gradient-to-r from-blue-500 to-orange-400 text-white"
          }`}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
            <Link
            to="/login"
          >
            Connexion
          </Link>

        </motion.button>

        {/* 🍔 Menu Mobile */}
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <span
              className={`bg-gray-600 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'
              }`}
            ></span>
            <span
              className={`bg-gray-600 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            ></span>
            <span
              className={`bg-gray-600 block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'
              }`}
            ></span>
          </div>
        </button>
      </nav>

      {/* 📱 Menu Mobile déroulant */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 py-4 border-t border-gray-200 bg-orange-50/90 backdrop-blur-md shadow-md"
          >
            {links.map(({ name, path }) => (
              <Link
                key={name}
                to={path}
                className="block py-2 text-gray-700 hover:text-blue-600 text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                {name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
