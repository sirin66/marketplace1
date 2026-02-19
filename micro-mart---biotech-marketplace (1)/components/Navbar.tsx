
import React from 'react';
import { Search, ShoppingCart, User, Beaker, Menu, Sparkles } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAI: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onOpenAI }) => {
  return (
    <nav className="sticky top-0 z-50 glass-dark border-b border-white/10 h-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="bg-cyan-500/10 p-2 rounded-xl border border-cyan-500/30 group-hover:bg-cyan-500/20 transition-all duration-500">
              <Beaker className="w-5 h-5 text-cyan-400 glow-cyan" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white group-hover:text-cyan-400 transition-colors uppercase">
              BIOVERSE
            </span>
          </div>

          {/* Search Bar - Stylized */}
          <div className="hidden md:flex flex-1 max-w-md mx-12">
            <div className="relative w-full group">
              <input
                type="text"
                placeholder="Query asset database..."
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-12 pr-4 focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 text-xs font-bold tracking-widest uppercase transition-all placeholder:text-slate-600 text-white"
              />
              <Search className="absolute left-4 top-2.5 w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
              <div className="absolute inset-0 rounded-full border border-cyan-500/0 group-hover:border-cyan-500/20 transition-all pointer-events-none"></div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-6">
            <button 
              onClick={onOpenAI}
              className="group hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500 hover:text-black transition-all duration-500 text-[10px] font-black uppercase tracking-[0.2em]"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              Neural Expert
            </button>
            
            <button 
              onClick={onOpenCart}
              className="relative p-2.5 text-slate-400 hover:text-cyan-400 transition-all hover:bg-white/5 rounded-xl"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-cyan-500 text-black text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full shadow-[0_0_10px_rgba(0,242,255,0.5)]">
                  {cartCount}
                </span>
              )}
            </button>
            
            <button className="hidden sm:flex p-2.5 text-slate-400 hover:text-cyan-400 transition-all hover:bg-white/5 rounded-xl">
              <User className="w-5 h-5" />
            </button>
            
            <button className="md:hidden p-2.5 text-slate-400">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
