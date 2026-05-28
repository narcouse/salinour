import { motion } from "motion/react";
import { WHY_CHOOSE_US_DATA } from "../types";
import { Sparkles, Trophy, Lightbulb } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 relative overflow-hidden bg-[#0A0F1D] border-t border-white/10 font-sans">
      
      {/* Dynamic Ambient Background Blur */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[60%] h-[35%] rounded-full glow-gradient-2 opacity-15 blur-[100px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase font-bold block"
          >
            Distinct Strategic Moats
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-sans font-light text-white tracking-tight leading-[1.2]"
          >
            Why Sovereign Brands Select <span className="font-bold bg-gradient-to-r from-white via-gray-400 to-teal-500 bg-clip-text text-transparent">Salinour LLC</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 font-sans font-light text-base"
          >
            We don't buy ready-made templates or trade on generic marketing copy. We align business frameworks precisely to engineering and execution.
          </motion.p>
        </div>

        {/* 3x2 Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US_DATA.map((item, index) => {
            const formattedNum = String(index + 1).padStart(2, "0");
            
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative rounded-3xl p-8 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between overflow-hidden h-full shadow-lg backdrop-blur-xl"
              >
                {/* Micro Ambient Glow on Hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-teal-500/0 to-transparent group-hover:from-teal-500/5 transition-all duration-500 pointer-events-none" />

                <div className="space-y-6">
                  {/* Card Index & Badge */}
                  <div className="flex justify-between items-center pb-4 border-b border-white/10">
                    <span className="font-mono font-bold text-xs tracking-wider text-slate-500 group-hover:text-[#D4AF37] transition-colors">
                      STRATEGY // {formattedNum}
                    </span>
                    <div className="flex items-center space-x-1.5 px-2.5 py-0.5.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-teal-400">
                      <span>VERIFIED</span>
                    </div>
                  </div>

                  {/* Card Content Header */}
                  <div className="space-y-2">
                    <h3 className="font-sans font-bold text-lg text-white group-hover:text-[#D4AF37] transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-300 font-sans font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Card visual footer */}
                <div className="pt-6 mt-8 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>SALINOUR ALLIANCE</span>
                  <span className="group-hover:text-teal-400 transition-colors">ACTIVE</span>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Section highlights metrics cards */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 p-1 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
          <div className="p-6 text-center border-r border-white/5 last:border-r-0">
            <div className="text-2xl sm:text-3xl font-mono font-bold text-white mb-1">100%</div>
            <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Client Retention</div>
          </div>
          <div className="p-6 text-center border-r border-white/5 last:border-r-0">
            <div className="text-2xl sm:text-3xl font-mono font-bold text-white mb-1">4.3x</div>
            <div className="text-[10px] font-mono uppercase text-[#D4AF37] tracking-wider">Acquisition ROI</div>
          </div>
          <div className="p-6 text-center border-r border-white/5 last:border-r-0">
            <div className="text-2xl sm:text-3xl font-mono font-bold text-white mb-1">120ms</div>
            <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">Page Hydration</div>
          </div>
          <div className="p-6 text-center last:border-r-0">
            <div className="text-2xl sm:text-3xl font-mono font-bold text-white mb-1">24/7</div>
            <div className="text-[10px] font-mono uppercase text-[#D4AF37] tracking-wider">Partner Support</div>
          </div>
        </div>

      </div>
    </section>
  );
}
