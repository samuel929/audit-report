import { motion } from "framer-motion";
import { 
  Gauge, 
  Search, 
  Accessibility, 
  Layout, 
  MousePointerClick, 
  ShoppingCart,
  CheckCircle2,
  ArrowRight 
} from "lucide-react";

const features = [
  {
    icon: Gauge,
    title: "Performance & Speed",
    description: "Core Web Vitals, load times, and optimization opportunities",
    color: "text-primary",
  },
  {
    icon: Search,
    title: "SEO & Discoverability",
    description: "Meta tags, structure, and search visibility analysis",
    color: "text-success",
  },
  {
    icon: Accessibility,
    title: "Accessibility",
    description: "WCAG compliance, contrast, and keyboard navigation",
    color: "text-warning",
  },
  {
    icon: Layout,
    title: "UI/UX Quality",
    description: "Visual hierarchy, navigation clarity, and user flow",
    color: "text-primary",
  },
  {
    icon: MousePointerClick,
    title: "Conversion Optimization",
    description: "CTA effectiveness, trust signals, and user journey",
    color: "text-destructive",
  },
  {
    icon: ShoppingCart,
    title: "Mobile Experience",
    description: "Cross-device testing and responsive design checks",
    color: "text-success",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Comprehensive Analysis
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI examines every aspect of your website like a senior consultant would
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 group hover:shadow-glow transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Value proposition */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass-card p-8 md:p-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                What you get
              </h3>
              <ul className="space-y-3">
                {[
                  "Executive summary with business impact",
                  "Prioritized action plan (Critical → Low)",
                  "Quick wins vs long-term improvements",
                  "Technical and business-friendly explanations",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="relative">
                <div className="w-64 h-80 rounded-3xl bg-gradient-to-br from-primary/20 to-success/20 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="text-5xl font-bold text-primary mb-2">10+</div>
                    <div className="text-sm text-muted-foreground">Analysis Categories</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
