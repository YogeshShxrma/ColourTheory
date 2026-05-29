/**
 * Color Palette Dataset
 * ----------------------
 * This file is the single source of truth for the demo palettes shown in the
 * "Palette Library" section. The Admin Panel (Shift + click the nav logo) lets
 * an admin add / edit / remove palettes at runtime; those runtime changes are
 * persisted in the browser (localStorage) and can be reset back to the defaults
 * defined here at any time.
 *
 * To permanently add a palette to the shipped product, add it to
 * `defaultPalettes` below.
 */

export interface Palette {
  /** Stable unique id. */
  id: string;
  /** Human friendly name, e.g. "Royal Luxury". */
  name: string;
  /** Short grouping label shown as a badge, e.g. "Luxury". */
  category: string;
  /** One-line description of the mood / use case. */
  description: string;
  /** Ordered list of hex color codes, e.g. ["#2563EB", "#0EA5E9"]. */
  colors: string[];
}

export const defaultPalettes: Palette[] = [
  {
    id: "trust-tech",
    name: "Trust & Tech",
    category: "Trust",
    description: "Cool blues that signal reliability, security and clarity — perfect for SaaS and fintech.",
    colors: ["#1E293B", "#2563EB", "#0EA5E9", "#E0F2FE", "#F8FAFC"],
  },
  {
    id: "sunset-energy",
    name: "Sunset Energy",
    category: "Energy",
    description: "High-arousal warm tones that drive urgency, appetite and impulse action.",
    colors: ["#7C2D12", "#EF4444", "#F97316", "#FACC15", "#FB7185"],
  },
  {
    id: "royal-luxury",
    name: "Royal Luxury",
    category: "Luxury",
    description: "Deep purples paired with gold to communicate premium status and exclusivity.",
    colors: ["#1A1423", "#3B0764", "#6B21A8", "#D4AF37", "#F5E7C4"],
  },
  {
    id: "forest-calm",
    name: "Forest Calm",
    category: "Calm",
    description: "Restorative greens that evoke healing, growth and natural balance.",
    colors: ["#14532D", "#4D7C0F", "#22C55E", "#86EFAC", "#ECFDF5"],
  },
  {
    id: "deep-focus",
    name: "Deep Focus",
    category: "Focus",
    description: "Dark navy grounded with teal accents to sharpen concentration and productivity.",
    colors: ["#0F172A", "#1E3A8A", "#38BDF8", "#2DD4BF", "#E2E8F0"],
  },
  {
    id: "candy-pop",
    name: "Candy Pop",
    category: "Playful",
    description: "Sweet, youthful pinks that feel friendly, fun and approachable.",
    colors: ["#590D22", "#FF4D6D", "#FF8FA3", "#FFB3C1", "#FFCCD5"],
  },
  {
    id: "mocha-earth",
    name: "Mocha Earth",
    category: "Earthy",
    description: "Warm browns and sand tones for organic, artisanal and wholesome brands.",
    colors: ["#6F1D1B", "#432818", "#99582A", "#BB9457", "#FFE6A7"],
  },
  {
    id: "cyber-neon",
    name: "Cyber Neon",
    category: "Bold",
    description: "Electric neons on near-black for futuristic, high-contrast, attention-grabbing UI.",
    colors: ["#0D0D0D", "#FF00FF", "#00FFFF", "#FFE700", "#39FF14"],
  },
  {
    id: "pastel-dream",
    name: "Pastel Dream",
    category: "Soft",
    description: "Gentle pastels that feel light, airy and emotionally soothing.",
    colors: ["#CDB4DB", "#FFC8DD", "#FFAFCC", "#BDE0FE", "#A2D2FF"],
  },
  {
    id: "monochrome-pro",
    name: "Monochrome Pro",
    category: "Minimal",
    description: "A disciplined greyscale ramp for clean, professional, content-first layouts.",
    colors: ["#111111", "#404040", "#737373", "#A3A3A3", "#FAFAFA"],
  },
];
