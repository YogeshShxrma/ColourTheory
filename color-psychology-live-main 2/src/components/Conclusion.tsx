import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import FloatingIcons from "./FloatingIcons";

type PaletteType = "trust" | "excitement" | "luxury" | "calm" | "focus" | "";

interface ConclusionProps {
  palette?: PaletteType;
}

const Conclusion = ({ palette = "" }: ConclusionProps) => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Palette-specific floating icons */}
      <AnimatePresence mode="wait">
        <FloatingIcons key={palette} palette={palette} />
      </AnimatePresence>

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="container px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
            className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8"
          >
            <Sparkles className="w-10 h-10 text-primary" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
          >
            <span className="text-foreground">You do not choose colors.</span>
            <br />
            <span className="gradient-text">Colors choose how your brain behaves.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Understanding color psychology gives you the power to design experiences that resonate
            on a primal level—bypassing conscious thought to create genuine emotional connections.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <a
              href="#experiment"
              className="inline-block px-10 py-5 rounded-2xl font-display font-semibold text-lg text-primary-foreground transition-all duration-300 hover:scale-105 glow-effect"
              style={{ background: "var(--gradient-primary)" }}
            >
              Experience It Again
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Conclusion;
