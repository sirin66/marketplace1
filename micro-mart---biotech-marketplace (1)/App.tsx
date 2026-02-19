
import React, { useState, useMemo, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import AIAssistant from './components/AIAssistant';
import AuthTerminal from './components/AuthTerminal';
import { CATEGORIES, MOCK_PRODUCTS } from './constants';
import { Product, CartItem } from './types';
import { ChevronRight, Filter, TrendingUp, FlaskConical, Award, Globe, Beaker, ArrowDown, ShoppingCart } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAIConsultantOpen, setIsAIConsultantOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMarketplaceVisible, setIsMarketplaceVisible] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  
  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return MOCK_PRODUCTS;
    return MOCK_PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const startEntryProcess = () => {
    setShowAuth(true);
  };

  const handleAuthorized = () => {
    setIsAuthenticated(true);
    setShowAuth(false);
    setIsMarketplaceVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Intersection Observer for scroll animations
  useEffect(() => {
    if (!isMarketplaceVisible) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach(el => observer.observe(el));

    return () => elements.forEach(el => observer.unobserve(el));
  }, [isMarketplaceVisible, filteredProducts]);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
      {/* Auth Terminal Overlay */}
      {showAuth && <AuthTerminal onAuthorized={handleAuthorized} />}

      {/* Splash / Hero Screen */}
      {!isMarketplaceVisible ? (
        <section className={`h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-black transition-all duration-1000 ${showAuth ? 'opacity-0 scale-95' : ''}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black"></div>
          
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-lime-500/10 rounded-full blur-[120px] animate-pulse delay-700"></div>

          <div className="relative z-10 text-center px-4 animate-in fade-in zoom-in duration-1000">
            <h1 className="text-7xl md:text-9xl font-extrabold tracking-tighter glow-cyan animate-breathe mb-4 uppercase">
              BIOVERSE
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium tracking-wide mb-12 opacity-80">
              Synthesizing the future of biological excellence.<br className="hidden md:block"/> Step into the next evolution of the marketplace.
            </p>
            
            <button 
              onClick={startEntryProcess}
              className="group relative px-12 py-5 bg-transparent overflow-hidden rounded-full border border-cyan-500/30 transition-all duration-500 hover:border-cyan-400 animate-pulse-glow"
            >
              <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10 text-cyan-400 font-black tracking-[0.3em] text-xs flex items-center gap-3">
                INITIATE INTERFACE <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </section>
      ) : (
        /* Main Marketplace Container */
        <div 
          className="flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-10 duration-1000"
        >
          <Navbar 
            cartCount={totalCartCount} 
            onOpenCart={() => setIsCartOpen(!isCartOpen)} 
            onOpenAI={() => setIsAIConsultantOpen(true)}
          />

          <main className="flex-1">
            {/* Sub-Hero / Categories Title */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                  <div className="scroll-reveal visible">
                    <span className="text-cyan-400 text-[10px] font-black tracking-[0.4em] uppercase mb-3 block opacity-60">SYNTHETIC ECOSYSTEM</span>
                    <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">
                      Discovery <span className="text-cyan-500">&</span> Procurement
                    </h2>
                  </div>
                  <div className="flex gap-4 scroll-reveal visible">
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <TrendingUp className="w-3.5 h-3.5 text-cyan-500" /> Yield Optimized
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <Award className="w-3.5 h-3.5 text-lime-500" /> ISO Certified
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Categories Filter */}
            <section className="sticky top-16 z-40 bg-[#0a0a0a]/90 backdrop-blur-2xl border-b border-white/5">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar">
                  <button 
                    onClick={() => setActiveCategory('all')}
                    className={`flex-shrink-0 px-5 py-2 rounded-full text-[10px] font-black tracking-widest uppercase transition-all ${
                      activeCategory === 'all' 
                        ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(0,242,255,0.3)]' 
                        : 'bg-white/5 text-slate-500 hover:text-white hover:bg-white/10 border border-white/5'
                    }`}
                  >
                    All Assets
                  </button>
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`flex-shrink-0 px-5 py-2 rounded-full text-[10px] font-black tracking-widest uppercase transition-all flex items-center gap-2 ${
                        activeCategory === cat.id 
                          ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(0,242,255,0.3)]' 
                          : 'bg-white/5 text-slate-500 hover:text-white hover:bg-white/10 border border-white/5'
                      }`}
                    >
                      <span>{cat.icon}</span> {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Catalog Grid */}
            <section className="py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product, idx) => (
                    <div key={product.id} className="scroll-reveal visible">
                      <ProductCard 
                        product={product} 
                        onAddToCart={addToCart} 
                      />
                    </div>
                  ))}
                </div>

                {filteredProducts.length === 0 && (
                  <div className="text-center py-24 glass-dark rounded-3xl border border-white/5">
                    <FlaskConical className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">Synthetic Void Detected</h3>
                    <p className="text-slate-500 text-sm">No assets match your current filtering criteria.</p>
                    <button onClick={() => setActiveCategory('all')} className="mt-6 px-6 py-2.5 bg-white/5 text-cyan-400 text-xs font-bold rounded-xl hover:bg-white/10 transition-all border border-cyan-500/20">
                      Reset Catalog
                    </button>
                  </div>
                )}
              </div>
            </section>
          </main>

          <footer className="bg-black border-t border-white/5 py-16 px-4 sm:px-6 lg:px-8 mt-auto">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-cyan-500/20 border border-cyan-500/30 rounded-lg">
                    <Beaker className="w-7 h-7 text-cyan-400" />
                  </div>
                  <span className="text-2xl font-black text-white tracking-tighter uppercase">BIOVERSE</span>
                </div>
                <p className="text-slate-500 max-w-sm mb-8 leading-relaxed text-sm font-medium">
                  The intersection of digital velocity and biological precision. Verified research-grade synthetic assets for the evolution of science.
                </p>
                <div className="flex gap-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-colors cursor-pointer flex items-center justify-center">
                      <div className="w-1 h-1 bg-cyan-500 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6 uppercase text-[9px] tracking-[0.4em]">Core Systems</h4>
                <ul className="space-y-3 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Neural Net</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Marketplace</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Compliance</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Security</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6 uppercase text-[9px] tracking-[0.4em]">Support</h4>
                <ul className="space-y-3 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Tech Docs</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Transmissions</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Safety</a></li>
                  <li><a href="#" className="hover:text-cyan-400 transition-colors">Consultant</a></li>
                </ul>
              </div>
            </div>
            <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] font-black text-slate-700 tracking-[0.2em] uppercase">
              <p>&copy; 2024 BIOVERSE SYNTHETICS. STATUS: OPTIMAL.</p>
              <div className="flex gap-8">
                <a href="#" className="hover:text-cyan-400">Privacy</a>
                <a href="#" className="hover:text-cyan-400">EULA</a>
                <a href="#" className="hover:text-cyan-400">Nodes</a>
              </div>
            </div>
          </footer>

          {/* Immersive Cart Panel */}
          {isCartOpen && (
            <div className="fixed inset-0 z-[100] flex justify-end">
              <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsCartOpen(false)}></div>
              <div className="relative w-full max-w-md bg-[#0d0d0d] h-full shadow-[0_0_50px_rgba(0,0,0,1)] flex flex-col animate-in slide-in-from-right duration-500 border-l border-white/10">
                 <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/50">
                    <h2 className="text-lg font-black text-white tracking-tighter uppercase">SYNCED QUEUE <span className="text-cyan-500">[{totalCartCount}]</span></h2>
                    <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-all">
                      <ChevronRight className="w-6 h-6" />
                    </button>
                 </div>
                 <div className="flex-1 overflow-y-auto p-6 space-y-5">
                    {cart.length === 0 ? (
                      <div className="text-center py-20">
                        <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                          <ShoppingCart className="w-5 h-5 text-slate-700" />
                        </div>
                        <p className="text-slate-600 font-black uppercase tracking-widest text-[10px]">Asset Queue Empty</p>
                      </div>
                    ) : (
                      cart.map(item => (
                        <div key={item.id} className="flex gap-5 group">
                          <div className="w-16 h-16 rounded-xl overflow-hidden border border-white/10 bg-white/5 group-hover:border-cyan-500/50 transition-all">
                            <img src={item.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" alt={item.name} />
                          </div>
                          <div className="flex-1 flex flex-col justify-center">
                            <h4 className="font-bold text-[13px] text-white group-hover:text-cyan-400 transition-colors">{item.name}</h4>
                            <div className="flex items-center gap-4 mt-0.5 text-[9px] font-black text-slate-500 uppercase tracking-widest">
                              <span>Qty: {item.quantity}</span>
                              <span className="text-cyan-500">${(item.price * item.quantity).toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                 </div>
                 <div className="p-6 border-t border-white/10 bg-black/80 backdrop-blur-xl">
                    <div className="flex justify-between items-end mb-6">
                      <span className="text-[9px] font-black text-slate-500 tracking-[0.3em] uppercase">Expenditure</span>
                      <span className="text-2xl font-black text-white tracking-tighter glow-cyan">
                        ${cart.reduce((acc, i) => acc + (i.price * i.quantity), 0).toLocaleString()}
                      </span>
                    </div>
                    <button className="w-full py-4 bg-cyan-500 text-black rounded-xl font-black tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(0,242,255,0.2)] hover:scale-[1.01] transition-all active:scale-95 text-xs">
                      INITIATE PROCUREMENT
                    </button>
                 </div>
              </div>
            </div>
          )}

          {/* AI Assistant Side Panel */}
          <AIAssistant 
            isOpen={isAIConsultantOpen} 
            onClose={() => setIsAIConsultantOpen(false)} 
          />
        </div>
      )}
    </div>
  );
};

export default App;
