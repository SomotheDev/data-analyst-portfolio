import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  DollarSign,
  ExternalLink,
  Github,
  Package,
  Target,
} from "lucide-react";
import { useLocation } from "wouter";

// Project data with full case study details
const projectsData: Record<string, {
  id: number;
  title: string;
  category: string;
  categoryLabel: string;
  description: string;
  fullDescription: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  color: string;
  icon: typeof BarChart3;
  challenge: string;
  approach: string;
  solution: string;
  results: string[];
  tools: string[];
}> = {
  "1": {
    id: 1,
    title: "Sales Performance Dashboard",
    category: "business",
    categoryLabel: "Business Analytics",
    description: "Comprehensive business analytics dashboard tracking KPIs, revenue trends, and regional performance metrics for a retail company.",
    fullDescription: "This project involved building an end-to-end business intelligence solution for a multi-location retail company. The dashboard provides real-time insights into sales performance, inventory levels, and customer behavior patterns across all store locations.",
    tags: ["Python", "SQL", "Tableau", "ETL"],
    metrics: [
      { label: "Revenue Tracked", value: "$2.5M+" },
      { label: "Data Points", value: "50K+" },
      { label: "Reports Generated", value: "15" },
      { label: "Time Saved", value: "20hrs/week" },
    ],
    color: "from-blue-500/20 to-cyan-500/20",
    icon: BarChart3,
    challenge: "The retail company was struggling with fragmented data across multiple systems, making it difficult to get a unified view of business performance. Manual reporting was time-consuming and often outdated by the time decisions were made.",
    approach: "I designed a comprehensive ETL pipeline to consolidate data from POS systems, inventory management, and CRM platforms. The focus was on creating automated, real-time reporting that could scale with business growth.",
    solution: "Built a centralized data warehouse using SQL Server, implemented Python scripts for automated data extraction and transformation, and created interactive Tableau dashboards with drill-down capabilities for regional and product-level analysis.",
    results: [
      "Reduced reporting time from 3 days to real-time updates",
      "Identified $150K in revenue opportunities through trend analysis",
      "Improved inventory turnover by 12% through demand forecasting",
      "Enabled data-driven decision making across all departments",
    ],
    tools: ["Python", "SQL Server", "Tableau", "Apache Airflow", "pandas"],
  },
  "2": {
    id: 2,
    title: "Customer Segmentation Analysis",
    category: "marketing",
    categoryLabel: "Marketing",
    description: "RFM analysis and customer clustering to identify high-value segments and optimize marketing campaign targeting strategies.",
    fullDescription: "A comprehensive customer analytics project that leveraged RFM (Recency, Frequency, Monetary) analysis combined with K-means clustering to segment the customer base and develop targeted marketing strategies for each segment.",
    tags: ["Python", "K-Means", "Pandas", "Visualization"],
    metrics: [
      { label: "Segments Identified", value: "5" },
      { label: "Conversion Lift", value: "+23%" },
      { label: "Customers Analyzed", value: "50K+" },
      { label: "Campaign ROI", value: "+45%" },
    ],
    color: "from-purple-500/20 to-pink-500/20",
    icon: Target,
    challenge: "The marketing team was using a one-size-fits-all approach to customer communications, resulting in low engagement rates and wasted marketing spend. They needed a way to understand different customer behaviors and preferences.",
    approach: "Implemented a data-driven segmentation strategy using RFM analysis as the foundation, enhanced with behavioral clustering to create actionable customer segments with distinct characteristics and needs.",
    solution: "Developed a Python-based analytics pipeline that calculates RFM scores, applies K-means clustering, and generates segment profiles with recommended marketing strategies for each group.",
    results: [
      "Identified 5 distinct customer segments with unique behaviors",
      "Increased email campaign conversion rates by 23%",
      "Reduced customer acquisition cost by 18%",
      "Improved customer retention in high-value segment by 15%",
    ],
    tools: ["Python", "scikit-learn", "pandas", "matplotlib", "seaborn"],
  },
  "3": {
    id: 3,
    title: "Product Bundle Optimizer",
    category: "product",
    categoryLabel: "Product Bundling",
    description: "Market basket analysis using association rules to identify optimal product combinations and increase average order value.",
    fullDescription: "This project applied market basket analysis techniques to discover hidden patterns in purchase data, enabling the creation of strategic product bundles that resonate with customer buying behaviors.",
    tags: ["Python", "Apriori", "SQL", "React"],
    metrics: [
      { label: "Bundles Created", value: "12" },
      { label: "AOV Increase", value: "+18%" },
      { label: "Transactions Analyzed", value: "100K+" },
      { label: "Revenue Impact", value: "$200K" },
    ],
    color: "from-orange-500/20 to-amber-500/20",
    icon: Package,
    challenge: "The e-commerce platform had thousands of products but no systematic approach to bundling. Random bundle attempts showed inconsistent results, and there was no data-driven method to identify which products customers naturally buy together.",
    approach: "Applied the Apriori algorithm for association rule mining on transaction data, combined with lift and confidence metrics to identify statistically significant product associations that could form the basis of profitable bundles.",
    solution: "Built an automated bundle recommendation system that analyzes transaction patterns, identifies high-confidence product associations, and generates bundle suggestions with projected revenue impact.",
    results: [
      "Created 12 high-performing product bundles",
      "Increased average order value by 18%",
      "Generated $200K additional revenue in first quarter",
      "Reduced inventory holding costs for slow-moving items by 25%",
    ],
    tools: ["Python", "mlxtend", "SQL", "React", "Node.js"],
  },
  "4": {
    id: 4,
    title: "Investment Portfolio Analyzer",
    category: "finance",
    categoryLabel: "Finance",
    description: "Financial modeling tool for portfolio risk assessment, asset allocation optimization, and performance attribution analysis.",
    fullDescription: "A comprehensive portfolio analytics platform that combines modern portfolio theory with practical risk management tools to help investors make informed decisions about asset allocation and risk exposure.",
    tags: ["Python", "Excel", "Financial Modeling", "VBA"],
    metrics: [
      { label: "Assets Analyzed", value: "100+" },
      { label: "Risk Models", value: "3" },
      { label: "Portfolio Value", value: "$5M+" },
      { label: "Sharpe Ratio Improvement", value: "+0.3" },
    ],
    color: "from-emerald-500/20 to-teal-500/20",
    icon: DollarSign,
    challenge: "Investment managers were using spreadsheet-based analysis that was prone to errors and couldn't handle the complexity of multi-asset portfolios. They needed a robust system for risk assessment and optimization.",
    approach: "Developed a quantitative framework incorporating Modern Portfolio Theory, Value at Risk (VaR) calculations, and Monte Carlo simulations to provide comprehensive portfolio analytics.",
    solution: "Created an integrated Excel and Python solution with VBA automation for data updates, Python scripts for complex calculations, and interactive dashboards for portfolio visualization and scenario analysis.",
    results: [
      "Improved portfolio Sharpe ratio by 0.3 through optimization",
      "Reduced portfolio volatility by 15% while maintaining returns",
      "Automated daily risk reporting, saving 10 hours per week",
      "Identified $500K in tax-loss harvesting opportunities",
    ],
    tools: ["Python", "Excel", "VBA", "numpy", "scipy", "yfinance"],
  },
  "5": {
    id: 5,
    title: "Marketing ROI Calculator",
    category: "marketing",
    categoryLabel: "Marketing",
    description: "Multi-channel attribution model to measure marketing effectiveness and optimize budget allocation across campaigns.",
    fullDescription: "An advanced marketing analytics solution that implements multi-touch attribution modeling to accurately measure the contribution of each marketing channel to conversions and revenue.",
    tags: ["SQL", "Python", "Google Analytics", "Dashboard"],
    metrics: [
      { label: "Channels Tracked", value: "8" },
      { label: "Budget Optimized", value: "$500K" },
      { label: "ROAS Improvement", value: "+35%" },
      { label: "Attribution Accuracy", value: "92%" },
    ],
    color: "from-rose-500/20 to-red-500/20",
    icon: Target,
    challenge: "The marketing team was using last-click attribution, which overvalued bottom-funnel channels and undervalued awareness campaigns. This led to suboptimal budget allocation and missed opportunities.",
    approach: "Implemented a data-driven attribution model that considers the entire customer journey, weighing touchpoints based on their position and influence in the conversion path.",
    solution: "Built a custom attribution engine using Python that processes touchpoint data, applies position-based and algorithmic attribution models, and generates actionable insights for budget optimization.",
    results: [
      "Reallocated $500K marketing budget based on true ROI",
      "Improved overall ROAS by 35%",
      "Discovered undervalued channels contributing 20% of conversions",
      "Reduced cost per acquisition by 22%",
    ],
    tools: ["Python", "SQL", "Google Analytics API", "Looker", "BigQuery"],
  },
  "6": {
    id: 6,
    title: "Financial Forecasting Model",
    category: "finance",
    categoryLabel: "Finance",
    description: "Time series forecasting model for revenue prediction and cash flow analysis using historical financial data.",
    fullDescription: "A sophisticated forecasting system that combines multiple time series techniques to predict revenue, expenses, and cash flow with high accuracy, enabling better financial planning and decision-making.",
    tags: ["Python", "ARIMA", "Excel", "Forecasting"],
    metrics: [
      { label: "Forecast Accuracy", value: "94%" },
      { label: "Quarters Ahead", value: "4" },
      { label: "Variables Modeled", value: "25+" },
      { label: "Scenarios Generated", value: "100+" },
    ],
    color: "from-indigo-500/20 to-violet-500/20",
    icon: DollarSign,
    challenge: "The finance team relied on simple linear projections that failed to capture seasonality and market dynamics. Forecast errors of 20%+ were common, making budgeting and planning unreliable.",
    approach: "Developed an ensemble forecasting approach combining ARIMA, exponential smoothing, and regression models, with automatic model selection based on historical performance.",
    solution: "Created a Python-based forecasting engine with Excel integration for user-friendly scenario planning, automated model training, and confidence interval calculations.",
    results: [
      "Achieved 94% forecast accuracy (up from 80%)",
      "Enabled 4-quarter forward planning with confidence",
      "Reduced budget variance by 60%",
      "Improved cash flow management, reducing borrowing costs by $50K",
    ],
    tools: ["Python", "statsmodels", "Prophet", "Excel", "pandas"],
  },
  "7": {
    id: 7,
    title: "Inventory Optimization System",
    category: "business",
    categoryLabel: "Business Analytics",
    description: "Data-driven inventory management system to minimize stockouts and reduce carrying costs through demand forecasting.",
    fullDescription: "An intelligent inventory management solution that uses machine learning to predict demand patterns and optimize stock levels across multiple product categories and locations.",
    tags: ["SQL", "Python", "MERN Stack", "Analytics"],
    metrics: [
      { label: "SKUs Managed", value: "5,000+" },
      { label: "Cost Reduction", value: "15%" },
      { label: "Stockout Reduction", value: "40%" },
      { label: "Turnover Improvement", value: "+25%" },
    ],
    color: "from-sky-500/20 to-blue-500/20",
    icon: BarChart3,
    challenge: "The company was experiencing frequent stockouts on popular items while holding excess inventory on slow movers. Manual reordering was reactive rather than proactive, leading to lost sales and high carrying costs.",
    approach: "Implemented a demand forecasting system with safety stock optimization, considering lead times, demand variability, and service level targets for each product category.",
    solution: "Built a full-stack MERN application with Python backend for forecasting, providing real-time inventory visibility, automated reorder alerts, and what-if scenario planning.",
    results: [
      "Reduced stockouts by 40%",
      "Decreased inventory carrying costs by 15%",
      "Improved inventory turnover by 25%",
      "Freed up $300K in working capital",
    ],
    tools: ["MongoDB", "Express", "React", "Node.js", "Python", "SQL"],
  },
  "8": {
    id: 8,
    title: "Cross-Sell Recommendation Engine",
    category: "product",
    categoryLabel: "Product Bundling",
    description: "Machine learning model to predict and recommend complementary products based on purchase history and behavior.",
    fullDescription: "A personalized recommendation system that uses collaborative filtering and content-based approaches to suggest relevant products to customers, increasing engagement and revenue.",
    tags: ["Python", "ML", "Collaborative Filtering", "API"],
    metrics: [
      { label: "Products Analyzed", value: "2,500" },
      { label: "Click Rate", value: "+35%" },
      { label: "Conversion Rate", value: "+28%" },
      { label: "Revenue per User", value: "+22%" },
    ],
    color: "from-yellow-500/20 to-orange-500/20",
    icon: Package,
    challenge: "The e-commerce platform showed generic 'You might also like' recommendations that had low relevance and poor click-through rates. Customers weren't discovering products that matched their interests.",
    approach: "Developed a hybrid recommendation system combining collaborative filtering (user behavior patterns) with content-based filtering (product attributes) to generate personalized suggestions.",
    solution: "Built a scalable recommendation API using Python and Flask, with real-time scoring capabilities and A/B testing framework to continuously improve recommendation quality.",
    results: [
      "Increased recommendation click-through rate by 35%",
      "Improved conversion rate on recommended products by 28%",
      "Boosted revenue per user by 22%",
      "Reduced bounce rate on product pages by 15%",
    ],
    tools: ["Python", "scikit-learn", "Flask", "Redis", "PostgreSQL"],
  },
};

interface ProjectDetailProps {
  id: string;
}

export default function ProjectDetail({ id }: ProjectDetailProps) {
  const [, setLocation] = useLocation();
  const project = projectsData[id];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => setLocation("/")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className={cn("relative py-12 sm:py-16 md:py-20 bg-gradient-to-br", project.color)}>
        <div className="container px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button
              variant="ghost"
              size="sm"
              className="mb-4 sm:mb-6 -ml-2"
              onClick={() => setLocation("/")}
            >
              <ArrowLeft className="w-4 h-4 mr-1.5 sm:mr-2" />
              Back to Portfolio
            </Button>

            <Badge className="mb-3 sm:mb-4 text-xs sm:text-sm">{project.categoryLabel}</Badge>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">{project.title}</h1>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl">
              {project.fullDescription}
            </p>

            <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 sm:mt-6">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="bg-background/50 text-xs sm:text-sm">
                  {tag}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Metrics */}
      <div className="container px-4 sm:px-6 -mt-6 sm:-mt-8">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {project.metrics.map((metric) => (
            <Card key={metric.label} className="bg-card border-border/50">
              <CardContent className="p-3 sm:p-4 md:p-6 text-center">
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-primary">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-0.5 sm:mt-1">
                  {metric.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>

      {/* Content */}
      <div className="container px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8 md:space-y-12">
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">The Challenge</h2>
              <p className="text-sm sm:text-base text-muted-foreground">{project.challenge}</p>
            </motion.section>

            <Separator />

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">The Approach</h2>
              <p className="text-sm sm:text-base text-muted-foreground">{project.approach}</p>
            </motion.section>

            <Separator />

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">The Solution</h2>
              <p className="text-sm sm:text-base text-muted-foreground">{project.solution}</p>
            </motion.section>

            <Separator />

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Key Results</h2>
              <div className="space-y-2 sm:space-y-3">
                {project.results.map((result, index) => (
                  <div key={index} className="flex items-start gap-2 sm:gap-3">
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-muted-foreground">{result}</span>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Tools & Technologies</h3>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.tools.map((tool) => (
                      <Badge key={tool} variant="secondary">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Interested in Similar Work?</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                    Let's discuss how I can help with your data analytics needs.
                  </p>
                  <div className="space-y-2">
                    <Button className="w-full" onClick={() => setLocation("/#contact")}>
                      Get in Touch
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent" asChild>
                      <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        View on GitHub
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Back to projects */}
      <div className="container px-4 sm:px-6 pb-10 sm:pb-12 md:pb-16">
        <Button variant="outline" className="bg-transparent" onClick={() => setLocation("/#projects")}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          View All Projects
        </Button>
      </div>
    </div>
  );
}
