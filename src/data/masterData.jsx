// src/data/masterData.js

export const CABANG_RS = [
  { id: "utara", name: "RS Cabang Utara" },
  { id: "selatan", name: "RS Cabang Selatan" },
  { id: "timur", name: "RS Cabang Timur" },
];

export const SESI_MAKAN = [
  {
    id: "sarapan",
    name: "Sarapan Pagi",
    time: "06:00 – 08:00",
    deadline: "05:00",
  },
  {
    id: "siang",
    name: "Makan Siang",
    time: "11:30 – 13:00",
    deadline: "10:00",
  },
  {
    id: "malam",
    name: "Makan Malam",
    time: "17:00 – 19:00",
    deadline: "15:30",
  },
];

export const PANTANGAN_LIST = [
  { id: "🚫🥩", label: "Tanpa Daging Sapi" },
  { id: "🚫🐓", label: "Tanpa Ayam" },
  { id: "🚫🐟", label: "Tanpa Ikan" },
  { id: "🚫🦐", label: "Tanpa Seafood" },
  { id: "🚫🥛", label: "Tanpa Susu / Diary" },
  { id: "🚫🍬", label: "Rendah Gula (Diabetes)" },
];

export const ASURANSI_LIST = [
  "BPJS",
  "AXA",
  "Allianz",
  "Prudential",
  "Mandiri Inhealth",
];

export const MENU_MAKANAN = [
  { id: 1, name: "Bubur Ayam Gurih", type: "sarapan", restrictions: ["🚫🐓"] },
  {
    id: 2,
    name: "Nasi Tim Ikan Kakap",
    type: "sarapan",
    restrictions: ["🚫🐟"],
  },
  {
    id: 3,
    name: "Omelet Putih Telur & Toast",
    type: "sarapan",
    restrictions: ["🚫🥛"],
  },
  {
    id: 4,
    name: "Oatmeal Buah Segar (Rendah Gula)",
    type: "sarapan",
    restrictions: ["🚫🍬"],
  },
  {
    id: 5,
    name: "Nasi Sup Daging Sapi Bening",
    type: "siang",
    restrictions: ["🚫🥩"],
  },
  {
    id: 6,
    name: "Pencok Ikan Salmon & Sayur Rebus",
    type: "siang",
    restrictions: ["🚫🐟", "🚫🦐"],
  },
  {
    id: 7,
    name: "Ayam Bakar Fillet & Capcay",
    type: "siang",
    restrictions: ["🚫🐓"],
  },
  {
    id: 8,
    name: "Soto Ayam Madura (Tanpa Santan)",
    type: "malam",
    restrictions: ["🚫🐓"],
  },
  { id: 9, name: "Tim Tahu Tuna Kukus", type: "malam", restrictions: ["🚫🐟"] },
  {
    id: 10,
    name: "Sapi Lada Hitam Lembut",
    type: "malam",
    restrictions: ["🚫🥩"],
  },
  {
    id: 11,
    name: "Sup Seafood Komplit",
    type: "siang",
    restrictions: ["🚫🦐", "🚫🐟"],
  },
];
