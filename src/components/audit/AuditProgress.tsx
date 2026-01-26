import { motion } from "framer-motion";
import { 
  Gauge, 
  Search, 
  Accessibility, 
  Layout, 
  MousePointerClick, 
  Smartphone,
  CheckCircle2,
  Loader2
} from "lucide-react";

interface AuditProgressProps {
  url: string;
  currentStep: number;
  progress: number;
}

const steps = [
  { icon: Gauge, label: "Performance Analysis", description: "Core Web Vitals & speed" },
  { icon: Search, label: "SEO Audit", description: "Metadata & discoverability" },
  { icon: Accessibility, label: "Accessibility Check", description: "WCAG compliance" },
  { icon: Layout, label: "UI/UX Review", description: "Design & user flow" },
  { icon: MousePointerClick, label: "Conversion Analysis", description: "Trust & CTAs" },
  { icon: Smartphone, label: "Mobile Testing", description: "Responsive design" },
];

const AuditProgress = ({ url, currentStep, progress }: AuditProgressProps) => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-8 md:p-12 max-w-2xl w-full"
      >
        <div className="text-center mb-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6"
          >
            <Loader2 className="w-8 h-8 text-primary" />
          </motion.div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Analyzing your website
          </h2>
          <p className="text-muted-foreground text-sm truncate max-w-sm mx-auto">
            {url}
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-10">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium text-foreground">{progress}%</span>
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-primary rounded-full"
            />
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => {
            const isComplete = index < currentStep;
            const isCurrent = index === currentStep;
            
            return (
              <motion.div
                key={step.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                  isCurrent ? "bg-primary/5" : ""
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isComplete 
                    ? "bg-success text-success-foreground" 
                    : isCurrent 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-secondary text-muted-foreground"
                }`}>
                  {isComplete ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : isCurrent ? (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <step.icon className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1">
                  <div className={`font-medium text-sm ${
                    isComplete || isCurrent ? "text-foreground" : "text-muted-foreground"
                  }`}>
                    {step.label}
                  </div>
                  <div className="text-xs text-muted-foreground">{step.description}</div>
                </div>
                {isComplete && (
                  <span className="text-xs text-success font-medium">Complete</span>
                )}
                {isCurrent && (
                  <span className="text-xs text-primary font-medium animate-pulse-soft">Analyzing...</span>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default AuditProgress;
