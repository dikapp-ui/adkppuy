import React from "react";
import { ShoppingBag, Sparkles, Cpu, Clock, Trash2, Menu, X, Gem, Ruler } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem } from "../types";

interface JewelryNavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  cart: CartItem[];
  vaultBalance: number; // In Million IDR or Loyalty Points
  onRemoveFromCart: (itemId: string) => void;
  onCheckout: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

export default function JewelryNavbar({
  currentTab,
  setCurrentTab,
  cart,
  vaultBalance,
  onRemoveFromCart,
  onCheckout,
  isCartOpen,
  setIsCartOpen,
}: JewelryNavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: "market", label: "Galeri Aksesoris", icon: ShoppingBag },
    { id: "upcycle", label: "Customizer Lab", icon: Sparkles },
    { id: "scanner", label: "Chrono Scanner", icon: Cpu },
    { id: "utility", label: "Panduan Ukuran", icon: Ruler },
  ];

  const totalCartPrice = cart.reduce((acc, c) => acc + c.item.price * c.quantity, 0);
  const totalCartCount = cart.reduce((acc, c) => acc + c.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-500/10 bg-slate-950/85 backdrop-blur-md shadow-[0_4px_30px_rgba(212,175,55,0.05)] transition-all">
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Identity: Ultra Luxury adkpp eksklusif */}
        <div 
          className="flex items-center space-x-3 cursor-pointer group" 
          onClick={() => { setCurrentTab("market"); setIsMobileMenuOpen(false); }}
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 via-yellow-600 to-amber-300 shadow-[0_0_15px_rgba(212,175,55,0.3)] overflow-hidden animate-float-slow">
            <div className="absolute inset-0 bg-slate-950/20 group-hover:opacity-0 transition-opacity" />
            <Gem className="h-5.5 w-5.5 text-slate-950" />
            
            {/* Elegant luxury ray light effect */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full hover:translate-y-full transition-transform duration-1000" />
          </div>
          <div>
            <div className="flex items-baseline space-x-1.5">
              <span className="font-serif text-lg font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-100 lowercase">
                adkpp eksklusif
              </span>
              <span className="text-[8px] uppercase tracking-widest font-mono text-amber-400 bg-amber-950/50 px-1 py-0.5 rounded border border-amber-800/40">
                CHRONO & LUXE
              </span>
            </div>
            <p className="hidden text-[10px] tracking-widest text-amber-500/80 font-mono sm:block uppercase">
              HIGH FINE JEWELRY & WATCHES PORTAL
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1.5">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`relative px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase font-display transition-all cursor-pointer flex items-center gap-2 ${
                  isActive 
                    ? "text-amber-400 bg-amber-950/30 border border-amber-500/30 shadow-[0_0_12px_rgba(212,175,55,0.15)] font-black" 
                    : "text-slate-400 hover:text-amber-200 hover:bg-slate-900/50 border border-transparent"
                }`}
              >
                <IconComponent className={`h-4 w-4 ${isActive ? "text-amber-400" : "text-slate-400"}`} />
                {item.label}
                {isActive && (
                  <motion.span 
                    layoutId="activeGlow"
                    className="absolute -bottom-1.5 left-2 right-2 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-600 rounded-full shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons: Vault Balance, Cart Triggers */}
        <div className="flex items-center space-x-4">
          
          {/* VIP Balance */}
          <div className="hidden sm:flex items-center px-3 py-1.5 rounded-lg border border-amber-500/20 bg-amber-950/10 font-mono">
            <span className="text-[9px] text-amber-400 uppercase tracking-widest font-bold mr-2">Limit Kredit VIP:</span>
            <span className="text-xs font-black text-amber-300">
              Rp {vaultBalance.toLocaleString("id-ID")} Jt
            </span>
          </div>

          {/* Quick Cart Trigger */}
          <button
            onClick={() => setIsCartOpen(!isCartOpen)}
            className="relative p-2.5 rounded-lg border border-amber-500/20 bg-slate-950 text-amber-400 hover:text-white hover:bg-amber-900/10 cursor-pointer transition shadow-[0_0_10px_rgba(212,175,55,0.1)] flex items-center justify-center"
          >
            <ShoppingBag className="h-4.5 w-4.5" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-black text-slate-950 shadow-[0_0_8px_rgba(212,175,55,0.8)]">
                {totalCartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950 border-t border-slate-900 px-4 py-3 space-y-1.5 font-mono"
          >
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-xs font-bold uppercase tracking-wider transition ${
                    isActive 
                      ? "bg-amber-950/40 text-amber-400 border border-amber-800/40" 
                      : "text-slate-400 hover:bg-slate-900/50 hover:text-white"
                  }`}
                >
                  <IconComponent className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
            
            {/* Mobile credits ledger status */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-amber-950/20 border border-amber-900/30 mt-4">
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">Limit Kredit VIP</span>
              <span className="text-xs font-black text-amber-300">Rp {vaultBalance.toLocaleString("id-ID")} Juta</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Holographic Cyber Cart Drawer Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full sm:max-w-md bg-slate-950 border-l border-amber-500/10 shadow-[0_0_40px_rgba(212,175,55,0.15)] flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="p-5 border-b border-amber-500/10 flex items-center justify-between bg-slate-900/20">
                  <h3 className="font-serif text-sm font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500 uppercase flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5 text-amber-400" />
                    Kantung Reservasi Koleksi
                  </h3>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-white hover:bg-slate-900 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Items List */}
                <div className="p-5 overflow-y-auto max-h-[calc(100vh-270px)] space-y-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-12 px-4 select-none">
                      <div className="mx-auto w-12 h-12 rounded-full border border-dashed border-amber-500/20 flex items-center justify-center text-slate-700 mb-3 animate-pulse">
                        <Gem className="h-6 w-6" />
                      </div>
                      <p className="font-mono text-xs text-slate-500">Kantung kosong, tidak ada reservasi aksesoris.</p>
                      <button 
                        onClick={() => setIsCartOpen(false)}
                        className="mt-4 inline-block font-mono text-[10px] uppercase font-bold text-amber-400 hover:underline cursor-pointer"
                      >
                        Lihat Koleksi Perhiasan Baru →
                      </button>
                    </div>
                  ) : (
                    cart.map(({ item, quantity }) => (
                      <div 
                        key={item.id}
                        className="flex items-center gap-3 p-3 bg-slate-900/40 rounded-xl border border-slate-850 hover:border-amber-500/20 transition relative overflow-hidden group"
                      >
                        {/* Material Border indicator */}
                        <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: item.accentColor }} />
                        
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 object-cover rounded-lg shrink-0 border border-slate-800"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-serif font-bold text-slate-250 truncate group-hover:text-amber-300 transition">
                            {item.name}
                          </h4>
                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1">
                            <span>Kuantitas: {quantity} • {item.size}</span>
                          </div>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-[9px] font-mono text-slate-500">
                              SN: {item.serialNumber}
                            </span>
                            <span className="text-xs font-black text-amber-400">Rp {(item.price * quantity).toLocaleString()} Jt</span>
                          </div>
                        </div>

                        <button 
                          onClick={() => onRemoveFromCart(item.id)}
                          className="p-1.5 rounded text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Checkout / Summary Box */}
              {cart.length > 0 && (
                <div className="p-5 border-t border-amber-500/10 bg-slate-950 font-mono">
                  <div className="space-y-2 mb-4 text-xs">
                    <div className="flex justify-between text-slate-400">
                      <span>Total Berat Permata (Estimasi)</span>
                      <span className="text-amber-300 font-bold">
                        {cart.reduce((sum, c) => sum + (c.item.gemWeight && c.item.gemWeight !== "N/A" ? parseFloat(c.item.gemWeight) * c.quantity : 0), 0).toFixed(2)} Carats
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-400 font-sans">
                      <span>Asuransi Nilai Penuh (Premium)</span>
                      <span className="text-emerald-400 font-bold">GRATIS (100% Secure)</span>
                    </div>
                    <div className="border-t border-slate-900 my-2 pt-2 flex justify-between items-center text-sm">
                      <span className="font-bold text-slate-300 font-serif">NILAI RESERVASI</span>
                      <span className="font-extrabold text-amber-400 text-base shadow-[0_0_10px_rgba(212,175,55,0.15)] bg-clip-text">
                        Rp {totalCartPrice.toLocaleString()} Juta
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={onCheckout}
                    className="w-full text-center rounded-xl bg-gradient-to-r from-amber-400 via-amber-600 to-yellow-500 text-slate-950 font-black text-xs uppercase tracking-widest py-3.5 hover:brightness-110 shadow-[0_4px_15px_rgba(212,175,55,0.25)] cursor-pointer transition active:scale-98 font-display"
                  >
                    PROSES INVOICE RESERVASI ✨
                  </button>
                  <p className="text-[9px] text-slate-500 text-center mt-2.5 leading-normal">
                    *Reservasi dilindungi asuransi pengiriman berlian dari Brinks Indonesia.
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
