'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, FileText, Sparkles, StopCircle } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AIAssistantProps {
  currentPageText?: string;
  currentPageNumber?: number;
  bookTitle?: string;
}

export default function AIAssistant({ currentPageText, currentPageNumber, bookTitle }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [typingText, setTypingText] = useState('');
  const [contextAdded, setContextAdded] = useState(false);
  const [shouldStopTyping, setShouldStopTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typingText]);

  // Format markdown text to HTML
  const formatText = (text: string) => {
    return text
      .split('\n')
      .map((line, i) => {
        // Headers
        if (line.startsWith('### ')) {
          return <h3 key={i} className="font-bold text-lg mt-3 mb-2">{line.replace('### ', '')}</h3>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={i} className="font-bold text-xl mt-4 mb-2">{line.replace('## ', '')}</h2>;
        }
        if (line.startsWith('# ')) {
          return <h1 key={i} className="font-bold text-2xl mt-4 mb-3">{line.replace('# ', '')}</h1>;
        }
        
        // Bullet points
        if (line.startsWith('- ') || line.startsWith('* ')) {
          return (
            <div key={i} className="flex gap-2 mb-1">
              <span className="text-primary">•</span>
              <span>{formatInlineMarkdown(line.substring(2))}</span>
            </div>
          );
        }
        
        // Numbered lists
        if (/^\d+\.\s/.test(line)) {
          const match = line.match(/^(\d+)\.\s(.+)$/);
          if (match) {
            return (
              <div key={i} className="flex gap-2 mb-1">
                <span className="text-primary font-bold">{match[1]}.</span>
                <span>{formatInlineMarkdown(match[2])}</span>
              </div>
            );
          }
        }
        
        // Regular paragraph
        if (line.trim()) {
          return <p key={i} className="mb-2">{formatInlineMarkdown(line)}</p>;
        }
        
        return <br key={i} />;
      });
  };

  // Format inline markdown (bold, italic)
  const formatInlineMarkdown = (text: string) => {
    const parts = [];
    let currentText = text;
    let key = 0;
    
    // Process bold (**text**)
    const boldRegex = /\*\*(.+?)\*\*/g;
    let lastIndex = 0;
    let match;
    
    while ((match = boldRegex.exec(currentText)) !== null) {
      if (match.index > lastIndex) {
        parts.push(<span key={key++}>{currentText.substring(lastIndex, match.index)}</span>);
      }
      parts.push(<strong key={key++} className="font-bold text-foreground">{match[1]}</strong>);
      lastIndex = match.index + match[0].length;
    }
    
    if (lastIndex < currentText.length) {
      const remaining = currentText.substring(lastIndex);
      // Process italic (*text*)
      const italicParts = remaining.split(/\*(.+?)\*/g);
      italicParts.forEach((part, i) => {
        if (i % 2 === 0) {
          parts.push(<span key={key++}>{part}</span>);
        } else {
          parts.push(<em key={key++} className="italic">{part}</em>);
        }
      });
    }
    
    return parts.length > 0 ? parts : text;
  };

  // Typing effect for AI responses
  const typeMessage = async (text: string) => {
    setIsTyping(true);
    setTypingText('');
    setShouldStopTyping(false);
    
    for (let i = 0; i <= text.length; i++) {
      if (shouldStopTyping) {
        setIsTyping(false);
        setMessages(prev => [...prev, { role: 'assistant', content: text }]);
        setTypingText('');
        return;
      }
      setTypingText(text.substring(0, i));
      await new Promise(resolve => setTimeout(resolve, 15)); // 15ms per character
    }
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'assistant', content: text }]);
    setTypingText('');
  };

  // Stop typing/generation
  const handleStop = () => {
    setShouldStopTyping(true);
    setIsLoading(false);
    setIsTyping(false);
  };

  // Add current page context
  const addPageContext = () => {
    if (currentPageText) {
      const contextMessage = `📄 Page ${currentPageNumber} Content:\n${currentPageText.substring(0, 1000)}${currentPageText.length > 1000 ? '...' : ''}`;
      setMessages(prev => [...prev, { 
        role: 'user', 
        content: contextMessage
      }]);
      setContextAdded(true);
      
      // Auto-ask to analyze
      setTimeout(() => {
        handleSendWithContext('Please analyze this content and provide key insights.');
      }, 100);
    }
  };

  // Send message with context
  const handleSendWithContext = async (message: string) => {
    setMessages(prev => [...prev, { role: 'user', content: message }]);
    setIsLoading(true);

    try {
      const contextPrompt = contextAdded 
        ? `Based on the page content I shared, ${message}`
        : message;

      const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=AIzaSyB4HuxgBD8i1QUIdHHBa07CfqAuZgddJTw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are a helpful AI assistant for project management standards. You are helping with ${bookTitle || 'a document'}.\n\nIMPORTANT: Keep your response concise and well-formatted. Use markdown formatting:\n- Use **bold** for important terms\n- Use *italic* for emphasis\n- Use ## for section headers\n- Use - for bullet points\n- Keep answers brief (3-5 sentences or short bullet points)\n\n${contextPrompt}`
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 500,
          }
        })
      });

      const data = await response.json();
      const aiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';
      
      setIsLoading(false);
      await typeMessage(aiResponse);
      setContextAdded(false);
    } catch (error) {
      console.error('AI Error:', error);
      setIsLoading(false);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, there was an error processing your request.' 
      }]);
      setContextAdded(false);
    }
  };

  // Send regular message to AI
  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    await handleSendWithContext(userMessage);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full shadow-2xl flex items-center justify-center text-primary-foreground z-50 hover:shadow-3xl transition-shadow"
          >
            <Sparkles className="w-7 h-7" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-96 h-[600px] bg-card rounded-2xl shadow-2xl border-2 border-border flex flex-col z-50"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-4 rounded-t-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6" />
                <div>
                  <h3 className="font-bold text-lg">AI Assistant</h3>
                  <p className="text-xs text-primary-foreground/80">Ask me anything!</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-primary-foreground/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-background"
            >
              {messages.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 text-primary" />
                  <p className="font-medium">Start a conversation!</p>
                  <p className="text-sm mt-2">Ask me anything about {bookTitle || 'this document'}</p>
                </div>
              )}

              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-card border border-border text-foreground'
                    }`}
                  >
                    <div className="text-sm leading-relaxed">
                      {msg.role === 'assistant' ? formatText(msg.content) : <p className="whitespace-pre-wrap">{msg.content}</p>}
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing Effect */}
              {isTyping && typingText && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="max-w-[85%] rounded-2xl px-4 py-3 bg-card border border-border text-foreground">
                    <div className="text-sm leading-relaxed">
                      {formatText(typingText)}
                      <span className="animate-pulse ml-1">▊</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Loading Dots */}
              {isLoading && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-card border border-border rounded-2xl px-6 py-4">
                    <div className="flex gap-2">
                      <motion.div
                        className="w-2 h-2 bg-primary rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-primary rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-primary rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-border bg-card rounded-b-2xl">
              {/* Add Page Content Button */}
              {currentPageText && (
                <div className="mb-3 space-y-2">
                  <button
                    onClick={addPageContext}
                    disabled={isLoading}
                    className="w-full px-4 py-3 bg-gradient-to-r from-primary/10 to-accent/10 hover:from-primary/20 hover:to-accent/20 text-foreground rounded-xl transition-all flex items-center justify-between gap-3 font-medium border-2 border-primary/30 disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary-foreground" />
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-bold">Analyze Current Page</p>
                        <p className="text-xs text-muted-foreground">Page {currentPageNumber}</p>
                      </div>
                    </div>
                    <Sparkles className="w-5 h-5 text-primary" />
                  </button>
                  {contextAdded && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1 justify-center"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Context added - AI is analyzing...
                    </motion.div>
                  )}
                </div>
              )}

              <div className="flex flex-col gap-2">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your question here..."
                  disabled={isLoading || isTyping}
                  className="w-full px-4 py-3 bg-background border-2 border-border rounded-xl text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary focus:border-primary resize-none min-h-[70px] max-h-[150px] disabled:opacity-50"
                  rows={3}
                />
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    {isLoading || isTyping ? (
                      <span className="text-primary font-medium">AI is responding...</span>
                    ) : (
                      <>Press <kbd className="px-2 py-1 bg-secondary rounded text-foreground font-mono">Enter</kbd> to send</>
                    )}
                  </p>
                  {(isLoading || isTyping) ? (
                    <button
                      onClick={handleStop}
                      className="px-6 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-all flex items-center gap-2 font-medium"
                    >
                      <StopCircle className="w-4 h-4" />
                      Stop
                    </button>
                  ) : (
                    <button
                      onClick={handleSend}
                      disabled={!input.trim()}
                      className="px-6 py-2.5 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
                    >
                      <Send className="w-4 h-4" />
                      Send
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

