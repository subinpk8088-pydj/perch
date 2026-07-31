export const WHATSAPP_NUMBER = "919999999999";
export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const CATEGORIES = ["All", "Office", "Dining", "Lounge", "Accent", "Outdoor"];

export const CHAIRS = [
  {
    id: 1,
    slug: "meridian-task-chair",
    name: "Meridian Task Chair",
    category: "Office",
    price: 18999,
    compareAtPrice: 23999,
    material: "Breathable Mesh, Aluminum Base",
    variantLabel: "Headrest",
    variants: ["Without Headrest", "With Headrest"],
    colors: [
      { name: "Graphite", hex: "#1D1D1B" },
      { name: "Steel", hex: "#4A6670" },
    ],
    description:
      "A fully adjustable ergonomic task chair with a breathable mesh back and a synchro-tilt mechanism tuned for full workdays.",
    specs: [
      { label: "Frame", value: "Aluminum base, nylon casters" },
      { label: "Adjustability", value: "Height, tilt, lumbar, 4D armrests" },
      { label: "Weight Capacity", value: "130 kg" },
      { label: "Warranty", value: "5 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=900&q=80",
      "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=900&q=80",
      "https://images.unsplash.com/photo-1505843490701-5be5d1b31f8f?w=900&q=80",
    ],
  },
  {
    id: 2,
    slug: "kessler-executive-chair",
    name: "Kessler Executive Chair",
    category: "Office",
    price: 27999,
    compareAtPrice: 34999,
    material: "Top-Grain Leather, Steel Frame",
    variantLabel: "Size",
    variants: ["Standard", "Tall"],
    colors: [
      { name: "Cognac Leather", hex: "#8B5A2B" },
      { name: "Black Leather", hex: "#1D1D1B" },
    ],
    description:
      "A high-back executive chair in top-grain leather, built for long meetings and longer thinking sessions.",
    specs: [
      { label: "Frame", value: "Steel base, hydraulic lift" },
      { label: "Upholstery", value: "Top-grain leather" },
      { label: "Weight Capacity", value: "140 kg" },
      { label: "Warranty", value: "3 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=900&q=80",
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=900&q=80",
      "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=900&q=80",
    ],
  },
  {
    id: 3,
    slug: "drift-dining-chair",
    name: "Drift Dining Chair",
    category: "Dining",
    price: 8999,
    compareAtPrice: 10999,
    material: "Solid Ash Wood, Woven Cane",
    variantLabel: "Set",
    variants: ["Set of 2", "Set of 4"],
    colors: [
      { name: "Natural Ash", hex: "#C9A876" },
      { name: "Walnut", hex: "#5C4530" },
    ],
    description:
      "A light, stackable dining chair with a woven cane seat and back — solid ash construction that holds up to daily use.",
    specs: [
      { label: "Material", value: "Solid ash wood, cane weave" },
      { label: "Assembly", value: "None required" },
      { label: "Weight Capacity", value: "110 kg" },
      { label: "Warranty", value: "2 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=900&q=80",
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=900&q=80",
      "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=900&q=80",
    ],
  },
  {
    id: 4,
    slug: "harlow-upholstered-dining-chair",
    name: "Harlow Upholstered Dining Chair",
    category: "Dining",
    price: 11499,
    compareAtPrice: 13999,
    material: "Boucle Fabric, Solid Oak Legs",
    variantLabel: "Set",
    variants: ["Set of 2", "Set of 4", "Set of 6"],
    colors: [
      { name: "Oat Boucle", hex: "#EDE6D6" },
      { name: "Sage Boucle", hex: "#8A9A5B" },
    ],
    description:
      "A fully upholstered dining chair in textured bouclé, with tapered solid oak legs for a softer, more residential dining table.",
    specs: [
      { label: "Material", value: "Boucle fabric, solid oak legs" },
      { label: "Assembly", value: "Legs attach on delivery" },
      { label: "Weight Capacity", value: "115 kg" },
      { label: "Warranty", value: "2 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=900&q=80",
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=900&q=80",
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=900&q=80",
    ],
  },
  {
    id: 5,
    slug: "harbor-lounge-chair",
    name: "Harbor Lounge Chair",
    category: "Lounge",
    price: 32999,
    compareAtPrice: 41999,
    material: "Leather, Bent Ply Shell",
    variantLabel: "Configuration",
    variants: ["Chair Only", "Chair + Ottoman"],
    colors: [
      { name: "Cognac Leather", hex: "#8B5A2B" },
      { name: "Black Leather", hex: "#1D1D1B" },
    ],
    description:
      "A mid-century-inspired lounge chair with a bent-plywood shell and supple leather cushions, built to be the best seat in the room.",
    specs: [
      { label: "Shell", value: "Bent plywood, walnut veneer" },
      { label: "Upholstery", value: "Full-grain leather cushions" },
      { label: "Assembly", value: "None required" },
      { label: "Warranty", value: "3 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80",
      "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=900&q=80",
    ],
  },
  {
    id: 6,
    slug: "wells-recliner",
    name: "Wells Recliner",
    category: "Lounge",
    price: 38999,
    compareAtPrice: 47999,
    material: "Velvet Upholstery, Reclining Mechanism",
    variantLabel: "Configuration",
    variants: ["Manual Recline", "Power Recline"],
    colors: [
      { name: "Forest Velvet", hex: "#3F5D45" },
      { name: "Charcoal Velvet", hex: "#3A3A38" },
    ],
    description:
      "A deep, cushioned recliner in soft velvet with a smooth reclining mechanism — built for the end of a long day.",
    specs: [
      { label: "Mechanism", value: "Manual or power recline" },
      { label: "Upholstery", value: "Velvet, high-density foam" },
      { label: "Weight Capacity", value: "150 kg" },
      { label: "Warranty", value: "2 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=900&q=80",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=900&q=80",
    ],
  },
  {
    id: 7,
    slug: "luna-accent-chair",
    name: "Luna Accent Chair",
    category: "Accent",
    price: 16999,
    compareAtPrice: 20999,
    material: "Velvet Upholstery, Brass Legs",
    variantLabel: "Configuration",
    variants: ["Chair Only", "Chair + Ottoman"],
    colors: [
      { name: "Blush Velvet", hex: "#D9A9A0" },
      { name: "Sage Velvet", hex: "#7C8B6C" },
    ],
    description:
      "A curved-back accent chair in soft velvet on slim brass legs — a quiet statement piece for a reading corner.",
    specs: [
      { label: "Frame", value: "Solid wood, foam cushioning" },
      { label: "Legs", value: "Brass-finished steel" },
      { label: "Assembly", value: "Legs attach on delivery" },
      { label: "Warranty", value: "2 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80",
      "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=900&q=80",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=80",
    ],
  },
  {
    id: 8,
    slug: "orbit-swivel-chair",
    name: "Orbit Swivel Chair",
    category: "Accent",
    price: 21999,
    compareAtPrice: 26999,
    material: "Boucle Fabric, Swivel Base",
    variantLabel: "Color",
    variants: ["Oat", "Charcoal"],
    colors: [
      { name: "Oat Boucle", hex: "#EDE6D6" },
      { name: "Charcoal Boucle", hex: "#3A3A38" },
    ],
    description:
      "A round, cocoon-shaped swivel chair in textured bouclé — equally suited to a living room corner or a home office.",
    specs: [
      { label: "Base", value: "360° swivel, powder-coated steel" },
      { label: "Upholstery", value: "Boucle fabric" },
      { label: "Assembly", value: "Base attaches on delivery" },
      { label: "Warranty", value: "2 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=900&q=80",
      "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=900&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80",
    ],
  },
  {
    id: 9,
    slug: "coastline-outdoor-chair",
    name: "Coastline Outdoor Chair",
    category: "Outdoor",
    price: 13999,
    compareAtPrice: 17999,
    material: "Weatherproof Rope, Powder-Coated Aluminum",
    variantLabel: "Set",
    variants: ["Single", "Set of 2"],
    colors: [
      { name: "Natural Rope", hex: "#D8CBB0" },
      { name: "Black Rope", hex: "#2B2B29" },
    ],
    description:
      "A woven outdoor chair built from weatherproof rope on a powder-coated aluminum frame — rated for sun and rain.",
    specs: [
      { label: "Material", value: "Weatherproof rope, aluminum frame" },
      { label: "Weather Rating", value: "UV and water resistant" },
      { label: "Assembly", value: "Required (tools included)" },
      { label: "Warranty", value: "2 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80",
      "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=900&q=80",
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=900&q=80",
    ],
  },
  {
    id: 10,
    slug: "atlas-bar-stool",
    name: "Atlas Bar Stool",
    category: "Dining",
    price: 7499,
    compareAtPrice: 9499,
    material: "Solid Beech, Steel Footrest",
    variantLabel: "Height",
    variants: ["Counter Height (24\")", "Bar Height (30\")"],
    colors: [
      { name: "Natural Beech", hex: "#C9A876" },
      { name: "Black", hex: "#1D1D1B" },
    ],
    description:
      "A simple, sturdy bar stool in solid beech with a steel footrest ring — built for kitchen islands and home bars alike.",
    specs: [
      { label: "Material", value: "Solid beech, steel footrest" },
      { label: "Assembly", value: "Required (tools included)" },
      { label: "Weight Capacity", value: "120 kg" },
      { label: "Warranty", value: "2 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=900&q=80",
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=900&q=80",
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=900&q=80",
    ],
  },
  {
    id: 11,
    slug: "cove-gaming-chair",
    name: "Cove Ergonomic Gaming Chair",
    category: "Office",
    price: 24999,
    compareAtPrice: 29999,
    material: "PU Leather, Steel Frame",
    variantLabel: "Configuration",
    variants: ["Standard", "With Footrest"],
    colors: [
      { name: "Black / Steel", hex: "#1D1D1B" },
      { name: "Black / Mustard", hex: "#D1A054" },
    ],
    description:
      "A full-recline ergonomic chair with 4D armrests and a steel frame, built for long sessions at a desk or a controller.",
    specs: [
      { label: "Recline", value: "Up to 155°" },
      { label: "Frame", value: "Steel, PU leather upholstery" },
      { label: "Weight Capacity", value: "135 kg" },
      { label: "Warranty", value: "3 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=900&q=80",
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=900&q=80",
      "https://images.unsplash.com/photo-1505843490701-5be5d1b31f8f?w=900&q=80",
    ],
  },
  {
    id: 12,
    slug: "folded-outdoor-lounger",
    name: "Folded Outdoor Lounger",
    category: "Outdoor",
    price: 17999,
    compareAtPrice: 21999,
    material: "Teak Wood, Quick-Dry Cushion",
    variantLabel: "Configuration",
    variants: ["Chair Only", "Chair + Side Table"],
    colors: [
      { name: "Natural Teak", hex: "#B8926A" },
      { name: "Grey Cushion", hex: "#8C8074" },
    ],
    description:
      "A foldable teak lounger with a quick-dry cushion, adjustable to five recline positions — built for poolside or patio.",
    specs: [
      { label: "Material", value: "Solid teak, quick-dry foam cushion" },
      { label: "Positions", value: "5-position adjustable recline" },
      { label: "Assembly", value: "None required" },
      { label: "Warranty", value: "2 years" },
    ],
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900&q=80",
      "https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=900&q=80",
      "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=900&q=80",
    ],
  },
];

export const getChairBySlug = (slug) => CHAIRS.find((c) => c.slug === slug);
