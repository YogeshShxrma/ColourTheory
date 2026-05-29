import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Palette, Sparkles, Heart, Zap, Crown, Leaf, Target } from "lucide-react";

type PaletteType = "trust" | "excitement" | "luxury" | "calm" | "focus";

interface PaletteConfig {
  id: PaletteType;
  name: string;
  colors: string[];
  effect: string;
  feeling: string;
  icon: React.ReactNode;
  className: string;
}

const palettes: PaletteConfig[] = [
  {
    id: "trust",
    name: "Trust Palette",
    colors: ["#3B82F6", "#FFFFFF", "#E5E7EB"],
    effect: "Trust, stability, professionalism",
    feeling: "calm, trusting, and secure",
    icon: <Heart className="w-5 h-5" />,
    className: "",
  },
  {
    id: "excitement",
    name: "Excitement Palette",
    colors: ["#EF4444", "#FACC15", "#000000"],
    effect: "Urgency, impulse, hunger",
    feeling: "energized, hungry, and impulsive",
    icon: <Zap className="w-5 h-5" />,
    className: "palette-excitement",
  },
  {
    id: "luxury",
    name: "Luxury Palette",
    colors: ["#000000", "#D4AF37", "#6B21A8"],
    effect: "Status, premium value",
    feeling: "sophisticated and willing to pay more",
    icon: <Crown className="w-5 h-5" />,
    className: "palette-luxury",
  },
  {
    id: "calm",
    name: "Calm Palette",
    colors: ["#22C55E", "#F5F5DC", "#87CEEB"],
    effect: "Relaxation, healing",
    feeling: "relaxed, peaceful, and healthy",
    icon: <Leaf className="w-5 h-5" />,
    className: "palette-calm",
  },
  {
    id: "focus",
    name: "Focus Palette",
    colors: ["#1E3A5F", "#2DD4BF", "#FFFFFF"],
    effect: "Productivity, clarity",
    feeling: "focused, productive, and clear-minded",
    icon: <Target className="w-5 h-5" />,
    className: "palette-focus",
  },
];

interface PaletteExperimentProps {
  onPaletteChange: (className: string) => void;
}

const PaletteExperiment = ({ onPaletteChange }: PaletteExperimentProps) => {
  const [activePalette, setActivePalette] = useState<PaletteType>("trust");
  const currentPalette = palettes.find((p) => p.id === activePalette)!;

  useEffect(() => {
    onPaletteChange(currentPalette.className);
  }, [activePalette, currentPalette.className, onPaletteChange]);

  return (
    <section id="experiment" className="py-24 relative overflow-hidden">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <Palette className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Interactive Experiment
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            <span className="gradient-text">Feel The Difference</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Switch between palettes and experience how your brain's perception changes
            in real-time. This entire page transforms with each selection.
          </p>
        </motion.div>

        {/* Palette Switcher */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {palettes.map((palette) => (
            <motion.button
              key={palette.id}
              onClick={() => setActivePalette(palette.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative px-5 py-3 rounded-2xl font-display font-medium transition-all duration-300 ${
                activePalette === palette.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "glass-card hover:bg-card text-foreground"
              }`}
            >
              <span className="flex items-center gap-2">
                {palette.icon}
                {palette.name}
              </span>
              {activePalette === palette.id && (
                <motion.div
                  layoutId="activePalette"
                  className="absolute inset-0 rounded-2xl bg-primary -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Color Preview */}
        <motion.div
          layout
          className="glass-card-elevated p-8 md:p-12 max-w-4xl mx-auto"
        >
          <div className="flex justify-center gap-4 mb-8">
            {currentPalette.colors.map((color, index) => (
              <motion.div
                key={color}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1, type: "spring" }}
                className="w-16 h-16 md:w-20 md:h-20 rounded-2xl shadow-lg pulse-glow"
                style={{ backgroundColor: color, border: color === "#FFFFFF" ? "1px solid #E5E7EB" : "none" }}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePalette}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Your brain now feels
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold gradient-text mb-4">
                {currentPalette.feeling}
              </h3>
              <p className="text-muted-foreground">
                <strong>Psychological effect:</strong> {currentPalette.effect}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Scientific Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-8 max-w-xl mx-auto"
        >
          Based on research from the Institute for Color Research and University of Winnipeg
          studies on color perception and consumer behavior.
        </motion.p>
      </div>
    </section>
  );
};

export default PaletteExperiment;
