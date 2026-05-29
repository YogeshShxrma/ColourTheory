import { motion } from "framer-motion";
import { 
  Shield, Heart, Users, // Trust
  Zap, Flame, Rocket, // Excitement
  Crown, Gem, Star, // Luxury
  Leaf, Cloud, Feather, // Calm
  Target, Brain, Lightbulb // Focus
} from "lucide-react";
import { ReactNode } from "react";

type PaletteType = "trust" | "excitement" | "luxury" | "calm" | "focus" | "";

interface FloatingIcon {
  icon: ReactNode;
  position: { top?: string; bottom?: string; left?: string; right?: string };
  size: number;
  delay: number;
  duration: number;
}

const paletteIcons: Record<PaletteType, FloatingIcon[]> = {
  trust: [
    { icon: <Shield />, position: { top: "10%", left: "8%" }, size: 48, delay: 0, duration: 6 },
    { icon: <Heart />, position: { top: "20%", right: "12%" }, size: 40, delay: 0.5, duration: 7 },
    { icon: <Users />, position: { bottom: "25%", left: "6%" }, size: 44, delay: 1, duration: 5 },
    { icon: <Shield />, position: { bottom: "15%", right: "10%" }, size: 36, delay: 1.5, duration: 8 },
    { icon: <Heart />, position: { top: "55%", left: "4%" }, size: 32, delay: 2, duration: 6 },
    { icon: <Users />, position: { top: "40%", right: "5%" }, size: 38, delay: 2.5, duration: 7 },
  ],
  excitement: [
    { icon: <Zap />, position: { top: "8%", left: "10%" }, size: 52, delay: 0, duration: 4 },
    { icon: <Flame />, position: { top: "18%", right: "8%" }, size: 44, delay: 0.3, duration: 3 },
    { icon: <Rocket />, position: { bottom: "30%", left: "5%" }, size: 48, delay: 0.6, duration: 5 },
    { icon: <Zap />, position: { bottom: "20%", right: "6%" }, size: 40, delay: 0.9, duration: 4 },
    { icon: <Flame />, position: { top: "50%", left: "3%" }, size: 36, delay: 1.2, duration: 3 },
    { icon: <Rocket />, position: { top: "35%", right: "4%" }, size: 42, delay: 1.5, duration: 5 },
  ],
  luxury: [
    { icon: <Crown />, position: { top: "8%", left: "6%" }, size: 50, delay: 0, duration: 8 },
    { icon: <Gem />, position: { top: "18%", right: "10%" }, size: 42, delay: 0.8, duration: 9 },
    { icon: <Star />, position: { bottom: "28%", left: "8%" }, size: 38, delay: 1.6, duration: 7 },
    { icon: <Crown />, position: { bottom: "14%", right: "5%" }, size: 44, delay: 2.4, duration: 10 },
    { icon: <Gem />, position: { top: "52%", left: "3%" }, size: 34, delay: 3.2, duration: 8 },
    { icon: <Star />, position: { top: "38%", right: "3%" }, size: 40, delay: 4, duration: 9 },
  ],
  calm: [
    { icon: <Leaf />, position: { top: "12%", left: "5%" }, size: 46, delay: 0, duration: 10 },
    { icon: <Cloud />, position: { top: "22%", right: "10%" }, size: 52, delay: 1, duration: 12 },
    { icon: <Feather />, position: { bottom: "24%", left: "10%" }, size: 40, delay: 2, duration: 11 },
    { icon: <Leaf />, position: { bottom: "18%", right: "8%" }, size: 36, delay: 3, duration: 9 },
    { icon: <Cloud />, position: { top: "48%", left: "3%" }, size: 44, delay: 4, duration: 10 },
    { icon: <Feather />, position: { top: "36%", right: "4%" }, size: 38, delay: 5, duration: 11 },
  ],
  focus: [
    { icon: <Target />, position: { top: "10%", left: "8%" }, size: 48, delay: 0, duration: 7 },
    { icon: <Brain />, position: { top: "20%", right: "6%" }, size: 44, delay: 0.6, duration: 6 },
    { icon: <Lightbulb />, position: { bottom: "26%", left: "4%" }, size: 42, delay: 1.2, duration: 8 },
    { icon: <Target />, position: { bottom: "16%", right: "12%" }, size: 38, delay: 1.8, duration: 7 },
    { icon: <Brain />, position: { top: "50%", left: "6%" }, size: 36, delay: 2.4, duration: 6 },
    { icon: <Lightbulb />, position: { top: "38%", right: "3%" }, size: 40, delay: 3, duration: 8 },
  ],
  "": [
    { icon: <Brain />, position: { top: "12%", left: "6%" }, size: 42, delay: 0, duration: 7 },
    { icon: <Lightbulb />, position: { top: "22%", right: "10%" }, size: 38, delay: 0.5, duration: 8 },
    { icon: <Star />, position: { bottom: "28%", left: "8%" }, size: 36, delay: 1, duration: 6 },
    { icon: <Heart />, position: { bottom: "18%", right: "6%" }, size: 40, delay: 1.5, duration: 7 },
  ],
};

// Particle trail component
const ParticleTrail = ({ delay, duration }: { delay: number; duration: number }) => {
  const particles = Array.from({ length: 5 }, (_, i) => i);
  
  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/30"
          style={{
            left: `${50 + (i - 2) * 8}%`,
            top: `${50 + (i - 2) * 8}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0.3, 1, 0.3],
            y: [0, 15, 30],
          }}
          transition={{
            delay: delay + i * 0.15,
            duration: duration * 0.4,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
};

interface FloatingIconsProps {
  palette: PaletteType;
  className?: string;
}

const FloatingIcons = ({ palette, className = "" }: FloatingIconsProps) => {
  const icons = paletteIcons[palette] || paletteIcons[""];

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {icons.map((item, index) => (
        <motion.div
          key={`${palette}-${index}`}
          className="absolute text-primary/40"
          style={{
            ...item.position,
            width: item.size,
            height: item.size,
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [0.9, 1.15, 0.9],
            y: [0, -25, 0],
            rotate: [0, 12, -12, 0],
          }}
          transition={{
            delay: item.delay,
            duration: item.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Particle trail effect */}
          <ParticleTrail delay={item.delay} duration={item.duration} />
          
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/20 blur-xl"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              delay: item.delay,
              duration: item.duration * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          {/* Icon */}
          <div className="relative w-full h-full" style={{ transform: `scale(${item.size / 24})` }}>
            {item.icon}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;
