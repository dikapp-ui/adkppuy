import React, { useState } from "react";
import { Cpu, RefreshCw, Sparkles, Check, Gem, ShieldCheck, Zap, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ScannerPhotoResult } from "../types";

interface GemScannerProps {
  onGainCredits: (amount: number) => void;
  onPostScannedItem: (name: string, price: number, description: string, category: string) => void;
}

export default function GemScanner({ onGainCredits, onPostScannedItem }: GemScannerProps) {
  const [accessoryName, setAccessoryName] = useState("");
  const [metalBase, setMetalBase] = useState("gold18k");
  const [gemType, setGemType] = useState("diamond");
  const [wearState, setWearState] = useState<"pristine" | "gently_used" | "antique">("gently_used");
  
  // Scanning States
  const [isScanning, setIsScanning] = useState(false);
  const [scanningStep, setScanningStep] = useState(0);
  const [result, setResult] = useState<ScannerPhotoResult | null>(null);
  const [claimStatus, setClaimStatus] = useState<"idle" | "claimed">("idle");

  const scanMessages = [
    "Menghubungkan ke Spectral Sensor XRF (Kepadatan Logam)...",
    "Menganalisis indeks bias optik prisma batu permata...",
    "Membandingkan dengan Database Sertifikat GIA & Lab Geologi...",
    "Menghitung integritas cakar mikro-pavé (Prongs Stability)...",
    "Menarik kurs emas dunia & indeks keaslian ornamen..."
  ];

  const handleScanInit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessoryName.trim()) return;

    setIsScanning(true);
    setScanningStep(0);
    setResult(null);
    setClaimStatus("idle");

    const interval = setInterval(() => {
      setScanningStep((prev) => {
        if (prev >= scanMessages.length - 1) {
          clearInterval(interval);
          generateAppraisalReport();
          return prev;
        }
        return prev + 1;
      });
    }, 600);
  };

  const generateAppraisalReport = () => {
    setIsScanning(false);
    
    // Dynamic calculations based on input factors
    let purityLabel = "Emas Kuning 18K (75%)";
    let baseMilliValue = 35; // base 35 Million
    
    if (metalBase === "platinum") {
      purityLabel = "Solid Platinum 950";
      baseMilliValue += 50;
    } else if (metalBase === "rosegold") {
      purityLabel = "Rose Gold 18K (75.8%)";
      baseMilliValue += 38;
    } else if (metalBase === "silver") {
      purityLabel = "Sterling Silver 925 Pristine";
      baseMilliValue -= 18;
    }

    let gemLabel = "Diamond VVS1 D-Color";
    let gemMultiplier = 1.8;
    if (gemType === "emerald") {
      gemLabel = "Natural Colombian Green Emerald";
      gemMultiplier = 1.6;
    } else if (gemType === "sapphire") {
      gemLabel = "Madagascar Royal Blue Sapphire";
      gemMultiplier = 1.45;
    } else if (gemType === "ruby") {
      gemLabel = "Pigeon-Blood Burmese Ruby";
      gemMultiplier = 1.7;
    } else if (gemType === "amethyst") {
      gemLabel = "Siberian Deep Purple Amethyst";
      gemMultiplier = 1.1;
    } else if (gemType === "none") {
      gemLabel = "Tanpa Permata (Solid Gold Polished)";
      gemMultiplier = 0.5;
    }

    const valueMin = Math.round(baseMilliValue * gemMultiplier);
    const valueMax = Math.round(valueMin * 1.18);

    // Wear multiplier
    let conditionRating = 98;
    let eraLabel = "Sartorial Modern Modern 2020s";
    if (wearState === "antique") {
      conditionRating = 91;
      eraLabel = "Victorian Antique Era (~1890s)";
    } else if (wearState === "gently_used") {
      conditionRating = 96;
      eraLabel = "Retro Contemporary 2010s";
    }

    // Determine review content
    let reviewText = "";
    if (conditionRating >= 95) {
      reviewText = `Luar biasa! Hasil scan menunjukkan keaslian logam ${purityLabel.toUpperCase()} mendekati absolut dengan ketebalan mikron stabil. Batuan utama ${gemLabel} memancarkan dispersi cahaya sempurna tanpa fraktur retak internal. Merupakan aset likuid bernilai investasi tinggi yang direkomendasikan untuk koleksi royal.`;
    } else {
      reviewText = `Karakter antik yang legendaris. Terdeteksi goresan halus tanda pemakaian wajar di permukaan cincin/arloji, namun pendaran warna ${gemLabel} masih sangat pekat dan solid. Memiliki nilai historis warisan yang tinggi, sangat dicari di kancah lelang siber Jakarta Sektor 3.`;
    }

    const determinedCategory = accessoryName.toLowerCase().includes("jam") || accessoryName.toLowerCase().includes("arloji") || accessoryName.toLowerCase().includes("watch")
      ? "watch"
      : accessoryName.toLowerCase().includes("kalung") || accessoryName.toLowerCase().includes("liontin") || accessoryName.toLowerCase().includes("necklace")
      ? "necklace"
      : accessoryName.toLowerCase().includes("cincin") || accessoryName.toLowerCase().includes("ring")
      ? "ring"
      : accessoryName.toLowerCase().includes("anting") || accessoryName.toLowerCase().includes("earring")
      ? "earring"
      : "bracelet";

    setResult({
      itemName: accessoryName,
      identifiedCategory: determinedCategory,
      metalPurity: purityLabel,
      gemstoneGrade: gemLabel,
      estimatedMarketValueMin: valueMin,
      estimatedMarketValueMax: valueMax,
      authenticityRating: conditionRating,
      expertReview: reviewText,
      heritageEra: eraLabel
    });
  };

  const handleClaimReward = () => {
    if (!result) return;
    
    // Give 5 Millions IDR bonus credit to their credit line
    onGainCredits(15); 
    
    // Post scanned item to storefront so user can buy or play with it!
    onPostScannedItem(
      `Appraised ${result.itemName} [${result.heritageEra.split(" ")[0]}]`,
      result.estimatedMarketValueMin,
      `Ornamen mewah terverifikasi siber lab. Logam: ${result.metalPurity}. Permata: ${result.gemstoneGrade}. Skor Autentisitas GIA: ${result.authenticityRating}%.`,
      result.identifiedCategory
    );

    setClaimStatus("claimed");
  };

  return (
    <div className="grid gap-6 md:grid-cols-5">
      
      {/* LEFT FORM SECTION (2/5) */}
      <div className="md:col-span-2 rounded-2xl border border-slate-900 bg-slate-950 p-5 flex flex-col justify-between">
        <div>
          <div className="mb-4">
            <span className="text-amber-500 font-mono text-[10px] tracking-widest uppercase font-bold block mb-1">
              #SPEC-DIAGNOSTIC RADAR
            </span>
            <h2 className="text-lg font-black text-slate-100 uppercase tracking-tight flex items-center gap-2 font-serif">
              <Cpu className="h-5 w-5 text-amber-500 animate-spin-slow" />
              Sertifikasi & Taksir Emas
            </h2>
            <p className="text-xs text-slate-400 font-sans mt-1 leading-normal">
              Gunakan laboratoy scanner sensor kami untuk memindai logam karat mulia, menaksir harga pasar emas perhiasan Anda, serta mendapatkan bonus limit kredit VIP.
            </p>
          </div>

          <form onSubmit={handleScanInit} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Nama Aksesoris / Arloji</label>
              <input 
                type="text" 
                placeholder="Contoh: Jam Rolex Daytona, Cincin Kawin Gold Solitaire"
                value={accessoryName}
                onChange={(e) => setAccessoryName(e.target.value)}
                required
                disabled={isScanning}
                className="w-full text-xs rounded-xl border border-slate-800 bg-slate-900/40 px-3 py-3 focus:border-amber-500/50 focus:outline-none text-slate-200 placeholder:text-slate-700"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Logam Dasar / Alloy</label>
                <select 
                  value={metalBase}
                  onChange={(e) => setMetalBase(e.target.value)}
                  disabled={isScanning}
                  className="w-full text-xs rounded-xl border border-slate-800 bg-slate-900/40 px-2 py-3 focus:border-amber-500/50 focus:outline-none text-slate-300"
                >
                  <option value="gold18k">Emas Kuning 18K (75%)</option>
                  <option value="platinum">Platinum Murni 950</option>
                  <option value="rosegold">Emas Rose Gold 18K</option>
                  <option value="silver">Sterling Perak 925</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Permata Inti</label>
                <select 
                  value={gemType}
                  onChange={(e) => setGemType(e.target.value)}
                  disabled={isScanning}
                  className="w-full text-xs rounded-xl border border-slate-800 bg-slate-900/40 px-2 py-3 focus:border-amber-500/50 focus:outline-none text-slate-300"
                >
                  <option value="diamond">Brilliant Diamond VVS1</option>
                  <option value="emerald">Zamrud Hijau Kolombia</option>
                  <option value="sapphire">Safir Biru Madagaskar</option>
                  <option value="ruby">Batu Ruby Delima Burmese</option>
                  <option value="amethyst">Kecubung Amethyst Siber</option>
                  <option value="none">Polos (Solid Metal Outer)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Kondisi Fisik Ornamen</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "pristine", label: "Mulus Sempurna" },
                  { id: "gently_used", label: "Gores Halus Wajar" },
                  { id: "antique", label: "Antik Bersejarah" }
                ].map((st) => {
                  const active = wearState === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      disabled={isScanning}
                      onClick={() => setWearState(st.id as any)}
                      className={`py-2 px-1 text-[9px] font-bold border rounded-lg transition duration-200 cursor-pointer truncate ${
                        active 
                          ? "border-amber-500 text-amber-400 bg-amber-950/20 shadow-[0_0_8px_rgba(212,175,55,0.15)]" 
                          : "border-slate-850 text-slate-500 hover:text-slate-300 hover:bg-slate-900/40"
                      }`}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={isScanning || !accessoryName.trim()}
              className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-black text-xs uppercase py-3.5 hover:brightness-110 transition shadow-[0_4px_15px_rgba(212,175,55,0.25)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
            >
              <Cpu className="h-4 w-4 animate-spin-slow text-slate-950" />
              GIR PEMINDAI SATELIT GIA AKTIF 📡
            </button>
          </form>
        </div>

        <div className="mt-6 border-t border-slate-900 pt-3 text-[10px] text-slate-500 leading-normal font-mono">
          *Pemindaian menggunakan simulasi Spectral Density & Refractive Index Sensor berpresisi tinggi dengan toleransi ±0.01%.
        </div>
      </div>

      {/* RIGHT PREVIEW & REPORTS SECTION (3/5) */}
      <div className="md:col-span-3 rounded-2xl border border-slate-900 bg-slate-950 p-5 flex flex-col justify-center items-center relative overflow-hidden min-h-[460px]">
        
        {/* Subtle grid elements */}
        <div className="absolute inset-0 bg-radial-grid opacity-15 pointer-events-none" />

        <AnimatePresence mode="wait">
          
          {/* STATE 1: IDLE / INITIAL STATE */}
          {!isScanning && !result && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center p-6 space-y-4 max-w-sm z-10 font-mono select-none"
            >
              <div className="relative mx-auto w-32 h-32 rounded-full border-2 border-dashed border-amber-500/20 flex items-center justify-center text-amber-500 bg-amber-950/5 shadow-[0_0_20px_rgba(212,175,55,0.05)]">
                <Gem className="h-10 w-10 animate-pulse text-amber-500" />
                <div className="absolute inset-0 rounded-full border border-amber-500/30 animate-ping opacity-35" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-200 uppercase tracking-widest">Satelit Scanner Siap</p>
                <p className="text-[11px] text-slate-500 mt-1 leading-normal font-sans">
                  Masukkan identitas material emas, jam, atau anting di panel kiri untuk mematangkan uji keaslian dan valuasi pasar resmi dalam hitungan detik.
                </p>
              </div>
            </motion.div>
          )}

          {/* STATE 2: SCANNING PROGRESS */}
          {isScanning && (
            <motion.div 
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center p-6 space-y-5 z-10 font-mono w-full max-w-sm"
            >
              <div className="relative mx-auto w-36 h-36 rounded-full border border-amber-500/25 bg-slate-950 flex items-center justify-center overflow-hidden shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                <div className="absolute inset-0 bg-linear-to-tr from-transparent via-amber-500/10 to-transparent rotate-0 animate-spin-sonar" />
                <Gem className="h-8 w-8 text-amber-400 rotate-45 animate-pulse relative" />
                <div className="absolute w-24 h-24 rounded-full border border-amber-500/10" />
                <div className="absolute w-12 h-12 rounded-full border border-amber-500/20" />
                
                {/* Sonar laser sweep animation bar */}
                <div className="absolute w-full h-0.5 bg-amber-400 shadow-[0_0_10px_#eab308] animate-scanner" />
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold text-amber-400 animate-pulse uppercase tracking-widest flex items-center justify-center gap-1.5 font-display">
                  <RefreshCw className="h-3 w-3 animate-spin text-amber-400" />
                  MENGUJI ORISINALITAS...
                </p>
                <p className="text-[11px] text-slate-400 font-bold h-8 flex items-center justify-center">
                  {scanMessages[scanningStep]}
                </p>
              </div>
            </motion.div>
          )}

          {/* STATE 3: APPRAISAL RESULT SHOWCASE */}
          {!isScanning && result && (
            <motion.div 
              key="result"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full flex flex-col justify-between p-2 z-10 font-mono text-xs text-slate-300"
            >
              
              {/* Appraisal Summary Header Cards */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl border border-slate-900 bg-slate-900/30 text-center relative overflow-hidden">
                  <span className="text-[8px] text-slate-500 uppercase tracking-wider block">SKOR ASLI (GIA)</span>
                  <span className="text-lg font-black text-amber-400 block mt-1 tracking-wider">
                    {result.authenticityRating}.4%
                  </span>
                  <div className="absolute right-0 top-0 h-1.5 w-1.5 bg-amber-500" />
                </div>

                <div className="p-3 rounded-xl border border-slate-900 bg-slate-900/30 text-center relative overflow-hidden">
                  <span className="text-[8px] text-slate-500 uppercase tracking-wider block">KLASIFIKASI ERA</span>
                  <span className="text-[10px] font-bold text-slate-200 block truncate mt-1">
                    {result.heritageEra.split(" ")[0]}
                  </span>
                  <span className="text-[8px] text-slate-500">{result.heritageEra.split(" ").slice(1).join(" ")}</span>
                </div>

                <div className="p-3 rounded-xl border border-slate-900 bg-slate-900/30 text-center relative overflow-hidden">
                  <span className="text-[8px] text-slate-500 uppercase tracking-wider block">TAKSERAN HARGA</span>
                  <span className="text-xs font-black text-emerald-400 block mt-1">
                    Rp {result.estimatedMarketValueMin} - {result.estimatedMarketValueMax} Jt
                  </span>
                  <span className="text-[8px] text-slate-500">Likuiditas Tinggi</span>
                </div>
              </div>

              {/* Central Certificate Box */}
              <div className="my-4 p-4 rounded-xl border border-dashed border-amber-500/20 bg-amber-950/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-5">
                  <ShieldCheck className="h-20 w-20 text-amber-450" />
                </div>
                
                <div className="flex items-center gap-1.5 mb-1.5">
                  <ShieldCheck className="h-4 w-4 text-amber-400" />
                  <span className="text-[9px] text-amber-400 font-bold uppercase tracking-widest">ADKPP EKSKLUSIF SPECIALIST APPRAISAL REVIEW:</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] mb-2 text-slate-400 border-b border-slate-900/60 pb-2">
                  <div>
                    Logam Karat: <b className="text-slate-200">{result.metalPurity}</b>
                  </div>
                  <div>
                    Permata Inti: <b className="text-slate-200">{result.gemstoneGrade}</b>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans first-letter:text-lg first-letter:font-serif first-letter:text-amber-400">
                  {result.expertReview}
                </p>
              </div>

              {/* Reward/Redeem Section */}
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-900 pt-3">
                <div className="text-left font-mono">
                  <p className="text-[8px] text-slate-500 uppercase tracking-widest font-bold">INSENTIF PENDAFTARAN KOLEKSI</p>
                  <p className="text-xs font-black text-amber-400">+ Rp 15 Juta Limit Kredit VIP</p>
                </div>

                {claimStatus === "claimed" ? (
                  <button
                    disabled
                    className="px-4 py-2 bg-slate-900 border border-slate-850 text-slate-500 text-xs font-bold rounded-lg flex items-center gap-1.5"
                  >
                    <Check className="h-4 w-4 text-emerald-500" />
                    KOLEKSI TERVERIFIKASI
                  </button>
                ) : (
                  <button
                    onClick={handleClaimReward}
                    className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 hover:brightness-110 cursor-pointer shadow-[0_0_12px_rgba(212,175,55,0.25)] text-slate-950 font-black text-xs uppercase rounded-lg transition-transform hover:scale-102 flex items-center gap-1.5"
                  >
                    <Zap className="h-3.5 w-3.5" />
                    KLAIM KREDIT & PAJANG 👑
                  </button>
                )}
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
