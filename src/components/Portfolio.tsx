import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Filter, TrendingUp, HelpCircle } from "lucide-react";
import { PROJECTS_DATA, PortfolioProject } from "../types";

const CATEGORIES: ("All" | "Web" | "Marketing" | "Branding" | "SEO" | "Content")[] = [
  "All",
  "Web",
  "Marketing",
  "Branding",
  "SEO",
  "Content",
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects = activeCategory === "All"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(project => project.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden bg-[#0A0F1D]/55 border-t border-b border-white/5">
      
      {/* Decorative Glow Shape */}
      <div className="absolute inset-0 z-0">
        <div className="absolute bottom-[10%] left-[-10%] w-[40%] h-[40%] rounded-full glow-gradient-1 opacity-25 blur-[100px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase font-bold block animate-fade-in">
              Inbound Case Applet Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-light text-white tracking-tight leading-[1.2] animate-fade-in">
              Luxury Code & <span className="font-bold bg-gradient-to-r from-white via-gray-400 to-teal-500 bg-clip-text text-transparent">Marketing Assets</span>
            </h2>
            <p className="text-slate-400 font-sans font-light text-sm leading-relaxed">
              We align design frameworks to hard performance metrics. Explore our latest custom deployments across institutional websites, branding, and optimization.
            </p>
          </div>

          {/* Quick Help Tip */}
          <div className="flex items-center space-x-2.5 text-xs text-slate-500 font-sans font-light bg-white/5 p-3.5 border border-white/10 backdrop-blur-md rounded-2xl md:self-center">
            <HelpCircle className="w-4 h-4 text-teal-400 flex-shrink-0" />
            <span>Hover on assets to reveal direct performance gains.</span>
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center gap-2 mb-10 border-b border-white/10 pb-6">
          <div className="flex items-center space-x-2 mr-4 text-xs font-mono text-slate-400 font-semibold uppercase">
            <Filter className="w-4 h-4 text-[#D4AF37]" />
            <span>Refine Area:</span>
          </div>
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                id={`filter-${category.toLowerCase()}`}
                onClick={() => setActiveCategory(category)}
                className={`px-4.5 py-2 cursor-pointer rounded-xl font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-300 focus:outline-none ${
                  isActive
                    ? "text-[#0A0F1D] bg-[#D4AF37] shadow-lg shadow-[#D4AF37]/10 scale-102 font-bold"
                    : "text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Cases Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 aspect-[4/3] flex flex-col justify-end shadow-2xl backdrop-blur-xl"
                >
                  
                  {/* High Quality Unsplash Image */}
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />

                  {/* Gradient Overlay for Typography contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-[#0A0F1D]/45 to-transparent z-10 transition-all duration-500" />
                  
                  {/* Hover performance overlay panel */}
                  <div className="absolute inset-0 bg-[#0A0F1D]/95 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 sm:p-8 border border-white/10 rounded-3xl">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono font-bold text-[#D4AF37] uppercase tracking-widest leading-none">
                          {project.category} CASE
                        </span>
                        <div className="flex items-center space-x-1 font-mono text-[10px] text-teal-400">
                          <TrendingUp className="w-3.5 h-3.5" />
                          <span>AUDITED METRIC</span>
                        </div>
                      </div>
                      
                      <div className="space-y-1.5">
                        <h4 className="font-sans font-medium text-slate-400 text-xs">KPI SUCCESS</h4>
                        <div className="text-3xl sm:text-4xl font-mono font-bold text-white tracking-tight">
                          +{project.metricValue}
                        </div>
                        <p className="text-xs font-sans text-teal-400 font-medium">In {project.metricLabel}</p>
                      </div>

                      <p className="text-xs text-slate-300 font-light leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                        {project.tags.map((tag, tagIdx) => (
                          <span key={tagIdx} className="text-[9px] font-mono bg-white/5 border border-white/10 px-2 py-0.5 rounded text-slate-400">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Non-hover Base view details */}
                  <div className="relative z-10 p-6 sm:p-8 space-y-3 pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono text-[#D4AF37] tracking-widest uppercase font-bold">
                        {project.client}
                      </span>
                      <h3 className="font-sans font-bold text-[#fafafa] text-lg leading-snug">
                        {project.title}
                      </h3>
                    </div>
                    
                    <div className="flex justify-between items-center text-xs font-mono text-slate-300 pt-3 border-t border-white/10 w-full">
                      <span className="text-teal-400">+{project.metricValue} {project.metricLabel}</span>
                      <div className="flex items-center space-x-1 text-slate-400 group-hover:text-white transition-colors">
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
