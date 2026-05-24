import React, { useState } from "react";
import { Ruler, Sparkles, AlertCircle, ShieldCheck, Heart, CircleDot } from "lucide-react";
import { motion } from "motion/react";

export default function JewelryUtility() {
  // Ring Sizing calculator state
  const [ringDiameter, setRingDiameter] = useState<number>(17.3); // in mm (standard size 14)
  
  // Watch sizing calculator state
  const [wristCircumference, setWristCircumference] = useState<number>(16.5); // in cm
  
  // Necklace sizing length
  const [necklaceLength, setNecklaceLength] = useState<number>(45); // in cm

  // Calculate Ring Size in ID Standard
  const getStandardIndoRingSize = (diameter: number) => {
    if (diameter < 14.8) return { size: "8 (Sangat Mungil)", circumference: 46.5 };
    if (diameter < 15.6) return { size: "10 (Mungil)", circumference: 49.0 };
    if (diameter < 16.5) return { size: "12 (Kecil)", circumference: 51.8 };
    if (diameter < 17.3) return { size: "14 (Sedang Rampung)", circumference: 54.3 };
    if (diameter < 18.2) return { size: "16 (Sedang Umum)", circumference: 57.1 };
    if (diameter < 18.9) return { size: "18 (Agak Besar)", circumference: 59.3 };
    if (diameter < 19.8) return { size: "20 (Besar)", circumference: 62.1 };
    if (diameter < 20.6) return { size: "22 (Sangat Besar)", circumference: 64.7 };
    return { size: "24+ (Ukuran King/Custom)", circumference: 67.5 };
  };

  const ringInfo = getStandardIndoRingSize(ringDiameter);

  // Watch Case recommend
  const getWatchRecommendation = (wrist: number) => {
    if (wrist < 15.0) return { case: "34mm - 36mm Case (Slim Fit)", style: "Arloji Klasik / Dress Watch dengan tali Kulit Tipis untuk menghindari siluet tebal." };
    if (wrist <= 17.0) return { case: "38mm - 40mm Case (Standard Mid-size)", style: "Ukuran paling versatile. Sangat seimbang untuk Chronograph, dress watch, maupun dive watch bersol baja." };
    if (wrist <= 18.5) return { case: "41mm - 42mm Case (Athletic Sport)", style: "Sempurna untuk jam tangan kustom serat karbon kencang atau automatic skeleton bersasis lebar." };
    return { case: "44mm - 46mm Case (Grand Oversized)", style: "Sangat maskulin & gagah. Cocok untuk professional diver, sasis forged carbon jet-black, atau aviation watch." };
  };

  const watchRecommend = getWatchRecommendation(wristCircumference);

  // Necklace categories
  const getNecklacePosition = (len: number) => {
    if (len <= 40) return { name: "Choker / Collar Style", desc: "Menempel erat di atas tulang leher. Mempertegas siluet leher jinjang yang dandy / elegan." };
    if (len <= 48) return { name: "Princess Length Standard", desc: "Gantungan terpopuler. Jatuh pas di bawah tulang selangka, melukis liontin berlian di lekuk leher depan." };
    if (len <= 55) return { name: "Matinee Length Medium", desc: "Jatuh di belahan dada atas. Sangat serasi dipadukan dengan gaun dapper kerah rendah atau pakaian kasual formal." };
    return { name: "Opera / Rope Length Majestic", desc: "Rantai menjulur panjang hingga dada tengah. Memberi aura aristokrat yang luhur dan megah." };
  };

  const necklaceInfo = getNecklacePosition(necklaceLength);

  return (
    <div className="space-y-8">
      
      {/* Visual Header */}
      <div className="border-b border-slate-900 pb-4">
        <span className="text-amber-500 font-mono text-[10px] tracking-widest uppercase font-bold">📏 PANDUAN PENGUKURAN AKSESORIS</span>
        <h2 className="font-serif text-2xl font-bold text-slate-100">Boutique Sizing & Style Hub</h2>
        <p className="text-xs text-slate-400 font-sans mt-1">
          Gunakan simulasi interaktif di bawah ini untuk mengidentifikasi ukuran yang paling pas sebelum melakukan reservasi mahakarya perhiasan Anda.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        
        {/* 1. RING SIZING INTERACTIVE TOOL (CARD 1) */}
        <div className="bg-slate-950 rounded-2xl border border-slate-900 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <span className="h-6 w-6 rounded bg-amber-950/50 text-amber-400 font-bold font-mono text-xs flex items-center justify-center border border-amber-800/20">💍</span>
            <h3 className="font-serif text-base font-bold text-slate-205">Kalkulator Ukuran Cincin</h3>
            <p className="text-[11px] text-slate-450 leading-relaxed font-sans">
              Geser pengukur diameter mm di bawah, dan letakkan cincin fisik lama Anda langsung di atas lingkaran layar untuk menyelaraskan garis tepi luar.
            </p>
          </div>

          {/* THE INTERACTIVE DYNAMIC RENDER CIRCLE */}
          <div className="h-44 bg-slate-900/30 rounded-xl border border-slate-900 flex flex-col items-center justify-center relative p-4 overflow-hidden">
            
            {/* Real scale pixels map: 1mm ~ approx 12.5px zoom factor in our frame */}
            <motion.div 
              style={{
                width: `${ringDiameter * 10.2}px`,
                height: `${ringDiameter * 10.2}px`,
              }}
              className="rounded-full border-4 border-amber-500/80 bg-slate-950/80 flex items-center justify-center shadow-[0_0_25px_rgba(212,175,55,0.15)] relative transition-all duration-300"
            >
              <div className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
              {/* Diameter text overlay inside */}
              <div className="absolute -bottom-6 font-mono text-[9px] text-amber-400 block shrink-0">
                Ø {ringDiameter.toFixed(1)} mm
              </div>
            </motion.div>

            {/* Instruction tooltip */}
            <div className="absolute top-2 right-2 text-[8px] font-mono text-slate-600 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-850">
              SKALA KALIBRASI LAYAR 1:1
            </div>
          </div>

          {/* Form sliding controls */}
          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center bg-slate-900/30 p-2.5 rounded-lg border border-slate-900">
              <span className="text-slate-500">Hasil Ukuran ID:</span>
              <span className="text-amber-400 font-black text-sm">Size {ringInfo.size}</span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Diameter Cincin (mm)</span>
                <span>14.0mm - 22.0mm</span>
              </div>
              <input 
                type="range" 
                min={14.0}
                max={22.0}
                step={0.1}
                value={ringDiameter}
                onChange={(e) => setRingDiameter(parseFloat(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <p className="text-[10px] text-slate-500 text-center leading-relaxed font-sans block">
              *Keliling Jari Estimasi: <b>{ringInfo.circumference} mm</b>. Sangat pas untuk dipadukan dengan cincin emas murni model Gaea.
            </p>
          </div>
        </div>

        {/* 2. WATCH CASE INTERACTIVE RECOM (CARD 2) */}
        <div className="bg-slate-950 rounded-2xl border border-slate-900 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <span className="h-6 w-6 rounded bg-amber-950/50 text-amber-400 font-bold font-mono text-xs flex items-center justify-center border border-amber-800/20">⌚</span>
            <h3 className="font-serif text-base font-bold text-slate-205">Sinergi Lebar Arloji</h3>
            <p className="text-[11px] text-slate-450 leading-relaxed font-sans">
              Masukkan perkiraan tinggi lingkar pergelangan tangan Anda untuk menyaring dial case millimeter arloji yang paling gagah & nyaman.
            </p>
          </div>

          {/* THE INTERACTIVE WATCH DIAL SIZE SIMULATION */}
          <div className="h-44 bg-slate-900/30 rounded-xl border border-slate-900 flex items-center justify-center relative p-4">
            
            <div className="text-center space-y-1.5 z-10">
              <span className="text-3xl">⌚</span>
              <div className="font-serif text-sm font-bold text-slate-200">Rekomendasi Utama:</div>
              <span className="px-2.5 py-1 text-xs font-mono bg-amber-950/40 border border-amber-500/20 text-amber-400 rounded-lg font-bold">
                {watchRecommend.case}
              </span>
            </div>

            {/* Simulated wrist background lines */}
            <div className="absolute left-1/2 -translate-x-1/2 w-28 h-32 bg-slate-950/60 rounded-3xl border border-slate-850 opacity-15 pointer-events-none" />
          </div>

          {/* Controls */}
          <div className="space-y-3 font-mono text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Lingkar Pergelangan Tangan</span>
                <span className="text-amber-400 font-bold">{wristCircumference.toFixed(1)} cm</span>
              </div>
              <input 
                type="range" 
                min={13.0}
                max={21.0}
                step={0.5}
                value={wristCircumference}
                onChange={(e) => setWristCircumference(parseFloat(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-900/80">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold block">💡 TIPS STYLING KURS ARLOJI</span>
              <p className="text-[11px] text-slate-300 font-sans leading-relaxed mt-1">
                {watchRecommend.style}
              </p>
            </div>
          </div>
        </div>

        {/* 3. NECKLACE LENGTH COMPARATOR (CARD 3) */}
        <div className="bg-slate-950 rounded-2xl border border-slate-900 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-1.5">
            <span className="h-6 w-6 rounded bg-amber-950/50 text-amber-400 font-bold font-mono text-xs flex items-center justify-center border border-amber-800/20">📿</span>
            <h3 className="font-serif text-base font-bold text-slate-205">Skala Gantungan Kalung</h3>
            <p className="text-[11px] text-slate-450 leading-relaxed font-sans">
              Model jatuh liontin kalung akan sangat menentukan siluet penampilan gaun / blazer Anda. Temukan ukuran inner loop terbaik.
            </p>
          </div>

          {/* VISUAL LAYOUT PREVIEW FOR NECKLACE */}
          <div className="h-44 bg-slate-900/30 rounded-xl border border-slate-900 flex flex-col justify-center items-center relative p-4 uppercase">
            
            {/* Visual avatar bust mockup with dynamic hanging line */}
            <div className="relative w-20 h-20 rounded-full border border-slate-800 bg-slate-950/75 flex items-center justify-center">
              <span className="text-xs font-mono text-slate-650 opacity-40">ADKPP EKSKLUSIF BUST</span>
              
              {/* Necklace string overlay */}
              <div 
                className="absolute border-2 border-amber-500/50 rounded-full transition-all duration-300 pointer-events-none"
                style={{
                  width: `${necklaceLength * 1.5}px`,
                  height: `${necklaceLength * 1.6}px`,
                  top: "2px"
                }}
              />
            </div>

            <span className="font-serif text-xs font-bold text-slate-200 mt-3">{necklaceInfo.name}</span>
            <span className="text-[9px] font-mono text-amber-400">Panjang: {necklaceLength} cm</span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Panjang Rantai Kalung</span>
                <span>40cm - 60cm</span>
              </div>
              <div className="flex justify-between gap-1">
                {[40, 45, 50, 60].map((len) => (
                  <button
                    key={len}
                    onClick={() => setNecklaceLength(len)}
                    className={`flex-1 py-1.5 text-[10px] font-bold border rounded-lg transition duration-200 cursor-pointer ${
                      necklaceLength === len 
                        ? "border-amber-500 text-amber-400 bg-amber-950/20" 
                        : "border-slate-850 text-slate-500 hover:text-slate-350"
                    }`}
                  >
                    {len} cm
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-900/80">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold block">🎭 KRITERIA SARTORIAL</span>
              <p className="text-[11px] text-slate-300 font-sans leading-relaxed mt-1">
                {necklaceInfo.desc}
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
