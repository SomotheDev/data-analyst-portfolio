import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Briefcase,
  DollarSign,
  Package,
  Target,
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

const categories = [
  { id: "all", label: "All Projects", icon: Briefcase },
  { id: "business", label: "Business Analytics", icon: BarChart3 },
  { id: "marketing", label: "Marketing", icon: Target },
  { id: "product", label: "Product Bundling", icon: Package },
  { id: "finance", label: "Finance", icon: DollarSign },
];

const projects = [
  {
    id: 1,
    title: "Sales Performance Dashboard",
    category: "business",
    description:
      "Comprehensive business analytics dashboard tracking KPIs, revenue trends, and regional performance metrics for a retail company.",
    tags: ["Python", "SQL", "Tableau", "ETL"],
    metrics: [
      { label: "Revenue Tracked", value: "$2.5M+" },
      { label: "Data Points", value: "50K+" },
    ],
    color: "from-blue-500/20 to-cyan-500/20",
    icon: BarChart3,
  },
  {
    id: 2,
    title: "Customer Segmentation Analysis",
    category: "marketing",
    description:
      "RFM analysis and customer clustering to identify high-value segments and optimize marketing campaign targeting strategies.",
    tags: ["Python", "K-Means", "Pandas", "Visualization"],
    metrics: [
      { label: "Segments Identified", value: "5" },
      { label: "Conversion Lift", value: "+23%" },
    ],
    color: "from-purple-500/20 to-pink-500/20",
    icon: Target,
  },
  {
    id: 3,
    title: "Product Bundle Optimizer",
    category: "product",
    description:
      "Market basket analysis using association rules to identify optimal product combinations and increase average order value.",
    tags: ["Python", "Apriori", "SQL", "React"],
    metrics: [
      { label: "Bundles Created", value: "12" },
      { label: "AOV Increase", value: "+18%" },
    ],
    color: "from-orange-500/20 to-amber-500/20",
    icon: Package,
  },
  {
    id: 4,
    title: "Investment Portfolio Analyzer",
    category: "finance",
    description:
      "Financial modeling tool for portfolio risk assessment, asset allocation optimization, and performance attribution analysis.",
    tags: ["Python", "Excel", "Financial Modeling", "VBA"],
    metrics: [
      { label: "Assets Analyzed", value: "100+" },
      { label: "Risk Models", value: "3" },
    ],
    color: "from-emerald-500/20 to-teal-500/20",
    icon: DollarSign,
  },
  {
    id: 5,
    title: "Marketing ROI Calculator",
    category: "marketing",
    description:
      "Multi-channel attribution model to measure marketing effectiveness and optimize budget allocation across campaigns.",
    tags: ["SQL", "Python", "Google Analytics", "Dashboard"],
    metrics: [
      { label: "Channels Tracked", value: "8" },
      { label: "Budget Optimized", value: "$500K" },
    ],
    color: "from-rose-500/20 to-red-500/20",
    icon: Target,
  },
  {
    id: 6,
    title: "Financial Forecasting Model",
    category: "finance",
    description:
      "Time series forecasting model for revenue prediction and cash flow analysis using historical financial data.",
    tags: ["Python", "ARIMA", "Excel", "Forecasting"],
    metrics: [
      { label: "Forecast Accuracy", value: "94%" },
      { label: "Quarters Ahead", value: "4" },
    ],
    color: "from-indigo-500/20 to-violet-500/20",
    icon: DollarSign,
  },
  {
    id: 7,
    title: "Inventory Optimization System",
    category: "business",
    description:
      "Data-driven inventory management system to minimize stockouts and reduce carrying costs through demand forecasting.",
    tags: ["SQL", "Python", "MERN Stack", "Analytics"],
    metrics: [
      { label: "SKUs Managed", value: "5,000+" },
      { label: "Cost Reduction", value: "15%" },
    ],
    color: "from-sky-500/20 to-blue-500/20",
    icon: BarChart3,
  },
  {
    id: 8,
    title: "Cross-Sell Recommendation Engine",
    category: "product",
    description:
      "Machine learning model to predict and recommend complementary products based on purchase history and behavior.",
    tags: ["Python", "ML", "Collaborative Filtering", "API"],
    metrics: [
      { label: "Products Analyzed", value: "2,500" },
      { label: "Click Rate", value: "+35%" },
    ],
    color: "from-yellow-500/20 to-orange-500/20",
    icon: Package,
  },
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="container">
        <motion.div
          className="text-center mb-8 sm:mb-10 md:mb-12 px-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 sm:mt-3 mb-3 sm:mb-4">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            A selection of data analytics projects spanning business intelligence, 
            marketing optimization, product strategy, and financial analysis.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          className="flex overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap sm:justify-center gap-2 mb-8 sm:mb-10 md:mb-12 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? "default" : "outline"}
              size="sm"
              className={cn(
                "gap-1.5 sm:gap-2 whitespace-nowrap flex-shrink-0 text-xs sm:text-sm",
                activeCategory !== cat.id && "bg-transparent"
              )}
              onClick={() => setActiveCategory(cat.id)}
            >
              <cat.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline sm:inline">{cat.label}</span>
              <span className="xs:hidden sm:hidden">{cat.id === "all" ? "All" : cat.label.split(" ")[0]}</span>
            </Button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              layout
            >
              <Link href={`/project/${project.id}`}>
              <Card className="group h-full bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300 overflow-hidden cursor-pointer">
                <CardContent className="p-0">
                  {/* Gradient header */}
                  <div
                    className={cn(
                      "h-24 sm:h-32 bg-gradient-to-br flex items-center justify-center relative",
                      project.color
                    )}
                  >
                    <project.icon className="w-10 h-10 sm:w-12 sm:h-12 text-foreground/20" />
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                      <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm text-xs">
                        {categories.find((c) => c.id === project.category)?.label}
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-6">
                    <div className="flex items-start justify-between gap-2 sm:gap-4 mb-2 sm:mb-3">
                      <h3 className="text-base sm:text-lg md:text-xl font-semibold group-hover:text-primary transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="flex-shrink-0 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Button>
                    </div>

                    <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                      {project.tags.slice(0, 3).map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-[10px] sm:text-xs bg-transparent px-1.5 sm:px-2"
                        >
                          {tag}
                        </Badge>
                      ))}
                      {project.tags.length > 3 && (
                        <Badge
                          variant="outline"
                          className="text-[10px] sm:text-xs bg-transparent px-1.5 sm:px-2"
                        >
                          +{project.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Metrics */}
                    <div className="flex gap-4 sm:gap-6 pt-3 sm:pt-4 border-t border-border/50">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <div className="text-base sm:text-lg font-bold text-primary">
                            {metric.value}
                          </div>
                          <div className="text-[10px] sm:text-xs text-muted-foreground">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
