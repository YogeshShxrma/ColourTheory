import { motion, AnimatePresence } from "framer-motion";
import { Eye, Brain, Zap, Heart, Target, Database } from "lucide-react";
import FloatingIcons from "./FloatingIcons";

type PaletteType = "trust" | "excitement" | "luxury" | "calm" | "focus" | "";

interface BrainFlowDiagramProps {
  palette?: PaletteType;
}

const flowSteps = [
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Color",
    description: "Light wavelengths hit retina",
  },
  {
    icon: <Brain className="w-6 h-6" />,
    title: "Limbic System",
    description: "Emotional processing center",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Neurochemicals",
    description: "Dopamine & Serotonin release",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Emotion",
    description: "Feelings generated",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Decision",
    description: "Behavioral response",
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "Memory",
    description: "Long-term association",
  },
];

const BrainFlowDiagram = ({ palette = "" }: BrainFlowDiagramProps) => {
  return (
    <section className="py-24 relative overflow-hidden">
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
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Neural Pathway
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            Color → Brain → <span className="gradient-text">Behavior</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            How visual information travels through your brain and triggers behavioral responses
            in less than 50 milliseconds.
          </p>
        </motion.div>

        {/* Flow Diagram */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full transform -translate-y-1/2 opacity-20" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {flowSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="glass-card-elevated p-6 text-center h-full"
                >
                  {/* Step Number */}
                  <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                    className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4"
                  >
                    {step.icon}
                  </motion.div>

                  <h3 className="font-display font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </motion.div>

                {/* Arrow - Desktop */}
                {index < flowSteps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className="hidden lg:flex absolute top-1/2 -right-3 transform -translate-y-1/2 translate-x-1/2 z-10 w-6 h-6 rounded-full bg-primary/20 items-center justify-center"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary animate-flow-pulse" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scientific Explanation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-16 glass-card p-8 max-w-3xl mx-auto"
        >
          <h4 className="font-display text-xl font-bold mb-4 text-center text-foreground">
            Why This Happens
          </h4>
          <p className="text-muted-foreground text-center leading-relaxed">
            Color signals bypass the rational neocortex and directly activate the limbic system—
            your brain's emotional command center. This evolutionary shortcut helped our ancestors
            make split-second survival decisions. Today, it still influences every choice you make,
            from what you buy to who you trust.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BrainFlowDiagram;
