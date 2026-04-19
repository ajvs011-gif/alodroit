import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Configuration API
const API_CONFIG = {
  BASE_URL: '',
  ENDPOINTS: {
    CHAT: '/juriste-virtuel/chat/',
    HISTORY: '/juriste-virtuel/history/',
    CLEAR: '/juriste-virtuel/clear/'
  }
};

// Animated Background Component
const AnimatedBackground = () => {
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    size: Math.random() * 8 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 30 + 20,
    delay: Math.random() * 5,
  }));




  return (

    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10   ">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100" />
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            background: `radial-gradient(circle, ${
              Math.random() > 0.5 ? 'rgba(59, 130, 246, 0.15)' : 'rgba(168, 85, 247, 0.15)'
            }, transparent)`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, Math.random() * 40 - 20, 0],
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Enhanced Sidebar Component
const Sidebar = ({ conversations, activeConversation, onNewChat, onSelectConversation, onClearHistory }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <motion.aside
      initial={{ x: -300, opacity: 0 }}
      animate={{ 
        x: 0, 
        opacity: 1,
        width: isCollapsed ? '80px' : '320px' 
      }}
      transition={{ type: "spring", stiffness: 100 }}
      className="bg-white/95 backdrop-blur-xl border-r border-gray-200/50 h-full flex flex-col shadow-2xl relative z-10"
    >
      {/* Header with Logo */}
      <div className="p-6 border-b border-gray-200/50">
        <div className="flex items-center justify-between mb-6">
          {!isCollapsed && (
            <motion.div 
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                ⚖️
              </motion.div>
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AloDroit
                </h2>
                <p className="text-xs text-gray-500 font-medium">Assistant Juridique IA</p>
              </div>
            </motion.div>
          )}
          
          <motion.button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl transition-all group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.svg 
              className="w-5 h-5 text-gray-600 group-hover:text-blue-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={{ rotate: isCollapsed ? 180 : 0 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </motion.svg>
          </motion.button>
        </div>

        {!isCollapsed && (
          <motion.button
            onClick={onNewChat}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-xl shadow-lg transition-all relative overflow-hidden group"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="relative z-10">Nouvelle conversation</span>
          </motion.button>
        )}
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        {!isCollapsed ? (
          <>
            <div className="flex items-center justify-between px-3 mb-3">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Historique</p>
              {conversations.length > 0 && (
                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full font-semibold">
                  {conversations.length}
                </span>
              )}
            </div>
            
            {conversations.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 px-4"
              >
                <div className="text-5xl mb-4 opacity-30">💬</div>
                <p className="text-sm text-gray-400 font-medium">Aucune conversation</p>
                <p className="text-xs text-gray-300 mt-1">Commencez une nouvelle discussion</p>
              </motion.div>
            ) : (
              <AnimatePresence>
                {conversations.map((conv, index) => (
                  <motion.button
                    key={conv.id}
                    onClick={() => onSelectConversation(conv)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-all group ${
                      activeConversation?.id === conv.id
                        ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 shadow-md'
                        : 'hover:bg-gray-50 border-2 border-transparent'
                    }`}
                    whileHover={{ x: 5, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        activeConversation?.id === conv.id
                          ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                          : 'bg-gray-100 text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-600'
                      } transition-all`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold truncate ${
                          activeConversation?.id === conv.id ? 'text-blue-900' : 'text-gray-900'
                        }`}>
                          {conv.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">{conv.date}</p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            )}
          </>
        ) : (
          <div className="space-y-3">
            {conversations.slice(0, 5).map((conv, index) => (
              <motion.button
                key={conv.id}
                onClick={() => onSelectConversation(conv)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`w-full p-3 rounded-xl transition-all ${
                  activeConversation?.id === conv.id 
                    ? 'bg-gradient-to-br from-blue-100 to-purple-100 shadow-lg' 
                    : 'hover:bg-gray-100'
                }`}
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-6 h-6 text-gray-600 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      {!isCollapsed && (
        <motion.div 
          className="p-4 border-t border-gray-200/50 space-y-3 bg-gradient-to-t from-gray-50/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <motion.button
            onClick={onClearHistory}
            className="w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-all flex items-center justify-center gap-2 border border-red-200/50 hover:border-red-300 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className="w-4 h-4 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span className="font-medium">Effacer l'historique</span>
          </motion.button>
          
          <div className="text-center">
            <p className="text-xs text-gray-400 font-medium">Propulsé par</p>
            <p className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AloDroit IA
            </p>
          </div>
        </motion.div>
      )}
    </motion.aside>
  );
};

// Main Chat Page Component
const AgentIA = () => {

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Bonjour ! 👋 Je suis votre assistant juridique virtuel AloDroit, spécialisé en droit africain. Je peux vous aider avec des questions sur :\n\n• Droit civil et commercial\n• Droit pénal\n• Droit du travail\n• Droit immobilier\n• Droit de la famille\n• Et bien plus encore !\n\nComment puis-je vous aider aujourd'hui ?",
      sender: 'bot',
      timestamp: new Date(),
      references: []
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([
    "Quels sont mes droits en cas de licenciement abusif ?",
    "Comment résoudre un conflit foncier ?",
    "Quelle est la procédure de divorce à l'amiable ?",
    "Quels documents pour créer une entreprise ?"
  ]);
  const [conversations, setConversations] = useState([
    { id: 1, title: "Licenciement abusif", date: "Aujourd'hui, 14:30" },
    { id: 2, title: "Conflit foncier", date: "Hier, 10:15" },
    { id: 3, title: "Divorce à l'amiable", date: "Il y a 2 jours" },
  ]);
  const [activeConversation, setActiveConversation] = useState(null);
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateMockResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('licenciement') || lowerQuery.includes('travail')) {
      return {
        text: "En cas de licenciement abusif, vous avez plusieurs droits protégés par le Code du Travail :\n\n**1. Indemnité de licenciement** 💰\nCalculée selon votre ancienneté (minimum 25% du salaire mensuel par année)\n\n**2. Préavis** ⏰\nDurée variable selon l'ancienneté (1 à 3 mois)\n\n**3. Recours aux Prud'hommes** ⚖️\nVous pouvez contester le licenciement dans un délai de 2 mois\n\n**4. Dommages-intérêts** 📋\nEn cas de licenciement sans motif réel et sérieux\n\nJe vous recommande vivement de consulter un avocat spécialisé en droit du travail pour analyser votre situation spécifique et maximiser vos chances.",
        references: ["Code du Travail - Articles L1234-1 à L1234-9", "Jurisprudence Cour de Cassation Sociale 2023"],
        confidence: 0.95,
        suggestions: [
          "Quel est le délai pour contester un licenciement ?",
          "Comment calculer mon indemnité de licenciement ?",
          "Qu'est-ce qu'un motif réel et sérieux ?"
        ]
      };
    }
    
    if (lowerQuery.includes('foncier') || lowerQuery.includes('terrain') || lowerQuery.includes('propriété')) {
      return {
        text: "Pour résoudre un conflit foncier, voici la procédure recommandée :\n\n**1. Médiation amiable** 🤝\n• Tentez d'abord une résolution à l'amiable\n• Faites appel à un médiateur ou aux autorités locales\n• Moins coûteux et plus rapide\n\n**2. Constitution du dossier** 📁\n• Titres de propriété originaux\n• Plans cadastraux actualisés\n• Témoignages écrits et signés\n• Photos et relevés topographiques\n\n**3. Recours administratif** 🏛️\n• Saisir le service des domaines\n• Demande de bornage officiel\n• Inscription au registre foncier\n\n**4. Action judiciaire** ⚖️\n• Tribunal de Grande Instance compétent\n• Action en revendication ou en bornage\n• Présence d'un avocat obligatoire\n\n**5. Exécution** ✅\n• Application de la décision de justice\n• Enregistrement définitif aux domaines\n• Bornage physique du terrain",
        references: ["Code Civil - Articles 544 à 577", "Loi foncière nationale 2013", "Décret d'application N°2015-789"],
        confidence: 0.92,
        suggestions: [
          "Quels documents pour prouver la propriété d'un terrain ?",
          "Combien coûte une procédure de bornage ?",
          "Quel tribunal saisir pour un conflit foncier ?"
        ]
      };
    }

    if (lowerQuery.includes('divorce')) {
      return {
        text: "La procédure de divorce à l'amiable (divorce par consentement mutuel) :\n\n**Conditions préalables** ✅\n• Accord mutuel des deux époux sur le principe ET les effets du divorce\n• Convention réglant TOUS les effets du divorce\n• Pas d'enfant mineur ou enfants majeurs\n\n**Étapes de la procédure** 📋\n\n1. **Consultation d'avocats** (obligatoire)\n   • Chaque époux doit avoir son propre avocat\n   • Première consultation pour établir la convention\n\n2. **Rédaction de la convention**\n   • Partage des biens\n   • Garde des enfants\n   • Pension alimentaire\n   • Prestation compensatoire\n\n3. **Dépôt chez le notaire**\n   • La convention est déposée et enregistrée\n\n4. **Délai de réflexion**\n   • 15 jours minimum après réception du projet\n\n5. **Signature définitive**\n   • En présence des avocats\n\n6. **Enregistrement à l'état civil**\n   • Le divorce devient effectif\n\n**Durée moyenne** : 1 à 3 mois ⏱️\n**Coûts** : Variables selon les avocats et notaires (2000-5000€) 💰\n\nCette procédure est plus rapide et moins coûteuse qu'un divorce contentieux.",
        references: ["Code Civil - Articles 229 et suivants", "Loi sur le divorce par consentement mutuel 2016"],
        confidence: 0.93,
        suggestions: [
          "Quels sont les effets du divorce sur les enfants ?",
          "Comment est partagée la garde des enfants ?",
          "Quel est le coût moyen d'un divorce à l'amiable ?"
        ]
      };
    }

    return {
      text: "Je comprends votre question. Pour vous donner une réponse juridique précise et personnalisée, pourriez-vous me fournir quelques détails supplémentaires ?\n\n**Informations utiles** 📝:\n• Le domaine juridique concerné (travail, famille, immobilier, commercial, etc.)\n• Les circonstances principales de votre situation\n• Votre pays/région pour appliquer la législation appropriée\n• La date des faits si pertinent\n\nJe suis ici pour vous aider avec des conseils juridiques basés sur le droit africain et vous orienter vers les bonnes démarches. N'hésitez pas à me poser toutes vos questions ! 💼⚖️",
      references: [],
      confidence: 0.75,
      suggestions: [
        "Droit du travail",
        "Droit immobilier",
        "Droit de la famille",
        "Droit commercial"
      ]
    };
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputMessage;
    setInputMessage('');
    setIsLoading(true);
    setIsTyping(true);
    setSuggestions([]);

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CHAT}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: currentInput,
          conversation_history: messages.slice(-5).map(m => ({
            role: m.sender === 'user' ? 'user' : 'assistant',
            content: m.text
          }))
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setTimeout(() => {
          const botMessage = {
            id: Date.now() + 1,
            text: data.response || data.message || "Je traite votre demande...",
            sender: 'bot',
            timestamp: new Date(),
            references: data.references || [],
            confidence: data.confidence || null
          };

          setMessages(prev => [...prev, botMessage]);
          
          if (data.suggestions && data.suggestions.length > 0) {
            setSuggestions(data.suggestions);
          }
          
          setIsTyping(false);
          setIsLoading(false);
        }, 1500);
      } else {
        throw new Error(data.error || 'Erreur de réponse');
      }

    } catch (error) {
      console.error('Chat error:', error);
      
      setTimeout(() => {
        const mockResponse = generateMockResponse(currentInput);
        const botMessage = {
          id: Date.now() + 1,
          text: mockResponse.text,
          sender: 'bot',
          timestamp: new Date(),
          references: mockResponse.references,
          confidence: mockResponse.confidence
        };

        setMessages(prev => [...prev, botMessage]);
        setSuggestions(mockResponse.suggestions);
        setIsTyping(false);
        setIsLoading(false);
      }, 1500);
    }
  };

  const handleNewChat = () => {
    setMessages([
      {
        id: Date.now(),
        text: "Nouvelle conversation démarrée. Comment puis-je vous aider aujourd'hui ?",
        sender: 'bot',
        timestamp: new Date(),
        references: []
      }
    ]);
    setActiveConversation(null);
    setSuggestions([
      "Quels sont mes droits en cas de licenciement abusif ?",
      "Comment résoudre un conflit foncier ?",
      "Quelle est la procédure de divorce à l'amiable ?",
      "Quels documents pour créer une entreprise ?"
    ]);
  };

  const handleSelectConversation = (conv) => {
    setActiveConversation(conv);
    setMessages([
      {
        id: Date.now(),
        text: `Conversation "${conv.title}" chargée. Continuons notre discussion !`,
        sender: 'bot',
        timestamp: new Date(),
        references: []
      }
    ]);
  };

  const handleClearHistory = () => {
    if (window.confirm('Êtes-vous sûr de vouloir effacer tout l\'historique des conversations ?')) {
      setConversations([]);
      handleNewChat();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex h-screen overflow-hidden relative mt-20 ">
      <AnimatedBackground />

      <Sidebar
        conversations={conversations}
        activeConversation={activeConversation}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
        onClearHistory={handleClearHistory}
      />

      <div className="flex-1 flex flex-col relative">
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/90 backdrop-blur-xl border-b border-gray-200/50 p-6 shadow-sm z-10"
        >
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl shadow-xl"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                🤖
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Juriste Virtuel IA</h1>
                <div className="flex items-center gap-2 mt-1">
                  <motion.div 
                    className="w-2.5 h-2.5 bg-green-500 rounded-full"
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <p className="text-sm text-gray-600 font-medium">En ligne • Réponses instantanées</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <motion.button
                className="p-3 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-blue-50 hover:to-purple-50 rounded-xl text-sm font-medium text-gray-700 transition-all shadow-sm border border-gray-200"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </motion.button>
            </div>
          </div>
        </motion.header>

        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="max-w-4xl mx-auto space-y-6">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start gap-3 max-w-3xl ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-lg ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-br from-gray-400 to-gray-600'
                          : 'bg-gradient-to-br from-blue-500 to-purple-600'
                      }`}
                    >
                      {message.sender === 'user' ? '👤' : '🤖'}
                    </motion.div>

                    <div className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'}`}>
                      <motion.div
                        className={`px-6 py-4 rounded-2xl shadow-lg ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                            : 'bg-white text-gray-800'
                        }`}
                        whileHover={{ scale: 1.01 }}
                      >
                        <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
                        
                        {message.confidence && (
                          <div className="mt-3 pt-3 border-t border-gray-200 flex items-center gap-2">
                            <span className="text-xs text-gray-500">Fiabilité:</span>
                            <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-xs">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${message.confidence * 100}%` }}
                                className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full"
                              />
                            </div>
                            <span className="text-xs font-semibold text-gray-700">
                              {Math.round(message.confidence * 100)}%
                            </span>
                          </div>
                        )}

                        {message.references && message.references.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-gray-200">
                            <p className="text-xs font-semibold text-gray-500 mb-2">📚 Références légales:</p>
                            <ul className="space-y-1">
                              {message.references.map((ref, idx) => (
                                <li key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                                  <span className="text-blue-500">•</span>
                                  <span>{ref}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </motion.div>

                      <span className="text-xs text-gray-400 mt-2 px-2">
                        {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg">
                  🤖
                </div>
                <div className="bg-white px-6 py-4 rounded-2xl shadow-lg">
                  <div className="flex space-x-2">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 0.6, delay: i * 0.1, repeat: Infinity }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {suggestions.length > 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-6 py-3 bg-white/70 backdrop-blur-sm border-t border-gray-200/50"
          >
            <div className="max-w-4xl mx-auto">
              <p className="text-xs text-gray-500 mb-2 font-semibold">💡 Suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, idx) => (
                  <motion.button
                    key={idx}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="px-4 py-2 bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 text-blue-700 text-sm rounded-full transition-all border border-blue-200 shadow-sm"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <div className="p-6 bg-white/90 backdrop-blur-xl border-t border-gray-200/50">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-4 items-end">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Posez votre question juridique..."
                  className="w-full px-6 py-4 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all shadow-sm"
                  rows="2"
                  disabled={isLoading}
                />
                <div className="absolute bottom-3 right-3 text-xs text-gray-400">
                  Entrée pour envoyer
                </div>
              </div>
              
              <motion.button
                onClick={sendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl flex items-center justify-center hover:shadow-xl shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                {isLoading ? (
                  <motion.svg
                    className="w-6 h-6"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </motion.svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                )}
              </motion.button>
            </div>
            
            <p className="text-xs text-gray-400 mt-3 text-center">
              💡 L'IA juridique peut faire des erreurs. Vérifiez les informations importantes avec un avocat professionnel.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(243, 244, 246, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #a855f7);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #9333ea);
        }
      `}</style>
    </div>
  );
};

export default AgentIA;