import React, { useState } from "react";
import { Search, SlidersHorizontal, Heart, ShieldCheck, Tag, Info, Sparkles, X, Gem, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { JewelryItem } from "../types";

interface JewelryGalleryProps {
  inventory: JewelryItem[];
  onAddToCart: (item: JewelryItem) => void;
  vaultBalance: number;
  onAddNewListing: (item: JewelryItem) => void;
}

export default function JewelryGallery({
  inventory,
  onAddToCart,
  vaultBalance,
  onAddNewListing,
}: JewelryGalleryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedRarity, setSelectedRarity] = useState<string>("all");
  const [showDeclarationForm, setShowDeclarationForm] = useState(false);
  const [selectedItemDetail, setSelectedItemDetail] = useState<JewelryItem | null>(null);

  // Form State for User File Upload / Jewel Declaration
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCategory, setNewCategory] = useState<"watch" | "necklace" | "ring" | "bracelet" | "earring">("ring");
  const [newRarity, setNewRarity] = useState<"Classic" | "Elite" | "Masterpiece" | "Stellar/1-of-1">("Elite");
  const [newSize, setNewSize] = useState("");
  const [newMaterials, setNewMaterials] = useState("");
  const [newGemWeight, setNewGemWeight] = useState("");
  const [newBrand, setNewBrand] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newImagePreview, setNewImagePreview] = useState<string>("");
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [formSuccessMsg, setFormSuccessMsg] = useState("");

  const categories = [
    { value: "all", label: "✨ Semua Koleksi" },
    { value: "watch", label: "⌚ Jam Tangan" },
    { value: "necklace", label: "📿 Liontin & Kalung" },
    { value: "ring", label: "💍 Cincin Mahkota" },
    { value: "bracelet", label: "🎖️ Gelang Platina" },
    { value: "earring", label: "💎 Anting Kecubung" },
  ];

  // Drag-and-drop Image Upload Handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setNewImagePreview(ev.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setNewImagePreview(ev.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const loadPresetJewelry = () => {
    setNewName("Sartorial Classic Obsidian Chronometer");
    setNewPrice("320");
    setNewCategory("watch");
    setNewRarity("Elite");
    setNewSize("42mm Dial Case");
    setNewMaterials("Damascus Steel Bezel, Alcantara Leather Cuff, Sapphire Polish");
    setNewGemWeight("N/A");
    setNewBrand("Horizon Chronometrics");
    setNewDescription("Setelan jam tangan dapper arang maskulin yang sangat presisi, dipadukan serasi dengan kemeja kerah tinggi dapper tuxedo. Sangat dandy, berkharisma tinggi.");
    setNewImagePreview("https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=85");
    setFormSuccessMsg("Preset foto dan spesifikasi dapper berhasil dimuat!");
    setTimeout(() => setFormSuccessMsg(""), 3000);
  };

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice) return;

    const materialsArray = newMaterials
      ? newMaterials.split(",").map((m) => m.trim())
      : ["Platinum Alloy", "Simulated Cubic Zirconia"];

    const defaultImages = {
      watch: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=85",
      necklace: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=85",
      ring: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=85",
      bracelet: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=85",
      earring: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=85"
    };

    const colorsMap = {
      "Classic": "#6b7280",
      "Elite": "#3b82f6",
      "Masterpiece": "#a855f7",
      "Stellar/1-of-1": "#d4af37"
    };

    const declaredItem: JewelryItem = {
      id: `custom_${Date.now()}`,
      name: newName,
      price: parseFloat(newPrice),
      category: newCategory,
      rarity: newRarity,
      materials: materialsArray,
      size: newSize || "Ukuran Universal (Adjustable)",
      description: newDescription || "Perhiasan pusaka keluarga terdaftar secara sirkular.",
      image: newImagePreview || defaultImages[newCategory],
      accentColor: colorsMap[newRarity] || "#d4af37",
      gemWeight: newGemWeight || "0.5 Carat",
      brand: newBrand || "Koleksi Mandiri",
      isCustomizable: true,
      serialNumber: `SN-DECL-${Math.floor(Math.random() * 9000 + 1000)}`,
    };

    onAddNewListing(declaredItem);

    // Reset Form
    setNewName("");
    setNewPrice("");
    setNewCategory("ring");
    setNewRarity("Elite");
    setNewSize("");
    setNewMaterials("");
    setNewGemWeight("");
    setNewBrand("");
    setNewDescription("");
    setNewImagePreview("");
    
    setFormSuccessMsg("Aksesoris berharga Anda berhasil diverifikasi & dipajang di Galeri ADKPP Eksklusif!");
    setTimeout(() => {
      setFormSuccessMsg("");
      setShowDeclarationForm(false);
    }, 4000);
  };

  // Filter Algorithm
  const filteredItems = inventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.materials.some((m) => m.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesRarity = selectedRarity === "all" || item.rarity === selectedRarity;

    return matchesSearch && matchesCategory && matchesRarity;
  });

  return (
    <div className="space-y-8">
      
      {/* HEADER HERO AREA */}
      <div className="relative rounded-3xl overflow-hidden border border-amber-500/10 bg-slate-900/10 p-8 sm:p-12 shadow-inner">
        <div className="absolute inset-0 bg-radial-glow opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest text-amber-400 bg-amber-950/40 border border-amber-500/20 uppercase font-bold">
            <Sparkles className="h-3 w-3 animate-pulse" /> Kurasi Perhiasan & Jam Mewah
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif tracking-tight text-white leading-tight">
            Pesona Eksklusif <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-105 font-italics">adkpp eksklusif Fine Accessories.</span>
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed font-sans max-w-lg">
            Temukan arloji presisi mekanis legendaris, kilau abadi cincin berlian VVS1, kalung liontin mulia, dan mahakarya ornamen sirkular bersertifikat otentik penuh.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setShowDeclarationForm(!showDeclarationForm)}
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-600 hover:opacity-90 active:scale-98 transition text-slate-950 font-bold text-xs uppercase tracking-wider font-display shadow-md flex items-center gap-2 cursor-pointer"
            >
              👑 Rilis Konsinyasi / Jual Emas Anda
            </button>
            <a
              href="#gallery-items"
              className="px-5 py-2.5 rounded-lg border border-amber-500/30 text-amber-300 hover:bg-amber-500/10 transition text-xs font-bold uppercase tracking-wider font-display flex items-center justify-center"
            >
              Jelajahi Galeri ↓
            </a>
          </div>
        </div>

        {/* Floating Abstract Golden Ornament Accent */}
        <div className="absolute right-10 bottom-0 select-none opacity-10 pointer-events-none lg:opacity-30">
          <div className="w-64 h-64 rounded-full border border-amber-400 animate-spin-sonar" />
        </div>
      </div>

      {/* SEARCH AND FILTERS */}
      <div id="gallery-items" className="bg-slate-900/20 rounded-2xl border border-slate-900 p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 justify-between items-center">
          
          {/* Search Field */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Cari safir, emas putih, brand Chrono-adkpp eksklusif, VVS1..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs font-mono rounded-xl border border-slate-800 bg-slate-950/80 pl-10 pr-4 py-3 focus:border-amber-500/50 focus:outline-none focus:ring-1 focus:ring-amber-500/10 text-white placeholder:text-slate-600"
            />
          </div>

          {/* Rarity Selector */}
          <div className="flex items-center space-x-2 w-full md:w-auto">
            <SlidersHorizontal className="h-4 w-4 text-amber-500 shrink-0" />
            <select
              value={selectedRarity}
              onChange={(e) => setSelectedRarity(e.target.value)}
              className="w-full md:w-44 text-xs font-mono rounded-xl border border-slate-800 bg-slate-950 px-3 py-3 focus:border-amber-500/50 focus:outline-none text-slate-350"
            >
              <option value="all">👑 Tampilkan Kelas (All)</option>
              <option value="Classic">Classic Tiers</option>
              <option value="Elite">Elite Collection</option>
              <option value="Masterpiece">Masterpiece Gems</option>
              <option value="Stellar/1-of-1">Stellar 1-of-1 Heritage</option>
            </select>
          </div>

        </div>

        {/* Category Horizontal Filter Pill Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-900/60">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-lg text-xs tracking-wider transition-all font-display uppercase font-bold cursor-pointer ${
                selectedCategory === cat.value
                  ? "bg-amber-950/60 border border-amber-500/30 text-amber-400"
                  : "bg-slate-950/40 border border-transparent text-slate-400 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* CO-SIGNMENT / DECLARATION EXPANDABLE FORM */}
      <AnimatePresence>
        {showDeclarationForm && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="border border-amber-500/20 bg-slate-900/10 backdrop-blur-md rounded-2xl p-5 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-amber-600 to-yellow-300" />
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-amber-300">🛰️ Daftarkan Kepemilikan Emas / Aksesoris Pusaka Anda</h3>
                <p className="text-[11px] font-mono text-slate-400 leading-normal">
                  Ajukan verifikasi koleksi aksesoris pribadi Anda untuk dipajang atau dimodifikasi ulang dengan laser lab di ADKPP Eksklusif.
                </p>
              </div>
              <button 
                onClick={() => setShowDeclarationForm(false)}
                className="p-1 px-2.5 rounded bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-900 text-xs font-mono"
              >
                Tutup ✕
              </button>
            </div>

            {formSuccessMsg && (
              <div className="mb-4 text-xs font-mono text-center p-3 rounded bg-emerald-950/80 border border-emerald-500/30 text-emerald-400">
                ✔️ {formSuccessMsg}
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-3">
              
              {/* Form Input fields */}
              <form onSubmit={handleCreateListing} className="md:col-span-2 grid gap-4 grid-cols-1 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1">Nama Perhiasan / Arloji *</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Cincin Safir Biru Warisan 1982"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    required
                    className="w-full text-xs font-mono rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 focus:border-amber-500/50 focus:outline-none text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1">Estimasi Harga (Juta IDR) *</label>
                  <input 
                    type="number" 
                    placeholder="Contoh: 150 (berarti Rp 150 Juta)"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    required
                    min={1}
                    className="w-full text-xs font-mono rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 focus:border-amber-500/50 focus:outline-none text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1">Kategori Utama</label>
                  <select 
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full text-xs font-mono rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 focus:border-amber-500/50 focus:outline-none text-slate-300"
                  >
                    <option value="watch">⌚ Jam Tangan (Chronometer)</option>
                    <option value="necklace">📿 Kalung Liontin (Necklace)</option>
                    <option value="ring">💍 Cincin Kawin & Solitaire</option>
                    <option value="bracelet">🎖️ Gelang / Bangle (Bracelet)</option>
                    <option value="earring">💎 Anting / Giwang (Earring)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1">Kelas Koleksi (Rarity)</label>
                  <select 
                    value={newRarity}
                    onChange={(e) => setNewRarity(e.target.value as any)}
                    className="w-full text-xs font-mono rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 focus:border-amber-500/50 focus:outline-none text-slate-300"
                  >
                    <option value="Classic">Classic Tiers (Simpel Mulia)</option>
                    <option value="Elite">Elite Collection (Sertifikasi GIA)</option>
                    <option value="Masterpiece">Masterpiece Gems (Langka Tinggi)</option>
                    <option value="Stellar/1-of-1">Stellar 1-of-1 (Satu-satunya di Dunia)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1">Dimensi / Ukuran Lingkar</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Diameter 18mm / Panjang 45cm"
                    value={newSize}
                    onChange={(e) => setNewSize(e.target.value)}
                    className="w-full text-xs font-mono rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 focus:border-amber-500/50 focus:outline-none text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-slate-455 uppercase mb-1">Daftar Bahan Mulia (Pisahkan koma)</label>
                  <input 
                    type="text" 
                    placeholder="Emas 18K, Berlian 0.5 ct, Zamrud Kolombia"
                    value={newMaterials}
                    onChange={(e) => setNewMaterials(e.target.value)}
                    className="w-full text-xs font-mono rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 focus:border-amber-500/50 focus:outline-none text-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-mono text-slate-450 uppercase mb-1">Sejarah, Riwayat, & Sertifikasi Gemstone</label>
                  <textarea 
                    rows={2}
                    placeholder="Ceritakan asal mula perhiasan mewah Anda atau sertifikasi lab tambang..."
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    className="w-full text-xs font-mono rounded-lg border border-slate-800 bg-slate-950 p-2.5 focus:border-amber-500/50 focus:outline-none text-white"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center justify-between border-t border-slate-900 pt-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={loadPresetJewelry}
                      className="px-3 py-1.5 rounded border border-amber-500/30 text-[10px] font-mono text-amber-400 hover:bg-amber-500/10 cursor-pointer"
                    >
                      🤵 Load Presets (Foto Pria Tuxedo Elegan)
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-600 hover:brightness-110 font-bold font-display text-xs uppercase text-slate-950 shadow-md cursor-pointer"
                  >
                    Daftarkan Ke Toko ADKPP Eksklusif 📡
                  </button>
                </div>
              </form>

              {/* Drag drop files panel */}
              <div className="flex flex-col space-y-3">
                <label className="block text-[10px] font-mono text-slate-450 uppercase">
                  Media Foto Aksesoris (Drag & Drop)
                </label>

                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`relative border border-dashed rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all min-h-[160px] ${
                    dragActive 
                      ? "border-amber-400 bg-amber-950/20" 
                      : newImagePreview 
                      ? "border-emerald-500 bg-emerald-950/5" 
                      : "border-slate-800 bg-slate-950/50 hover:border-slate-700"
                  }`}
                >
                  {newImagePreview ? (
                    <div className="relative group w-full h-[140px] rounded-lg overflow-hidden border border-slate-800">
                      <img 
                        src={newImagePreview} 
                        alt="Uploaded preview" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <button
                          type="button"
                          onClick={() => setNewImagePreview("")}
                          className="px-2 py-1 bg-red-500 text-white font-mono text-[9px] uppercase font-bold rounded cursor-pointer"
                        >
                          Hapus Foto ✕
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 pointer-events-none">
                      <span className="text-xl">📷</span>
                      <p className="text-[10px] font-mono text-slate-400 leading-normal max-w-[180px] mx-auto">
                        Taruh file foto aksesoris / jam Anda di sini, atau klik tombol di bawah.
                      </p>
                      <label className="inline-block mt-1 px-3 py-1 bg-slate-950 border border-slate-800 text-amber-400 rounded text-[9px] font-mono uppercase tracking-wider font-bold pointer-events-auto cursor-pointer hover:bg-slate-800">
                        Pilih File
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden" 
                        />
                      </label>
                    </div>
                  )}
                </div>

                <div>
                  <input 
                    type="text" 
                    placeholder="Atau tempel Link URL Gambar..."
                    value={newImagePreview.startsWith("data:") ? "" : newImagePreview}
                    onChange={(e) => setNewImagePreview(e.target.value)}
                    className="w-full text-[10px] font-mono rounded border border-slate-800 bg-slate-950 px-2 py-1.5 text-slate-300 text-center focus:outline-none"
                  />
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GALLERY GRID */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredItems.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-slate-900/10 rounded-2xl border border-dashed border-slate-800">
            <div className="w-12 h-12 rounded-full border border-dashed border-amber-500/20 flex items-center justify-center text-slate-650 mx-auto mb-3">
              <Gem className="h-5 w-5" />
            </div>
            <p className="font-mono text-xs text-slate-500">Koleksi aksesoris yang Anda cari tidak ditemukan.</p>
            <button
              onClick={() => { setSearchTerm(""); setSelectedCategory("all"); setSelectedRarity("all"); }}
              className="mt-3 text-[10px] uppercase font-mono text-amber-400 font-bold hover:underline"
            >
              Reset Filter Pencarian
            </button>
          </div>
        ) : (
          filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              className="group relative rounded-2xl border border-slate-900 bg-slate-950 overflow-hidden hover-gold-card transition-all duration-300 flex flex-col justify-between"
            >
              
              {/* Product Badge Area */}
              <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                <span className="px-2 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider font-extrabold text-white" style={{ backgroundColor: item.accentColor }}>
                  {item.rarity}
                </span>
                {item.isCustomizable && (
                  <span className="px-2 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider font-bold bg-slate-950/80 border border-amber-500/30 text-amber-400">
                    🪄 Customizable
                  </span>
                )}
              </div>

              {/* Product Visual */}
              <div className="relative aspect-square overflow-hidden border-b border-slate-900 bg-slate-900/40 select-none">
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Micro Serial Overlay */}
                <div className="absolute bottom-2 left-2 bg-slate-950/70 backdrop-blur-xs px-2 py-0.5 rounded text-[8px] font-mono text-slate-400 border border-slate-850">
                  {item.serialNumber}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-bold">
                    {item.brand}
                  </span>
                  <h3 className="font-serif text-sm font-bold text-slate-200 mt-1 line-clamp-1 group-hover:text-amber-300 transition duration-300">
                    {item.name}
                  </h3>
                  <p className="text-[11px] font-sans text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Specs Pill Summary */}
                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-900 pt-3">
                  {item.materials.slice(0, 2).map((mat, i) => (
                    <span key={i} className="text-[9px] font-mono bg-slate-900 text-slate-450 px-1.5 py-0.5 rounded border border-slate-850">
                      {mat}
                    </span>
                  ))}
                  {item.gemWeight && item.gemWeight !== "N/A" && (
                    <span className="text-[9px] font-mono bg-amber-950/20 text-yellow-500 px-1.5 py-0.5 rounded border border-amber-900/30">
                      🔹 {item.gemWeight}
                    </span>
                  )}
                </div>

                {/* CTA / Price row */}
                <div className="mt-4 pt-3 border-t border-slate-900/60 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Harga Reservasi</span>
                    <span className="text-sm font-black text-amber-400 bg-clip-text">
                      Rp {item.price.toLocaleString("id-ID")} Jt
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setSelectedItemDetail(item)}
                      className="p-2 rounded bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-white transition cursor-pointer"
                      title="Detail Spesifikasi"
                    >
                      <Info className="h-3.5 w-3.5" />
                    </button>
                    {item.isSold ? (
                      <span className="px-3 py-1.5 rounded-lg bg-red-950/50 border border-red-500/30 text-red-400 font-bold text-[10px] uppercase tracking-wider font-mono">
                        HABIS SOLD
                      </span>
                    ) : (
                      <button
                        onClick={() => onAddToCart(item)}
                        className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-600 hover:opacity-95 text-slate-950 font-bold text-[10px] uppercase tracking-wider font-display cursor-pointer transition shadow-sm active:scale-95"
                      >
                        Pesan ➕
                      </button>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* DETAIL MODAL DRAWER */}
      <AnimatePresence>
        {selectedItemDetail && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItemDetail(null)}
              className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-x-4 bottom-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-xl w-full z-50 bg-slate-950 border border-amber-500/20 rounded-2xl p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto"
            >
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-black">
                    {selectedItemDetail.brand} • SERTIFIKASI RESMI
                  </span>
                  <h2 className="font-serif text-xl font-bold text-slate-100">{selectedItemDetail.name}</h2>
                </div>
                <button 
                  onClick={() => setSelectedItemDetail(null)}
                  className="p-1 px-2.5 rounded bg-slate-900 text-slate-400 hover:text-white"
                >
                  Tutup ✕
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="aspect-square rounded-xl overflow-hidden border border-slate-900 bg-slate-900/20 select-none">
                  <img 
                    src={selectedItemDetail.image} 
                    alt={selectedItemDetail.name} 
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3 font-sans text-xs">
                  <div>
                    <h4 className="font-bold font-mono text-[10px] text-slate-500 uppercase">Sejarah & Filosofi</h4>
                    <p className="text-slate-300 leading-relaxed mt-0.5">{selectedItemDetail.description}</p>
                  </div>

                  <div>
                    <h4 className="font-bold font-mono text-[10px] text-slate-500 uppercase">Metadata Material & Karat</h4>
                    <ul className="list-disc pl-4 space-y-1 mt-1 text-slate-400 leading-normal">
                      {selectedItemDetail.materials.map((mat, idx) => (
                        <li key={idx}>{mat}</li>
                      ))}
                      {selectedItemDetail.gemWeight && selectedItemDetail.gemWeight !== "N/A" && (
                        <li>Total Carat Purity: <b>{selectedItemDetail.gemWeight}</b></li>
                      )}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-900">
                    <div>
                      <h5 className="font-mono text-[9px] text-slate-500 uppercase">Nomor Seri GIA</h5>
                      <p className="font-mono text-amber-400 font-bold">{selectedItemDetail.serialNumber}</p>
                    </div>
                    <div>
                      <h5 className="font-mono text-[9px] text-slate-500 uppercase">Spesifikasi Ukuran</h5>
                      <span className="font-medium text-slate-300 block leading-tight">{selectedItemDetail.size}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal footer call to action */}
              <div className="pt-4 border-t border-slate-900 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Total Estimasi Transaksi</span>
                  <div className="text-xl font-bold text-amber-400">Rp {selectedItemDetail.price.toLocaleString()} Juta</div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onAddToCart(selectedItemDetail);
                      setSelectedItemDetail(null);
                    }}
                    disabled={selectedItemDetail.isSold}
                    className="px-5 py-3 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-600 hover:brightness-110 disabled:bg-slate-900 disabled:text-slate-600 text-slate-950 font-bold font-display text-xs uppercase cursor-pointer"
                  >
                    {selectedItemDetail.isSold ? "HABIS SECURE" : "MASUKKAN KANTUNG +"}
                  </button>
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
