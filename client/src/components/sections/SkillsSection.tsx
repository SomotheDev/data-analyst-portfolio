import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  BarChart3,
  Code2,
  Database,
  FileSpreadsheet,
  Globe,
  Map,
  PieChart,
  Server,
  TrendingUp,
} from "lucide-react";

const skillCategories = {
  technical: {
    title: "Technical Skills",
    skills: [
      { name: "Python", level: 85, icon: Code2, description: "Data analysis, pandas, numpy, matplotlib" },
      { name: "SQL", level: 90, icon: Database, description: "Complex queries, database design, optimization" },
      { name: "JavaScript/TypeScript", level: 80, icon: Code2, description: "ES6+, React, Node.js" },
      { name: "MERN Stack", level: 75, icon: Server, description: "MongoDB, Express, React, Node.js" },
      { name: "QGIS", level: 70, icon: Map, description: "Geospatial analysis and visualization" },
    ],
  },
  analytics: {
    title: "Analytics & Tools",
    skills: [
      { name: "Data Visualization", level: 90, icon: BarChart3, description: "Charts, dashboards, storytelling" },
      { name: "Excel/Google Sheets", level: 95, icon: FileSpreadsheet, description: "Advanced formulas, pivot tables, VBA" },
      { name: "Statistical Analysis", level: 85, icon: PieChart, description: "Regression, hypothesis testing" },
      { name: "Business Intelligence", level: 80, icon: TrendingUp, description: "KPIs, metrics, reporting" },
      { name: "Web Development", level: 75, icon: Globe, description: "Full-stack applications" },
    ],
  },
  finance: {
    title: "Finance & Accounting",
    skills: [
      { name: "Financial Modeling", level: 90, icon: TrendingUp, description: "DCF, LBO, M&A models" },
      { name: "Valuation Analysis", level: 85, icon: PieChart, description: "Company and asset valuation" },
      { name: "Financial Reporting", level: 85, icon: FileSpreadsheet, description: "GAAP, IFRS standards" },
      { name: "Investment Analysis", level: 80, icon: BarChart3, description: "Portfolio management, risk assessment" },
      { name: "Management Accounting", level: 80, icon: Database, description: "Budgeting, cost analysis" },
    ],
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <motion.div
          className="text-center mb-8 sm:mb-12 md:mb-16 px-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Expertise
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 sm:mt-3 mb-3 sm:mb-4">
            Skills & Competencies
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            A unique blend of financial knowledge and technical proficiency 
            enabling comprehensive data analysis solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs defaultValue="technical" className="w-full">
            <TabsList className="grid w-full max-w-xs sm:max-w-md mx-auto grid-cols-3 mb-6 sm:mb-8">
              <TabsTrigger value="technical" className="text-xs sm:text-sm">Technical</TabsTrigger>
              <TabsTrigger value="analytics" className="text-xs sm:text-sm">Analytics</TabsTrigger>
              <TabsTrigger value="finance" className="text-xs sm:text-sm">Finance</TabsTrigger>
            </TabsList>

            {Object.entries(skillCategories).map(([key, category]) => (
              <TabsContent key={key} value={key}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {category.skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Card className="bg-card/50 border-border/50 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5">
                        <CardContent className="p-4 sm:p-6">
                          <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <skill.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold mb-1 text-sm sm:text-base">{skill.name}</h4>
                              <p className="text-xs text-muted-foreground line-clamp-2">
                                {skill.description}
                              </p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs sm:text-sm">
                              <span className="text-muted-foreground">Proficiency</span>
                              <span className="text-primary font-medium">{skill.level}%</span>
                            </div>
                            <Progress value={skill.level} className="h-1.5 sm:h-2" />
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>

        {/* Certifications badges */}
        <motion.div
          className="mt-10 sm:mt-12 md:mt-16 text-center px-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Certifications & Credentials</h3>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {[
              { name: "FPWM", full: "Financial Planning & Wealth Management" },
              { name: "FMVA", full: "Financial Modeling & Valuation Analyst" },
              { name: "AAT L4", full: "Advanced Diploma in Accounting (In Progress)" },
            ].map((cert) => (
              <div
                key={cert.name}
                className="group relative px-4 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full border border-primary/20 hover:border-primary/40 transition-colors cursor-default"
              >
                <span className="font-semibold text-primary text-sm sm:text-base">{cert.name}</span>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-popover text-popover-foreground text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-border shadow-lg">
                  {cert.full}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
