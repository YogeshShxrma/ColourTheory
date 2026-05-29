import { motion } from "framer-motion";
import { FileText, ExternalLink, Download, BookOpen } from "lucide-react";

const researchPapers = [
  {
    title: "Impact of Color on Marketing",
    authors: "Singh, S.",
    journal: "Management Decision",
    year: "2006",
    finding: "People make up their minds within 90 seconds, and 62-90% of assessment is based on colors alone.",
    doi: "10.1108/00251740610673332",
  },
  {
    title: "Color and Shopping Intentions",
    authors: "Bellizzi, J. A., & Hite, R. E.",
    journal: "Journal of Business Research",
    year: "1992",
    finding: "Blue retail environments lead to higher purchase intentions and more positive evaluations.",
    doi: "10.1016/0148-2963(92)90015-4",
  },
  {
    title: "Exciting Red and Competent Blue",
    authors: "Labrecque, L. I., & Milne, G. R.",
    journal: "Journal of the Academy of Marketing Science",
    year: "2012",
    finding: "Brand personality dimensions are significantly influenced by color hue, saturation, and value.",
    doi: "10.1007/s11747-010-0245-y",
  },
  {
    title: "Color Psychology and Color Therapy",
    authors: "Birren, F.",
    journal: "University Books",
    year: "1961",
    finding: "Color perception triggers both physiological and psychological responses that affect mood and behavior.",
    doi: "Classic Reference",
  },
];

const institutions = [
  { name: "University of Winnipeg", focus: "Color & Purchase Intent Studies" },
  { name: "Institute for Color Research", focus: "Consumer Behavior Analysis" },
  { name: "NIH", focus: "Emotion-Color Neurological Studies" },
  { name: "MIT Media Lab", focus: "UI/UX Trust Experiments" },
];

const ResearchSection = () => {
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
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Academic Research
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            Research-Backed <span className="gradient-text">Evidence</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The science of color psychology is supported by decades of peer-reviewed research
            from leading institutions worldwide.
          </p>
        </motion.div>

        {/* Research Papers */}
        <div className="max-w-4xl mx-auto mb-16">
          <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2 text-foreground">
            <FileText className="w-5 h-5 text-primary" />
            Key Studies & Citations
          </h3>
          <div className="space-y-4">
            {researchPapers.map((paper, index) => (
              <motion.div
                key={paper.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass-card p-6"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="font-display font-bold text-foreground mb-1">
                      {paper.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {paper.authors} • {paper.journal}, {paper.year}
                    </p>
                    <p className="text-foreground leading-relaxed">{paper.finding}</p>
                  </div>
                  <a
                    href={paper.doi !== "Classic Reference" ? `https://doi.org/${paper.doi}` : "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                  >
                    <span className="font-mono text-xs">{paper.doi}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Institutions */}
        <div className="max-w-4xl mx-auto mb-12">
          <h3 className="font-display text-xl font-bold mb-6 text-foreground">
            Research Institutions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {institutions.map((inst, index) => (
              <motion.div
                key={inst.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="glass-card p-4 text-center"
              >
                <h4 className="font-display font-bold text-sm mb-1 text-foreground">{inst.name}</h4>
                <p className="text-xs text-muted-foreground">{inst.focus}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Download Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto glass-card-elevated p-8 text-center"
        >
          <Download className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="font-display text-2xl font-bold mb-2 text-foreground">
            Download Complete Research Paper
          </h3>
          <p className="text-muted-foreground mb-6">
            Get the comprehensive research paper with all APA-formatted citations, 
            empirical findings, methodology, and extended analysis on chromatic influence 
            on human cognition, emotion, and behavior.
          </p>
          <a
            href="/research-paper.pdf"
            download="Color-Psychology-Research-Paper.pdf"
            className="inline-block px-8 py-4 rounded-2xl font-display font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 glow-effect"
            style={{ background: "var(--gradient-primary)" }}
          >
            Download Research PDF
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ResearchSection;
