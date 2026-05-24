import React, { useState } from "react";
import { Sparkles, Key, PenTool, Gem, ShieldCheck, Heart, CircleDot } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { staticMetals, staticGemstones } from "../data/jewelryData";

interface CustomizerLabProps {
  userCredits: number; // In Million IDR or Loyalty credit points
  onDeductCredits: (amount: number) => void;
  onPostScannedItem: (name: string, price: number, description: string, category: string) => void;
}

export default function CustomizerLab({
  userCredits,
  onDeductCredits,
  onPostScannedItem,
}: CustomizerLabProps) {
  // Config state
  const [selectedBase, setSelectedBase] = useState<"ring" | "watch" | "necklace">("ring");
  const [selectedMetal, setSelectedMetal] = useState("gold18k");
  const [selectedGem, setSelectedGem] = useState("diamond");
  const [engravedText, setEngravedText] = useState("");
  const [customFeedback, setCustomFeedback] = useState("");
  const [isSimulating, setIsSimulating] = useState(false);

  const bases = [
    { id: "ring", name: "Cincin Solitaire Royal", category: "ring", basePrice: 45, emoji: "💍", desc: "Sumbu cincin lengkung melingkar dengan dudukan claw-prongs mikro." },
    { id: "watch", name: "Arloji Chrono Octane Case", category: "watch", basePrice: 110, emoji: "⌚", desc: "Sasis jam 42mm mekanik otomatis berdaya 72 jam presisi tinggi." },
    { id: "necklace", name: "Liontin Kalung Halo", category: "necklace", basePrice: 65, emoji: "📿", desc: "Untaian rantai anyaman mikro halus berhias lingkar mahkota halo." },
  ];

  const currentBaseObj = bases.find((b) => b.id === selectedBase) || bases[0];
  const currentMetalObj = staticMetals.find((m) => m.id === selectedMetal) || staticMetals[0];
  const currentGemObj = staticGemstones.find((g) => g.id === selectedGem) || staticGemstones[0];

  // Pricing calculation
  const baseCost = currentBaseObj.basePrice;
  const metalMultiplier = currentMetalObj.rate;
  const gemCost = (currentGemObj.multiplier * 35); // Base gemstone rate * factor
  const totalCost = Math.round((baseCost * metalMultiplier) + gemCost + (engravedText ? 2.5 : 0));

  const handleForgeCustomAccessory = () => {
    setIsSimulating(true);
    setCustomFeedback("");

    setTimeout(() => {
      // Build title & description
      const metalLabel = currentMetalObj.name.split(" (")[0];
      const gemLabel = currentGemObj.name;
      const baseLabel = currentBaseObj.name;
      
      const customTitle = `Forged '${engravedText ? engravedText.toUpperCase() : "AURA"}' ${gemLabel.replace("Brilliant ", "").split(" ")[2] || "Luxe"} ${baseLabel.replace("Cincin ", "").replace("Arloji ", "").replace("Liontin ", "")}`;
      
      const customDescription = `Karya kustomisasi eksklusif berlapis ${metalLabel}. Menampilkan batu permata pusat ${gemLabel} berskala karat tinggi dengan tata letak mahakarya halus. ${engravedText ? `Terukir tulisan sakral pribadi "${engravedText}" di bagian dalam casing sasis.` : "Finishing ornamen mulus minimalis."}`;

      onPostScannedItem(customTitle, totalCost, customDescription, currentBaseObj.category);
      onDeductCredits(totalCost);
      
      setIsSimulating(false);
      setCustomFeedback("🪄 Sukses Menempa! Ornamen aksesoris kustom Anda kini dikirim langsung ke Galeri Katalog Utama.");
      setEngravedText("");
    }, 2800);
  };

  return (
    <div className="space-y-8">
      
      {/* Intro Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-900">
        <div>
          <span className="text-amber-500 font-mono text-[10px] tracking-widest uppercase font-bold">🪄 LABORATORIUM KUSTOMISASI</span>
          <h2 className="font-serif text-2xl font-bold text-slate-100">Molten Carat Customizer</h2>
          <p className="text-xs text-slate-400 font-sans mt-1">
            Simulasikan peleburan logam mulia murni, pilihlah batuan permata pusat pusaka, dan buat grafir personalisasi mikro.
          </p>
        </div>

        {/* User Credit info */}
        <div className="px-4 py-2 bg-slate-900/60 rounded-xl border border-amber-500/15 text-xs font-mono text-center flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-400 animate-spin-slow" />
          <span>Kredit Tabungan VIP: <b className="text-amber-300">Rp {userCredits.toLocaleString()} Jt</b></span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-5">
        
        {/* LEFT COLUMN: INTERACTIVE VISUAL PREVIEW CONTROL (3/5) */}
        <div className="md:col-span-3 bg-slate-950 rounded-2xl border border-slate-900 p-5 flex flex-col justify-between items-center relative min-h-[400px] overflow-hidden">
          
          {/* Subtle background scanning lines */}
          <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-grid opacity-15 pointer-events-none" />

          {/* Top Info Labels */}
          <div className="w-full flex justify-between items-center text-[10px] font-mono text-slate-500 z-10 border-b border-slate-900 pb-2">
            <span>MODUL VISUALISATOR REAL-TIME</span>
            <span className="text-amber-400 font-bold shrink-0">{currentMetalObj.badge}</span>
          </div>

          {/* MIDDLE AREA: THE DYNAMIC GLOWING ORNAMENT RENDER */}
          <div className="my-auto py-10 relative flex flex-col items-center justify-center z-10 select-none">
            
            {/* Ambient Shadow glow match current gem color */}
            <div 
              className="absolute w-44 h-44 rounded-full filter blur-3xl opacity-20 animate-pulse transition-all duration-700"
              style={{ backgroundColor: currentGemObj.color }}
            />

            {/* Simulated Accessory Frame */}
            <motion.div 
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
              className="relative w-48 h-48 rounded-full flex items-center justify-center border-4 shadow-xl transition-colors duration-700 p-6 bg-slate-900/30"
              style={{ borderColor: currentMetalObj.hex }}
            >
              
              {/* Specialized graphic by base category */}
              {selectedBase === "ring" && (
                <div className="w-full h-full relative flex items-center justify-center rounded-full border border-dashed border-slate-800">
                  <div className="w-32 h-32 rounded-full border-4" style={{ borderColor: currentMetalObj.hex }} />
                  {/* Gem prongs holder */}
                  <div className="absolute top-5 h-5 w-5 bg-slate-800 border-2 rounded shrink-0 rotate-45 flex items-center justify-center" style={{ borderColor: currentMetalObj.hex }} />
                </div>
              )}

              {selectedBase === "watch" && (
                <div className="w-full h-full relative flex items-center justify-center">
                  {/* watch bezel dials */}
                  <div className="w-36 h-36 rounded-full border-2 border-slate-800/80 border-dashed animate-spin-sonar" />
                  <div className="absolute font-mono text-[7px] text-slate-500 transform -translate-y-12">12</div>
                  <div className="absolute font-mono text-[7px] text-slate-500 transform translate-x-12">3</div>
                  <div className="absolute font-mono text-[7px] text-slate-500 transform translate-y-12">6</div>
                  <div className="absolute font-mono text-[7px] text-slate-500 transform -translate-x-12">9</div>
                  
                  {/* Watch watch hand sweeps */}
                  <div className="absolute w-12 h-0.5 bg-slate-400 origin-left rotate-45 transform translate-x-5" />
                  <div className="absolute w-8 h-0.5 bg-amber-400 origin-left rotate-135 transform translate-x-3" />
                </div>
              )}

              {selectedBase === "necklace" && (
                <div className="w-full h-full relative flex items-center justify-center">
                  <div className="w-28 h-36 rounded-full border-t border-b border-dashed border-slate-700 shrink-0" />
                  <div className="absolute bottom-5 shrink-0 flex items-center justify-center flex-col">
                    <div className="w-0.5 h-6 bg-slate-500" />
                  </div>
                </div>
              )}

              {/* CENTER ACTIVE GEMSTONE COMPONENT */}
              {selectedGem !== "none" && (
                <motion.div 
                  key={selectedGem}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute z-20 flex flex-col items-center justify-center select-none"
                >
                  <span className="text-3xl filter drop-shadow-[0_0_15px_rgba(212,175,55,0.7)] transform -translate-y-1">
                    {currentGemObj.emoji}
                  </span>
                  <span className="text-[7px] font-mono text-slate-400 uppercase tracking-widest">{currentGemObj.text}</span>
                </motion.div>
              )}

              {/* Dynamic Engraved text inside Bezel or frame */}
              {engravedText && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-950/80 backdrop-blur-xs border border-slate-850 px-2 py-0.5 rounded max-w-[110px] truncate shadow-inner z-20">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-amber-400/90 font-bold block max-w-full">
                    🖋️ {engravedText}
                  </span>
                </div>
              )}

            </motion.div>

            {/* Glowing Gem Rays effect */}
            {selectedGem !== "none" && (
              <div 
                className="absolute w-44 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent rotate-45 filter blur-xs animate-pulse"
                style={{ background: `linear-gradient(90deg, transparent, ${currentGemObj.color}, transparent)` }}
              />
            )}
          </div>

          {/* Bottom Specifications Status */}
          <div className="w-full bg-slate-900/40 p-4.5 rounded-xl border border-slate-900 text-xs text-slate-450 font-mono space-y-1.5 z-10 mt-4 leading-normal">
            <div className="flex justify-between">
              <span>Bahan Dasar:</span>
              <span className="text-slate-300 font-bold">{currentMetalObj.name}</span>
            </div>
            <div className="flex justify-between">
              <span>Batu Inti:</span>
              <span className="text-slate-300 font-bold" style={{ color: currentGemObj.color }}>{currentGemObj.name}</span>
            </div>
            <div className="flex justify-between border-t border-slate-900/60 pt-1.5 mt-1 text-[11px]">
              <span className="text-slate-400">Total Harga Penempaan:</span>
              <span className="text-amber-400 font-black text-xs">Rp {totalCost} Juta</span>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: CONTROLS CONFIGURATION (2/5) */}
        <div className="md:col-span-2 space-y-5">
          
          {/* STEP 1: SELECT ACCESSORY BASE TYPE */}
          <div className="bg-slate-900/20 p-4.5 rounded-2xl border border-slate-900 space-y-3">
            <h4 className="text-[10px] font-mono font-bold tracking-widest text-amber-500 uppercase flex items-center justify-between">
              <span>1. PILIH MODEL CORE</span>
              <span className="text-slate-500">[WAJIB]</span>
            </h4>
            <div className="grid gap-2 grid-cols-1">
              {bases.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBase(b.id as any)}
                  className={`p-3 text-left rounded-xl border text-xs transition duration-200 cursor-pointer flex gap-3 items-center ${
                    selectedBase === b.id
                      ? "border-amber-500/40 bg-amber-950/20 text-slate-100 shadow-md"
                      : "border-slate-850 hover:border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span className="text-2xl shrink-0">{b.emoji}</span>
                  <div>
                    <span className="font-bold block text-slate-200">{b.name}</span>
                    <span className="text-[10px] text-slate-550 font-mono leading-tight block mt-0.5">{b.desc}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 2: SELECT METAL ALLOY PURITY */}
          <div className="bg-slate-900/20 p-4.5 rounded-2xl border border-slate-900 space-y-3">
            <h4 className="text-[10px] font-mono font-bold tracking-widest text-amber-400 uppercase flex items-center justify-between">
              <span>2. LEBURAN LOGAM BESAR</span>
              <span className="text-slate-500">[ALLOY]</span>
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {staticMetals.map((met) => (
                <button
                  key={met.id}
                  type="button"
                  onClick={() => setSelectedMetal(met.id)}
                  className={`p-2.5 rounded-xl border text-left transition text-xs relative overflow-hidden flex flex-col justify-between h-20 cursor-pointer ${
                    selectedMetal === met.id
                      ? "border-amber-500/40 bg-amber-950/20 text-slate-100"
                      : "border-slate-850 bg-slate-950 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 rounded-full border border-slate-800" style={{ backgroundColor: met.hex }} />
                    <span className="font-bold text-[10px] tracking-tight truncate max-w-[85px] text-slate-200">{met.id.replace("18k", "").toUpperCase()}</span>
                  </div>

                  <span className="text-[8px] font-mono text-slate-500 block leading-tight truncate">{met.name}</span>
                  <span className="absolute bottom-1 right-2 text-[8px] font-mono font-bold text-amber-500">x{met.rate} Price</span>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 3: SELECT PRIMARY GEMSTONE OR NONE */}
          <div className="bg-slate-900/20 p-4.5 rounded-2xl border border-slate-900 space-y-3">
            <h4 className="text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase flex items-center justify-between">
              <span>3. IKATAN PERMATA PUSAT</span>
              <span className="text-slate-500">[VVS1]</span>
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {staticGemstones.map((gem) => (
                <button
                  key={gem.id}
                  type="button"
                  onClick={() => setSelectedGem(gem.id)}
                  className={`p-2 rounded-xl border transition text-left cursor-pointer flex gap-2 items-center ${
                    selectedGem === gem.id
                      ? "border-amber-500/40 bg-amber-950/15 text-slate-150"
                      : "border-slate-850 bg-slate-950 text-slate-400 hover:text-slate-200 text-xs"
                  }`}
                >
                  <span className="text-lg shrink-0">{gem.emoji}</span>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold block truncate text-slate-200">{gem.name.split(" ")[2] || gem.name.split(" ")[0]}</span>
                    <span className="text-[8px] font-mono text-slate-500 block leading-none truncate">{gem.text}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 4: ENGRAVING TEXT BOX */}
          <div className="bg-slate-900/20 p-4.5 rounded-2xl border border-slate-900 space-y-3">
            <h4 className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase">
              4. ukiran laser gravir personalisasi
            </h4>
            <div className="relative">
              <input
                type="text"
                maxLength={20}
                placeholder="Tulis inisial, pesan, atau tahun (e.g. AMOUR 2026)"
                value={engravedText}
                onChange={(e) => setEngravedText(e.target.value)}
                className="w-full text-xs font-mono rounded-xl border border-slate-850 bg-slate-950/90 px-3.5 py-3 focus:border-amber-500/50 focus:outline-none text-white placeholder:text-slate-700"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[8px] font-mono text-slate-600">
                {engravedText.length}/20 Chars
              </span>
            </div>
          </div>

          {/* CTA: TRIGGER THE SIMULATION AND MOLDING PROCESS */}
          <div className="space-y-2 pt-2">
            
            {customFeedback && (
              <div className="text-[11px] font-mono p-3 bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 rounded-xl leading-normal text-center">
                🪄 {customFeedback}
              </div>
            )}

            <button
              onClick={handleForgeCustomAccessory}
              disabled={isSimulating || userCredits < totalCost}
              className="w-full text-center py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-600 to-yellow-500 disabled:from-slate-900 disabled:to-slate-900 disabled:text-slate-600 disabled:border-slate-850 disabled:border text-slate-950 font-black font-display text-xs uppercase tracking-widest cursor-pointer shadow-[0_4px_20px_rgba(212,175,55,0.2)] transition active:scale-98 flex items-center justify-center gap-2"
            >
              {isSimulating ? (
                <>
                  <CircleDot className="h-4 w-4 animate-spin" />
                  MELEBUR LOGAM & GRAVIR LASER INDIKATOR...
                </>
              ) : userCredits < totalCost ? (
                "🚨 DANA VIP TIDAK CUKUP UNTUK PENEMPAAN INI"
              ) : (
                "TEMPA AKSESORIS KUSTOM SEKARANG ⚡"
              )}
            </button>
            
            <p className="text-[9px] text-slate-600 font-mono text-center leading-normal">
              *Proses penempaan kustom dilindungi garansi seumur hidup untuk anti-karat & retak pendar.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
