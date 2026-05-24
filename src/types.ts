/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface JewelryItem {
  id: string;
  name: string;
  price: number; // in Millions IDR (e.g. 15 means Rp 15,000,000) or thousands for smaller items
  category: "watch" | "necklace" | "ring" | "bracelet" | "earring";
  rarity: "Classic" | "Elite" | "Masterpiece" | "Stellar/1-of-1";
  materials: string[]; // e.g., ["18K White Gold", "VVS1 Diamond", "Sapphire Crystal"]
  size: string; // e.g., "40mm Case", "Adjustable 45cm", "Size 16", "Standard"
  description: string;
  image: string; // Unsplash URLs
  accentColor: string; // Hex color for styling accent (e.g., #d4af37, #3b82f6)
  gemWeight?: string; // e.g., "1.5 Carat", "N/A"
  brand: string; // e.g., "Chrono-adkpp eksklusif", "AURA Labs"
  isCustomizable: boolean;
  isSold?: boolean;
  serialNumber: string; // Dynamic simulated unique id
}

export interface EngravingConfig {
  itemId: string;
  metalType: "platinum" | "gold18k" | "rosegold" | "damascus_steel";
  gemType: "diamond" | "emerald" | "sapphire" | "ruby" | "amethyst" | "none";
  engravedText: string;
  sizeSelected: string;
  estimatedCost: number;
}

export interface ScannerPhotoResult {
  itemName: string;
  identifiedCategory: "watch" | "necklace" | "ring" | "bracelet" | "earring" | "unknown";
  metalPurity: string; // e.g. "18K Gold (75.0%)" or "Platinum 950"
  gemstoneGrade: string; // e.g. "VVS1 D-Color Diamond" or "Natural Untreated Emerald"
  estimatedMarketValueMin: number; // in Millions IDR
  estimatedMarketValueMax: number; // in Millions IDR
  authenticityRating: number; // percentage (e.g. 98)
  expertReview: string;
  heritageEra: string; // e.g. "Modern Sartorial 2024" or "Vintage Deco 1930"
}

export interface CartItem {
  item: JewelryItem;
  quantity: number;
}
