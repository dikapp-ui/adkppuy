import { JewelryItem } from "../types";

export const initialJewelryInventory: JewelryItem[] = [
  {
    id: "jewel_1",
    name: "adkpp eksklusif Royal Skeleton Chronograph",
    price: 345, // Rp 345,000,000 / simplified in Millions IDR
    category: "watch",
    rarity: "Stellar/1-of-1",
    materials: ["Platinum 950", "Sapphire Crystal Case back", "23-Jewels Automatic Movement", "Crocodile Leather Strap"],
    size: "42mm Case Diameter",
    description: "Karya agung jam tangan skeleton mekanik otomatis, memperlihatkan tarian gir presisi tinggi berlapis emas putih 18K. Dilengkapi dengan kalender perpetual lunar fase dan ketahanan air hingga kedalaman 100 meter.",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=85",
    accentColor: "#d4af37", // Royal Gold
    gemWeight: "0.5 Carat Diamond indices",
    brand: "Chrono-adkpp eksklusif Boutique",
    isCustomizable: true,
    serialNumber: "SN-AE99-8801",
  },
  {
    id: "jewel_2",
    name: "Astral Dewdrop White Diamond Pendant",
    price: 185, // Million IDR
    category: "necklace",
    rarity: "Masterpiece",
    materials: ["18K White Gold", "VVS1 D-Color Pear Cut Diamond", "Platinum Micro-chain"],
    size: "Adjustable length 45-50cm",
    description: "Kalung liontin berlian berbentuk tetesan embun surgawi (pear-cut) yang bergoyang anggun menangkap pendaran cahaya. Berlian bersertifikat GIA dengan kejernihan sempurna VVS1, memancarkan api optik biru violet yang legendaris.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=85",
    accentColor: "#3b82f6", // Sapphire Blue
    gemWeight: "2.4 Carat Cushion Diamond",
    brand: "adkpp eksklusif High Fine Jewels",
    isCustomizable: true,
    serialNumber: "SN-NK85-1102",
  },
  {
    id: "jewel_3",
    name: "Valkyrie Cushion-Cut Emerald Solitaire Ring",
    price: 220, // Million IDR
    category: "ring",
    rarity: "Stellar/1-of-1",
    materials: ["18K Yellow Gold Shank", "Natural Colombian Emerald", "Platinum Claw-prongs"],
    size: "Diameter 17.5mm (Size 14)",
    description: "Cincin pusaka legendaris yang memancarkan pendar hijau hutan magis dari batu zamrud alami Kolombia utuh berukuran besar. Dipeluk cakar platinum kokoh di atas lingkaran emas murni bertatahkan berlian mikro-pavé.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=85",
    accentColor: "#10b981", // Emerald Green
    gemWeight: "3.2 Carat Colombian Emerald",
    brand: "Gaea Imperial Goldsmiths",
    isCustomizable: true,
    serialNumber: "SN-RG33-4903",
  },
  {
    id: "jewel_4",
    name: "Seraphim Platinum Blossom Diamond Bangle",
    price: 195, // Million IDR
    category: "bracelet",
    rarity: "Elite",
    materials: ["Solid Platinum 950", "VVS2 Round Brilliant Cut Pink Diamonds", "Invisible Lock Guard"],
    size: "Inner circumference 16cm",
    description: "Gelang bertingkat baja mulia platinum padat dengan model koral mekar, diselingi berlian merah muda bulat brilian. Sangat lentur berkat sendi mikro titanium internal yang dipatenkan untuk kenyamanan pergelangan tangan Anda.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=85",
    accentColor: "#ec4899", // Diamond Rose
    gemWeight: "1.8 Carat Fancy Pink Diamond",
    brand: "adkpp eksklusif High Fine Jewels",
    isCustomizable: true,
    serialNumber: "SN-BR07-5504",
  },
  {
    id: "jewel_5",
    name: "G-CHRONO Horizon Carbon Jet-Black",
    price: 98, // Million IDR
    category: "watch",
    rarity: "Elite",
    materials: ["Forged Carbon Composite Case", "Grade 5 Titanium Bezel", "Skeletonized Rubber Strap"],
    size: "44mm Sport Case",
    description: "Jam tangan sport avant-garde dengan sasis serat karbon tempaan bersuhu ekstrem yang sangat ringan namun antipeluru. Bezel titanium abrasif dengan warna abu arang pekat maskulin, mesin jam mekanis dengan cadangan daya 72 jam.",
    image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=85",
    accentColor: "#ef4444", // Fire Red
    gemWeight: "N/A",
    brand: "Horizon Chronometrics",
    isCustomizable: false,
    serialNumber: "SN-WA21-9980",
  },
  {
    id: "jewel_6",
    name: "Oceanic Heart Infinite Sapphire Collar",
    price: 410, // Million IDR
    category: "necklace",
    rarity: "Stellar/1-of-1",
    materials: ["Platinum 950", "Royal Blue Madagascar Sapphires", "D-color Marquise-cut Diamonds"],
    size: "Adjustable 42cm inner loop",
    description: "Kalung mewah terstruktur tinggi dengan untaian safir biru royal Madagaskar murni berdampingan dengan berlian marquise memanjang, melahirkan ilusi seperti gelombang samudera beku yang eksklusif.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=85",
    accentColor: "#2563eb", // Deep Royal Blue
    gemWeight: "8.5 Carat Total Blue Sapphire",
    brand: "Imperial House of Sapphire",
    isCustomizable: true,
    serialNumber: "SN-NK11-0945",
  },
  {
    id: "jewel_7",
    name: "Celestia Lunar Drop Amethyst Studs",
    price: 65, // Million IDR
    category: "earring",
    rarity: "Classic",
    materials: ["18K White Gold Studs", "Natural Deep Purple Siberian Amethyst", "Screw-back Security Locks"],
    size: "8mm Diameter",
    description: "Koleksi anting giwang kancing yang memancarkan kejernihan warna ungu bangsawan dari batu kecubung Siberia pilihan. Potongan bulat sempurna yang merefleksikan cahaya ungu mistis berbalut emas putih berkilau.",
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=600&q=85",
    accentColor: "#a855f7", // Royal Purple
    gemWeight: "4.2 Carat Total Weight",
    brand: "Gaea Imperial Goldsmiths",
    isCustomizable: true,
    serialNumber: "SN-ER42-3021",
  },
  {
    id: "jewel_8",
    name: "Eternity Trinity Intertwined Ring Set",
    price: 115, // Million IDR
    category: "ring",
    rarity: "Classic",
    materials: ["18K Yellow Gold", "18K Rose Gold", "18K White Gold", "Brilliant Micro D-Diamonds"],
    size: "Diameter 16.5mm (Size 12 & 13)",
    description: "Tiga buah cincin emas warna berbeda saling merangkul menyimbolkan Cinta abadi, Kesetiaan mutlak, dan Persahabatan tak terhingga. Dihias oleh barisan berlian murni ukuran mikro-massa yang dirajut di sekeliling permukaan luar.",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=600&q=85",
    accentColor: "#f59e0b", // Amber gold
    gemWeight: "0.8 Carat micro diamonds",
    brand: "Chrono-adkpp eksklusif Boutique",
    isCustomizable: true,
    serialNumber: "SN-RG-Trinity",
  }
];

export const staticMetals = [
  { id: "platinum", name: "Platinum 950 (Murni 95%)", hex: "#e5e7eb", rate: 1.25, badge: "🛡️ Ultra-Mulia" },
  { id: "gold18k", name: "Emas Kuning Royal 18K", hex: "#eab308", rate: 1.0, badge: "⭐ Klasik Dinasti" },
  { id: "rosegold", name: "Emas Merah Muda (Rose Gold) 18K", hex: "#f43f5e", rate: 1.08, badge: "🌸 Romantis Elegan" },
  { id: "damascus_steel", name: "Baja Damaskus Meteorit", hex: "#4b5563", rate: 0.85, badge: "🌌 Tekstur Kosmis" }
];

export const staticGemstones = [
  { id: "diamond", name: "Brilliant D-Color Diamond", emoji: "💎", color: "#e2e8f0", multiplier: 1.5, text: "VVS1 Clarity" },
  { id: "emerald", name: "Colombian Green Emerald", emoji: "🟢", color: "#10b981", multiplier: 1.35, text: "Intense Viridian" },
  { id: "sapphire", name: "Ceylan Royal Blue Sapphire", emoji: "🔵", color: "#3b82f6", multiplier: 1.25, text: "Velvet Azure" },
  { id: "ruby", name: "Burmese Pigeon-Blood Ruby", emoji: "🔴", color: "#ef4444", multiplier: 1.4, text: "Vibrant Crimson" },
  { id: "amethyst", name: "Siberian Orchid Amethyst", emoji: "💜", color: "#a855f7", multiplier: 0.9, text: "Mystical Violet" },
  { id: "none", name: "Tanpa Batu Permata (Sartorial Polos)", emoji: "✖️", color: "#6b7280", multiplier: 0, text: "Minimalist Solid" }
];
