import React, { useMemo, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Download, Share2, AlertCircle, AlertTriangle, Info, 
  CheckCircle2, ArrowRight, ExternalLink, Gauge, Search, 
  Accessibility, Layout, ChevronDown, Loader2 
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";


interface Issue {
  title: string;
  description: string;
  impact: string;
  recommendation: string;
  priority: "critical" | "high" | "medium" | "low";
  category: string;
}

interface AuditReportProps {
  url: string;
  data: {
    overallScore: number;
    summary: string;
    issues: Issue[];
  };
  onNewAudit: () => void;
}

const PRIORITY_CONFIG = {
  critical: { icon: AlertCircle, label: "Critical", className: "bg-red-500/10 text-red-600", color: "text-destructive" },
  high: { icon: AlertTriangle, label: "High", className: "bg-orange-500/10 text-orange-600", color: "text-warning" },
  medium: { icon: Info, label: "Medium", className: "bg-blue-500/10 text-blue-600", color: "text-blue-600" },
  low: { icon: CheckCircle2, label: "Low", className: "bg-green-500/10 text-green-600", color: "text-success" },
};

const CATEGORY_ICONS: Record<string, any> = {
  Performance: Gauge, SEO: Search, Accessibility: Accessibility, UX: Layout, Branding: Layout,
};

const AuditReport: React.FC<AuditReportProps> = ({ url, data, onNewAudit }) => {
  const [expandedIssue, setExpandedIssue] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  // Memoize issues to prevent expensive filtering on every toggle of an accordion
  const issuesByPriority = useMemo(() => ({
    critical: data.issues.filter(i => i.priority === "critical"),
    high: data.issues.filter(i => i.priority === "high"),
    medium: data.issues.filter(i => i.priority === "medium"),
    low: data.issues.filter(i => i.priority === "low"),
  }), [data.issues]);

const downloadPDF = useCallback(async () => {
  if (!reportRef.current) return;

  setIsGenerating(true);

  const originalScrollPos = window.scrollY;

  try {
    /**
     * A4 at 300 DPI ≈ 2480px width
     * This ensures print-grade sharpness
     */
    const A4_WIDTH_PX = 2480;
    const elementWidth = reportRef.current.offsetWidth;
    const scale = A4_WIDTH_PX / elementWidth;

    const canvas = await html2canvas(reportRef.current, {
      scale,
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
      windowWidth: reportRef.current.scrollWidth,
      windowHeight: reportRef.current.scrollHeight,
      onclone: (clonedDoc) => {
        // Ensure hidden sections are visible in PDF
        const details = clonedDoc.querySelectorAll(".issue-details");
        details.forEach((el) => {
          (el as HTMLElement).style.display = "block";
        });
      },
    });

    /**
     * Use JPEG to reduce resampling blur
     */
    const imgData = canvas.toDataURL("image/jpeg", 0.95);

    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: "a4",
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    /**
     * First page
     */
    pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    /**
     * Additional pages if content overflows
     */
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`audit-${url.replace(/[^a-z0-9]/gi, "_")}.pdf`);
  } catch (error) {
    console.error("Critical: PDF Generation Failed", error);
  } finally {
    setIsGenerating(false);
    window.scrollTo(0, originalScrollPos);
  }
}, [url]);

  return (
    <section className="py-24 px-6 animate-in fade-in duration-700" ref={reportRef}>
      <div className="max-w-4xl mx-auto">
        
        {/* Metric Overview Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 mb-8 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">Audit Analysis</h1>
              <div className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm font-medium">{url}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={downloadPDF}
                disabled={isGenerating}
                className="apple-button-primary flex items-center gap-2 disabled:opacity-70"
              >
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                <span>{isGenerating ? "Processing..." : "Export Report"}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-8 p-6 bg-secondary/30 rounded-2xl border border-white/10">
            <div className="relative w-28 h-28 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90 drop-shadow-sm">
                <circle cx="56" cy="56" r="50" stroke="currentColor" strokeWidth="10" fill="none" className="text-secondary" />
                <motion.circle
                  cx="56" cy="56" r="50" stroke="currentColor" strokeWidth="10" fill="none" strokeLinecap="round"
                  className="text-primary"
                  initial={{ strokeDasharray: "0 314" }}
                  animate={{ strokeDasharray: `${(data.overallScore / 100) * 314} 314` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">{data.overallScore}</span>
                <span className="text-[10px] uppercase font-bold text-muted-foreground">Score</span>
              </div>
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-semibold">Technical Health</h2>
              <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
                {data.overallScore >= 80 ? "Your site follows modern best practices. Focus on minor optimizations." : "Several critical issues found that significantly impact user retention."}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Executive Summary */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-8 mb-12">
          <div className="flex items-center gap-2 mb-4">
            <Layout className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold">Executive Summary</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed italic text-lg">"{data.summary}"</p>
        </motion.div>

        {/* Refined Issues Accordion */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold px-2">Actionable Findings</h2>
          {data.issues.map((issue, index) => {
            const config = PRIORITY_CONFIG[issue.priority];
            const Icon = CATEGORY_ICONS[issue.category] || Layout;
            const isOpen = expandedIssue === index;

            return (
              <motion.div key={index} layout className="glass-card group hover:ring-1 ring-primary/20 transition-all">
                <button 
                  onClick={() => setExpandedIssue(isOpen ? null : index)} 
                  className="w-full p-6 text-left flex items-start gap-5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${config.className}`}>
                        {issue.priority}
                      </span>
                      <span className="text-xs font-semibold text-muted-foreground uppercase">{issue.category}</span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground leading-tight">{issue.title}</h3>
                  </div>
                  <ChevronDown className={`w-5 h-5 mt-1 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: "auto", opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-white/5 issue-details"
                    >
                      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 bg-secondary/20">
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase text-primary tracking-widest flex items-center gap-2">
                            <AlertCircle className="w-3 h-3" /> Impact Analysis
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{issue.impact}</p>
                        </div>
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold uppercase text-green-500 tracking-widest flex items-center gap-2">
                            <CheckCircle2 className="w-3 h-3" /> Recommended Fix
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{issue.recommendation}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default React.memo(AuditReport);