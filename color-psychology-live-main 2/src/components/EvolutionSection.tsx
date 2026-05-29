import { motion } from "framer-motion";
import { Flame, Leaf, Droplets, Sun, AlertTriangle } from "lucide-react";

const evolutionColors = [
  {
    color: "Red",
    hex: "#EF4444",
    icon: <Flame className="w-6 h-6" />,
    meaning: "Danger & Urgency",
    evolution: "Blood, fire, poisonous berries—red meant immediate threat. Our ancestors who responded fastest to red survived.",
    modern: "Stop signs, sale badges, urgent notifications",
  },
  {
    color: "Green",
    hex: "#22C55E",
    icon: <Leaf className="w-6 h-6" />,
    meaning: "Safety & Growth",
    evolution: "Lush vegetation signaled water, food, and shelter. Green meant survival and abundance.",
    modern: "Success messages, health apps, eco-friendly branding",
  },
  {
    color: "Blue",
    hex: "#3B82F6",
    icon: <Droplets className="w-6 h-6" />,
    meaning: "Trust & Calm",
    evolution: "Clear blue water was safe to drink. Blue skies meant no storms. Blue became synonymous with safety.",
    modern: "Banks, social networks, healthcare interfaces",
  },
  {
    color: "Yellow",
    hex: "#FACC15",
    icon: <Sun className="w-6 h-6" />,
    meaning: "Attention & Caution",
    evolution: "Bright yellow creatures were often venomous. Yellow demanded attention without the immediacy of red.",
    modern: "Warning signs, highlights, call-to-action buttons",
  },
];

const EvolutionSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <AlertTriangle className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Evolutionary Psychology
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            Survival Colors: <span className="gradient-text">200,000 Years</span> of Evolution
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your color responses aren't learned—they're hardwired by hundreds of thousands of years
            of human survival. These instincts still drive your behavior today.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {evolutionColors.map((item, index) => (
            <motion.div
              key={item.color}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card-elevated overflow-hidden"
            >
              {/* Color Header */}
              <div
                className="p-4 flex items-center gap-4"
                style={{ backgroundColor: `${item.hex}20` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-primary-foreground"
                  style={{ backgroundColor: item.hex }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold" style={{ color: item.hex }}>
                    {item.color}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.meaning}</p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h4 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-2">
                    Evolutionary Origin
                  </h4>
                  <p className="text-foreground leading-relaxed">{item.evolution}</p>
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-2">
                    Modern Application
                  </h4>
                  <p className="text-muted-foreground">{item.modern}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EvolutionSection;
