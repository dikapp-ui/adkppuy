/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import JewelryNavbar from "./components/JewelryNavbar";
import JewelryGallery from "./components/JewelryGallery";
import CustomizerLab from "./components/CustomizerLab";
import GemScanner from "./components/GemScanner";
import JewelryUtility from "./components/JewelryUtility";
import { initialJewelryInventory } from "./data/jewelryData";
import { JewelryItem, CartItem } from "./types";
import { Sparkles, ShoppingBag, ShieldCheck, Gem } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("market");
  const [inventory, setInventory] = useState<JewelryItem[]>(initialJewelryInventory);
  const [cart, setCart] = useState<CartItem[]>([]);
  // VIP Client Premium Line of Credit in Millions IDR
  const [vaultBalance, setVaultBalance] = useState<number>(1500); 
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [appFeedback, setAppFeedback] = useState<string>("");

  // Add Item to cart reservation
  const handleAddToCart = (item: JewelryItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.item.id === item.id);
      if (existing) {
        return prevCart.map((c) =>
          c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prevCart, { item, quantity: 1 }];
    });
    setAppFeedback(`✨ Ornamen "${item.name}" berhasil dimasukkan ke kantung reservasi Anda!`);
    setTimeout(() => setAppFeedback(""), 4000);
  };

  // Remove item from cart
  const handleRemoveFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((c) => c.item.id !== itemId));
  };

  // Checkout process using VIP credit lines
  const handleCheckout = () => {
    const totalCost = cart.reduce((acc, c) => acc + c.item.price * c.quantity, 0);

    if (vaultBalance < totalCost) {
      setAppFeedback("🚨 Gagal Reservasi: Sisa Kredit VIP Anda tidak mencantumkan nilai ini. Ajukan penaksiran emas di tab Scanner!");
      setTimeout(() => setAppFeedback(""), 5000);
      return;
    }

    setVaultBalance((prev) => prev - totalCost);
    const cartIds = cart.map((c) => c.item.id);

    setInventory((prevInv) =>
      prevInv.map((item) =>
        cartIds.includes(item.id) ? { ...item, isSold: true } : item
      )
    );

    setCart([]);
    setIsCartOpen(false);
    setAppFeedback("🏰 Sukses Reservasi! Invoice VIP Anda telah dikonfirmasi. Kurir khusus Brinks dikerahkan.");
    setTimeout(() => setAppFeedback(""), 5500);
  };

  // Gain vault credits limit on pendaftaran / scanning
  const handleGainCredits = (amount: number) => {
    setVaultBalance((prev) => prev + amount);
    setAppFeedback(`💸 Kredit Terdaftar! Anda menerima kenaikan limit VIP sebesar +Rp ${amount} Juta.`);
    setTimeout(() => setAppFeedback(""), 5000);
  };

  // Deduct credits on custom forging
  const handleDeductCredits = (amount: number) => {
    setVaultBalance((prev) => Math.max(0, prev - amount));
  };

  // Post newly created/scanned jewelry version directly into active catalog
  const handlePostScannedItem = (name: string, price: number, description: string, category: string) => {
    const defaultImages = {
      watch: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=85",
      necklace: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=85",
      ring: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=85",
      bracelet: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=85",
      earring: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=85"
    };

    const selImg = defaultImages[category as keyof typeof defaultImages] || defaultImages.ring;

    const newCustomItem: JewelryItem = {
      id: `custom_${Date.now()}`,
      name,
      price,
      description,
      category: category as any,
      rarity: price > 300 ? "Stellar/1-of-1" : price > 180 ? "Masterpiece" : "Elite",
      materials: ["Solid Platinum Base", "VVS1 Custom Setting Certified"],
      size: "Ukuran Kustom (Tersertifikasi)",
      image: selImg,
      accentColor: "#d4af37", // Amber Gold
      gemWeight: "1.5 Carat Center Piece",
      brand: "adkpp eksklusif Custom Studio",
      isCustomizable: true,
      serialNumber: `SN-CST-${Math.floor(Math.random() * 9000 + 1000)}`,
    };

    setInventory((prevInv) => [newCustomItem, ...prevInv]);
  };

  const handleAddNewListing = (newItem: JewelryItem) => {
    setInventory((prev) => [newItem, ...prev]);
  };

  return (
    <div className="min-h-screen bg-sacred-altar text-slate-100 flex flex-col justify-between selection:bg-amber-400 selection:text-slate-950 font-sans pb-8 antialiased">
      
      {/* Moving Sacred Embers & Floating Celestial Particles Overlay */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[
          { left: "5%", size: 3, delay: "0s", duration: "22s" },
          { left: "18%", size: 4, delay: "3s", duration: "26s" },
          { left: "32%", size: 3, delay: "8s", duration: "19s" },
          { left: "47%", size: 5, delay: "1s", duration: "30s" },
          { left: "55%", size: 3, delay: "11s", duration: "24s" },
          { left: "68%", size: 4, delay: "5s", duration: "22s" },
          { left: "81%", size: 3, delay: "14s", duration: "28s" },
          { left: "92%", size: 5, delay: "7s", duration: "25s" },
          { left: "14%", size: 4, delay: "16s", duration: "27s" },
          { left: "77%", size: 3, delay: "4s", duration: "32s" },
        ].map((ember, idx) => (
          <div
            key={idx}
            className="sacred-ember"
            style={{
              left: ember.left,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              animationDelay: ember.delay,
              animationDuration: ember.duration,
            }}
          />
        ))}
      </div>

      {/* Premium Web Navigation Navbar */}
      <JewelryNavbar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        cart={cart}
        vaultBalance={vaultBalance}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={handleCheckout}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Elegant Global Feedback Banner */}
      {appFeedback && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-xl border border-amber-500/20 bg-slate-900/90 text-amber-300 text-xs font-mono shadow-[0_4px_25px_rgba(212,175,55,0.25)] animate-bounce text-center max-w-sm backdrop-blur-md">
          {appFeedback}
        </div>
      )}

      {/* Main Tab Screen views */}
      <main className="flex-grow mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10 z-10">
        {currentTab === "market" && (
          <JewelryGallery 
            inventory={inventory} 
            onAddToCart={handleAddToCart}
            vaultBalance={vaultBalance}
            onAddNewListing={handleAddNewListing}
          />
        )}
        
        {currentTab === "upcycle" && (
          <CustomizerLab 
            userCredits={vaultBalance}
            onDeductCredits={handleDeductCredits}
            onPostScannedItem={handlePostScannedItem}
          />
        )}

        {currentTab === "scanner" && (
          <GemScanner 
            onGainCredits={handleGainCredits}
            onPostScannedItem={handlePostScannedItem}
          />
        )}

        {currentTab === "utility" && (
          <JewelryUtility />
        )}
      </main>

      {/* Majestic Royal Footer */}
      <footer className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 border-t border-slate-900 mt-16 pt-10 pb-6 font-mono text-xs text-slate-500">
        <div className="grid gap-8 sm:grid-cols-3">
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="h-6 px-1.5 rounded bg-amber-400 text-slate-950 flex items-center justify-center font-black text-[10px] tracking-wider font-display uppercase">adkpp eksklusif</span>
              <span className="font-bold tracking-widest text-slate-200">FINE JEWELRY</span>
            </div>
            <p className="leading-relaxed text-[11px] text-slate-400 font-sans">
              Galeri butik perhiasan mewah, arloji kronometer otomatis, dan sertifikasi berlian murni. Menyatukan teknologi presisi dengan kerajinan legendaris.
            </p>
          </div>

          <div className="space-y-1.5 text-[11px]">
            <h4 className="font-bold text-slate-300 uppercase tracking-widest text-xs mb-1 font-display">RUANG BUTIK FISIK</h4>
            <p>Frekuensi: Sudirman Gold Sektor, Lt. 8</p>
            <p>Telepon: (021) 8820-2099</p>
            <p>Layanan: Konsinyasi 24 Jam Antar-Jemput Kuat</p>
          </div>

          <div className="space-y-1.5 text-[11px]">
            <h4 className="font-bold text-slate-300 uppercase tracking-widest text-xs mb-1 font-display">AKREDITASI & KEAMANAN</h4>
            <span className="text-amber-400 font-bold block">🛡️ Sertifikasi GIA & IGI Resmi</span>
            <span className="text-emerald-400 font-bold block">💼 Asuransi Pengiriman 100% Secure</span>
          </div>

        </div>

        <div className="border-t border-slate-900 mt-8 pt-6 text-center text-[10px] text-slate-600 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© {new Date().getFullYear()} adkpp eksklusif High Jewellery & Watch Laboratory. Seluruh sertifikat batu mulia terdaftar secara enkripsi kriptografis.</p>
          <span className="font-mono text-[9px] uppercase tracking-widest text-amber-450">AUTHENTICITY • PRECISION • HERITAGE</span>
        </div>
      </footer>

    </div>
  );
}
