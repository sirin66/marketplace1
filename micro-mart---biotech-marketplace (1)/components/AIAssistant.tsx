
import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, BookOpen, FlaskConical, Dna, Cpu, Beaker, Info } from 'lucide-react';
import { getSmartRecommendations } from '../services/geminiService';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProductPreviewCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="mt-2 p-2 bg-white/5 border border-white/10 rounded-xl flex gap-3 hover:border-cyan-500/30 transition-all cursor-default group">
    <div className="w-12 h-12 rounded-lg overflow-hidden bg-black/40 flex-shrink-0">
      <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="text-[9px] font-black text-white truncate uppercase tracking-widest">{product.name}</h4>
      <div className="flex items-center justify-between mt-0.5">
        <span className="text-[9px] font-black text-cyan-400">${product.price}</span>
        <span className="text-[7px] font-bold text-slate-600 uppercase">View Asset</span>
      </div>
    </div>
  </div>
);

const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [isResearchMode, setIsResearchMode] = useState(false);
  const [messages, setMessages] = useState<{ 
    role: 'user' | 'assistant', 
    text: string, 
    mentionedProducts?: Product[] 
  }[]>([
    { role: 'assistant', text: "NEURAL NETWORK INITIALIZED. Specify research objectives." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!query.trim()) return;
    
    const userMsg = query;
    setQuery('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await getSmartRecommendations(userMsg, isResearchMode);
    
    const mentioned = MOCK_PRODUCTS.filter(p => 
      response.toLowerCase().includes(p.name.toLowerCase()) || 
      userMsg.toLowerCase().includes(p.name.toLowerCase())
    ).slice(0, 2);

    setMessages(prev => [...prev, { 
      role: 'assistant', 
      text: response || "TRANSMISSION INTERRUPTED.",
      mentionedProducts: mentioned.length > 0 ? mentioned : undefined
    }]);
    setIsLoading(false);
  };

  if (!isOpen) return null;

  const aiName = isResearchMode ? "BIOVERSE: SENIOR" : "NEURAL ADVISOR";

  return (
    <div className={`fixed inset-y-0 right-0 w-full sm:w-[380px] glass-dark z-[120] shadow-[0_0_100px_rgba(0,0,0,1)] flex flex-col animate-in slide-in-from-right duration-500 border-l transition-colors ${isResearchMode ? 'border-lime-500/40' : 'border-cyan-500/20'}`}>
      
      {/* Header - Now Ultra Compact */}
      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-black/80 relative z-10">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className={`p-1.5 rounded-lg border transition-all ${isResearchMode ? 'bg-lime-500/10 border-lime-500/30' : 'bg-cyan-500/10 border-cyan-500/30'}`}>
            <Cpu className={`w-3.5 h-3.5 animate-pulse ${isResearchMode ? 'text-lime-400' : 'text-cyan-400'}`} />
          </div>
          <div className="truncate">
            <h2 className={`font-black text-[11px] tracking-tighter uppercase ${isResearchMode ? 'text-lime-400' : 'text-white'}`}>{aiName}</h2>
            <div className="flex items-center gap-1 opacity-60">
              <span className={`w-1 h-1 rounded-full ${isResearchMode ? 'bg-lime-500' : 'bg-cyan-500'}`}></span>
              <span className="text-[7px] font-black tracking-[0.2em] uppercase text-slate-400">Sync Active</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Research Toggle Integrated in Header */}
          <button 
            onClick={() => setIsResearchMode(!isResearchMode)}
            className={`flex items-center gap-1.5 px-2 py-1 rounded-md border transition-all ${isResearchMode ? 'border-lime-500/40 bg-lime-500/10 text-lime-400' : 'border-white/10 bg-white/5 text-slate-500'}`}
            title="Toggle Research Mode"
          >
            <Beaker className="w-3 h-3" />
            <span className="text-[7px] font-black uppercase tracking-widest">RM</span>
          </button>
          
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg text-slate-600 hover:text-white transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar relative z-10">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[95%] p-3.5 rounded-2xl text-[11px] leading-relaxed font-medium transition-all ${
              m.role === 'user' 
                ? 'bg-cyan-500 text-black font-black shadow-[0_0_15px_rgba(0,242,255,0.15)]' 
                : `bg-white/[0.04] text-slate-200 border shadow-lg backdrop-blur-md ${isResearchMode ? 'border-lime-500/40 border-glow-lime' : 'border-white/10'}`
            }`}>
              {m.role === 'assistant' && (
                <div className="text-[7px] font-black tracking-[0.2em] uppercase mb-1.5 opacity-40 border-b border-white/5 pb-1 flex items-center gap-1">
                  <Sparkles className="w-2 h-2" /> DATA TRANSMISSION
                </div>
              )}
              <div className="whitespace-pre-wrap">{m.text}</div>
              
              {m.mentionedProducts && m.mentionedProducts.length > 0 && (
                <div className="mt-3 pt-2 border-t border-white/10">
                  <p className="text-[7px] font-black text-slate-600 uppercase tracking-widest mb-1">ASSETS DETECTED:</p>
                  {m.mentionedProducts.map(p => <ProductPreviewCard key={p.id} product={p} />)}
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/[0.02] p-3 rounded-xl border border-white/10">
              <div className="flex gap-1.5">
                <span className={`w-1 h-1 rounded-full animate-bounce ${isResearchMode ? 'bg-lime-500' : 'bg-cyan-500'}`}></span>
                <span className={`w-1 h-1 rounded-full animate-bounce delay-150 ${isResearchMode ? 'bg-lime-500' : 'bg-cyan-500'}`}></span>
                <span className={`w-1 h-1 rounded-full animate-bounce delay-300 ${isResearchMode ? 'bg-lime-500' : 'bg-cyan-500'}`}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Module - More space for chat above */}
      <div className="p-4 border-t border-white/10 bg-black/95 backdrop-blur-3xl relative z-20">
        <div className="relative group">
          <textarea
            rows={1}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={isResearchMode ? "Define research parameters..." : "Query BIOVERSE..."}
            className={`w-full bg-white/[0.02] border rounded-xl py-2.5 pl-4 pr-11 focus:ring-1 transition-all text-[11px] text-white font-medium placeholder:text-slate-800 resize-none min-h-[40px] max-h-32 ${
              isResearchMode ? 'border-lime-500/20 focus:ring-lime-500/50' : 'border-white/10 focus:ring-cyan-500/50'
            }`}
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !query.trim()}
            className={`absolute right-1.5 top-1.5 p-2 rounded-lg transition-all active:scale-90 disabled:opacity-20 disabled:grayscale ${
              isResearchMode ? 'bg-lime-500 text-black shadow-lime-500/20' : 'bg-cyan-500 text-black shadow-cyan-500/20'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-center gap-3 opacity-40">
           <span className="text-[6px] font-black text-slate-500 tracking-[0.3em] uppercase">BIOVERSE v4.2</span>
           <span className="w-1 h-1 bg-slate-800 rounded-full"></span>
           <span className="text-[6px] font-black text-slate-500 tracking-[0.3em] uppercase">SYSTEMS READY</span>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
