import { useState, useCallback } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import PaletteExperiment from "@/components/PaletteExperiment";
import ColorPaletteLibrary from "@/components/ColorPaletteLibrary";
import AdminPanel from "@/components/AdminPanel";
import BrainFlowDiagram from "@/components/BrainFlowDiagram";
import CaseStudies from "@/components/CaseStudies";
import EvolutionSection from "@/components/EvolutionSection";
import PsychologyTest from "@/components/PsychologyTest";
import ResearchSection from "@/components/ResearchSection";
import Conclusion from "@/components/Conclusion";
import Footer from "@/components/Footer";

type PaletteType = "trust" | "excitement" | "luxury" | "calm" | "focus" | "";

const Index = () => {
  const [paletteClass, setPaletteClass] = useState("");
  const [activePalette, setActivePalette] = useState<PaletteType>("");
  const [adminOpen, setAdminOpen] = useState(false);

  const handlePaletteChange = useCallback((className: string) => {
    setPaletteClass(className);
    // Extract palette type from class name
    const paletteMatch = className.match(/palette-(\w+)/);
    setActivePalette(paletteMatch ? paletteMatch[1] as PaletteType : "");
  }, []);

  return (
    <div className={`min-h-screen bg-background transition-colors duration-500 ${paletteClass}`}>
      <Navigation onAdminTrigger={() => setAdminOpen(true)} />
      <main>
        <HeroSection palette={activePalette} />
        <PaletteExperiment onPaletteChange={handlePaletteChange} />
        <ColorPaletteLibrary />
        <BrainFlowDiagram palette={activePalette} />
        <CaseStudies palette={activePalette} />
        <div id="evolution">
          <EvolutionSection />
        </div>
        <div id="test">
          <PsychologyTest />
        </div>
        <ResearchSection />
        <Conclusion palette={activePalette} />
      </main>
      <Footer />
      <AdminPanel open={adminOpen} onOpenChange={setAdminOpen} />
    </div>
  );
};

export default Index;
