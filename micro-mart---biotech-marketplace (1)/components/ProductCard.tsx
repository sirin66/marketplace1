
import React from 'react';
import { Product } from '../types';
import { Plus, Star, ShieldCheck, Zap } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white/[0.03] rounded-2xl border border-white/5 overflow-hidden hover:border-cyan-500/40 transition-all duration-500 flex flex-col h-full backdrop-blur-sm shadow-2xl hover:shadow-[0_0_40px_rgba(0,242,255,0.1)]">
      {/* Image Section */}
      <div className="relative aspect-square overflow-hidden bg-black/40">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-110 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
        
        {/* Brand Tag */}
        <div className="absolute top-4 right-4">
          <span className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-[9px] font-black text-cyan-400 border border-cyan-500/30 uppercase tracking-[0.2em] shadow-lg">
            {product.brand}
          </span>
        </div>

        {/* Status Tag */}
        {product.stock < 10 && (
          <div className="absolute bottom-4 left-4">
            <span className="bg-amber-500/20 backdrop-blur-md text-amber-400 text-[9px] font-black px-3 py-1.5 rounded-lg border border-amber-500/30 uppercase tracking-[0.2em]">
              LOW STOCK: {product.stock}
            </span>
          </div>
        )}
      </div>
      
      {/* Content Section */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-cyan-500 fill-cyan-500' : 'text-slate-700'}`} />
            ))}
          </div>
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{product.rating} CORE</span>
        </div>
        
        <h3 className="font-bold text-white text-lg group-hover:text-cyan-400 transition-colors mb-2 tracking-tight leading-tight">
          {product.name}
        </h3>
        
        <p className="text-xs text-slate-500 mb-6 leading-relaxed line-clamp-2 min-h-[32px] font-medium">
          {product.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-8">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 rounded-md">
            <ShieldCheck className="w-3 h-3 text-cyan-500" />
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">VERIFIED</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 rounded-md">
            <Zap className="w-3 h-3 text-lime-500" />
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">RAPID</span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-600 font-bold tracking-widest uppercase">Procurement Value</span>
            <span className="text-2xl font-black text-white tracking-tighter group-hover:glow-cyan transition-all">
              ${product.price.toLocaleString()}
            </span>
          </div>
          
          <button 
            onClick={() => onAddToCart(product)}
            className="flex-shrink-0 w-12 h-12 bg-cyan-500 text-black rounded-xl hover:bg-cyan-400 transition-all duration-300 shadow-[0_0_20px_rgba(0,242,255,0.2)] hover:shadow-[0_0_30px_rgba(0,242,255,0.4)] flex items-center justify-center group/btn active:scale-95"
          >
            <Plus className="w-6 h-6 group-hover/btn:rotate-90 transition-transform duration-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
