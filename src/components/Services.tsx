import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, TrendingUp, Search, Sparkles, PenTool, Compass, CheckCircle2, ChevronRight, X } from "lucide-react";
import { Service, SERVICES_DATA } from "../types";

const ICON_MAP: Record<string, any> = {
  "web-dev": Cpu,
  "digital-marketing": TrendingUp,
  "seo-optimization": Search,
  "branding-identity": Sparkles,
  "content-creation": PenTool,
  "growth-strategy": Compass,
};

interface ServicesProps {
  onStartProject: (projectTopic?: string) => void;
}

export default function Services({ onStartProject }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const getIcon = (id: string) => {
    const IconComponent = ICON_MAP[id] || Cpu;
    return <IconComponent className="w-6 h-6 text-teal-400 group-hover:text-[#D4AF37] transition-colors duration-300" />;
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#0A0F1D]">
      
      {/* Decorative background gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[40%] right-[-10%] w-[45%] h-[45%] rounded-full glow-gradient-2 opacity-35 blur-[120px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase font-bold block"
          >
            What We Do Best
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-sans font-light text-white tracking-tight leading-[1.2]"
          >
            Sovereign Digital Services Built to <span className="font-bold bg-gradient-to-r from-white via-gray-400 to-teal-500 bg-clip-text text-transparent">Scale</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 font-sans font-light text-base"
          >
            We deploy clean React codebases, optimized analytical channels, and sophisticated brand assets so you can capture market authority and high-value leads.
          </motion.p>
        </div>

        {/* 3x2 Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => {
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-3xl p-0.5 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg h-full backdrop-blur-xl"
              >
                
                {/* Visual Glow Layer */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 via-transparent to-[#D4AF37]/0 group-hover:from-teal-500/5 group-hover:to-[#D4AF37]/5 transition-all duration-500 pointer-events-none" />

                <div className="p-8 space-y-5">
                  {/* Icon Frame */}
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#D4AF37]/20 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.15)] transition-all duration-300">
                    {getIcon(service.id)}
                  </div>

                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h3 className="font-sans font-bold text-lg text-white group-hover:text-[#D4AF37] transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Guaranteed Metric Pill */}
                  <div className="py-2 px-3.5 rounded-lg bg-white/5 border border-white/10 flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                    <span className="text-[10px] font-mono text-slate-300 tracking-wide font-medium">{service.metrics}</span>
                  </div>
                </div>

                {/* Card CTA Actions */}
                <div className="p-8 pt-0 mt-auto flex items-center justify-between border-t border-white/5">
                  <button
                    id={`service-learn-${service.id}`}
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-mono font-bold text-teal-400 hover:text-white transition-colors duration-200 flex items-center space-x-1 cursor-pointer focus:outline-none pt-4"
                  >
                    <span>View Specifications</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    id={`service-cta-${service.id}`}
                    onClick={() => onStartProject(service.title)}
                    className="text-xs font-mono font-bold text-[#D4AF37] hover:text-white transition-colors duration-200 cursor-pointer focus:outline-none pt-4"
                  >
                    {service.ctaText}
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Detailed Service Specifications Overlay Modal */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0F1D]/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-2xl rounded-3xl bg-[#0A0F1D] border border-white/10 shadow-2xl p-8 overflow-hidden backdrop-blur-3xl"
              >
                {/* Background glow design */}
                <div className="absolute top-0 right-0 w-80 h-80 rounded-full glow-gradient-1 opacity-20 pointer-events-none blur-3xl" />

                {/* Modal Title Line */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6 relative z-10 animate-fade-in">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-teal-400">
                      {getIcon(selectedService.id)}
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-xl text-white">{selectedService.title}</h3>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] mt-0.5">{selectedService.metrics}</p>
                    </div>
                  </div>
                  <button
                    id="close-specification-modal"
                    onClick={() => setSelectedService(null)}
                    className="p-1.5 rounded-xl bg-white/5 text-slate-400 hover:text-white border border-white/10 cursor-pointer transition-all focus:outline-none"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Details Body */}
                <div className="space-y-6 relative z-10 animate-fade-in font-sans">
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">Strategic Scope</h4>
                    <p className="text-sm text-slate-300 font-light leading-relaxed">
                      {selectedService.detailedDescription}
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-[#D4AF37]">Included Core Deliverables</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedService.benefits.map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-start space-x-2.5">
                          <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-300 font-light leading-tight">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Call to Actions in Modal */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-end gap-3 sm:space-x-3.5 relative z-10">
                  <button
                    id="modal-specs-close-btn"
                    onClick={() => setSelectedService(null)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl font-sans text-xs tracking-wider uppercase border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer transition-all"
                  >
                    Close Specs
                  </button>
                  <button
                    id="modal-specs-consult-btn"
                    onClick={() => {
                      const topic = selectedService.title;
                      setSelectedService(null);
                      onStartProject(topic);
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl font-sans font-bold text-xs tracking-widest uppercase bg-[#D4AF37] text-[#0A0F1D] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] cursor-pointer transition-all"
                  >
                    Consult on this service
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
