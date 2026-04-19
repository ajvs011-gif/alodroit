import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Configuration API
const API_CONFIG = {
  BASE_URL: '',
  ENDPOINTS: {
    CHAT: '/juriste-virtuel/chat/',
  }
};

const JuristeVirtuelChat = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Bonjour ! Je suis votre assistant juridique virtuel, spécialisé en droit africain. Je peux vous aider avec des questions sur le droit civil, pénal, du travail, immobilier, de la famille et bien plus encore. Comment puis-je vous aider aujourd'hui ?",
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
  
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setIsTyping(true);
    setSuggestions([]);

    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CHAT}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputMessage,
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
      
      // Simulation de réponse pour la démo
      setTimeout(() => {
        const mockResponse = generateMockResponse(inputMessage);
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

  // Fonction de simulation pour la démo (à retirer en production)
  const generateMockResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('licenciement') || lowerQuery.includes('travail')) {
      return {
        text: "En cas de licenciement abusif, vous avez plusieurs droits protégés par le Code du Travail :\n\n1. **Indemnité de licenciement** : Calculée selon votre ancienneté (minimum 25% du salaire mensuel par année)\n\n2. **Préavis** : Durée variable selon l'ancienneté (1 à 3 mois)\n\n3. **Recours aux Prud'hommes** : Vous pouvez contester le licenciement dans un délai de 2 mois\n\n4. **Dommages-intérêts** : En cas de licenciement sans motif réel et sérieux\n\nJe vous recommande de consulter un avocat spécialisé pour analyser votre situation spécifique.",
        references: ["Code du Travail - Articles L1234-1 à L1234-9", "Jurisprudence Cour de Cassation Sociale"],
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
        text: "Pour résoudre un conflit foncier, voici les étapes recommandées :\n\n**1. Médiation amiable**\n- Tentez d'abord une résolution à l'amiable\n- Faites appel à un médiateur ou aux autorités locales\n\n**2. Constitution du dossier**\n- Titres de propriété\n- Plans cadastraux\n- Témoignages\n- Photos et relevés\n\n**3. Recours administratif**\n- Saisir le service des domaines\n- Demande de bornage officiel\n\n**4. Action judiciaire**\n- Tribunal de Grande Instance\n- Action en revendication ou en bornage\n\n**5. Exécution**\n- Application de la décision de justice\n- Enregistrement aux domaines",
        references: ["Code Civil - Articles 544 à 577", "Loi foncière nationale"],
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
        text: "La procédure de divorce à l'amiable comprend :\n\n**Conditions**\n- Accord mutuel des deux époux\n- Convention réglant tous les effets du divorce\n\n**Étapes**\n1. Consultation d'avocats (obligatoire pour chaque époux)\n2. Rédaction de la convention\n3. Dépôt chez le notaire\n4. Délai de réflexion (15 jours minimum)\n5. Signature définitive\n6. Enregistrement à l'état civil\n\n**Durée moyenne** : 1 à 3 mois\n\n**Coûts** : Variables selon les avocats et notaires\n\nCette procédure est plus rapide et moins coûteuse qu'un divorce contentieux.",
        references: ["Code Civil - Articles 229 et suivants", "Loi sur le divorce"],
        confidence: 0.93,
        suggestions: [
          "Quels sont les effets du divorce sur les enfants ?",
          "Comment est partagée la garde des enfants ?",
          "Quel est le coût moyen d'un divorce à l'amiable ?"
        ]
      };
    }

    return {
      text: "Je comprends votre question. Pour vous donner une réponse juridique précise et adaptée à votre situation, pourriez-vous me fournir plus de détails ?\n\nVoici quelques informations qui m'aideraient :\n- Le domaine juridique concerné (travail, famille, immobilier, etc.)\n- Les circonstances principales de votre situation\n- Votre pays/région pour appliquer la bonne législation\n\nJe suis ici pour vous aider avec des conseils juridiques basés sur le droit africain.",
      references: [],
      confidence: 0.75,
      suggestions: [
        "Droit du travail",
        "Droit immobilier",
        "Droit de la famille",
        "Droit pénal"
      ]
    };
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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 50 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                ⚖️
              </motion.div>
              <div>
                <h2 className="text-2xl font-bold">Juriste Virtuel IA</h2>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <p className="text-sm text-white/90">En ligne - Réponses instantanées</p>
                </div>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
          <AnimatePresence>
            {messages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start gap-3 max-w-3xl ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  {/* Avatar */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-br from-gray-400 to-gray-600'
                        : 'bg-gradient-to-br from-blue-500 to-purple-600'
                    }`}
                  >
                    {message.sender === 'user' ? '👤' : '🤖'}
                  </motion.div>

                  {/* Message Bubble */}
                  <div className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'}`}>
                    <motion.div
                      className={`px-6 py-4 rounded-2xl shadow-lg ${
                        message.sender === 'user'
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                          : 'bg-white text-gray-800'
                      }`}
                      whileHover={{ scale: 1.02 }}
                    >
                      <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
                      
                      {/* Confidence Score */}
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

                      {/* Legal References */}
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

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-3"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-xl">
                🤖
              </div>
              <div className="bg-white px-6 py-4 rounded-2xl shadow-lg">
                <div className="flex space-x-2">
                  <motion.div
                    className="w-2 h-2 bg-gray-400 rounded-full"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                  />
                  <motion.div
                    className="w-2 h-2 bg-gray-400 rounded-full"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 0.6, delay: 0.1, repeat: Infinity }}
                  />
                  <motion.div
                    className="w-2 h-2 bg-gray-400 rounded-full"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 0.6, delay: 0.2, repeat: Infinity }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggestions */}
        {suggestions.length > 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-6 py-3 bg-white border-t border-gray-200"
          >
            <p className="text-xs text-gray-500 mb-2">💡 Suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 text-sm rounded-full transition-colors border border-blue-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {suggestion}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Input Area */}
        <div className="p-6 bg-white border-t border-gray-200">
          <div className="flex gap-4 items-end">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Posez votre question juridique..."
                className="w-full px-6 py-4 border-2 border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all"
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
              className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl flex items-center justify-center hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
              whileHover={{ scale: 1.05 }}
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
            💡 L'IA juridique peut faire des erreurs. Vérifiez les informations importantes avec un avocat.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Composant Section Juriste Virtuel avec ouverture du chat
const JuristeVirtuelSection = () => {
  const [showChat, setShowChat] = useState(false);

  return (
    <>
      <section className="relative py-20 overflow-hidden bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <motion.div 
              className="flex-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Votre conseiller juridique,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  disponible
                </span>{' '}
                à tout moment
              </h2>
              
              <p className="text-xl text-gray-600 mb-8">
                Posez vos questions juridiques et obtenez des{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500 font-bold">
                  réponses instantanées
                </span>
              </p>

              <motion.button
                onClick={() => setShowChat(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Discuter avec l'IA</span>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </motion.button>
            </motion.div>

            <motion.div
              className="flex-1"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img src="juristVirtuel.jpeg" alt="Juriste Virtuel" className="w-full rounded-3xl shadow-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showChat && <JuristeVirtuelChat onClose={() => setShowChat(false)} />}
      </AnimatePresence>
    </>
  );
};

export default JuristeVirtuelSection;