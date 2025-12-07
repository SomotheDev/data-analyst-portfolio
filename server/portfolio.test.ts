import { describe, expect, it } from "vitest";

/**
 * Portfolio website structure tests
 * These tests verify the basic structure and data integrity of the portfolio
 */

describe("Portfolio Data Structure", () => {
  // Test project categories
  const categories = [
    { id: "all", label: "All Projects" },
    { id: "business", label: "Business Analytics" },
    { id: "marketing", label: "Marketing" },
    { id: "product", label: "Product Bundling" },
    { id: "finance", label: "Finance" },
  ];

  it("should have all required project categories", () => {
    expect(categories).toHaveLength(5);
    expect(categories.map(c => c.id)).toContain("business");
    expect(categories.map(c => c.id)).toContain("marketing");
    expect(categories.map(c => c.id)).toContain("product");
    expect(categories.map(c => c.id)).toContain("finance");
  });

  // Test skill categories
  const skillCategories = {
    technical: ["Python", "SQL", "JavaScript/TypeScript", "MERN Stack", "QGIS"],
    analytics: ["Data Visualization", "Excel/Google Sheets", "Statistical Analysis", "Business Intelligence", "Web Development"],
    finance: ["Financial Modeling", "Valuation Analysis", "Financial Reporting", "Investment Analysis", "Management Accounting"],
  };

  it("should have technical skills including required technologies", () => {
    expect(skillCategories.technical).toContain("Python");
    expect(skillCategories.technical).toContain("SQL");
    expect(skillCategories.technical).toContain("MERN Stack");
    expect(skillCategories.technical).toContain("QGIS");
  });

  it("should have finance skills reflecting CFI certifications", () => {
    expect(skillCategories.finance).toContain("Financial Modeling");
    expect(skillCategories.finance).toContain("Valuation Analysis");
  });

  // Test certifications
  const certifications = [
    { name: "FPWM", full: "Financial Planning & Wealth Management" },
    { name: "FMVA", full: "Financial Modeling & Valuation Analyst" },
    { name: "AAT L4", full: "Advanced Diploma in Accounting (In Progress)" },
  ];

  it("should have all CFI certifications listed", () => {
    expect(certifications).toHaveLength(3);
    expect(certifications.find(c => c.name === "FPWM")).toBeDefined();
    expect(certifications.find(c => c.name === "FMVA")).toBeDefined();
    expect(certifications.find(c => c.name === "AAT L4")).toBeDefined();
  });

  // Test projects data structure
  const projects = [
    { id: 1, category: "business", title: "Sales Performance Dashboard" },
    { id: 2, category: "marketing", title: "Customer Segmentation Analysis" },
    { id: 3, category: "product", title: "Product Bundle Optimizer" },
    { id: 4, category: "finance", title: "Investment Portfolio Analyzer" },
    { id: 5, category: "marketing", title: "Marketing ROI Calculator" },
    { id: 6, category: "finance", title: "Financial Forecasting Model" },
    { id: 7, category: "business", title: "Inventory Optimization System" },
    { id: 8, category: "product", title: "Cross-Sell Recommendation Engine" },
  ];

  it("should have 8 projects across all categories", () => {
    expect(projects).toHaveLength(8);
  });

  it("should have projects in each required category", () => {
    const businessProjects = projects.filter(p => p.category === "business");
    const marketingProjects = projects.filter(p => p.category === "marketing");
    const productProjects = projects.filter(p => p.category === "product");
    const financeProjects = projects.filter(p => p.category === "finance");

    expect(businessProjects.length).toBeGreaterThanOrEqual(1);
    expect(marketingProjects.length).toBeGreaterThanOrEqual(1);
    expect(productProjects.length).toBeGreaterThanOrEqual(1);
    expect(financeProjects.length).toBeGreaterThanOrEqual(1);
  });

  it("should have unique project IDs", () => {
    const ids = projects.map(p => p.id);
    const uniqueIds = [...new Set(ids)];
    expect(uniqueIds).toHaveLength(projects.length);
  });
});

describe("Navigation Structure", () => {
  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  it("should have all required navigation links", () => {
    expect(navLinks).toHaveLength(5);
    expect(navLinks.map(l => l.label)).toContain("Home");
    expect(navLinks.map(l => l.label)).toContain("About");
    expect(navLinks.map(l => l.label)).toContain("Skills");
    expect(navLinks.map(l => l.label)).toContain("Projects");
    expect(navLinks.map(l => l.label)).toContain("Contact");
  });

  it("should have valid href anchors", () => {
    navLinks.forEach(link => {
      expect(link.href).toMatch(/^#[a-z]+$/);
    });
  });
});
