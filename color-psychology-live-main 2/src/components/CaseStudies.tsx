import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, DollarSign, Clock, Heart } from "lucide-react";
import FloatingIcons from "./FloatingIcons";

type PaletteType = "trust" | "excitement" | "luxury" | "calm" | "focus" | "";

interface CaseStudiesProps {
  palette?: PaletteType;
}

const caseStudies = [
  {
    category: "Food Brands",
    brands: "McDonald's, KFC, Pizza Hut",
    palette: ["#EF4444", "#FACC15"],
    impact: "40% faster eating, 25% more hunger signals",
    icon: <Clock className="w-5 h-5" />,
    description: "Red and yellow stimulate appetite and create urgency, leading to faster consumption and increased hunger.",
  },
  {
    category: "Finance Apps",
    brands: "Chase, PayPal, Visa",
    palette: ["#3B82F6", "#1E3A5F"],
    impact: "67% higher trust ratings",
    icon: <Heart className="w-5 h-5" />,
    description: "Blue activates feelings of security and reliability, essential for handling sensitive financial data.",
  },
  {
    category: "Luxury Brands",
    brands: "Chanel, Rolex, Gucci",
    palette: ["#000000", "#D4AF37"],
    impact: "200% higher perceived value",
    icon: <DollarSign className="w-5 h-5" />,
    description: "Black and gold signal exclusivity and premium quality, justifying higher price points.",
  },
  {
    category: "Healthcare",
    brands: "Hospitals, Pharmacies",
    palette: ["#22C55E", "#3B82F6"],
    impact: "15% faster patient recovery",
    icon: <TrendingUp className="w-5 h-5" />,
    description: "Green and blue reduce anxiety and promote healing by lowering cortisol levels.",
  },
];

const CaseStudies = ({ palette = "" }: CaseStudiesProps) => {
  return (
    <section id="research" className="py-24 relative overflow-hidden">
      {/* Floating Icons */}
      <AnimatePresence mode="wait">
        <FloatingIcons key={palette} palette={palette} />
      </AnimatePresence>
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Real-World Impact
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            Consumer Behavior <span className="gradient-text">Case Studies</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how major brands leverage color psychology to influence
            purchasing decisions and customer behavior.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass-card-elevated p-6 md:p-8"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-1">
                    {study.category}
                  </h3>
                  <p className="text-sm text-muted-foreground">{study.brands}</p>
                </div>
                <div className="flex gap-2">
                  {study.palette.map((color) => (
                    <div
                      key={color}
                      className="w-8 h-8 rounded-lg shadow-md"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                {study.description}
              </p>

              <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/10">
                <div className="text-primary">{study.icon}</div>
                <span className="font-display font-semibold text-foreground">
                  {study.impact}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
