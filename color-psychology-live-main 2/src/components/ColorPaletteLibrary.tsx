import { motion } from "framer-motion";
import { useState } from "react";
import { Check, Copy, Palette as PaletteIcon, ClipboardCopy } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { usePalettes } from "@/context/PaletteContext";
import type { Palette } from "@/dataset/palettes";

/** Decide readable text color (black/white) for a given hex background. */
function readableText(hex: string): string {
  const c = hex.replace("#", "");
  const full =
    c.length === 3
      ? c.split("").map((x) => x + x).join("")
      : c.padEnd(6, "0").slice(0, 6);
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  // Perceived luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#111111" : "#FFFFFF";
}

const PaletteCard = ({ palette, index }: { palette: Palette; index: number }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyValue = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      toast.success(`Copied ${label}`, { description: value });
      window.setTimeout(() => setCopied((c) => (c === value ? null : c)), 1200);
    } catch {
      toast.error("Couldn't copy to clipboard");
    }
  };

  const copyAll = () => copyValue(palette.colors.join(", "), `${palette.name} palette`);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="glass-card overflow-hidden flex flex-col"
    >
      {/* Swatches */}
      <div className="flex h-36">
        {palette.colors.map((color) => {
          const isCopied = copied === color;
          return (
            <button
              key={color}
              onClick={() => copyValue(color, color)}
              title={`Copy ${color}`}
              className="group relative flex-1 flex items-end justify-center pb-2 transition-all duration-200 hover:flex-[1.4]"
              style={{ backgroundColor: color }}
            >
              <span
                className="flex items-center gap-1 text-[11px] font-medium font-mono opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: readableText(color) }}
              >
                {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {color.toUpperCase()}
              </span>
            </button>
          );
        })}
      </div>

      {/* Meta */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display font-semibold text-lg text-foreground leading-tight">
            {palette.name}
          </h3>
          <Badge variant="secondary" className="shrink-0">
            {palette.category}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
          {palette.description}
        </p>

        <button
          onClick={copyAll}
          className="mt-1 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-display font-semibold text-primary-foreground transition-all hover:opacity-90"
          style={{ background: "var(--gradient-primary)" }}
        >
          <ClipboardCopy className="w-4 h-4" />
          Copy all hex codes
        </button>
      </div>
    </motion.div>
  );
};

const ColorPaletteLibrary = () => {
  const { palettes } = usePalettes();

  return (
    <section id="palettes" className="py-24 relative overflow-hidden">
      <div className="container px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <PaletteIcon className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Palette Library
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            <span className="gradient-text">Copy A Palette</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hover any swatch to reveal its hex code and click to copy it instantly —
            or grab the whole palette at once. Curated for different emotional effects.
          </p>
        </motion.div>

        {palettes.length === 0 ? (
          <div className="glass-card-elevated max-w-md mx-auto p-12 text-center">
            <p className="text-muted-foreground">
              No palettes yet. Shift + click the logo to open the admin panel and add one.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {palettes.map((palette, index) => (
              <PaletteCard key={palette.id} palette={palette} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ColorPaletteLibrary;
