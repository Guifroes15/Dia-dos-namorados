import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Flame, 
  Star, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  MessageSquare, 
  Zap,
  ShoppingBag,
  Timer
} from 'lucide-react';
import { AppState, Product, StyleType, BudgetType } from './types';
import { STYLES, BUDGET_LABELS, BUDGET_SUBTITLES, PRODUCTS, COMBOS, IMAGES } from './constants';

export default function App() {
  const [screen, setScreen] = useState<number>(0);
  const [state, setState] = useState<AppState>({ style: null, budget: null });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [timeLeft, setTimeLeft] = useState<{ d: number; h: number; m: number }>({ d: 0, h: 0, m: 0 });
  const [showUrgency, setShowUrgency] = useState(false);

  // Countdown logic
  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const year = now.getFullYear();
      let target = new Date(year, 5, 12); // Jun 12
      if (now > target) target = new Date(year + 1, 5, 12);
      
      const diff = target.getTime() - now.getTime();
      setTimeLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000)
      });
    };
    calculateTime();
    const interval = setInterval(calculateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleWpp = (p?: Product) => {
    let text = "";
    if (p) {
      text = `Olá Victor Hugo! Tenho interesse na ${p.n} (${p.p}). Pode me ajudar? 🌹`;
    } else {
      text = `Olá! Quero saber mais sobre os presentes de Dia dos Namorados. 🌹`;
    }
    window.open(`https://wa.me/5500000000000?text=${encodeURIComponent(text)}`, '_blank');
  };

  const getResults = () => {
    const s = state.style || 'Elegante';
    const b = state.budget || 2;
    return PRODUCTS[s]?.[b] || PRODUCTS['Elegante'][b];
  };

  const nextScreen = () => setScreen(prev => prev + 1);
  const prevScreen = () => setScreen(prev => prev - 1);
  const reset = () => {
    setScreen(0);
    setState({ style: null, budget: null });
  };

  return (
    <div className="min-h-screen bg-brand-dark text-[#f0ede8] font-sans selection:bg-brand-gold selection:text-white">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-brand-gold/10 backdrop-blur-md border-b border-brand-gold/25 p-3 text-center text-[10px] uppercase tracking-[1.5px] text-brand-gold-light">
        {timeLeft.d > 0 ? (
          <>⏳ Faltam <span className="font-bold text-white">{timeLeft.d} dias, {timeLeft.h}h e {timeLeft.m}min</span> para o Dia dos Namorados</>
        ) : (
          <span className="font-bold">❤️ Hoje é o Dia dos Namorados! Ainda dá tempo!</span>
        )}
      </div>

      <main className="max-w-md mx-auto relative px-6 py-10 min-h-[calc(100vh-45px)] flex flex-col">
        <AnimatePresence mode="wait">
          {/* S0: INTRO */}
          {screen === 0 && (
            <motion.div 
              key="s0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center flex flex-col items-center justify-center flex-1"
            >
              <div className="flex items-center gap-2 bg-brand-gold/10 border border-brand-gold/30 rounded px-4 py-1.5 mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
                <span className="text-[10px] tracking-[4px] uppercase font-semibold text-brand-gold">Grupo Yamcol</span>
                <div className="w-1.5 h-1.5 rounded-full bg-brand-gold animate-pulse" />
              </div>

              <div className="w-20 h-20 rounded-full border-2 border-brand-gold/40 flex items-center justify-center text-2xl font-light tracking-[3px] text-brand-gold-light mb-4">
                VH
              </div>
              <p className="text-[13px] tracking-[5px] uppercase text-brand-gold/70 mb-6">Victor Hugo</p>

              <h1 className="text-3xl leading-tight mb-4 text-white font-display">
                O presente perfeito<br />para quem você<br />
                <span className="text-brand-gold italic">ama de verdade</span>
              </h1>
              
              <div className="flex items-center gap-2 bg-brand-gold/10 border border-brand-gold/30 rounded-full px-5 py-2 text-xs text-brand-gold-light mb-10">
                <Timer size={14} />
                <span>{timeLeft.d > 0 ? `${timeLeft.d} dias para surpreender` : 'O grande dia chegou!'}</span>
              </div>

              <button 
                onClick={() => setScreen(2)}
                className="bg-gradient-to-br from-[#8a6820] to-[#5a4010] text-[#f5e8c0] border border-brand-gold/50 px-10 py-5 rounded uppercase tracking-[2px] text-sm flex items-center gap-3 active:scale-95 transition-transform"
              >
                ✦ Começar experiência
              </button>

              <button 
                onClick={() => setShowUrgency(true)}
                className="mt-6 text-brand-gold-light flex items-center gap-2 text-xs border border-brand-gold/30 px-4 py-2 rounded active:bg-brand-gold/10 transition-colors"
              >
                <Zap size={14} className="fill-brand-gold" />
                Preciso de um presente HOJE
              </button>
            </motion.div>
          )}

          {/* S1: STYLE */}
          {screen === 1 && (
            <motion.div 
              key="s1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1"
            >
              <div className="flex gap-2 justify-center mb-8">
                <div className="h-0.5 flex-1 max-w-[40px] bg-brand-gold" />
                <div className="h-0.5 flex-1 max-w-[40px] bg-brand-gold/20" />
                <div className="h-0.5 flex-1 max-w-[40px] bg-brand-gold/20" />
              </div>
              <p className="text-[10px] tracking-[3px] uppercase text-brand-gold/60 text-center mb-2">passo 1 de 3</p>
              <h2 className="text-2xl text-white text-center mb-10 font-display">Qual o estilo dela?</h2>
              
              <div className="grid grid-cols-1 gap-3 max-w-xs mx-auto mb-10">
                {STYLES.map(s => (
                  <button
                    key={s}
                    onClick={() => setState({ ...state, style: s })}
                    className={`p-4 rounded border text-sm uppercase tracking-wider transition-all ${
                      state.style === s 
                      ? 'bg-brand-gold/20 border-brand-gold text-brand-gold-light' 
                      : 'bg-white/5 border-brand-gold/20 text-[#c8b890]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <button 
                disabled={!state.style}
                onClick={nextScreen}
                className="mx-auto bg-brand-gold/20 text-brand-gold-light border border-brand-gold/50 px-10 py-4 rounded uppercase tracking-[2px] text-xs flex items-center gap-3 disabled:opacity-30 active:scale-95 transition-all"
              >
                Continuar <ArrowRight size={14} />
              </button>
            </motion.div>
          )}

          {/* S2: BUDGET */}
          {screen === 2 && (
            <motion.div 
              key="s2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex-1"
            >
              <button onClick={() => setScreen(0)} className="flex items-center gap-1 text-xs text-brand-gold/50 mb-6 uppercase tracking-wider">
                <ArrowLeft size={14} /> voltar
              </button>
              <div className="flex gap-2 justify-center mb-8">
                <div className="h-0.5 flex-1 max-w-[40px] bg-brand-gold" />
                <div className="h-0.5 flex-1 max-w-[40px] bg-brand-gold/20" />
              </div>
              <p className="text-[10px] tracking-[3px] uppercase text-brand-gold/60 text-center mb-2">passo 1 de 2</p>
              <h2 className="text-2xl text-white text-center mb-10 font-display">Quanto quer investir?</h2>

              <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto mb-10">
                {(Object.entries(BUDGET_LABELS) as [string, string][]).map(([key, label]) => {
                  const bKey = Number(key) as BudgetType;
                  return (
                    <button
                      key={key}
                      onClick={() => setState({ ...state, budget: bKey })}
                      className={`p-5 rounded border text-center transition-all flex flex-col items-center gap-1 ${
                        state.budget === bKey 
                        ? 'bg-brand-gold/20 border-brand-gold shadow-lg shadow-brand-gold/5' 
                        : 'bg-white/5 border-brand-gold/15'
                      }`}
                    >
                      <span className="text-sm font-semibold text-brand-gold-light">{label}</span>
                      <span className="text-[9px] uppercase tracking-wider text-brand-gold/50 italic">{BUDGET_SUBTITLES[bKey]}</span>
                    </button>
                  );
                })}
              </div>

              <button 
                disabled={!state.budget}
                onClick={nextScreen}
                className="mx-auto bg-brand-gold/20 text-brand-gold-light border border-brand-gold/50 px-10 py-4 rounded uppercase tracking-[2px] text-xs flex items-center gap-3 disabled:opacity-30 active:scale-95"
              >
                Ver seleção ✦
              </button>
            </motion.div>
          )}

          {/* S3: RESULTS */}
          {screen === 3 && (
            <motion.div 
              key="s3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex-1"
            >
              <div className="text-center mb-8">
                <p className="text-[10px] tracking-[3px] uppercase text-brand-gold/60 mb-2">Dia dos Namorados Victor Hugo</p>
                <h2 className="text-2xl text-white font-display">Seleção Especial 🌹</h2>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {getResults().map((p, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => setSelectedProduct(p)}
                    className="bg-white/5 border border-brand-gold/20 rounded-lg overflow-hidden group cursor-pointer active:scale-95 transition-transform"
                  >
                    <div className="aspect-square relative overflow-hidden bg-brand-gold/5">
                      <img src={p.img} alt={p.n} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-3">
                        <span className="text-[10px] uppercase tracking-widest text-white">Ver detalhes</span>
                      </div>
                    </div>
                    <div className="p-3">
                      <span className="block text-[11px] text-[#e8e0d0] truncate mb-1">{p.n}</span>
                      <span className="block text-sm font-bold text-brand-gold">{p.p}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Combo Card */}
              <div className="bg-brand-gold/5 border border-brand-gold/20 rounded-lg p-5 flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center text-2xl">
                  🎁
                </div>
                <div>
                  <h4 className="text-xs text-white font-medium mb-1">Kit Especial Victor Hugo</h4>
                  <p className="text-[11px] text-brand-gold/60">{COMBOS[state.budget || 2]}</p>
                </div>
              </div>

              {/* CTAs */}
              <div className="bg-white/[0.02] border border-brand-gold/20 rounded-xl p-8 text-center">
                <h3 className="text-lg text-white mb-2 font-display">Quer falar sobre outra peça?</h3>
                <p className="text-[11px] text-brand-gold/50 mb-8 max-w-[200px] mx-auto">Atendimento exclusivo com entrega garantida para a data.</p>
                
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => handleWpp()}
                    className="w-full bg-[#25D366] text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <MessageSquare size={18} fill="white" /> Falar no WhatsApp
                  </button>
                  <button 
                    onClick={reset}
                    className="w-full bg-transparent text-brand-gold/60 hover:text-brand-gold border border-brand-gold/20 py-3 rounded-lg text-xs uppercase tracking-widest transition-colors"
                  >
                    Ver outras opções
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal: Product Details */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm p-4 overflow-y-auto"
            >
              <div className="max-w-md mx-auto bg-brand-dark min-h-[80vh] rounded-2xl overflow-hidden relative border border-brand-gold/20">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 border border-brand-gold/40 text-brand-gold flex items-center justify-center"
                >
                  <X size={20} />
                </button>
                
                <div className="bg-black/40">
                  <img src={selectedProduct.img} alt={selectedProduct.n} className="w-full h-auto max-h-[50vh] object-contain" />
                </div>

                <div className="p-8">
                  <div className="flex items-center gap-2 text-[10px] text-brand-gold tracking-[3px] uppercase mb-4">
                    Victor Hugo <Star size={10} fill="currentColor" /> Dia dos Namorados
                  </div>
                  <h2 className="text-2xl text-white mb-2 font-display">{selectedProduct.n}</h2>
                  <p className="text-3xl font-bold text-brand-gold mb-6">{selectedProduct.p}</p>
                  
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] uppercase tracking-wider mb-10 ${
                    selectedProduct.s === 'hot' ? 'bg-orange-500/20 text-orange-200 border border-orange-500/30' :
                    selectedProduct.s === 'heart' ? 'bg-rose-500/20 text-rose-200 border border-rose-500/30' :
                    'bg-brand-gold/20 text-brand-gold-light border border-brand-gold/30'
                  }`}>
                    {selectedProduct.s === 'hot' ? <Flame size={12} fill="currentColor" /> : 
                     selectedProduct.s === 'heart' ? <Heart size={12} fill="currentColor" /> : 
                     <Star size={12} fill="currentColor" />}
                    {selectedProduct.sl}
                  </div>

                  <button 
                    onClick={() => handleWpp(selectedProduct)}
                    className="w-full bg-[#25D366] text-white py-5 rounded-xl font-bold flex items-center justify-center gap-3 mb-4 shadow-xl shadow-green-500/10 active:scale-95 transition-transform"
                  >
                    <MessageSquare size={20} fill="white" /> Quero esta peça 🌹
                  </button>
                  
                  <button 
                    onClick={() => setSelectedProduct(null)}
                    className="w-full text-brand-gold/50 text-xs uppercase tracking-widest py-4 border border-brand-gold/10 rounded-xl"
                  >
                    Voltar para a seleção
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal: Urgency */}
        <AnimatePresence>
          {showUrgency && (
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="fixed inset-0 z-[150] bg-black/98 flex flex-col"
            >
              <div className="p-6 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-2 text-brand-gold uppercase tracking-[2px] text-[10px]">
                  <Zap size={14} fill="currentColor" /> Modo última hora
                </div>
                <button onClick={() => setShowUrgency(false)} className="text-white/40"><X /></button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <h2 className="text-2xl text-white mb-2 font-display tracking-tight">Kits prontos para levar</h2>
                <p className="text-xs text-brand-gold/60 mb-8">Seleção especial disponível em estoque para retirada imediata.</p>

                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex gap-4 p-3 bg-white/5 border border-white/10 rounded-xl">
                      <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-black">
                        <img src={i === 1 ? IMAGES.luxury : i === 2 ? IMAGES.fashion : IMAGES.chic} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-between py-1">
                        <div>
                          <span className="block text-[10px] text-orange-400 font-bold uppercase tracking-tighter mb-1">🔥 Restam apenas 2</span>
                          <h4 className="text-sm text-white font-medium">Kit Monograma Premium {i}</h4>
                          <p className="text-[10px] text-white/40">Sacola VIP + Perfume Exclusivo VH</p>
                        </div>
                        <span className="text-lg font-bold text-brand-gold">R$ {250 + (i * 100)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 border-t border-white/5 pt-4">
                <button 
                  onClick={() => {
                    const msg = encodeURIComponent("Preciso de um presente Victor Hugo URGENTE para hoje! Quais kits estão disponíveis para retirada? ⚡🌹");
                    window.open(`https://wa.me/5500000000000?text=${msg}`);
                  }}
                  className="w-full bg-brand-gold text-brand-dark py-5 rounded-xl font-bold flex items-center justify-center gap-2 animate-bounce-short"
                >
                  <MessageSquare size={20} fill="currentColor" /> Garantir meu kit HOJE
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative Ornaments (Background) */}
      <div className="fixed inset-0 pointer-events-none opacity-20 z-0">
        <div className="absolute top-1/4 left-10 w-32 h-32 bg-brand-gold/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-brand-gold/10 rounded-full blur-[100px]" />
      </div>
    </div>
  );
}
