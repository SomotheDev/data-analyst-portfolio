import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Award, BookOpen, GraduationCap, Target } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    title: "Finance Postgraduate",
    institution: "Master's Degree in Finance",
    description: "Advanced studies in financial analysis, investment management, and corporate finance.",
  },
  {
    icon: Award,
    title: "CFI Certifications",
    institution: "Corporate Finance Institute",
    description: "FPWM (Financial Planning & Wealth Management) and FMVA (Financial Modeling & Valuation Analyst).",
  },
  {
    icon: BookOpen,
    title: "AAT Level 4",
    institution: "Association of Accounting Technicians",
    description: "Currently pursuing Advanced Diploma in Professional Accounting.",
  },
];

const highlights = [
  {
    icon: Target,
    title: "Self-Taught Developer",
    description: "Mastered MERN stack, Python, SQL, and QGIS through dedicated self-learning.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            About Me
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Finance Professional Turned Data Analyst
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Bridging the gap between financial expertise and technical innovation 
            to deliver comprehensive data-driven solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-card/50 border-border/50">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-4">My Journey</h3>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    With a strong foundation in finance from my postgraduate studies, 
                    I discovered a passion for leveraging data to solve complex business 
                    problems. This led me to pursue certifications in financial modeling 
                    and wealth management through CFI.
                  </p>
                  <p>
                    Recognizing the power of technology in modern finance, I embarked on 
                    a self-taught journey into web development and data analysis tools. 
                    I mastered the MERN stack for full-stack development, Python for data 
                    analysis, SQL for database management, and QGIS for geospatial analysis.
                  </p>
                  <p>
                    Currently, I'm advancing my accounting expertise through the AAT Level 4 
                    Advanced Diploma, further strengthening my ability to understand and 
                    analyze financial data from multiple perspectives.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Education & Certifications */}
          <div className="space-y-4">
            {education.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-card/50 border-border/50 hover:border-primary/30 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <item.icon className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
                        <p className="text-sm text-primary mb-2">{item.institution}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (education.length + index) * 0.1 }}
              >
                <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                          <item.icon className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
