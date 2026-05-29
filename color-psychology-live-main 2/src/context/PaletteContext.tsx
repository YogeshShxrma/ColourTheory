import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { defaultPalettes, type Palette } from "@/dataset/palettes";

const STORAGE_KEY = "chromatic-mind:palettes";

export type PaletteInput = Omit<Palette, "id">;

interface PaletteContextValue {
  palettes: Palette[];
  addPalette: (data: PaletteInput) => void;
  updatePalette: (id: string, data: PaletteInput) => void;
  deletePalette: (id: string) => void;
  resetPalettes: () => void;
}

const PaletteContext = createContext<PaletteContextValue | null>(null);

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `palette-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function loadPalettes(): Palette[] {
  if (typeof window === "undefined") return defaultPalettes;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultPalettes;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed as Palette[];
    return defaultPalettes;
  } catch {
    return defaultPalettes;
  }
}

export const PaletteProvider = ({ children }: { children: ReactNode }) => {
  const [palettes, setPalettes] = useState<Palette[]>(() => loadPalettes());

  // Persist any change back to localStorage so admin edits survive reloads.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(palettes));
    } catch {
      /* storage unavailable (private mode, etc.) — keep working in-memory */
    }
  }, [palettes]);

  const addPalette = useCallback((data: PaletteInput) => {
    setPalettes((prev) => [{ id: generateId(), ...data }, ...prev]);
  }, []);

  const updatePalette = useCallback((id: string, data: PaletteInput) => {
    setPalettes((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p))
    );
  }, []);

  const deletePalette = useCallback((id: string) => {
    setPalettes((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const resetPalettes = useCallback(() => {
    setPalettes(defaultPalettes);
  }, []);

  const value = useMemo(
    () => ({ palettes, addPalette, updatePalette, deletePalette, resetPalettes }),
    [palettes, addPalette, updatePalette, deletePalette, resetPalettes]
  );

  return (
    <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const usePalettes = (): PaletteContextValue => {
  const ctx = useContext(PaletteContext);
  if (!ctx) {
    throw new Error("usePalettes must be used within a PaletteProvider");
  }
  return ctx;
};
