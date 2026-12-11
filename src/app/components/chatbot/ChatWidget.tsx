import { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle, ThumbsUp, ThumbsDown, Zap, ChevronDown, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getServiceRoute } from "../../utils/serviceRoutes";
import netgainsIcon from "@/assets/9d987fc27ed463c64428b6248cf51d1d8093bba6.png";
import { createConversationContext, getChatbotResponse } from './responseEngine';
import type { ConversationContext, Message } from './types';

interface ChatWidgetProps {
  onNavigate?: (page: string) => void;
}

export function ChatWidget({ onNavigate }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      text: "👋 Hello! I'm your NetGains AI Assistant. I can help you learn about our products, compare solutions, and answer questions about pricing and features. How can I assist you today?",
      timestamp: new Date(),
      quickActions: [
        "Compare email solutions",
        "DNSSync features",
        "View pricing",
        "Schedule demo"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [conversationContext, setConversationContext] = useState<ConversationContext>(
    createConversationContext,
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + 'px';
    }
  }, [inputValue]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    window.setTimeout(() => {
      const result = getChatbotResponse(text, conversationContext);
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        text: result.text,
        timestamp: new Date(),
        quickActions: result.quickActions,
        ctaButtons: result.ctaButtons,
      };
      setConversationContext(result.context);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 0);
  };

  const handleQuickAction = (action: string) => {
    handleSendMessage(action);
  };

  const handleCTAClick = (action: string) => {
    if (action.startsWith('product:')) {
      onNavigate?.(getServiceRoute(action.replace('product:', '')));
      return;
    }

    if (action.startsWith('contact:')) {
      onNavigate?.(`contact?service=${action.replace('contact:', '')}`);
      return;
    }

    if (action === 'contact') {
      onNavigate?.('contact');
      return;
    }

    onNavigate?.(action);
  };

  const handleFeedback = (messageId: string, feedback: 'up' | 'down') => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, feedbackGiven: feedback }
        : msg
    ));
  };

  return (
    <>
      {/* Floating Chat Button (Closed State) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            onClick={() => setIsOpen(true)}
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 w-14 h-14 md:w-16 md:h-16 bg-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center group z-50 p-2 transition-shadow duration-200"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Open chat"
          >
            <img src={netgainsIcon} alt="NetGains AI" className="w-full h-full object-contain" />
            
            {/* Tooltip - Desktop only */}
            <div className="absolute right-full mr-3 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block">
              Ask our AI Assistant
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-4 border-l-gray-900"></div>
            </div>

            {/* Online indicator */}
            <div className="absolute top-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel (Open State) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop for mobile - tapping outside closes the chat */}
            <motion.div
              className="fixed inset-0 bg-black/20 z-40 md:hidden"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
            
            {/* Mobile: Full-screen bottom sheet */}
            {/* Desktop/Tablet: Floating panel */}
            <motion.div
              className={`fixed z-50 bg-white flex flex-col overflow-hidden border border-gray-200 shadow-xl
                ${/* Mobile - full screen */ ''}
                inset-0 md:inset-auto
                ${/* Desktop - floating bottom-right */ ''}
                md:bottom-6 md:right-6 md:w-[400px] md:h-[600px] md:max-h-[70vh] md:rounded-2xl
                ${/* Tablet - centered */ ''}
                lg:w-[420px]
              `}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-[#1a73e8] to-[#1557b0] text-white px-4 py-3 md:px-5 md:py-4 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-9 h-9 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0 p-1.5">
                    <img src={netgainsIcon} alt="NetGains" className="w-full h-full object-contain" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm md:text-base truncate">NetGains AI Assistant</h3>
                    <div className="flex items-center gap-1.5 text-xs text-white/90">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span>Online</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="w-10 h-10 md:w-9 md:h-9 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors touch-manipulation"
                    aria-label={isMinimized ? "Expand chat" : "Minimize chat"}
                  >
                    <ChevronDown className={`w-5 h-5 md:w-4 md:h-4 transition-transform ${isMinimized ? 'rotate-180' : ''}`} />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="hidden md:flex w-10 h-10 md:w-9 md:h-9 hover:bg-white/20 rounded-lg items-center justify-center transition-colors touch-manipulation"
                    aria-label="Close chat"
                  >
                    <X className="w-5 h-5 md:w-4 md:h-4" />
                  </button>
                </div>
              </div>

              {/* Mobile Close Button - Below Header */}
              <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex-shrink-0">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors touch-manipulation"
                  aria-label="Close chat"
                >
                  <X className="w-5 h-5" />
                  <span>Close Chat</span>
                </button>
              </div>

              {/* Messages Area */}
              {!isMinimized && (
                <>
                  <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-4 bg-gray-50 overscroll-contain">
                    {messages.map((message) => (
                      <div key={message.id} className="space-y-2">
                        <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} gap-2`}>
                          {message.type === 'ai' && (
                            <div className="w-7 h-7 md:w-8 md:h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-sm p-1">
                              <img src={netgainsIcon} alt="AI" className="w-full h-full object-contain" />
                            </div>
                          )}
                          
                          <div className="flex flex-col max-w-[85%] md:max-w-[75%]">
                            <div
                              className={`rounded-xl px-3 py-2.5 md:px-4 md:py-3 ${
                                message.type === 'user'
                                  ? 'bg-[#1a73e8] text-white rounded-br-sm'
                                  : 'bg-white text-gray-800 rounded-bl-sm shadow-sm border border-gray-100'
                              }`}
                            >
                              <p className="text-sm md:text-base leading-relaxed whitespace-pre-line">{message.text}</p>
                            </div>

                            {/* Quick Action Chips - below AI messages */}
                            {message.type === 'ai' && message.quickActions && (
                              <div className="flex flex-wrap gap-2 mt-2">
                                {message.quickActions.map((action, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => handleQuickAction(action)}
                                    className="px-3 py-2 md:py-1.5 bg-white hover:bg-gray-50 active:bg-gray-100 text-gray-700 rounded-full text-xs md:text-sm border border-gray-200 transition-colors touch-manipulation"
                                  >
                                    {action}
                                  </button>
                                ))}
                              </div>
                            )}

                            {/* CTA Buttons - below AI messages */}
                            {message.type === 'ai' && message.ctaButtons && (
                              <div className="flex flex-wrap gap-2 mt-2">
                                {message.ctaButtons.map((cta, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => handleCTAClick(cta.action)}
                                    className="px-4 py-2.5 md:py-2 bg-[#1a73e8] hover:bg-[#1557b0] active:bg-[#1557b0] text-white rounded-lg text-xs md:text-sm transition-colors shadow-sm touch-manipulation"
                                  >
                                    {cta.label}
                                  </button>
                                ))}
                              </div>
                            )}

                            {/* Feedback buttons - below AI messages */}
                            {message.type === 'ai' && (
                              <div className="flex items-center gap-3 mt-2">
                                <span className="text-xs text-gray-500">Helpful?</span>
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={() => handleFeedback(message.id, 'up')}
                                    className={`p-2 md:p-1.5 rounded-lg transition-colors touch-manipulation flex items-center justify-center ${
                                      message.feedbackGiven === 'up'
                                        ? 'bg-green-100 text-green-600'
                                        : 'hover:bg-gray-100 active:bg-gray-200 text-gray-400'
                                    }`}
                                    aria-label="Thumbs up"
                                  >
                                    <ThumbsUp className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => handleFeedback(message.id, 'down')}
                                    className={`p-2 md:p-1.5 rounded-lg transition-colors touch-manipulation flex items-center justify-center ${
                                      message.feedbackGiven === 'down'
                                        ? 'bg-red-100 text-red-600'
                                        : 'hover:bg-gray-100 active:bg-gray-200 text-gray-400'
                                    }`}
                                    aria-label="Thumbs down"
                                  >
                                    <ThumbsDown className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>

                          {message.type === 'user' && (
                            <div className="w-7 h-7 md:w-8 md:h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                              <User className="w-4 h-4 text-gray-600" />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                      <div className="flex justify-start gap-2">
                        <div className="w-7 h-7 md:w-8 md:h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-sm p-1">
                          <img src={netgainsIcon} alt="AI" className="w-full h-full object-contain" />
                        </div>
                        <div className="bg-white rounded-xl rounded-bl-sm px-4 py-3 shadow-sm border border-gray-100">
                          <div className="flex gap-1">
                            <motion.div
                              className="w-2 h-2 bg-gray-400 rounded-full"
                              animate={{ y: [0, -6, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                            />
                            <motion.div
                              className="w-2 h-2 bg-gray-400 rounded-full"
                              animate={{ y: [0, -6, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                            />
                            <motion.div
                              className="w-2 h-2 bg-gray-400 rounded-full"
                              animate={{ y: [0, -6, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input Area - Sticky at bottom on mobile */}
                  <div className="p-3 md:p-4 bg-white border-t border-gray-200 flex-shrink-0 safe-area-inset-bottom">
                    <div className="flex items-end gap-2">
                      <div className="flex-1 relative">
                        <textarea
                          ref={inputRef}
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault();
                              handleSendMessage(inputValue);
                            }
                          }}
                          placeholder="Ask a question…"
                          rows={1}
                          className="w-full px-3 py-3 md:px-4 md:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:border-transparent resize-none text-sm md:text-base touch-manipulation"
                          disabled={isTyping}
                          style={{ maxHeight: '120px' }}
                        />
                      </div>
                      <button
                        onClick={() => handleSendMessage(inputValue)}
                        disabled={!inputValue.trim() || isTyping}
                        className="w-12 h-12 bg-[#1a73e8] hover:bg-[#1557b0] active:bg-[#1557b0] disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0 shadow-sm touch-manipulation"
                        aria-label="Send message"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                    
                    {/* AI Capabilities Indicator */}
                    <div className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-2">
                      <Sparkles className="w-3 h-3" />
                      <span className="text-center">NetGains Product & Service Assistant</span>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
