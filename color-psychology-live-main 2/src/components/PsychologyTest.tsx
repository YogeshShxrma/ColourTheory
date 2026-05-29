import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Brain, CheckCircle, RotateCcw } from "lucide-react";

interface Question {
  id: number;
  question: string;
  options: {
    id: string;
    colors: string[];
    label: string;
  }[];
  correctAnswer: string;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "Which palette feels safest to you?",
    options: [
      { id: "a", colors: ["#3B82F6", "#FFFFFF", "#E5E7EB"], label: "Blue & White" },
      { id: "b", colors: ["#EF4444", "#FACC15", "#000000"], label: "Red & Yellow" },
      { id: "c", colors: ["#000000", "#D4AF37", "#6B21A8"], label: "Black & Gold" },
      { id: "d", colors: ["#22C55E", "#87CEEB", "#F5F5DC"], label: "Green & Blue" },
    ],
    correctAnswer: "a",
    explanation: "Most people choose blue—it's hardwired as safe due to associations with clear water and calm skies.",
  },
  {
    id: 2,
    question: "Which palette makes you feel hungry?",
    options: [
      { id: "a", colors: ["#3B82F6", "#1E3A5F", "#FFFFFF"], label: "Blues" },
      { id: "b", colors: ["#EF4444", "#FACC15", "#F97316"], label: "Reds & Yellows" },
      { id: "c", colors: ["#22C55E", "#10B981", "#FFFFFF"], label: "Greens" },
      { id: "d", colors: ["#8B5CF6", "#EC4899", "#FFFFFF"], label: "Purples & Pinks" },
    ],
    correctAnswer: "b",
    explanation: "Red and yellow stimulate appetite hormones. That's why 80% of fast food logos use this combination.",
  },
  {
    id: 3,
    question: "Which palette feels most expensive?",
    options: [
      { id: "a", colors: ["#FFFFFF", "#E5E7EB", "#9CA3AF"], label: "Whites & Grays" },
      { id: "b", colors: ["#EF4444", "#FACC15", "#FFFFFF"], label: "Bright Colors" },
      { id: "c", colors: ["#000000", "#D4AF37", "#1F2937"], label: "Black & Gold" },
      { id: "d", colors: ["#3B82F6", "#60A5FA", "#FFFFFF"], label: "Blues" },
    ],
    correctAnswer: "c",
    explanation: "Black and gold trigger associations with scarcity and exclusivity, making you perceive higher value.",
  },
];

const PsychologyTest = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (answerId: string) => {
    setAnswers({ ...answers, [currentQuestion]: answerId });

    if (currentQuestion < questions.length - 1) {
      setTimeout(() => setCurrentQuestion((prev) => prev + 1), 300);
    } else {
      setTimeout(() => setShowResult(true), 300);
    }
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
  };

  const correctCount = Object.entries(answers).filter(
    ([qIndex, answer]) => questions[parseInt(qIndex)].correctAnswer === answer
  ).length;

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
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Test Your Brain
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            Mini <span className="gradient-text">Psychological Test</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See if your brain responds as neuroscience predicts. Answer honestly—
            there are no wrong answers, only fascinating insights.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-card-elevated p-8 md:p-12"
              >
                {/* Progress */}
                <div className="flex gap-2 mb-8">
                  {questions.map((_, index) => (
                    <div
                      key={index}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                        index <= currentQuestion ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-sm text-muted-foreground mb-2">
                  Question {currentQuestion + 1} of {questions.length}
                </p>
                <h3 className="font-display text-2xl font-bold mb-8 text-foreground">
                  {questions[currentQuestion].question}
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {questions[currentQuestion].options.map((option) => (
                    <motion.button
                      key={option.id}
                      onClick={() => handleAnswer(option.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-4 rounded-2xl border-2 transition-all duration-200 ${
                        answers[currentQuestion] === option.id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex gap-2 justify-center mb-3">
                        {option.colors.map((color) => (
                          <div
                            key={color}
                            className="w-8 h-8 rounded-lg shadow-sm"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <p className="font-medium text-sm text-foreground">{option.label}</p>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card-elevated p-8 md:p-12"
              >
                <div className="text-center mb-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5 }}
                    className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4"
                  >
                    <CheckCircle className="w-10 h-10 text-primary" />
                  </motion.div>
                  <h3 className="font-display text-3xl font-bold mb-2 text-foreground">
                    {correctCount === questions.length
                      ? "Your Brain Is Predictable!"
                      : "Fascinating Results!"}
                  </h3>
                  <p className="text-muted-foreground">
                    You matched {correctCount} of {questions.length} predicted responses
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {questions.map((q, index) => (
                    <div
                      key={q.id}
                      className={`p-4 rounded-xl ${
                        answers[index] === q.correctAnswer
                          ? "bg-primary/10 border border-primary/30"
                          : "bg-muted"
                      }`}
                    >
                      <p className="font-medium mb-1 text-foreground">Q{index + 1}: {q.question}</p>
                      <p className="text-sm text-muted-foreground">{q.explanation}</p>
                    </div>
                  ))}
                </div>

                <p className="text-center p-4 rounded-xl bg-primary/5 mb-6">
                  <span className="font-display font-bold gradient-text">
                    "Your brain is responding exactly as predicted by neuroscience."
                  </span>
                </p>

                <button
                  onClick={resetTest}
                  className="w-full py-4 rounded-2xl font-display font-semibold text-primary-foreground transition-all duration-300 hover:scale-[1.02] glow-effect flex items-center justify-center gap-2"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <RotateCcw className="w-5 h-5" />
                  Take Test Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default PsychologyTest;
