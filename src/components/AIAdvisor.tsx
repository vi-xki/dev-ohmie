
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const AIAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Welcome to ohmie Care. I can help troubleshoot your appliance or schedule an expert. What seems to be the issue?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && isOpen) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are an expert technical advisor for "ohmie Premium Service". 
        The customer's problem is: "${userMessage}". 
        Provide a professional, technical response with possible quick checks they can do, or suggest booking a professional service if it sounds serious. Tone: Professional, reassuring, elite.`,
        config: {
            systemInstruction: "You are an elite master technician for ohmie home services. You provide expert repair advice for high-end appliances. You never suggest DIY for dangerous electrical or complex internal repairs. Always mention that ohmie technicians are ready to help."
        }
      });

      const botResponse = response.text || "I'm analyzing the technical specifics of your query. Please bear with me.";
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "I'm currently unable to access my technical database. Please contact our 24/7 concierge for immediate support." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 left-8 z-[60]" aria-live="polite">
      {isOpen ? (
        <section 
          className="bg-white border border-neutral-200 w-[350px] sm:w-[450px] h-[600px] rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-500 relative"
          role="complementary"
          aria-label="ohmie Concierge Chat"
        >
          {/* Enhanced Close Button - More Prominent */}
          <button 
            onClick={() => setIsOpen(false)} 
            aria-label="Close chat"
            className="absolute top-5 right-5 z-30 w-10 h-10 flex items-center justify-center text-neutral-500 hover:text-white transition-all bg-neutral-100 hover:bg-[#ed155d] rounded-full focus:outline-none focus:ring-2 focus:ring-[#ed155d] shadow-sm"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <header className="shrink-0 p-8 pb-6 border-b border-neutral-100 bg-white relative">
            <div>
              <h2 className="font-bold text-xl text-neutral-900">ohmie Concierge</h2>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                <p className="text-[10px] text-neutral-400 uppercase tracking-[0.2em] font-bold">Technician Online</p>
              </div>
            </div>
          </header>

          <div 
            ref={scrollRef} 
            className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar bg-neutral-50/30"
            role="log"
            aria-relevant="additions"
          >
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[85%] px-6 py-4 rounded-3xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#ed155d] text-white' 
                    : 'bg-white border border-neutral-100 text-neutral-800'
                }`}
                >
                  <span className="sr-only">{msg.role === 'user' ? 'You:' : 'ohmie:'}</span>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start" aria-label="ohmie is typing">
                <div className="bg-white border border-neutral-100 px-6 py-4 rounded-3xl flex gap-1 items-center">
                  <div className="w-1.5 h-1.5 bg-[#ed155d] rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-[#ed155d] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-[#ed155d] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-white border-t border-neutral-100 flex gap-3 shrink-0">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Describe the issue..."
              aria-label="Message ohmie concierge"
              className="flex-1 bg-neutral-50 border border-neutral-200 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#ed155d] transition-all text-neutral-900"
            />
            <button 
              onClick={handleSend}
              disabled={isTyping}
              aria-label="Send message"
              className="w-14 h-14 bg-neutral-900 text-white rounded-2xl flex items-center justify-center hover:bg-[#ed155d] disabled:opacity-50 transition-all shadow-lg shrink-0 focus:outline-none focus:ring-2 focus:ring-[#ed155d]"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </section>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          aria-label="Open support chat"
          className="w-16 h-16 bg-[#ed155d] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-[#ed155d]/30 group focus:outline-none focus:ring-2 focus:ring-[#ed155d] focus:ring-offset-2"
        >
          <svg className="w-8 h-8 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default AIAdvisor;

