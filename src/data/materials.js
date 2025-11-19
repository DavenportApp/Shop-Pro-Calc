export const materials = [
  {
    category: "Steel",
    materials: [
      {
        name: "Low Carbon Steel",
        description: "Soft, easily machined steel with low carbon content (0.05-0.30%)",
        applications: "General purpose, structural applications, automotive parts",
        cuttingSpeed: "100-150 SFPM",
        drillType: "HSS, Carbide",
        lubricant: "Cutting oil or coolant recommended"
      },
      {
        name: "Medium Carbon Steel",
        description: "Moderate hardness steel with medium carbon content (0.30-0.60%)",
        applications: "Gears, shafts, machinery parts",
        cuttingSpeed: "80-120 SFPM",
        drillType: "HSS, Carbide",
        lubricant: "Cutting oil required"
      },
      {
        name: "High Carbon Steel",
        description: "Hard steel with high carbon content (0.60-1.70%)",
        applications: "Tools, springs, cutting instruments",
        cuttingSpeed: "60-90 SFPM",
        drillType: "Carbide, HSS with TiN coating",
        lubricant: "Heavy cutting oil"
      },
      {
        name: "Stainless Steel 304",
        description: "Austenitic stainless steel, work hardens rapidly",
        applications: "Food processing, chemical equipment, marine applications",
        cuttingSpeed: "50-80 SFPM",
        drillType: "HSS-Co, Carbide",
        lubricant: "Cutting oil or water-based coolant"
      },
      {
        name: "Stainless Steel 316",
        description: "Marine grade stainless steel with molybdenum",
        applications: "Marine hardware, medical devices, chemical processing",
        cuttingSpeed: "45-75 SFPM",
        drillType: "HSS-Co, Carbide",
        lubricant: "Cutting oil recommended"
      },
      {
        name: "Tool Steel",
        description: "Hardened and tempered steel for toolmaking",
        applications: "Dies, punches, cutting tools",
        cuttingSpeed: "30-50 SFPM",
        drillType: "Carbide, CBN",
        lubricant: "Heavy cutting oil"
      }
    ]
  },
  {
    category: "Aluminum",
    materials: [
      {
        name: "6061-T6 Aluminum",
        description: "Heat-treated aluminum alloy with good strength",
        applications: "Structural components, automotive, aerospace",
        cuttingSpeed: "200-400 SFPM",
        drillType: "HSS, Carbide",
        lubricant: "Dry cutting or light oil"
      },
      {
        name: "7075-T6 Aluminum",
        description: "High-strength aluminum alloy",
        applications: "Aerospace, high-stress applications",
        cuttingSpeed: "180-350 SFPM",
        drillType: "HSS, Carbide",
        lubricant: "Light cutting oil"
      },
      {
        name: "2024-T3 Aluminum",
        description: "High-strength aluminum alloy with copper",
        applications: "Aircraft structures, rivets",
        cuttingSpeed: "150-300 SFPM",
        drillType: "HSS, Carbide",
        lubricant: "Light cutting oil"
      },
      {
        name: "Cast Aluminum",
        description: "Aluminum casting alloys, may contain silicon",
        applications: "Engine blocks, housings, decorative parts",
        cuttingSpeed: "200-350 SFPM",
        drillType: "HSS, Carbide",
        lubricant: "Dry cutting or light oil"
      }
    ]
  },
  {
    category: "Brass & Bronze",
    materials: [
      {
        name: "Free-Cutting Brass",
        description: "Brass alloy with lead for improved machinability",
        applications: "Fittings, valves, decorative hardware",
        cuttingSpeed: "150-250 SFPM",
        drillType: "HSS, Carbide",
        lubricant: "Dry cutting or light oil"
      },
      {
        name: "Naval Brass",
        description: "Corrosion-resistant brass with tin",
        applications: "Marine hardware, propeller shafts",
        cuttingSpeed: "120-200 SFPM",
        drillType: "HSS, Carbide",
        lubricant: "Light cutting oil"
      },
      {
        name: "Phosphor Bronze",
        description: "Bronze alloy with phosphorus",
        applications: "Bearings, springs, electrical contacts",
        cuttingSpeed: "100-150 SFPM",
        drillType: "HSS, Carbide",
        lubricant: "Cutting oil recommended"
      }
    ]
  },
  {
    category: "Plastics",
    materials: [
      {
        name: "Acrylic (PMMA)",
        description: "Clear thermoplastic, prone to cracking",
        applications: "Signs, displays, optical components",
        cuttingSpeed: "200-400 SFPM",
        drillType: "HSS with sharp point angle",
        lubricant: "Air blast or light mist"
      },
      {
        name: "Polycarbonate",
        description: "Tough, impact-resistant thermoplastic",
        applications: "Safety glazing, electronic housings",
        cuttingSpeed: "150-300 SFPM",
        drillType: "HSS with sharp edges",
        lubricant: "Air blast cooling"
      },
      {
        name: "ABS Plastic",
        description: "Tough, lightweight thermoplastic",
        applications: "Automotive parts, toys, housings",
        cuttingSpeed: "200-350 SFPM",
        drillType: "HSS",
        lubricant: "Air blast or dry cutting"
      },
      {
        name: "Nylon",
        description: "Engineering plastic with good wear resistance",
        applications: "Gears, bearings, mechanical parts",
        cuttingSpeed: "150-250 SFPM",
        drillType: "HSS with sharp edges",
        lubricant: "Air blast cooling"
      },
      {
        name: "HDPE",
        description: "High-density polyethylene, tough and chemical resistant",
        applications: "Chemical tanks, cutting boards, marine applications",
        cuttingSpeed: "200-400 SFPM",
        drillType: "HSS with sharp point",
        lubricant: "Air blast or dry cutting"
      }
    ]
  },
  {
    category: "Wood",
    materials: [
      {
        name: "Hardwood",
        description: "Dense wood from deciduous trees",
        applications: "Furniture, flooring, cabinetry",
        cuttingSpeed: "300-600 SFPM",
        drillType: "Brad point, twist drill",
        lubricant: "Dry cutting with dust extraction"
      },
      {
        name: "Softwood",
        description: "Less dense wood from coniferous trees",
        applications: "Construction lumber, framing",
        cuttingSpeed: "400-800 SFPM",
        drillType: "Brad point, twist drill",
        lubricant: "Dry cutting with dust extraction"
      },
      {
        name: "Plywood",
        description: "Laminated wood sheets with alternating grain",
        applications: "Sheathing, furniture, subflooring",
        cuttingSpeed: "300-500 SFPM",
        drillType: "Brad point, spade bit",
        lubricant: "Dry cutting with dust extraction"
      },
      {
        name: "MDF",
        description: "Medium Density Fiberboard, engineered wood",
        applications: "Furniture, molding, shelving",
        cuttingSpeed: "250-400 SFPM",
        drillType: "HSS twist drill, brad point",
        lubricant: "Dry cutting with dust extraction"
      }
    ]
  }
];

export const drillTypes = [
  {
    name: "HSS (High Speed Steel)",
    description: "General purpose drill bits for most materials",
    bestFor: "Steel, aluminum, wood, plastic",
    advantages: "Versatile, economical, can be resharpened",
    disadvantages: "Lower heat resistance than carbide",
    maxDepth: "3-5× diameter (without pecking)",
    feedRange: "Small (<1/8\"): 0.001-0.002 IPR, Medium (1/8\"-1/2\"): 0.002-0.010 IPR, Large (>1/2\"): 0.010-0.025 IPR",
    peckingCycle: "Required for depths >5×D. Peck depth: 2-3× diameter"
  },
  {
    name: "HSS-Co (Cobalt)",
    description: "HSS with 5-8% cobalt content for higher heat resistance",
    bestFor: "Stainless steel, hardened steel, tough alloys",
    advantages: "Higher heat resistance, longer life in hard materials",
    disadvantages: "More expensive than standard HSS",
    maxDepth: "3-5× diameter (without pecking)",
    feedRange: "Small (<1/8\"): 0.001-0.002 IPR, Medium (1/8\"-1/2\"): 0.002-0.008 IPR, Large (>1/2\"): 0.008-0.020 IPR",
    peckingCycle: "Required for depths >5×D. Peck depth: 2-3× diameter"
  },
  {
    name: "Carbide",
    description: "Tungsten carbide tips or solid carbide construction",
    bestFor: "Hard materials, high-speed machining, abrasive materials",
    advantages: "Excellent heat resistance, very hard, long life",
    disadvantages: "Brittle, expensive, difficult to resharpen",
    maxDepth: "5-8× diameter (without pecking) - superior rigidity",
    feedRange: "Small (<1/8\"): 0.001-0.003 IPR, Medium (1/8\"-1/2\"): 0.003-0.012 IPR, Large (>1/2\"): 0.012-0.030 IPR",
    peckingCycle: "Required for depths >8×D. Peck depth: 3-4× diameter"
  },
  {
    name: "TiN Coated",
    description: "Titanium nitride coating on HSS or carbide",
    bestFor: "General machining with extended tool life",
    advantages: "Reduced friction, longer tool life, good for production",
    disadvantages: "Cannot be resharpened effectively",
    maxDepth: "3-5× diameter (HSS base), 5-8× diameter (Carbide base)",
    feedRange: "Same as base material (HSS or Carbide)",
    peckingCycle: "Based on substrate material - HSS: >5×D, Carbide: >8×D"
  },
  {
    name: "Brad Point",
    description: "Wood drilling bits with sharp center point and spurs",
    bestFor: "Wood, composite materials",
    advantages: "Clean entry, reduces tear-out, accurate positioning",
    disadvantages: "Not suitable for metal",
    maxDepth: "3-6× diameter - limited by flute length",
    feedRange: "Fast feed acceptable: 0.010-0.050 IPR depending on wood type",
    peckingCycle: "Generally not required - clear chips frequently on deep holes"
  },
  {
    name: "Spade Bit",
    description: "Flat paddle-shaped bit for large holes in wood",
    bestFor: "Large diameter holes in wood",
    advantages: "Fast cutting, inexpensive",
    disadvantages: "Rough finish, requires pilot hole",
    maxDepth: "Limited to bit length (typically 6-8 inches)",
    feedRange: "Aggressive feed: 0.020-0.100 IPR",
    peckingCycle: "Not applicable - clear chips by backing out periodically"
  }
];

export const cuttingParameters = {
  steel: {
    lowCarbon: { speed: "100-150 SFPM", feed: "0.002-0.008 IPR" },
    mediumCarbon: { speed: "80-120 SFPM", feed: "0.002-0.006 IPR" },
    highCarbon: { speed: "60-90 SFPM", feed: "0.001-0.004 IPR" },
    stainless: { speed: "45-80 SFPM", feed: "0.002-0.005 IPR" }
  },
  aluminum: {
    soft: { speed: "200-400 SFPM", feed: "0.004-0.012 IPR" },
    hard: { speed: "150-300 SFPM", feed: "0.003-0.008 IPR" }
  },
  brass: {
    freeCutting: { speed: "150-250 SFPM", feed: "0.003-0.010 IPR" },
    naval: { speed: "120-200 SFPM", feed: "0.002-0.008 IPR" }
  },
  plastics: {
    thermoplastic: { speed: "150-400 SFPM", feed: "0.002-0.008 IPR" },
    thermoset: { speed: "100-250 SFPM", feed: "0.001-0.005 IPR" }
  }
};