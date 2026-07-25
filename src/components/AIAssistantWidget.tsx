import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, ArrowRight, CheckCircle2 } from 'lucide-react';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  options?: string[];
  timestamp: string;
}

export const AIAssistantWidget: React.FC<{ onBookDemo: () => void }> = ({ onBookDemo }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Hello! I'm **ThinkinAI**, your digital platform assistant. How can I help you transform your business today?",
      options: [
        "What is Hyperlocal Marketplace?",
        "Explore White-Label SaaS",
        "Book a Live Demo",
        "Which solutions fit my industry?"
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input.trim();
    if (!query) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let replyText = "";
      let newOptions: string[] | undefined = undefined;

      const lower = query.toLowerCase();

      if (lower.includes("hyperlocal") || lower.includes("marketplace")) {
        replyText = "Our **Hyperlocal Marketplace Platform** connects local consumers with neighborhood vendors, barber shops, laundries, and healthcare providers in real-time with automated dispatch, live tracking, and seamless payments.";
        newOptions = ["See Marketplace Pricing", "White Label Mobile Apps", "Book a Demo"];
      } else if (lower.includes("white label") || lower.includes("saas")) {
        replyText = "ThinkinIT offers complete **White-Label Business Solutions**. You get custom branded iOS & Android apps, admin control panels, multi-tenant database support, and automated customer notifications ready in days.";
        newOptions = ["Supported Industries", "System Architecture", "Book a Demo"];
      } else if (lower.includes("demo") || lower.includes("book")) {
        replyText = "Great decision! You can schedule a personalized 1-on-1 walkthrough with our platform architects right now.";
        onBookDemo();
      } else if (lower.includes("industry") || lower.includes("barber") || lower.includes("gym") || lower.includes("laundry")) {
        replyText = "We power over 10+ vertical industries including Barber Shops, Laundries, Gyms, Healthcare, Rentals, Education, and Hospitality with custom booking engines, POS, and CRM tools.";
        newOptions = ["Explore All Solutions", "Book a Demo"];
      } else {
        replyText = "ThinkinIT Technologies builds enterprise SaaS products, AI-powered business software, and hyperlocal multi-vendor portals. Would you like to schedule a quick interactive demo?";
        newOptions = ["Book a Demo", "View Product Roadmap", "Contact Platform Team"];
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: replyText,
        options: newOptions,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative group flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-white rounded-full shadow-glow-primary hover:scale-105 transition-all duration-300 active:scale-95"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-accent"></span>
          </span>
          <Sparkles className="w-5 h-5 animate-pulse" />
          <span className="font-heading font-semibold text-sm hidden sm:inline">Ask ThinkinAI</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[520px] bg-brand-card/95 backdrop-blur-xl border border-brand-border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="px-5 py-4 bg-gradient-to-r from-brand-dark to-brand-card border-b border-brand-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-accent p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-brand-dark rounded-[10px] flex items-center justify-center">
                  <Bot className="w-5 h-5 text-brand-accent" />
                </div>
              </div>
              <div>
                <h4 className="font-heading font-bold text-sm text-white flex items-center gap-2">
                  ThinkinAI Assistant
                  <span className="w-2 h-2 rounded-full bg-brand-accent"></span>
                </h4>
                <p className="text-[11px] text-slate-400">Powered by ThinkinIT Intelligence</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-start gap-2 max-w-[85%]">
                  {msg.sender === 'ai' && (
                    <div className="w-6 h-6 rounded-md bg-brand-primary/20 text-brand-primary flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`p-3.5 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-brand-primary to-brand-secondary text-white rounded-br-none'
                        : 'bg-brand-dark/80 border border-brand-border text-slate-200 rounded-bl-none'
                    }`}
                  >
                    <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                    <span className="text-[10px] opacity-60 mt-1 block text-right">
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-6 h-6 rounded-md bg-brand-accent/20 text-brand-accent flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                {/* Option Chips */}
                {msg.options && msg.options.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3 ml-8">
                    {msg.options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(option)}
                        className="text-xs px-3 py-1.5 bg-brand-primary/10 hover:bg-brand-primary/20 text-brand-primary border border-brand-primary/30 rounded-full transition-all flex items-center gap-1 group"
                      >
                        <span>{option}</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs ml-8">
                <div className="w-2 h-2 rounded-full bg-brand-primary animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-brand-secondary animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 rounded-full bg-brand-accent animate-bounce [animation-delay:0.4s]"></div>
                <span className="ml-1">ThinkinAI is typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input */}
          <div className="p-3 bg-brand-dark border-t border-brand-border">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask about SaaS products, pricing, demo..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-4 py-2.5 bg-brand-card border border-brand-border rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-primary"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2.5 bg-gradient-to-r from-brand-primary to-brand-secondary text-white rounded-xl disabled:opacity-50 hover:scale-105 active:scale-95 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
