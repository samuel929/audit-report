import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/ui/Header";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import UrlInputSection from "@/components/audit/UrlInputSection";
import AuditProgress from "@/components/audit/AuditProgress";
import AuditReport from "@/components/audit/AuditReport";

type AppState = "landing" | "input" | "auditing" | "report";

const Index = () => {
  const [appState, setAppState] = useState<AppState>("landing");
  const [url, setUrl] = useState("");
  const [goal, setGoal] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isValidating, setIsValidating] = useState(false);
  const [auditData, setAuditData] = useState<any>(null);

  const handleGetStarted = () => {
    setAppState("input");
    setTimeout(() => {
      document.getElementById("audit-input")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSubmitUrl = async (submittedUrl: string, selectedGoal: string) => {
    setIsValidating(true);
    setUrl(submittedUrl);
    setGoal(selectedGoal);

    try {
      // 1. Move to auditing UI immediately
      setAppState("auditing");
      setIsValidating(false);

      // 2. Call the Next.js Backend (which calls Gemini)
      // Replace with your actual deployed Vercel Backend URL
      const response = await fetch("https://backend-audit-report.vercel.app/api/ai/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: submittedUrl, goal: selectedGoal }),
      });
      console.log(response)

      if (!response.ok) throw new Error("Audit failed");

      const data = await response.json();
      
      // 3. Store the AI result and move to report
      setAuditData(data);
      // We wait for the progress bar animation to hit a logical point before switching
    } catch (error) {
      console.error(error);
      alert("AI Audit failed. Check your API key and URL.");
      setAppState("input");
    }
  };

  // Synchronize the Progress Bar with the API State
  useEffect(() => {
    if (appState !== "auditing") return;

    const totalSteps = 6;
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < totalSteps - 1) {
          setProgress(((prev + 1) / totalSteps) * 100);
          return prev + 1;
        }
        // If API data is ready and we reached the end of steps, show report
        if (auditData) {
          setProgress(100);
          clearInterval(interval);
          setTimeout(() => setAppState("report"), 800);
        }
        return prev;
      });
    }, 2500); // Progresses every 2.5s while waiting for AI

    return () => clearInterval(interval);
  }, [appState, auditData]);

  const handleNewAudit = () => {
    setAppState("landing");
    setAuditData(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background gradient-mesh">
      <Header />
      <AnimatePresence mode="wait">
        {(appState === "landing" || appState === "input") && (
          <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <HeroSection onGetStarted={handleGetStarted} />
            <FeaturesSection />
            <UrlInputSection onSubmit={handleSubmitUrl} isValidating={isValidating} />
          </motion.div>
        )}

        {appState === "auditing" && (
          <motion.div key="auditing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <AuditProgress url={url} currentStep={currentStep} progress={progress} />
          </motion.div>
        )}

        {appState === "report" && auditData && (
          <motion.div key="report" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <AuditReport url={url} data={auditData} onNewAudit={handleNewAudit} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;