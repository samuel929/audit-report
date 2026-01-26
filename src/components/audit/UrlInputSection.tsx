import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface UrlInputSectionProps {
  onSubmit: (url: string, goal: string) => void;
  isValidating: boolean;
}

const goals = [
  { id: "general", label: "General Audit", description: "Complete website analysis" },
  { id: "conversion", label: "Conversion Focused", description: "Sales & lead optimization" },
  { id: "seo", label: "SEO Priority", description: "Search visibility focus" },
  { id: "performance", label: "Performance", description: "Speed & Core Web Vitals" },
];

const UrlInputSection = ({ onSubmit, isValidating }: UrlInputSectionProps) => {
  const [url, setUrl] = useState("");
  const [selectedGoal, setSelectedGoal] = useState("general");
  const [urlError, setUrlError] = useState("");

  const validateUrl = (value: string) => {
    if (!value) return "Please enter a website URL";
    try {
      const urlObj = new URL(value.startsWith("http") ? value : `https://${value}`);
      if (!urlObj.hostname.includes(".")) return "Please enter a valid domain";
      return "";
    } catch {
      return "Please enter a valid URL";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validateUrl(url);
    if (error) {
      setUrlError(error);
      return;
    }
    setUrlError("");
    const normalizedUrl = url.startsWith("http") ? url : `https://${url}`;
    onSubmit(normalizedUrl, selectedGoal);
  };

  return (
    <section id="audit-input" className="py-24 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto"
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-foreground mb-3">
            Enter your website
          </h2>
          <p className="text-muted-foreground">
            We'll analyze it and provide actionable recommendations
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* URL Input */}
          <div className="glass-card p-2">
            <div className="flex items-center">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-secondary ml-2">
                <Globe className="w-5 h-5 text-primary" />
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setUrlError("");
                }}
                placeholder="example.com"
                className="flex-1 px-4 py-4 bg-transparent text-foreground text-lg placeholder:text-muted-foreground focus:outline-none"
                disabled={isValidating}
              />
              <motion.button
                type="submit"
                disabled={isValidating}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="apple-button-primary mr-2 disabled:opacity-50"
              >
                {isValidating ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Analyze
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </div>
          </div>

          {/* Error message */}
          <AnimatePresence>
            {urlError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center gap-2 text-destructive text-sm"
              >
                <AlertCircle className="w-4 h-4" />
                {urlError}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Goal Selection */}
          <div>
            <p className="section-title">Optimization Goal (Optional)</p>
            <div className="grid grid-cols-2 gap-3">
              {goals.map((goal) => (
                <motion.button
                  key={goal.id}
                  type="button"
                  onClick={() => setSelectedGoal(goal.id)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`glass-card p-4 text-left transition-all duration-200 ${
                    selectedGoal === goal.id
                      ? "ring-2 ring-primary shadow-glow"
                      : "hover:bg-secondary/50"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-medium text-foreground text-sm">{goal.label}</div>
                      <div className="text-xs text-muted-foreground mt-1">{goal.description}</div>
                    </div>
                    {selectedGoal === goal.id && (
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default UrlInputSection;
